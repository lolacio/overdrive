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

def patch(k,front,mat,low,high,x0,x1,lift=.006,n=26,m=5,tuck=.03):
    """A panel that follows the nose between two height curves, edges tucked in."""
    n,m=max(3,k.n(n)),max(2,k.n(m));xs=np.linspace(x0,x1,n);keep=None;rows=[]
    for j in range(-1,m+1):
        t=min(1,max(0,j/(m-1)));row=[]
        for i,x in enumerate(xs):
            y=low(x)+(high(x)-low(x))*t;z=front(x,y)
            if z is None:z=keep if keep is not None else -2.1
            keep=z;edge=j in (-1,m) or i in (0,n-1)
            row.append([x,y,z-lift+(tuck if edge else 0)])
        rows.append(row)
    a=np.array(rows);q=np.cross(a[2,2]-a[1,1],a[2,1]-a[1,2])
    k.grid(mat,a if q[2]<0 else a[:,::-1])
def oval(w,y,h,p=2.6):
    c=lambda x:h*max(0,1-abs(x/w)**p)**(1/p)
    return lambda x:y-c(x),lambda x:y+c(x)
def slots(k,top,x0,x1,zs,depth=.035,rake=.03):
    for s in (-1,1):
        for z in zs:
            c=[(s*x0,z),(s*x1,z+rake),(s*x1,z+rake+depth),(s*x0,z+depth)]
            c=[[x,(top(x,q) or .75)+.004,q] for x,q in c];k.quad('Intakes',c if s<0 else c[::-1])

def kite(k,front,top):
    """Drift coupe: full-width lamp band, open intercooler, canards, tow strap."""
    band=lambda x:.572+.030*abs(x)/.75,lambda x:.640+.040*abs(x)/.75
    patch(k,front,'Trim',*band,-.76,.76,.008,40)
    for s in (-1,1):
        for a,b in ((.40,.535),(.56,.70)):
            x0,x1=sorted((s*a,s*b));patch(k,front,'LED',lambda x:band[0](x)+.016,lambda x:band[1](x)-.016,x0,x1,.016,8,3,.012)
        x0,x1=sorted((s*.715,s*.75));patch(k,front,'Reflector',lambda x:band[0](x)+.016,lambda x:band[1](x)-.016,x0,x1,.016,4,3,.012)
        for y in (.30,.375):
            z=front(s*.74,y)
            if z is not None:k.prism('Graphite',fillet([(z+.02,y-.004),(z+.20,y+.032),(z+.20,y+.038),(z+.02,y+.004)],k,.003),min(s*.74,s*.835),max(s*.74,s*.835),.002,False)
        z=front(s*.615,.30)
        if z is not None:lamp(k,s*.615,.30,z-.012,.052,.06,'Trim')
    mouth=oval(.50,.325,.125,5)
    patch(k,front,'Intakes',*mouth,-.497,.497,.006,34)
    inner=oval(.455,.325,.088,6);patch(k,front,'Brightwork',*inner,-.45,.45,.011,30,3,.01)
    for y in np.linspace(.262,.388,4 if k.fleet else 8):patch(k,front,'Intakes',lambda x,y=y:y-.0045,lambda x,y=y:y+.0045,-.44,.44,.016,24,2,.008)
    z=front(-.30,.24) or -2.2
    k.tube('Crimson',[[-.30,.25,z+.02],[-.30,.235,z-.06],[-.30,.20,z-.065],[-.30,.19,z+.02]],.014,8)
    slots(k,top,.20,.36,(-1.62,-1.53,-1.44,-1.35))

