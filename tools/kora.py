"""Rebuild the full-detail Kora S1 from the original compressed glTF.
Run from the project root with Python 3, numpy, scipy and Pillow.
Dimensions below are millimetres, +Z is the rear. Parts are batched by
original material to preserve the game's wheel, brake and impact bindings.
"""
import copy, gzip, hashlib, io, json, struct
from pathlib import Path
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from PIL import Image, ImageDraw

source = Path('cars/0-cbf54c7ed0d4ca.bin')
b = gzip.decompress(source.read_bytes())
end = 20 + struct.unpack_from('<I', b, 12)[0]
d = json.loads(b[20:end])
v = b[end+8:]
def arr(id):
 a=d['accessors'][id];w=d['bufferViews'][a['bufferView']];return np.frombuffer(v,{5126:'f',5123:'H',5125:'I'}[a['componentType']],offset=w.get('byteOffset',0)+a.get('byteOffset',0),count=a['count']*{'SCALAR':1,'VEC3':3,'VEC2':2}[a['type']]).reshape(a['count'],-1)
prim=[m['primitives'][0] for m in d['meshes']]
P=[arr(m['attributes']['POSITION']) for m in prim]
F=[arr(m["indices"]).reshape(-1,3) for m in prim]
def groups(i):
 a=P[i];f=F[i]
 _,rev=np.unique(a.round(5),axis=0,return_inverse=True)
 rev=rev.ravel()
 ed=rev[f[:,[0,1,2,0]]]
 _,l=connected_components(coo_matrix((np.ones(len(f)*3),(ed[:,:3].flatten(),ed[:,1:].flatten())),shape=(rev.max()+1,)*2),directed=False)
 return l[rev]

# Reuse the shell, cabin, glass, headlamps, discs, hubs and moving parts.
# Replace the rear lighting, diffuser, lettering, tire and spoke detailing.
N=[arr(m['attributes']['NORMAL']) for m in prim]
parts=[[] for _ in prim]
def append(i,pos,norm,faces):
    parts[i].append((pos,norm,faces))
def subset(i,mask,target=None):
    faces=F[i][mask[F[i][:,0]]]
    if len(faces):
        idx,inv=np.unique(faces,return_inverse=True)
        append(i if target is None else target,P[i][idx],N[i][idx],inv.reshape(-1,3))
def remove(i,test):
    lab=groups(i)
    mask=np.ones(len(lab),bool)
    for j in np.unique(lab):
        pts=P[i][lab==j]
        if test(*pts.mean(0),len(pts)):
            mask[lab==j]=False
    subset(i,mask)
for i in range(len(prim)):
    if i==0:
        roof=np.isin(groups(0),[14])
        subset(i,~roof)
        subset(i,roof,2)
    elif i==1: remove(i,lambda x,y,z,n: z>1.9 and n in [216,118])
    elif i==3: remove(i,lambda x,y,z,n: z>1.9 and n==24)
    elif i==6: remove(i,lambda x,y,z,n: z>1.9)
    elif i==13: continue
    elif i==14: remove(i,lambda x,y,z,n: n!=84)
    elif i==21: remove(i,lambda x,y,z,n:n==30)
    elif i==24: remove(i,lambda x,y,z,n:n==20)
    else: append(i,P[i],N[i],F[i])

def unit(a):
    return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-12)
def surface(i,rows):
    """Grid with shared vertices and smooth normals along both axes."""
    a=np.array(rows,dtype=float)
    h,w,_=a.shape
    normals=unit(np.cross(np.gradient(a,axis=1),np.gradient(a,axis=0)))
    k=np.arange(h*w).reshape(h,w)[:-1,:-1].reshape(-1,1)
    f=(k+np.array([0,1,w,1,w+1,w])).reshape(-1,3)
    append(i,a.reshape(-1,3)/1000,normals.reshape(-1,3),f)
def strip(i,path1,path2):
    surface(i,[path1,path2])
def solid(i,front,offset):
    a=np.array(front)
    b=a+offset
    for k in range(len(a)):
        strip(i,[a[k-1],a[k]],[b[k-1],b[k]])
    strip(i,[a[0],a[1]],[a[3],a[2]])
    strip(i,[b[0],b[1]],[b[3],b[2]])
def swept(i,sections):
    a=np.array(sections)
    for k in range(a.shape[1]):
        strip(i,a[:,k-1],a[:,k])
    for q in a[[0,-1]]:
        strip(i,q[[0,1]],q[[3,2]])

