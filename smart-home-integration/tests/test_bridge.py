"""Offline bridge tests: no socket/API calls, no credentials, no equipment."""
import datetime as dt
import unittest
import uuid
from bridge import Simulator, HomeAssistant, Controller, Refused, local_ha_origin, TestDeployment, backend

def future():
    return (dt.datetime.now(dt.timezone.utc)+dt.timedelta(seconds=10)).isoformat()
def past():
    return (dt.datetime.now(dt.timezone.utc)-dt.timedelta(seconds=1)).isoformat()
def conf(kind="light",entity="light.desk",purpose="ordinary_household_light"):
    return {"id":str(uuid.uuid4()),"binding_id":str(uuid.uuid4()),"kind":kind,"entity_id":entity,"label":"Desk device","room":"Office","floor":"1","purpose":purpose,"verified_by_owner":True}
class OfflineTests(unittest.TestCase):
    def test_simulator(self):
        cap=str(uuid.uuid4());m=Simulator(cap)
        self.assertEqual(m.heartbeat()[0]["kind"],"test")
        self.assertEqual(m.execute(cap,"on",m.binding(cap),future()),"rejected")
        self.assertEqual(m.execute(cap,"test",m.binding(cap),past()),"rejected")
        self.assertEqual(m.execute(cap,"test",m.binding(cap),future()),"ok")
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
        self.assertEqual(a.execute(d["id"],"unlock",a.binding(d["id"]),future()),"rejected")
        self.assertEqual(a.execute(str(uuid.uuid4()),"on","0"*64,future()),"rejected")
        self.assertEqual(a.execute(d["id"],"on",a.binding(d["id"]),past()),"rejected")
        self.assertEqual(a.execute(d["id"],"on",a.binding(d["id"]),future()),"ok")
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
        self.assertEqual(a.execute(d["id"],"on",a.binding(d["id"]),future()),"device_unavailable")
        self.assertEqual(posts,[])
    def test_controller_requires_exact_fresh_authorization(self):
        cid,cap,command,lease=[str(uuid.uuid4()) for _ in range(4)]
        adapter=Simulator(cap);calls=[];mode="denied"
        def api(token,action,body):
            calls.append((action,body))
            if action=="poll":return {"command":{"id":command,"capability_id":cap,"operation":"test","binding_hash":("0"*64 if mode=="remap" else adapter.binding(cap)),"lease_id":lease,"expires_at":past() if mode=="expired" else future()}}
            if action=="authorize":
                return {"authorized":mode!="denied","command_id":command,"capability_id":str(uuid.uuid4()) if mode=="mismatch" else cap,"operation":"test","binding_hash":("0"*64 if mode=="binding_mismatch" else adapter.binding(cap)),"expires_at":future()}
            return {"ok":True}
        c=Controller(cid,"a"*43,adapter,api)
        for scenario in ("expired","denied","mismatch","remap","binding_mismatch"):
            mode=scenario;self.assertFalse(c.tick());self.assertEqual(adapter.count,0)
        mode="valid";self.assertTrue(c.tick());self.assertEqual(adapter.count,1)
        self.assertFalse(c.tick());self.assertEqual(adapter.count,1)
        ack=[b for a,b in calls if a=="ack"];self.assertEqual(len(ack),1);self.assertEqual(ack[0]["result"],"ok")

    def test_test_endpoint_is_explicit_and_production_forbidden(self):
        key="sb_publishable_"+"a"*30
        with self.assertRaises(Refused):TestDeployment("production","https://abcdefghijklmnopqrst.supabase.co",key)
        with self.assertRaises(Refused):TestDeployment("test","https://dodueoapkduhgwtuanrq.supabase.co",key)
        with self.assertRaises(Refused):TestDeployment("test","http://abcdefghijklmnopqrst.supabase.co",key)
        deployment=TestDeployment("test","https://abcdefghijklmnopqrst.supabase.co",key)
        calls=[]
        def fake(url,headers=None,body=None):
            calls.append((url,headers,body));return {"ok":True}
        with self.assertRaises(Refused):backend("a"*43,"poll",{},transport=fake)
        self.assertEqual(backend("a"*43,"poll",{},transport=fake,deployment=deployment),{"ok":True})
        self.assertEqual(calls[0][0],"https://abcdefghijklmnopqrst.supabase.co/functions/v1/sl-smart-home-v1")
    def test_binding_remap_blocks_stale_command_and_real_default(self):
        d=conf();changed={**d,"entity_id":"light.other_desk"}
        def mock(url,method="GET",headers=None,body=None,timeout=5):return {"entity_id":"light.desk","state":"off","attributes":{}}
        a=HomeAssistant("http://localhost:8123","fake",[d],hardware_enabled=True,transport=mock)
        b=HomeAssistant("http://localhost:8123","fake",[changed],hardware_enabled=True,transport=mock)
        self.assertNotEqual(a.binding(d["id"]),b.binding(d["id"]))
        self.assertEqual(b.execute(d["id"],"on",a.binding(d["id"]),future()),"rejected")
        with self.assertRaises(Refused):HomeAssistant("http://localhost:8123","fake",[d],hardware_enabled=True)

if __name__=="__main__":unittest.main()
