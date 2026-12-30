import hashlib,json,pathlib,zipfile,io
root=pathlib.Path('../beauty-apk-download/v1.0.0')
m=json.loads((root/'manifest.json').read_text())
assert m['sha256']=='7b7cec1e788a6b06429cc9a702a5e272d74515dce7273dda386b05f4adabf280'
data=bytearray()
for p in m['parts']:
    assert p['name'].startswith('part-') and p['name'].endswith('.bin') and '/' not in p['name']
    b=(root/p['name']).read_bytes()
    assert len(b)==p['size'] and hashlib.sha256(b).hexdigest()==p['sha256']
    data.extend(b)
assert len(data)==71449485 and hashlib.sha256(data).hexdigest()==m['sha256']
with zipfile.ZipFile(io.BytesIO(data)) as z:
    for item in z.infolist():
        if item.filename.startswith('assets/www/') and not item.is_dir():
            p=pathlib.Path(item.filename.removeprefix('assets/'))
            assert '..' not in p.parts
            p.parent.mkdir(parents=True,exist_ok=True)
            p.write_bytes(z.read(item))
    pathlib.Path('icon.png').write_bytes(z.read('res/drawable/beauty_icon.png'))
assert len(list(pathlib.Path('www').rglob('*.*')))>250
print('Verified signed APK SHA-256; extracted public offline library and official logo.')