def sora(k,front,top):
    """Rotary coupe: clean nose, one oval mouth, swept lenses, centre duct."""
    for s in (-1,1):
        x0,x1=sorted((s*.36,s*.79));u=lambda x:(abs(x)-.36)/.43
        low=lambda x:.545+.075*u(x);high=lambda x:.585+.125*u(x)**.8
        patch(k,front,'Crystal',low,high,x0,x1,.007,20,5)
        patch(k,front,'LED',lambda x:high(x)-.018,lambda x:high(x)-.004,x0+.012,x1-.012,.013,20,2,.01)
        for a in (.50,.62):
            c=s*a;y=(low(c)+high(c))/2-.004;h=.017;f=oval(.030,y,h,2)
            patch(k,front,'LED',lambda x:f[0](x-c),lambda x:f[1](x-c),c-.029,c+.029,.014,10,4,.01)
        a=oval(.10,.315,.034,2.2);c=s*.60
        patch(k,front,'Trim',lambda x:a[0](x-c),lambda x:a[1](x-c),c-.099,c+.099,.006,14)
        b=oval(.07,.315,.016,2.2);patch(k,front,'Reflector',lambda x:b[0](x-c),lambda x:b[1](x-c),c-.069,c+.069,.012,10,3,.01)
    m=oval(.40,.315,.098,2.4);patch(k,front,'Brightwork',lambda x:m[0](x)-.008,lambda x:m[1](x)+.008,-.399,.399,.005,36,5)
    patch(k,front,'Intakes',*oval(.39,.315,.092,2.4),-.389,.389,.012,34)
    patch(k,front,'Graphite',lambda x:.305,lambda x:.327,-.375,.375,.020,26,2,.012)
    # Centre duct on the bonnet, narrow in front.
    rows=[]
    for z in np.linspace(-1.72,-1.30,4 if k.fleet else 12):
        w=.03+.11*((z+1.72)/.42)**1.6;rows.append([[x*w,(top(x*w,z) or .75)+.004,z] for x in np.linspace(1,-1,3 if k.fleet else 7)])
    k.grid('Intakes',rows);slots(k,top,.46,.58,(-1.30,-1.23,-1.16),.026,.012)

def lenz(k,front,top):
    """Grand roadster: chrome-framed grille with one bar, stacked lamp arcs."""
    g=oval(.50,.425,.165,3.6);patch(k,front,'Brightwork',*g,-.498,.498,.008,36,6)
    g=oval(.472,.425,.142,3.6);patch(k,front,'Intakes',*g,-.47,.47,.015,34,6,.02)
    for x in np.linspace(-.40,.40,7 if k.fleet else 15):
        h=.118*(1-abs(x/.472)**3.6)**.28;patch(k,front,'Brightwork',lambda q:.425-h,lambda q:.425+h,x-.0045,x+.0045,.021,3,5,.012)
    patch(k,front,'Brightwork',lambda x:.413,lambda x:.439,-.46,.46,.030,26,3,.02)
    z=front(0,.426) or -2.35
    k.lathe('Brightwork',[(.001,.0),(.062,.0),(.062,.03),(.001,.03)],(0,.426,z-.048),'z',24);k.lathe('Trim',[(.047,-.004),(.001,-.006)],(0,.426,z-.048),'z',20)
    for s in (-1,1):
        x0,x1=sorted((s*.50,s*.86));u=lambda x:(abs(x)-.50)/.36
        low=lambda x:.615+.030*u(x);high=lambda x:.715+.055*u(x)
        patch(k,front,'Crystal',low,high,x0,x1,.008,18,5)
        for a in (.16,.60):
            patch(k,front,'LED',lambda x:low(x)+(high(x)-low(x))*a,lambda x:low(x)+(high(x)-low(x))*(a+.20),x0+.025,x1-.025,.015,16,3,.012)
        x0,x1=sorted((s*.58,s*.84));patch(k,front,'Trim',lambda x:.225,lambda x:.315,x0,x1,.007,14,4)
        patch(k,front,'Brightwork',lambda x:.262,lambda x:.276,x0+.015,x1-.015,.015,12,2,.012)
        x0,x1=sorted((s*.74,s*.86));patch(k,front,'Reflector',lambda x:.40,lambda x:.425,x0,x1,.008,6,3,.012)
        # Twin ridges run down the bonnet.
        rows=[]
        for z in np.linspace(-2.02,-1.22,5 if k.fleet else 14):
            e=min(1,(z+2.02)/.14,(-1.22-z)/.10);rows.append([[s*.27+q*.045,(top(s*.27+q*.045,z) or .8)+.020*max(0,e)*(1-q*q)+.001,z] for q in np.linspace(1,-1,3 if k.fleet else 7)])
        k.grid('Paint',rows)

