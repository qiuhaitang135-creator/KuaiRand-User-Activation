import subprocess, concurrent.futures, time, os, hashlib, tarfile, shutil
from pathlib import Path
os.chdir(Path(__file__).resolve().parent.parent)
p=Path('raw')
p.mkdir(exist_ok=True)
size=1135436720
block=12*1024*1024
def fetch(i):
    f=p/f'b{i:03}'
    a=i*block
    b=min(size,a+block)-1
    for j in range(6):
        if f.exists() and f.stat().st_size==b-a+1:return f
        r=subprocess.run(['curl','-fsSL','--max-time','360','-r',f'{a}-{b}','-o',str(f),'https://zenodo.org/api/records/10439422/files/KuaiRand-1K.tar.gz/content'])
        if not r.returncode and f.stat().st_size==b-a+1:
            print(i,flush=True)
            return f
        time.sleep(3+j*5)
    raise ValueError(i)
archive=p/'KuaiRand-1K.tar.gz'
if not archive.exists() or archive.stat().st_size!=size:
    with concurrent.futures.ThreadPoolExecutor(5) as pool, archive.open('wb') as out:
        for f in pool.map(fetch,range((size+block-1)//block)):
            with f.open('rb') as src: shutil.copyfileobj(src,out)
h=hashlib.md5()
with archive.open('rb') as f:
    for chunk in iter(lambda:f.read(2**20),b''):h.update(chunk)
assert h.hexdigest()=='6b0b9c8222d67fcd4c676218edca3f1f'
with tarfile.open(archive,'r|gz') as tar:
    for item in tar:
        if item.isfile() and Path(item.name).name.startswith('log_standard_'):
            with (p/Path(item.name).name).open('wb') as f:shutil.copyfileobj(tar.extractfile(item),f)
            print(item.name,flush=True)