# Bespoke lettering. Its 3D strokes remain sharp in the garage at any resolution.
letters={
    'K':['0008','0458','2350'],
    'R':['00084857544505','2450'],'A':['000718485750','0353'],
    'S':['58180705144453514000'],'1':['172820','1040'],
    'D':['00083857513000'],'-':['0444'],'0':['104051574818070110']
}
letters['O']=letters['0']
def text(i,label,center,y,height,advance,width,project,slant=0):
    for j,letter in enumerate(label):
        x=center+(j-(len(label)-1)*.5)*advance
        for path in letters[letter]:
            pts=np.array([(int(a)-2.5+slant*(int(b)-4),int(b)-4)
                          for a,b in zip(path[::2],path[1::2])])*height/8+[x,y]
            for a,b in zip(pts,pts[1:]):
                delta=unit(b-a)
                off=width*.5*np.array([-delta[1],delta[0]])
                start,end=a-delta*width*.22,b+delta*width*.22
                strip(i,[project(*(start-off)),project(*(end-off))],
                      [project(*(start+off)),project(*(end+off))])

# Compound-curved smoked rear glass, inset red light guides and segmented
# stop lamps. The Stop material is controlled by the live brake input.
def tail(x,y,lift=0):
    t=abs(x)/810
    return [x,y,2187-144*t**2.85-16*t*t-.115*(y-718)+lift]
def band(mat,x0,x1,lo,hi,depth,n=24):
    xs=np.linspace(x0,x1,n+1)
    strip(mat,*[[tail(x,f(x),depth) for x in xs] for f in (lo,hi)])
def low(x):return 657+42*(abs(x)/810)**2
def high(x):return 797+10*(abs(x)/810)**3
for sign in [-1,1]:
    def panel(x,y,z=0):return tail(sign*x,y,z)
    xs=np.linspace(0,806,42)
    for mat,curve,dy in [(2,low,13),(2,high,-14)]:
        surface(mat,[[panel(x,curve(x)+a*dy,z) for x in xs]
                     for a,z in [(0,-64),(0,-9),(.22,-3),(.55,0),(1,1)]])
    band(9,0,sign*806,lambda x:low(x)+7,lambda x:high(x)-7,0,41)
    strip(2,[panel(806,low(806),-64),panel(806,high(806),-64)],
            [panel(806,low(806),0),panel(806,high(806),0)])
    # Ruby surround, a continuous upper light pipe and three swept blades.
    band(14,sign*223,sign*791,lambda x:low(x)+16,lambda x:high(x)-13,3)
    band(9,sign*235,sign*776,lambda x:low(x)+23,lambda x:high(x)-27,5)
    band(13,sign*193,sign*789,lambda x:high(x)-31,lambda x:high(x)-16,9)
    band(13,sign*396,sign*751,lambda x:low(x)+17,lambda x:low(x)+27,9)
    strip(13,[panel(751,low(751)+17,9),panel(789,high(789)-16,9)],
          [panel(741,low(741)+24,9),panel(778,high(778)-26,9)])
    for x in [429,524,619]:
        for j in range(3):
            q=x+j*14
            strip(13,[panel(q,low(q)+31,9),panel(q+35,high(q)-36,9)],
                  [panel(q+11,low(q)+31,9),panel(q+46,high(q)-36,9)])
    for x in range(254,365,18):
        strip(6,[panel(x,698,8),panel(x+3,708,8)],
              [panel(x+12,698,8),panel(x+15,708,8)])
text(6,'KORA',0,729,43,75,6,lambda x,y:tail(x,y,6))
text(6,'S1',384,575,46,40,7,lambda x,y:[x,y,2157-(x-384)*.22],.20)
text(6,'OD-001',0,516,64,55,9,lambda x,y:[x,y,2202-.00008*x*x],.1)
for x in (-203,203):
    for y in (478,553):
        strip(6,[[x-4,y-3,2200],[x+4,y-3,2200]],[[x-4,y+3,2200],[x+4,y+3,2200]])

# Tapered carbon deck lip and brake strip under the rear window.
swept(2,[[[x,935+21*t,1990-58*t],[x,976+19*t,2153-97*t],
          [x,1006+19*t,2162-97*t],[x,979+21*t,2022-64*t]]
         for x in np.linspace(-726,726,53) for t in [(x/726)**2]])
for j in range(-9,10):
    x=j*16
    strip(13,[[x-6,990,1639],[x+6,990,1639]],[[x-6,999,1627],[x+6,999,1627]])

