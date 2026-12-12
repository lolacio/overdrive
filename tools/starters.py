"""Build new starter bodies and lightweight grid models from shared platforms.
The original numbered assets are read-only. Requires Python 3 and numpy.
"""
from pathlib import Path
import json, gzip, struct, hashlib
import numpy as np

def make(car, fleet):
    source = car['base'] + (36 if fleet else 0)
    data = gzip.decompress(next(Path('cars').glob(f'{source}-*.bin')).read_bytes())
    end = 20 + struct.unpack_from('<I',data,12)[0]
    doc = json.loads(data[20:end])
    blob = bytearray(data[end+8:])
    nodes = doc['nodes']
    nodes[0]['name'] = car['name'].replace(' ','_')
    sx, roof, size = car['scale']
    axle = abs(next(n['matrix'][14] for n in nodes if n.get('name')=='Wheel_FL'))
    def array(idx):
        acc = doc['accessors'][idx]
        view = doc['bufferViews'][acc['bufferView']]
        return np.frombuffer(blob,'<f4',acc['count']*3,view.get('byteOffset',0)).reshape(-1,3)
    def bounds(idx, pts):
        doc['accessors'][idx].update(min=pts.min(0).tolist(),max=pts.max(0).tolist())
    body = nodes[1]['children']
    for n in nodes:
        if 'matrix' in n:
            n['matrix'][12:15] = [v*s for v,s in zip(n['matrix'][12:15],(sx,size,size))]
    for m,mesh in enumerate(doc['meshes']):
        pr = mesh['primitives'][0]
        attr = pr['attributes']
        pts = array(attr['POSITION'])
        normal = array(attr['NORMAL'])
        pts *= [sx,size,size]
        normal /= [sx,size,size]
        # Preserve circular wheels and all wheel centers. Change greenhouse
        # height and taper independently from the lower body.
        if any(nodes[n]['mesh']==m and 'matrix' not in nodes[n] for n in body):
            k = np.maximum(pts[:,1]-.83*size,0)
            taper = (roof-1)*.52
            normal[:,0] /= 1-taper*k
            normal[:,1] = np.where(k>0,(normal[:,1]+taper*pts[:,0]*normal[:,0])/roof,normal[:,1])
            pts[:,0] *= 1-taper*k
            pts[:,1] += k*(roof-1)
            # Shorter bumper overhangs on the small platforms.
            delta = np.maximum(abs(pts[:,2])-(axle+.415)*size,0)
            pts[:,2] -= np.sign(pts[:,2])*delta*(1-size)
            normal[:,2] /= np.where(delta>0,size,1)
        normal /= np.maximum(1e-8,np.linalg.norm(normal,axis=1,keepdims=True))
        bounds(attr['POSITION'],pts)
        bounds(attr['NORMAL'],normal)
        del pts, normal
    by_name = {mat['name']:mat['pbrMetallicRoughness'] for mat in doc['materials']}
    by_name['Alloy']['baseColorFactor'] = dict(silver=[.52,.54,.6,1],black=[.05,.06,.085,1],bronze=[.41,.225,.085,1])[car['rim']]
    by_name['Smoke']['baseColorFactor'] = [.013,.029,.046,.42 if car['rim']=='black' else .32]
    if 'Leather' in by_name:
        by_name['Leather']['baseColorFactor'] = [.057,.062,.078,1] if car['rim']!='bronze' else [.205,.085,.029,1]

    # Fit stripes and mouldings to the body, batching them into the existing
    # black trim. Evaluate each surface once here, never during gameplay.
    def primitive(name):
        return doc['meshes'][next(nodes[n]['mesh'] for n in body if nodes[n]['name']==name)]['primitives'][0]
    paint = primitive('Paint')
    a = array(paint['attributes']['POSITION'])
    length = abs(a[:,2].min())
    width = a[a[:,1]<.82*size,0].max()
    trim = primitive('Trim')
    newverts, newnorms, newfaces = [],[],[]
    def ribbon(rows):
        pts = np.array(rows)
        norm = np.cross(np.gradient(pts,axis=1),np.gradient(pts,axis=0))
        norm /= np.maximum(1e-12,np.linalg.norm(norm,axis=2,keepdims=True))
        offset=len(newverts)
        newverts.extend(pts.reshape(-1,3))
        newnorms.extend(norm.reshape(-1,3))
        for j in range(len(rows)-1):
            p=offset+2*j
            newfaces.extend([p,p+1,p+2,p+2,p+1,p+3])
    faces = paint['indices']
    count = doc['accessors'][faces]['count']
    view = doc['bufferViews'][doc['accessors'][faces]['bufferView']]
    f = np.frombuffer(blob,'<u2',count,view['byteOffset']).reshape(-1,3)
    def projection(axis):
        verts = a[f].astype(float)
        xy=np.delete(verts,axis,axis=2)
        mat=(xy[:,1:]-xy[:,:1]).transpose(0,2,1)
        valid=(abs(np.linalg.det(mat))>1e-7)&(verts[:,:,axis].mean(1)>0)
        inv=np.linalg.inv(mat[valid])
        origin=xy[valid,0]
        depths=verts[valid,:,axis]
        def project(x,y):
            uv=np.einsum('ijk,ik->ij',inv,[x,y]-origin)
            bary=np.column_stack([1-uv.sum(1),uv])
            hits=bary.min(1)>-1e-6
            if not hits.any(): return None
            return (depths[hits]*bary[hits]).sum(1).max()+.004
        return project
    pattern=car['livery']
    step=9 if fleet else 23
    hood_stripes = dict(offset=[(-.24,.064),(-.32,.012)],twin=[(-.125,.095),(.125,.095)],
        rally=[(-.29,.035),(.29,.035)],blade=[(.20,.11),(.335,.009)],
        cowl=[(0,.235)],wide=[(0,.139),(-.17,.01),(.17,.01)])
    if pattern in hood_stripes:
        top=projection(1)
        for center,half in hood_stripes[pattern]:
            rows=[]
            for z in np.linspace(-length*.89,-length*.58,step):
                xx=[(center+w)*width for w in (-half,half)]
                yy=[top(x,z) for x in xx]
                if None not in yy: rows.append([[x,y,z] for x,y in zip(xx,yy)])
            if len(rows)>1:ribbon(rows)
    side=projection(0)
    line=dict(offset=[(.32,.022)],twin=[(.31,.067)],sill=[(.30,.09),(.42,.015)],
              rally=[(.35,.045),(.42,.026)],blade=[(.30,.04)],pinstripe=[(.66,.013),(.69,.008)],
              cowl=[(.37,.02)],touring=[(.32,.072),(.41,.015)],wide=[(.35,.042)])
    for y,thick in line[pattern]:
        rows=[]
        for z in np.linspace(-axle+.52,axle-.52,step):
            slope=max(0,z-.35)*(.28 if pattern in ('rally','blade','sill') else 0)
            yy=[(y+v+slope)*size for v in (0,thick)]
            xx=[side(t,z*size) for t in yy]
            if None not in xx:rows.append([[x,t,z*size] for x,t in zip(xx,yy)])
        if len(rows)>1:
            ribbon(rows)
            ribbon(np.array(rows)*[-1,1,1])
    del a,f
    def extend(idx,data,kind):
        acc=doc['accessors'][idx]
        view=doc['bufferViews'][acc['bufferView']]
        pos=view['byteOffset']
        old=blob[pos:pos+view['byteLength']]
        blob.extend(bytes(-len(blob)%4))
        extra=np.asarray(data,dtype=kind)
        view.update(byteOffset=len(blob),byteLength=len(old)+extra.nbytes)
        blob.extend(old+extra.tobytes())
        acc['count']+=len(data)
        if 'min' in acc:
            if kind=='<f4':bounds(idx,array(idx))
            else:acc['max']=[int(extra.max())]
    start=doc['accessors'][trim['attributes']['POSITION']]['count']
    extend(trim['attributes']['POSITION'],newverts,'<f4')
    extend(trim['attributes']['NORMAL'],newnorms,'<f4')
    extend(trim['indices'],np.array(newfaces)+start,'<u2')
    blob.extend(bytes(-len(blob)%4))
    doc['buffers'][0]['byteLength']=len(blob)
    meta=json.dumps(doc,separators=(',',':')).encode()
    meta+=b' '*(-len(meta)%4)
    glb=struct.pack('<4sIIII',b'glTF',2,len(meta)+len(blob)+28,len(meta),0x4e4f534a)+meta+struct.pack('<I4s',len(blob),b'BIN\0')+blob
    packed=gzip.compress(glb,compresslevel=6,mtime=0)
    path='cars/'+car['name'].split()[0].lower()+('-grid-' if fleet else '-')+hashlib.sha256(packed).hexdigest()[:14]+'.bin'
    Path(path).write_bytes(packed)
    return path

cars=json.loads(Path('src/starters.json').read_text())
paths=[[make(car,fleet) for car in cars] for fleet in (False,True)]
Path('src/models.json').write_text(json.dumps(paths,indent=2)+'\n')
