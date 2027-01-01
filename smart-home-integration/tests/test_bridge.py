"""Offline bridge tests: no socket/API calls, no credentials, no equipment."""
import datetime as dt
import unittest
import uuid
from bridge import Simulator, HomeAssistant, Controller, Refused, local_ha_origin

def future():
    return (dt.datetime.now(dt.timezone.utc)+dt.timedelta(seconds=10)).isoformat()
def past():
    return (dt.datetime.now(dt.timezone.utc)-dt.timedelta(seconds=1)).isoformat()
def conf(kind="light",entity="light.desk",purpose="ordinary_household_light"):
    return {"id":str(uuid.uuid4()),"kind":kind,"entity_id":entity,"label":"Desk device","room":"Office","floor":"1","purpose":purpose,"verified_by_owner":True}
class OfflineTests(unittest.TestCase):
    def test_simulator(self):
        cap=str(uuid.uuid4());m=Simulator(cap)
        self.assertEqual(m.heartbeat()[0]["kind"],"test")
        self.assertEqual(m.execute(cap,"on",future()),"rejected")
        self.assertEqual(m.execute(cap,"test",past()),"rejected")
        self.assertEqual(m.execute(cap,"test",future()),"ok")
        self.assertEqual(m.count,1)
    def test_blocks_unsafe_config(self):
        for kind,entity in [("lock","lock.front"),("heater","climate.heater"),("fire","switch.fire"),("smoke_alarm","alarm_control_panel.fire"),("fan","switch.smoke_exhaust"),("irrigation","switch.pump"),("camera","camera.front")]:
            with self.subTest(kind=kind,entity=entity):
                with self.assertRaises(Refused):HomeAssistant("http://localhost:8123","fake",[conf(kind,entity,"unsafe")],hardware_enabled=True)
        with self.assertRaises(Refused):HomeAssistant("http://localhost:8123","fake",[conf()])
        for url in ["http://192.168.1.2:8123","https://example.com","https://user:pass@localhost","http://localhost:8123/api"]:
            with self.assertRaises(Refused):local_ha_origin(url)
        self.assertEqual(local_ha_origin("http://127.0.0.1:8123"),"http://127.0.0.1:8123")
    def test_mock_ha_exact_service_and_state(self):
        calls=[];d=conf();state="off"
        def transport(url,method="GET",headers=None,body=None,timeout=5):
            nonlocal state
            calls.append((method,url,body))
            if method=="POST":state="on";return []
            return {"entity_id":"light.desk","state":state,"attributes":{}}
        a=HomeAssistant("http://localhost:8123","fake",[d],hardware_enabled=True,transport=transport)
        assert a.heartbeat()[0]["verified"]
        self.assertEqual(a.execute(d["id"],"unlock",future()),"rejected")
        self.assertEqual(a.execute(str(uuid.uuid4()),"on",future()),"rejected")
        self.assertEqual(a.execute(d["id"],"on",past()),"rejected")
        self.assertEqual(a.execute(d["id"],"on",future()),"ok")
        posts=[v for v in calls if v[0]=="POST"]
        self.assertEqual(posts,[("POST","http://localhost:8123/api/services/light/turn_on",{"entity_id":"light.desk"})])
    def test_safety_class_rejected_by_adapter(self):
        d=conf("fan","fan.test","ordinary_household_fan")
        posts=[]
        def transport(url,method="GET",headers=None,body=None,timeout=5):
            if method=="POST":posts.append(url)
            return {"entity_id":"fan.test","state":"off","attributes":{"device_class":"smoke"}}
        a=HomeAssistant("http://localhost:8123","fake",[d],hardware_enabled=True,transport=transport)
        self.assertEqual(a.heartbeat(),[])
        self.assertEqual(a.execute(d["id"],"on",future()),"device_unavailable")
        self.assertEqual(posts,[])
    def test_controller_requires_exact_fresh_authorization(self):
        cid,cap,command,lease=[str(uuid.uuid4()) for _ in range(4)]
        adapter=Simulator(cap);calls=[];mode="denied"
        def api(token,action,body):
            calls.append((action,body))
            if action=="poll":return {"command":{"id":command,"capability_id":cap,"operation":"test","lease_id":lease,"expires_at":past() if mode=="expired" else future()}}
            if action=="authorize":
                return {"authorized":mode!="denied","command_id":command,"capability_id":str(uuid.uuid4()) if mode=="mismatch" else cap,"operation":"test","expires_at":future()}
            return {"ok":True}
        c=Controller(cid,"a"*43,adapter,api)
        for scenario in ("expired","denied","mismatch"):
            mode=scenario;self.assertFalse(c.tick());self.assertEqual(adapter.count,0)
        mode="valid";self.assertTrue(c.tick());self.assertEqual(adapter.count,1)
        self.assertFalse(c.tick());self.assertEqual(adapter.count,1)
        ack=[b for a,b in calls if a=="ack"];self.assertEqual(len(ack),1);self.assertEqual(ack[0]["result"],"ok")

if __name__=="__main__":unittest.main()