# Rear valance, inset lower grille and polished double-wall exhaust tips.
def valance(x,y,dz):return [x,y,2173-89*(x/712)**2+dz]
for mat,lo,hi,z in [(2,144,319,0),(1,194,300,4),(3,142,156,27)]:
    xs=np.linspace(-685,685,49)
    strip(mat,*[[valance(x*(1-.09*(y-144)/175),y,z) for x in xs] for y in (lo,hi)])
for j in range(4):
    xs=np.linspace(-480,480,37)
    strip(3,*[[valance(x,205+23*j+y,10) for x in xs] for y in (0,4)])
for x in [-445,-265,-97,97,265,445]:
    solid(2,[valance(x,116,49),valance(x,258,17),valance(x,258,-52),valance(x,112,-59)],[12,0,0])
for sign in [-1,1]:
    def pipe(mat,section):
        surface(mat,[[[sign*597+r*np.cos(a),226+r*.87*np.sin(a),z]
                     for a in np.linspace(0,2*np.pi,41)] for r,z in section])
    pipe(2,[(82,2035),(82,2177),(80,2184)])
    pipe(6,[(76,2145),(76,2202),(73,2206),(66,2206),(64,2202)])
    pipe(1,[(65,2203),(65,2140),(1,2140)])
    pipe(1,[(66,2186),(1,2186)])
    # Side skirts with a narrow, machined top edge.
    swept(2,[[[sign*780,128,z],[sign*(887+16*t),119,z],
               [sign*(886+16*t),149+36*t,z],[sign*763,167,z]]
             for z in np.linspace(-916,916,26) for t in [max(0,(z-456)/460)**2]])
    xs=np.linspace(-883,835,25)
    strip(3,*[[[sign*(888+16*t),y+36*t,z] for z in xs for t in [max(0,(z-456)/460)**2]]
                 for y in (139,144)])
    # Dark wheel liners close the visible gaps without changing wheel travel.
    for center in (-1290,1290):
        angles=np.linspace(-.20,np.pi+.20,41)
        surface(1,[[[sign*x,322+r*np.sin(t),center+r*np.cos(t)] for t in angles]
                   for x,r in [(612,354),(825,356),(899,350)]])
        surface(1,[[[sign*612,322+r*np.sin(t),center+r*np.cos(t)] for t in angles]
                   for r in (2,360)])

# Project details onto the actual triangles, avoiding floating badges and fins.
def projector(mesh,component,axis,direction):
    f=F[mesh]
    pts=1000.*P[mesh][f[groups(mesh)[f[:,0]]==component]].astype(float)
    xy=np.delete(pts,axis,axis=2)
    mat=(xy[:,1:]-xy[:,:1]).transpose(0,2,1)
    valid=abs(np.linalg.det(mat))>1e-6
    inv=np.linalg.inv(mat[valid])
    origin=xy[valid,0]
    depths=pts[valid,:,axis]
    def depth(x,y):
        uv=np.einsum('ijk,ik->ij',inv,[x,y]-origin)
        bary=np.column_stack([1-uv.sum(1),uv])
        fits=bary.min(1)>-1e-6
        if not fits.any():fits[np.argmax(bary.min(1))]=True
        return direction*np.max(direction*(depths[fits]*bary[fits]).sum(1))
    return depth

vent=projector(2,22,2,-1)
hood=projector(0,3,1,1)
side=projector(0,3,0,1)
lamp=projector(9,5,2,-1)
# Twin flush heat extractors with recessed horizontal vanes. Follow the hood
# crease so the painted surface can catch light at each edge.
for sign in (-1,1):
    def bonnet(x,z,rise):
        return [sign*x,hood(x,z)+rise,z]
    def hoodRow(t,rise,inset):
        center=247+63*t
        width=42+13*t-inset
        return [bonnet(center+s*width,-1695+t*339,rise) for s in np.linspace(-1,1,6)]
    for mat,rise,inset,t0 in [(3,3,0,0),(1,5,4,.015)]:
        surface(mat,[hoodRow(t,rise,inset) for t in np.linspace(t0,1-t0,17)])
    for t in np.linspace(.1,.92,6):
        strip(2,hoodRow(t-.052,7,7),hoodRow(t,13,7))
        strip(3,hoodRow(t,13,7),hoodRow(t+.015,12,7))
    for j,(x0,x1,y) in enumerate([(653,687,293),(643,693,337),(630,702,381),(606,721,425)]):
        surface(3,[[[sign*x,y+t,vent(x,y+t)-z] for x in np.linspace(x0,x1,6)]
                   for t,z in [(0,2),(6,9),(10,8)]])
    # Front signature repeats the rear lamp's three angled blades.
    for j in range(3):
        x0=428+j*24
        y0=573+j*7
        strip(10,*[[[sign*x,y,lamp(x,y)-6] for x,y in
                   [(x0+dx,y0),(x0+dx+17,y0+29)]] for dx in (0,8)])
    # Discreet sill graphics below the stamp line.
    def door(z,y,offset=3):
        return [sign*(side(y,z)+offset),y,z]
    for j in range(3):
        z=-752+j*55
        strip(2,*[[door(z+a,271),door(z+55+a,349)] for a in (0,34)])
    strip(2,*[[door(z,y) for z in np.linspace(-568,490,36)] for y in (271,281)])
    strip(3,*[[door(z,y) for z in np.linspace(-561,400,36)] for y in (290,294)])
    # Small brushed metal trim around the splitter.
    swept(2,[[[sign*x,110,z],[sign*(x+4),104,z-20],
              [sign*(x+4),123,z-20],[sign*x,139,z]]
             for x,z in [(0,-2153),(390,-2130),(551,-2088),(716,-1992),(793,-1871),(840,-1693)]])
