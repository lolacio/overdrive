"""Build new starter bodies and lightweight grid models from shared platforms.
The original numbered assets are read-only. Requires Python 3 and numpy.
Run without arguments to build cars that have no model yet, or name the cars
to rebuild. Other finished models keep their bytes and their download.
"""
from pathlib import Path
import json, gzip, struct, hashlib, sys
import numpy as np
sys.path.insert(0,str(Path(__file__).parent))
from rally import dress
import trucks

def fitRally(car,doc,blob,nodes,body,parts,colors,spec,attach,primitive,array,bounds):
    """Add the rally parts, then raise the body over taller tyres."""
    names={nodes[n].get('name') for n in body}
    for mat,(verts,norms,tris) in parts.items():
        # The light traffic model has no separate finish for every small part.
        if mat not in names and mat not in colors:mat='Trim'
        if mat not in names:
            doc['materials'].append(dict(name=mat,doubleSided=True,pbrMetallicRoughness=dict(
                baseColorFactor=[*colors[mat],1],metallicFactor=.08,roughnessFactor=.34)))
            ids=[]
            for kind,comp in (('VEC3',5126),('VEC3',5126),('SCALAR',5123)):
                doc['bufferViews'].append(dict(buffer=0,byteOffset=0,byteLength=0))
                ids.append(len(doc['accessors']))
                doc['accessors'].append(dict(bufferView=len(doc['bufferViews'])-1,componentType=comp,count=0,type=kind,
                    **({'min':[0,0,0],'max':[0,0,0]} if kind=='VEC3' else {})))
            doc['meshes'].append(dict(primitives=[dict(attributes=dict(POSITION=ids[0],NORMAL=ids[1]),indices=ids[2],material=len(doc['materials'])-1)]))
            nodes.append(dict(name=mat,mesh=len(doc['meshes'])-1))
            body.append(len(nodes)-1);names.add(mat)
        attach(primitive(mat),verts,norms,tris)
    for mat in doc['materials']:
        if mat['name']=='Alloy':mat['pbrMetallicRoughness'].update(baseColorFactor=[*spec['rim'],1],metallicFactor=.35,roughnessFactor=.33)
    lifted={nodes[n]['mesh'] for n in body if 'matrix' not in nodes[n]}
    used={n['mesh'] for n in nodes if 'mesh' in n}
    calipers={nodes[n]['mesh'] for n in body if 'matrix' in nodes[n]}
    for m in used:
        idx=doc['meshes'][m]['primitives'][0]['attributes']['POSITION']
        pts=array(idx)
        if m in lifted:pts+=np.array([0,car['lift'],0],'<f4')
        elif m not in calipers:pts*=np.array([1.04,car['tyre'],car['tyre']],'<f4')
        bounds(idx,pts)
        del pts
    for n in nodes:
        if (n.get('name') or '').startswith('Wheel_'):
            n['matrix'][12]+=np.sign(n['matrix'][12])*spec['flare']*.75
            n['matrix'][13]*=car['tyre']
        elif nodes.index(n) in body and 'matrix' in n:
            n['matrix'][12]+=np.sign(n['matrix'][12])*spec['flare']*.75
            n['matrix'][13]*=car['tyre']

def save(car,fleet,glb):
    packed=gzip.compress(glb,compresslevel=6,mtime=0)
    path='cars/'+key(car)+('-grid-' if fleet else '-')+hashlib.sha256(packed).hexdigest()[:14]+'.bin'
    Path(path).write_bytes(packed)
    return path

def make(car, fleet):
    if 'size' in car:return save(car,fleet,trucks.build(car,fleet))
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
    rally = 'terrain' in car
    tyres = next(i for i,n in enumerate(doc['meshes']) if any(
        x.get('mesh')==i and x.get('name')=='Rubber' for x in nodes) and not any(nodes[b].get('mesh')==i for b in body))
    if not rally:by_name['Alloy']['baseColorFactor'] = dict(silver=[.52,.54,.6,1],black=[.05,.06,.085,1],bronze=[.41,.225,.085,1])[car['rim']]
    by_name['Smoke']['baseColorFactor'] = [.013,.029,.046,.42 if car.get('rim')=='black' else .32]
    if 'Leather' in by_name:
        by_name['Leather']['baseColorFactor'] = [.057,.062,.078,1] if car.get('rim')!='bronze' else [.205,.085,.029,1]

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
    pattern=car.get('livery')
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
    for y,thick in line.get(pattern,[]):
        rows=[]
        for z in np.linspace(-axle+.52,axle-.52,step):
            slope=max(0,z-.35)*(.28 if pattern in ('rally','blade','sill') else 0)
            yy=[(y+v+slope)*size for v in (0,thick)]
            xx=[side(t,z*size) for t in yy]
            if None not in xx:rows.append([[x,t,z*size] for x,t in zip(xx,yy)])
        if len(rows)>1:
            ribbon(rows)
            ribbon(np.array(rows)*[-1,1,1])
    if rally:
        radius = doc['accessors'][doc['meshes'][tyres]['primitives'][0]['attributes']['POSITION']]['max'][1]
        parts,colors,spec=dress(car,fleet,side,projection(1),length,width,axle*size,radius)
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
    def attach(pr,verts,norms,tris):
        start=doc['accessors'][pr['attributes']['POSITION']]['count']
        assert start+len(verts)<65536
        extend(pr['attributes']['POSITION'],verts,'<f4')
        extend(pr['attributes']['NORMAL'],norms,'<f4')
        extend(pr['indices'],np.array(tris).ravel()+start,'<u2')
    if newverts:attach(trim,newverts,newnorms,newfaces)
    if rally:
        fitRally(car,doc,blob,nodes,body,parts,colors,spec,attach,primitive,array,bounds)
    blob.extend(bytes(-len(blob)%4))
    doc['buffers'][0]['byteLength']=len(blob)
    meta=json.dumps(doc,separators=(',',':')).encode()
    meta+=b' '*(-len(meta)%4)
    glb=struct.pack('<4sIIII',b'glTF',2,len(meta)+len(blob)+28,len(meta),0x4e4f534a)+meta+struct.pack('<I4s',len(blob),b'BIN\0')+blob
    return save(car,fleet,glb)

def key(car):
    words=car['name'].split()
    # Rally versions share a first name with their road car.
    return words[0].lower()+('-4x4' if 'size' in car else '-rally' if 'terrain' in car else '')

if __name__=='__main__':
    cars=[c for name in ('starters','offroad') for c in json.loads(Path(f'src/{name}.json').read_text())]
    old=json.loads(Path('src/models.json').read_text())
    for fleet in (0,1):
        old[fleet]+=[None]*(len(cars)-len(old[fleet]))
        for i,car in enumerate(cars):
            if old[fleet][i] is None or car['name'] in sys.argv[1:]:
                if old[fleet][i] and 'terrain' in car:Path(old[fleet][i]).unlink(missing_ok=True)
                old[fleet][i]=make(car,bool(fleet))
                print(old[fleet][i],Path(old[fleet][i]).stat().st_size)
    Path('src/models.json').write_text(json.dumps(old,indent=2)+'\n')
