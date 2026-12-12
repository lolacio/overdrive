"""Give a returning sports car its own face. The numbered original stays as it
is; the result is a new file listed in src/sports.json and swapped in by build.mjs.
"""
from pathlib import Path
import json, gzip, struct, hashlib, sys
import numpy as np
sys.path.insert(0,str(Path(__file__).parent))
from truckparts import *

def vanta(k,front,top):
    """Grand tourer: shield grille, twin round lamps, power bulge and vents."""
    # The outline is drawn facing forward, then wrapped around the nose.
    def facing(mat,outline,lift,depth,r=.012):
        p=np.array([(-x,y) for x,y in outline],float)
        sub=Kit(k.fleet);sub.prism(mat,p,-depth,lift,r,False)
        for pts,_,f in sub.out[mat]:
            q=np.column_stack([-pts[:,2],pts[:,1],-2.372+.27*pts[:,2]**2-pts[:,0]-.10*np.maximum(0,.46-pts[:,1])+.35*np.maximum(0,pts[:,1]-.52)])
            k.mesh(mat,q,f)
    shield=lambda s:fillet([(-.36*s,.245-.02*(s-1)*5),(.36*s,.245-.02*(s-1)*5),(.47*s,.47),(.40*s,.635+.03*(s-1)*5),(-.40*s,.635+.03*(s-1)*5),(-.47*s,.47)],k,.06)
    facing('Brightwork',shield(1.06),.022,.10,.014);facing('Intakes',shield(1.0),.030,.02,.004)
    for x in np.linspace(-.40,.40,9 if k.fleet else 17):
        h=.625-.0*abs(x);low=.262+max(0,abs(x)-.35)*1.5
        facing('Brightwork',[(x-.0065,low),(x+.0065,low),(x+.0065,h),(x-.0065,h)],.044,.0,.003)
    facing('Brightwork',[(-.055,.43),(.055,.43),(.055,.50),(-.055,.50)],.052,.0,.01)
    for s in (-1,1):
        for x,y,r in ((.60,.615,.062),(.745,.645,.056)):
            z=front(s*x,y)
            if z is not None:lamp(k,s*x,y,z+.006,r,.07)
    # Raised spine and vents follow the bonnet.
    rows=[]
    for z in np.linspace(-2.0,-1.02,6 if k.fleet else 16):
        w=.16+.10*(z+2.0);e=min(1,(z+2.0)/.16,(-1.02-z)/.05+.25)
        rows.append([[x*w,(top(x*w,z) or .8)+.030*e*(1-abs(x)**4)+.001,z] for x in np.linspace(1,-1,5 if k.fleet else 11)])
    k.grid('Paint',rows)
    for s in (-1,1):
        for j in range(4):
            z=-1.62+j*.105;c=[(s*.36,z),(s*.52,z+.03),(s*.52,z+.065),(s*.36,z+.035)]
            c=[[x,(top(x,q) or .8)+.004,q] for x,q in c]
            k.quad('Intakes',c if s<0 else c[::-1])

CARS={2:('vanta',vanta)}
out={}
for index,(name,design) in CARS.items():
    for fleet in (False,True):
        data=gzip.decompress(next(Path('cars').glob(f'{index+(36 if fleet else 0)}-*.bin')).read_bytes())
        end=20+struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:end]);blob=bytearray(data[end+8:])
        nodes=doc['nodes'];body=nodes[1]['children']
        prim=lambda mat:doc['meshes'][next(nodes[n]['mesh'] for n in body if nodes[n]['name']==mat)]['primitives'][0]
        def read(idx,kind='<f4',size=3):
            a=doc['accessors'][idx];v=doc['bufferViews'][a['bufferView']]
            return np.frombuffer(bytes(blob),kind,a['count']*(size if kind=='<f4' else 1),v.get('byteOffset',0)).reshape(-1,3).copy()
        def write(idx,arr,kind):
            a=doc['accessors'][idx];blob.extend(bytes(-len(blob)%4));raw=arr.astype(kind).tobytes()
            doc['bufferViews'][a['bufferView']].update(byteOffset=len(blob),byteLength=len(raw));blob.extend(raw)
            a['count']=arr.size if kind=='<u2' else len(arr)
            if 'min' in a:a.update(min=arr.min(0).tolist() if kind=='<f4' else [int(arr.min())],max=arr.max(0).tolist() if kind=='<f4' else [int(arr.max())])
        skin=[]
        for mat in ('Paint','Intakes'):
            p=prim(mat);v=read(p['attributes']['POSITION']);skin.append(v[read(p['indices'],'<u2').astype(int)])
        paint,skin=skin[0],np.vstack(skin)
        def surface(tris,axis,pick):
            uv=[q for q in range(3) if q!=axis]
            def at(a,b):
                t=tris;p=t[:,:,uv]-np.array([a,b]);c=lambda i,j:p[:,i,0]*p[:,j,1]-p[:,i,1]*p[:,j,0]
                w=np.column_stack([c(1,2),c(2,0),c(0,1)]);s=w.sum(1)
                ok=(abs(s)>1e-10)&((w>=-1e-9).all(1)|(w<=1e-9).all(1))
                return pick((w[ok]/s[ok,None]*t[ok][:,:,axis]).sum(1)) if ok.any() else None
            return at
        k=Kit(fleet)
        design(k,surface(skin,2,np.min),surface(paint[paint[:,:,2].max(1)<-.8],1,np.max))
        for mat in ('Crystal','LED','Reflector'):
            if not any(nodes[n]['name']==mat for n in body):continue
            p=prim(mat);v=read(p['attributes']['POSITION']);f=read(p['indices'],'<u2').astype(int)
            keep=v[f][:,:,2].max(1)>-1.6
            write(p['indices'],f[keep] if keep.any() else f[:1]*0,'<u2')
        for mat,group in k.out.items():
            p=prim(mat);v=read(p['attributes']['POSITION']);n=read(p['attributes']['NORMAL']);f=read(p['indices'],'<u2').astype(int)
            for a,b,c in group:f=np.vstack([f,c+len(v)]);v=np.vstack([v,a]);n=np.vstack([n,b])
            assert len(v)<65536
            write(p['attributes']['POSITION'],v.astype('<f4'),'<f4');write(p['attributes']['NORMAL'],n.astype('<f4'),'<f4');write(p['indices'],f,'<u2')
        # Repack, so replaced arrays do not stay in the download.
        packed=bytearray()
        for v in doc['bufferViews']:
            packed.extend(bytes(-len(packed)%4));raw=blob[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']];v['byteOffset']=len(packed);packed.extend(raw)
        packed.extend(bytes(-len(packed)%4));doc['buffers'][0]['byteLength']=len(packed)
        meta=json.dumps(doc,separators=(',',':')).encode();meta+=b' '*(-len(meta)%4)
        glb=struct.pack('<4sIIII',b'glTF',2,len(meta)+len(packed)+28,len(meta),0x4e4f534a)+meta+struct.pack('<I4s',len(packed),b'BIN\0')+packed
        z=gzip.compress(glb,compresslevel=6,mtime=0);stem='cars/'+name+('-grid-' if fleet else '-face-')
        for old in Path('cars').glob(stem[5:]+'*.bin'):old.unlink()
        path=stem+hashlib.sha256(z).hexdigest()[:14]+'.bin';Path(path).write_bytes(z)
        out[str(index+(36 if fleet else 0))]=path;print(path,len(z))
Path('src/sports.json').write_text(json.dumps(out,indent=2)+'\n')