# Recessed fuel door, right rear quarter.
angles=np.linspace(0,2*np.pi,49)
surface(2,[[[side(y,z)+3,y,z] for a in angles for y,z in
           [(760+r*np.sin(a),1084+r*np.cos(a))]] for r in (59,63)])

# Forged split-spoke wheels. All four corners instance the same wheel meshes.
def wheel(r,z,a,x):
    return [x,r*np.cos(a)-z*np.sin(a),r*np.sin(a)+z*np.cos(a)]
for angle in np.arange(5)*2*np.pi/5:
    for sign in (-1,1):
        sections=[]
        for r,w,s,x in [(40,15,10,124),(83,14,13,137),(118,13,23,142),(185,12,50,136),(218,14,60,124)]:
            sections.append([wheel(r,s*sign+dy,angle,x+dx) for dy,dx in
                             [(-w,-27),(w,-27),(w-3,0),(-w+3,0)]])
        swept(21,sections)
        strip(24,*[[q[k]+np.array([.5,0,0]) for q in sections] for k in (2,3)])
for r0,r1,x in [(222,227,123),(26,29,133)]:
    surface(24,[[wheel(r,0,a,x) for a in np.linspace(0,2*np.pi,65)] for r in (r0,r1)])
# Custom hub monogram on the rotating face.
for sign in (-1,1):
    strip(24,[[137,-12,0],[137,11,sign*17]],[[137,-4,0],[137,11,sign*10]])

# Detail map for the rubber only. Two halves cover tread and molded sidewall.
# Generate deterministic grooves, shoulders, shoulder blocks and sidewall ribs.
h,w=1024,256
y,x=np.mgrid[:h,:w]
t=x/128
r=t-1
groove=(np.abs((t-.5)*4-np.rint((t-.5)*4))<.057)&(abs(t-.5)<.35)
block=((y+abs(t-.5)*61)%16<2.3)&(abs(t-.5)>.16)
tone=1.02+.04*np.cos(y*2.5)-.64*(groove|block)
side=1.14+.065*np.cos(y*1.5)+.14*np.cos(r*35)
for ring in [.09,.14,.71,.78]:
    side+=.44*np.exp(-((r-ring)*96)**2)
img=Image.fromarray((np.where(x<128,tone,side)*106).clip(0,255).astype('uint8'))
ink=ImageDraw.Draw(img)
for k in range(0,h,512):
    # Raised sidewall type follows the tire UVs around the axle.
    for j,c in enumerate('KORA'):
        for path in letters[c]:
            ink.line([(162+int(b)*5,k+198+j*37+int(a)*5) for a,b in zip(path[::2],path[1::2])],205,5)
    for j in range(7):
        y0=k+28+12*j
        ink.polygon([(170,y0),(193,y0+6),(193,y0+12),(170,y0+6)],151)