def veloce(k,front,top):
    """Front-engine V12: egg-crate mouth, tall swept lamps, bonnet nostrils."""
    m=oval(.60,.357,.137,2.8);patch(k,front,'Brightwork',lambda x:m[0](x)-.010,lambda x:m[1](x)+.010,-.599,.599,.005,40,6)
    patch(k,front,'Intakes',*oval(.59,.357,.129,2.8),-.589,.589,.012,38,6)
    inside=lambda x:.123*max(0,1-abs(x/.59)**2.8)**(1/2.8)
    for y in np.linspace(.275,.440,3 if k.fleet else 5):
        w=.59*(1-min(.97,abs(y-.357)/.129)**2.8)**(1/2.8)-.02;patch(k,front,'Graphite',lambda x,y=y:y-.005,lambda x,y=y:y+.005,-w,w,.020,26,2,.012)
    for x in np.linspace(-.50,.50,7 if k.fleet else 15):
        h=inside(x)-.004;patch(k,front,'Graphite',lambda q:.357-h,lambda q:.357+h,x-.005,x+.005,.022,3,5,.012)
    for s in (-1,1):
        x0,x1=sorted((s*.52,s*.87));u=lambda x:(abs(x)-.52)/.35
        low=lambda x:.555+.075*u(x);high=lambda x:.590+.165*u(x)
        patch(k,front,'Crystal',low,high,x0,x1,.008,20,6)
        patch(k,front,'LED',low,lambda x:low(x)+.014,x0+.012,x1-.012,.015,18,2,.012)
        c0,c1=sorted((s*.80,s*.825));patch(k,front,'LED',lambda x:low(x)+.02,lambda x:high(x)-.015,c0,c1,.016,3,5,.012)
        for a in (.66,.745):
            c=s*a;y=(low(c)+high(c))/2+.004;f=oval(.026,y,.019,2)
            patch(k,front,'LED',lambda x:f[0](x-c),lambda x:f[1](x-c),c-.025,c+.025,.016,9,4,.01)
        # Nostrils at the front of the bonnet.
        rows=[]
        for z in np.linspace(-2.10,-1.86,4 if k.fleet else 9):
            t=(z+2.10)/.24;w=.10*np.sin(np.pi*min(.98,max(.04,t)))**.6;rows.append([[s*(.25+.05*t)+q*w,(top(s*(.25+.05*t)+q*w,z) or .7)+.004,z] for q in np.linspace(1,-1,3 if k.fleet else 7)])
        k.grid('Intakes',rows)
        x0,x1=sorted((s*.76,s*.88));patch(k,front,'Reflector',lambda x:.42,lambda x:.445,x0,x1,.008,6,3,.012)
    slots(k,top,.50,.68,(-1.62,-1.54,-1.46),.034,.02)

def parts(v,f):
    """Label separate pieces of a mesh."""
    _,r=np.unique(v.round(4),axis=0,return_inverse=True);label=np.arange(r.max()+1);e=r.ravel()[f]
    while True:
        new=label.copy();low=label[e].min(1)
        for i in range(3):np.minimum.at(new,e[:,i],low)
        new=new[new]
        if (new==label).all():return label[r.ravel()]
        label=new
CARS={2:('vanta',vanta),14:('kite',kite),15:('sora',sora),23:('lenz',lenz),30:('veloce',veloce)}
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
        # Clear the shared nose trim and lamps. The shell and the chin stay.
        if index!=2:
            for n in body:
                if 'matrix' in nodes[n] or 'translation' in nodes[n]:continue
                p=doc['meshes'][nodes[n]['mesh']]['primitives'][0];v=read(p['attributes']['POSITION']);f=read(p['indices'],'<u2').astype(int)
                l=parts(v,f);gone=[j for j in np.unique(l) if v[l==j,2].max()<-1.45 and v[l==j,1].max()>.21]
                keep=~np.isin(l[f[:,0]],gone);write(p['indices'],f[keep] if keep.any() else f[:1]*0,'<u2')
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
        names={nodes[n]['name'] for n in body}
        for mat,group in k.out.items():
            # Distant traffic models carry fewer materials.
            p=prim(mat if mat in names else {'Reflector':'Crimson','Crystal':'Trim'}[mat]);v=read(p['attributes']['POSITION']);n=read(p['attributes']['NORMAL']);f=read(p['indices'],'<u2').astype(int)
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