buf=io.BytesIO()
img.convert('RGB').save(buf,format='PNG')
# Split only at the polar seam and where the tread meets the sidewall.
points,normals,faces=parts[19][0]
coords=np.arctan2(points[:,2],points[:,1])/(2*np.pi)+.5
rad=np.linalg.norm(points[:,1:],axis=1)
sidewall=points[faces,0].min(1)>.112
idx=faces.ravel()
seam=(np.ptp(coords[faces],axis=1)>.5).repeat(3)&(coords[idx]<.5)
key,rev=np.unique(np.stack([idx,sidewall.repeat(3),seam],axis=1),axis=0,return_inverse=True)
idx,sidewall,seam=key.T
u=np.where(sidewall,.51+(rad[idx]-.228)*5.96,.25+points[idx,0]*1.96)
uv=np.stack([u,coords[idx]+seam],axis=1)
parts[19]=[(points[idx],normals[idx],rev.reshape(-1,3))]
tire=copy.deepcopy(d['materials'][11])
tire['pbrMetallicRoughness'].update(baseColorFactor=[.075,.078,.088,1],baseColorTexture={'index':0})
d['materials'][11]['name']='Steering'
prim[19]['material']=len(d['materials'])
d['materials'].append(tire)
d['materials'][5]['pbrMetallicRoughness'].update(baseColorFactor=[.021,.043,.065,.40],roughnessFactor=.105)
d['materials'][7]['pbrMetallicRoughness'].update(baseColorFactor=[.27,.022,.014,1],roughnessFactor=.58)
d['materials'][8]['pbrMetallicRoughness'].update(baseColorFactor=[.121,.14,.173,1],roughnessFactor=.26)
d['materials'][9]['pbrMetallicRoughness'].update(metallicFactor=.38,roughnessFactor=.175)

def combine(group):
    pos,norm,tri=zip(*group)
    offsets=np.cumsum([0]+list(map(len,pos)))[:-1]
    return np.vstack(pos),np.vstack(norm),np.vstack([f.astype('i')+offset for offset,f in zip(offsets,tri)])
# Bake contact shading and gradients into paint, independent of the selected color.
def shading(points):
    x,y,z=points.T
    radius=np.hypot(abs(z)-1.29,y-.322)
    arch=np.exp(-((radius-.341)/.043)**2)*np.clip((abs(x)-.80)*10,0,1)
    rocker=np.clip((.44-y)/.32,0,1)
    window=np.exp(-((y-.85)/.031)**2)*np.clip(1.1-abs(z),0,1)
    underMirror=np.exp(-((z+.774)/.14)**2-((y-.85)/.14)**2)
    value=1-.39*arch-.46*rocker-.14*window-.16*underMirror
    return (value.clip(.32,1)[:,None]*np.ones((1,3))*255).round().astype('u1')

# Emit a compact, indexed GLB. All extra pieces share existing draw batches.
d['bufferViews']=[]
d['accessors']=[]
binary=bytearray()
def add(data):
    binary.extend(bytes(-len(binary)%4))
    d['bufferViews'].append(dict(buffer=0,byteOffset=len(binary),byteLength=len(data)))
    binary.extend(data)
    return len(d['bufferViews'])-1
def attribute(data,kind='VEC3',dtype='<f4'):
    a=np.asarray(data,dtype=dtype)
    view=add(a.tobytes())
    rec=dict(bufferView=view,count=len(a),type=kind,componentType={'<f4':5126,'<u2':5123,'u1':5121}[dtype])
    if dtype=='u1':rec['normalized']=True
    elif kind=='VEC3':
        rec.update(min=a.min(0).tolist(),max=a.max(0).tolist())
    d['accessors'].append(rec)
    return len(d['accessors'])-1
d['images']=[dict(bufferView=add(buf.getvalue()),mimeType='image/png')]
d['textures']=[dict(source=0)]
count=0
for i,group in enumerate(parts):
    points,normals,faces=combine(group)
    assert len(points)<65536 and faces.max()<len(points) and np.isfinite(points).all()
    assert np.min(np.linalg.norm(normals,axis=1))>.98,i
    record=dict(POSITION=attribute(points),NORMAL=attribute(normals))
    if i==0: record['COLOR_0']=attribute(shading(points),dtype='u1')
    if i==19: record['TEXCOORD_0']=attribute(uv,'VEC2')
    prim[i].update(attributes=record,indices=attribute(faces.ravel(),'SCALAR','<u2'))
    count+=len(faces)*(4 if i>=19 else 1)
binary.extend(bytes(-len(binary)%4))
d['buffers']=[dict(byteLength=len(binary))]
meta=json.dumps(d,separators=(',',':')).encode()
meta+=b' '*(-len(meta)%4)
glb=struct.pack('<4sIIII',b'glTF',2,len(meta)+len(binary)+28,len(meta),0x4e4f534a)+meta+struct.pack('<I4s',len(binary),b'BIN\0')+binary
payload=gzip.compress(glb,compresslevel=9,mtime=0)
model='cars/kora-'+hashlib.sha256(payload).hexdigest()[:14]+'.bin'
Path(model).write_bytes(payload)
Path('src/kora.json').write_text(json.dumps(dict(model=model,triangles=count),indent=2)+'\n')
print(model,count,'triangles',len(payload),'bytes')
