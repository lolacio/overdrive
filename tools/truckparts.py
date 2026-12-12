"""Modelling tools and shared parts for trucks.py."""
import numpy as np
from rally import SEG,LINE

PI=np.pi
WHITE=[.78,.8,.82]

class Kit:
    """Collects triangles per material, with normals from shared vertices."""
    def __init__(self,fleet):
        self.out={};self.fleet=fleet;self.warp=None
    def n(self,k):return max(4 if k>6 else 2,int(k*(.42 if self.fleet else 1)))
    def mesh(self,mat,pts,faces):
        p=np.asarray(pts,float).reshape(-1,3);f=np.asarray(faces,int).reshape(-1,3)
        if self.warp:p=self.warp(p)
        t=p[f];c=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])
        n=np.zeros_like(p)
        for k in range(3):np.add.at(n,f[:,k],c)
        n/=np.maximum(1e-12,np.linalg.norm(n,axis=1,keepdims=True))
        self.out.setdefault(mat,[]).append((p,n,f))
    def grid(self,mat,rows):
        a=np.array(rows,float);h,w,_=a.shape
        k=np.arange(h*w).reshape(h,w)[:-1,:-1].reshape(-1,1)
        self.mesh(mat,a,(k+np.array([0,1,w,1,w+1,w])).reshape(-1,3))
    def prism(self,mat,poly,x0,x1,r=.02,mirror=True,seg=3):
        """A bevelled prism from a (z,y) outline, between x0 and x1."""
        poly=np.array(poly,float)
        if signed(poly)<0:poly=poly[::-1]
        seg=(1 if self.fleet else seg) if r else 0
        n=len(poly);rings=[]
        for k in range(seg+1):
            a=PI/2*k/max(1,seg)
            rings.append((x0+r*(1-np.sin(a)),inset(poly,r*(1-np.cos(PI/2-a)))))
        # Outer ring of the cap first, full outline last.
        rings=[(x0+r*(1-np.sin(PI/2*(1-k/max(1,seg)))),inset(poly,r*(1-np.cos(PI/2*(1-k/max(1,seg)))))) for k in range(seg+1)] if r else [(x0,poly)]
        rows=rings+[(x0+x1-x,q) for x,q in rings[::-1]]
        tri=np.array(earclip(rings[0][1]))
        pts=np.concatenate([np.column_stack([np.full(n,x),q[:,1],q[:,0]]) for x,q in rows])
        f=[]
        for j in range(len(rows)-1):
            for i in range(n):
                a,b=j*n+i,j*n+(i+1)%n;c,d=a+n,b+n
                f+=[[a,c,b],[b,c,d]]
        last=(len(rows)-1)*n
        f=np.vstack([np.array(f),tri,(tri+last)[:,::-1]])
        # Make every face point outward whatever the winding of the outline.
        t=pts[f[-1]]
        if np.cross(t[1]-t[0],t[2]-t[0])[0]<0:f=f[:,::-1]
        self.mesh(mat,pts,f)
        if mirror:self.mesh(mat,pts*[-1,1,1],f[:,::-1])
    def box(self,mat,x,y,z,w,h,d,r=.012,mirror=False):
        self.prism(mat,[(z-d/2,y-h/2),(z+d/2,y-h/2),(z+d/2,y+h/2),(z-d/2,y+h/2)],x-w/2,x+w/2,min(r,w/2.2,h/2.2,d/2.2),mirror,2)
    def tube(self,mat,points,r,n=10,mirror=False):
        p=np.array(points,float);n=self.n(n);rows=[];u=None
        for i,q in enumerate(p):
            t=p[min(i+1,len(p)-1)]-p[max(i-1,0)];t/=max(1e-9,np.linalg.norm(t))
            if u is None:u=np.cross(t,[0,0,1] if abs(t[2])<.8 else [1,0,0])
            u=u-t*np.dot(u,t);u/=np.linalg.norm(u);v=np.cross(t,u)
            rows.append([q+r*(np.cos(b)*u+np.sin(b)*v) for b in np.linspace(0,2*PI,n+1)])
        self.grid(mat,rows)
        if mirror:self.grid(mat,np.array(rows)[:,::-1]*[-1,1,1])
    def lathe(self,mat,profile,at=(0,0,0),axis='x',n=32,flip=1):
        """Turned part. profile is (radius, offset along the axis)."""
        n=self.n(n);rows=[]
        for r,o in profile:
            ring=[]
            for b in np.linspace(0,2*PI,n+1):
                c,s=r*np.cos(b),r*np.sin(b)
                ring.append([flip*o+at[0],at[1]+c,at[2]+s] if axis=='x' else [at[0]+c,at[1]+s,at[2]+flip*o] if axis=='z' else [at[0]+c,at[1]+flip*o,at[2]+s])
            rows.append(ring)
        self.grid(mat,rows)
    def quad(self,mat,corners,mirror=False):
        a=np.array(corners,float)
        self.mesh(mat,a,[[0,1,2],[0,2,3]])
        if mirror:self.mesh(mat,a*[-1,1,1],[[0,2,1],[0,3,2]])
    def decal(self,mat,poly,x):
        """Flat shape on both flanks."""
        p=np.array(poly,float);p=p if signed(p)>0 else p[::-1]
        pts=np.column_stack([np.full(len(p),x),p[:,1],p[:,0]]);f=np.array(earclip(p))
        self.mesh(mat,pts,f[:,::-1]);self.mesh(mat,pts*[-1,1,1],f)
    def line(self,points,x,w=.009,mat='Intakes'):
        for a,b in zip(points,points[1:]):
            a,b=np.array(a,float),np.array(b,float);t=(b-a)/np.linalg.norm(b-a);q=np.array([-t[1],t[0]])*w/2
            self.decal(mat,[a-q,b-q,b+q,a+q],x)

def signed(p):
    q=np.roll(p,-1,0);return (p[:,0]*q[:,1]-q[:,0]*p[:,1]).sum()/2
def inset(p,d):
    if d<=1e-9:return p.copy()
    a=p-np.roll(p,1,0);b=np.roll(p,-1,0)-p
    na=np.column_stack([-a[:,1],a[:,0]]);nb=np.column_stack([-b[:,1],b[:,0]])
    na/=np.maximum(1e-9,np.linalg.norm(na,axis=1,keepdims=True));nb/=np.maximum(1e-9,np.linalg.norm(nb,axis=1,keepdims=True))
    k=np.maximum(.35,1+(na*nb).sum(1,keepdims=True))
    return p+(na+nb)/k*d
def earclip(p):
    idx=list(range(len(p)));out=[]
    cross=lambda a,b,c:(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    while len(idx)>3:
        best=None;m=len(idx)
        for k in range(m):
            i,j,l=idx[k-1],idx[k],idx[(k+1)%m]
            a,b,c=p[i],p[j],p[l];area=cross(a,b,c)
            if area<=1e-12:continue
            # Prefer round ears. Long slivers shade badly.
            score=area/max(np.sum((a-c)**2),np.sum((a-b)**2),np.sum((b-c)**2))
            if best and score<=best[0]:continue
            rest=p[[q for q in idx if q not in (i,j,l)]]
            s=[(v[0]-u[0])*(rest[:,1]-u[1])-(v[1]-u[1])*(rest[:,0]-u[0])>-1e-10 for u,v in ((a,b),(b,c),(c,a))]
            if (s[0]&s[1]&s[2]).any():continue
            best=(score,k,(i,j,l))
        if not best:
            idx.pop(int(np.argmin([abs(cross(p[idx[k-1]],p[idx[k]],p[idx[(k+1)%m]])) for k in range(m)])));continue
        out.append(best[2]);idx.pop(best[1])
    out.append(tuple(idx));return out
def fillet(poly,kit,r=.05,n=5):
    """Round the corners. Points are (z,y) or (z,y,radius)."""
    out=[];m=len(poly);n=3 if kit.fleet else n
    for i,q in enumerate(poly):
        rad=q[2] if len(q)>2 else r
        p=np.array(q[:2],float);a=np.array(poly[i-1][:2],float);b=np.array(poly[(i+1)%m][:2],float)
        if rad<=0:out.append(p);continue
        u,v=a-p,b-p;lu,lv=np.linalg.norm(u),np.linalg.norm(v);u/=lu;v/=lv
        ang=np.arccos(np.clip(np.dot(u,v),-1,1))
        if ang>PI-.06:out.append(p);continue
        d=min(rad/np.tan(ang/2),lu*.45,lv*.45)
        for t in np.linspace(0,1,n):out.append((1-t)**2*(p+u*d)+2*t*(1-t)*p+t*t*(p+v*d))
    return np.array(out)
def arch(kit,zc,y,ra,sill):
    """Wheel opening along the bottom edge, from back to front."""
    a0=np.arcsin(np.clip((sill-y)/ra,-1,1))
    return [(zc+ra*np.cos(t),y+ra*np.sin(t),0) for t in np.linspace(a0,PI-a0,kit.n(26))]

def wheel(k,R,W,rimColor='Alloy',rim=.56,style=0):
    """One wheel around the origin, outer face towards +x."""
    rr=R*rim;h=W/2
    k.lathe('Rubber',[(rr*.96,-h*.86),(rr*1.1,-h*.98),(R*.82,-h*1.04),(R*.93,-h*.98),(R*.955,-h*.84),(R*.955,h*.84),(R*.93,h*.98),(R*.82,h*1.04),(rr*1.1,h*.98),(rr*.96,h*.86)],n=44)
    # Tread blocks in staggered rows, with lugs over the shoulder.
    count=13 if k.fleet else 26
    def block(a0,a1,x0,x1,r0,r1,skew):
        c=np.array([[x,r*np.cos(a+o),r*np.sin(a+o)] for r in (r0,r1) for x,o in ((x0,0),(x1,skew)) for a in (a0,a1)])
        q=np.array([[4,6,5],[5,6,7],[0,4,1],[1,4,5],[2,3,6],[3,7,6],[0,2,4],[2,6,4],[1,5,3],[3,5,7]])
        if x1<x0:q=q[:,::-1]
        # Separate corners keep the blocks crisp.
        k.mesh('Rubber',c[q].reshape(-1,3),np.arange(len(q)*3))
    step=2*PI/count
    for i in range(count):
        a=i*step
        for s in (1,-1):
            off=0 if s>0 else step/2
            block(a+off,a+off+step*.62,s*h*.56,s*h*1.01,R*.93,R*(1 if i%2 else .99),0)
            if not k.fleet:block(a+off+step*.1,a+off+step*.52,s*h*1.02,s*h*1.075,R*.80,R*.965,0)
        block(a+step*.25,a+step*.8,-h*.46,-.004,R*.93,R*.995,step*.16)
        block(a-step*.2,a+step*.35,.004,h*.46,R*.93,R*.995,step*.16)
    k.lathe('Graphite',[(rr*.99,-h*.9),(rr*.9,-h*.5),(rr*.86,h*.3),(rr*.93,h*.72),(rr*1.02,h*.9)],n=40)
    # Beadlock ring and bolts.
    k.lathe(rimColor,[(rr*.90,h*.80),(rr*.93,h*.955),(rr*1.05,h*.965),(rr*1.08,h*.88)],n=44)
    if not k.fleet:
        for a in np.linspace(0,2*PI,20,endpoint=False):
            k.lathe('Brightwork',[(.0095,0),(.0085,.008),(.0005,.0085)],(h*.96,rr*.99*np.cos(a),rr*.99*np.sin(a)),n=6)
    for a in np.linspace(0,2*PI,(8,5,6)[style],endpoint=False):
        wide=(.30,.46,.34)[style]*rr
        pts=np.array([[x,r*np.cos(a)-s*w/2*np.sin(a),r*np.sin(a)+s*w/2*np.cos(a)]
            for r,w,x0,x1 in ((rr*.2,wide*.85,h*.30,h*.62),(rr*.62,wide*.62,h*.34,h*.70),(rr*.94,wide*.95,h*.5,h*.88)) for x in (x0,x1) for s in (-1,1)])
        f=np.array([q for j in (0,4) for q in ([j+2,j+3,j+6],[j+3,j+7,j+6],[j,j+2,j+4],[j+2,j+6,j+4],[j+1,j+5,j+3],[j+3,j+5,j+7])])
        k.mesh(rimColor,pts[f].reshape(-1,3),np.arange(len(f)*3))
    k.lathe('Graphite',[(rr*.30,h*.3),(rr*.30,h*.66),(rr*.24,h*.80),(rr*.12,h*.84),(.001,h*.84)],n=24)
    k.lathe('Brakes',[(rr*.80,h*.02),(rr*.80,h*.12),(rr*.28,h*.12)],n=32)

def lamp(k,x,y,z,r,depth=.05,ring='Brightwork'):
    k.lathe(ring,[(.001,depth),(r*1.1,depth),(r*1.18,0),(r*1.04,-.012),(r*.96,.004)],(x,y,z),'z',26)
    k.lathe('Brightwork',[(r*.97,0),(r*.55,.022),(r*.34,.03)],(x,y,z),'z',26)
    k.lathe('LED',[(r*.46,.004),(r*.30,-.004),(.001,-.006)],(x,y,z),'z',20)
def bar(k,y,z,w,n=10):
    """LED light bar across the car."""
    k.box('Graphite',0,y,z,w,.085,.07,.018)
    n=n//2 if k.fleet else n
    for x in np.linspace(-w/2+.06,w/2-.06,n):k.box('LED',x,y,z-.036,(w-.1)/n*.72,.05,.008,.002)
def shock(k,x,y0,y1,z,mat='Crimson'):
    k.tube('Brightwork',[[x,y0,z],[x*.93,y1,z]],.022,8,True)
    if k.fleet:return
    t=np.linspace(0,1,72);a=t*18*PI
    k.tube(mat,[[x-x*.07*q+.052*np.cos(b),y0+.06+(y1-y0-.1)*q,z+.052*np.sin(b)] for q,b in zip(t,a)],.0105,6,True)
def seat(k,x,y,z,mat='Leather'):
    k.prism(mat,fillet([(z-.27,y),(z+.22,y-.03),(z+.25,y+.1),(z-.27,y+.14)],k,.04),x-.24,x+.24,.05,False)
    k.prism(mat,fillet([(z+.14,y+.02),(z+.28,y+.02),(z+.44,y+.64),(z+.34,y+.66)],k,.04),x-.23,x+.23,.04,False)
    k.prism(mat,fillet([(z+.35,y+.66),(z+.43,y+.66),(z+.46,y+.84),(z+.39,y+.85)],k,.03),x-.12,x+.12,.025,False)
def cabin(k,y,z,w,back=False):
    """Seats, dash and steering wheel behind the glass."""
    if k.fleet:return
    k.box('Suede',0,y+.26,z-.62,w*1.8,.30,.34,.06)
    for x in (-.4,.4):seat(k,x,y-.12,z)
    if back:
        for x in (-.42,.42):seat(k,x,y-.12,z+.92)
    k.tube('Suede',[[-.4+.18*np.cos(b),y+.40+.16*np.sin(b),z-.38+.06*np.sin(b)] for b in np.linspace(0,2*PI,23)],.016,6)
def digits(k,text,x,y,z,size=1,mat='Trim'):
    rr=.205*size
    a=np.linspace(0,2*PI,k.n(30),endpoint=False)
    for s in (1,-1):
        pts=np.array([[s*(x+.003),y+rr*np.sin(b),z+rr*1.18*np.cos(b)] for b in a])
        f=np.array([[0,i,i+1] for i in range(1,len(a)-1)]);k.mesh('Plate',pts,f if s<0 else f[:,::-1])
        for j,c in enumerate(text):
            mid=(j-(len(text)-1)/2)*.145*size
            for seg in SEG[c]:
                x0,y0,x1,y1=LINE[seg]
                p=np.array([mid+x0*.045*size,y0*.052*size]);q=np.array([mid+x1*.045*size,y1*.052*size])
                t=(q-p)/np.linalg.norm(q-p);n=np.array([-t[1],t[0]])*.0145*size;e=t*.0145*size
                k.quad(mat,[[s*(x+.006),y+v[1],z-s*v[0]] for v in (p-e-n,q+e-n,q+e+n,p-e+n)])
def flares(k,zs,R,ra,x0,x1,mat='Trim',t=.075,low=-.12):
    a=np.linspace(low,PI-low,k.n(26))
    for zc in zs:
        ring=lambda r,b:(zc+r*np.cos(b),R+r*np.sin(b))
        k.prism(mat,[ring(ra+t,b) for b in a]+[ring(ra-.004,b) for b in a[::-1]],x0,x1,.022)
def under(k,R,wb,w,L,y0,y1):
    """Dark chassis, axles and prop shaft fill the wheel openings."""
    k.box('Intakes',0,(y0+y1)/2,0,w*2-.72,y1-y0,L*2-.5,.03)
    for s in (-1,1):
        k.tube('Graphite',[[-w+.12,R,s*wb],[w-.12,R,s*wb]],.055,10)
        k.lathe('Graphite',[(.001,-.16),(.12,-.12),(.155,0),(.12,.12),(.001,.16)],(.12,R,s*wb),'x',18)
    k.tube('Graphite',[[.12,R,-wb],[.04,R+.1,0],[.12,R,wb]],.035,8)
def rack(k,y,z0,z1,w,mat='Graphite',slats=7):
    for h,r in ((0,.018),(.1,.014)):k.tube(mat,[[-w,y+h,z0],[-w,y+h,z1],[w,y+h,z1],[w,y+h,z0],[-w,y+h,z0]],r,8)
    for z in np.linspace(z0,z1,slats):
        k.box(mat,0,y,z,w*2,.016,.07,.004);k.box(mat,w,y+.05,z,.018,.1,.018,.003,True)
def glasshouse(k,belt,roof,z,w,taper,pillars,tw=.05,mat='Paint',roofMat=None,crown=.02):
    """Roof, pillars and glass. z = windscreen foot and head, roof end, rear foot.
    pillars are (z, width) of the uprights between the side windows."""
    w0,w1,r0,r1=z;H=roof-belt
    k.warp=lambda p:np.column_stack([p[:,0]*(1-taper*np.maximum(p[:,1]-belt,0)),p[:,1],p[:,2]])
    a=lambda y:w0+(w1-w0)*(y-belt)/H
    c=lambda y:r1+(r0-r1)*(y-belt)/H
    top=roof-.075
    k.prism(roofMat or mat,fillet([(w1-.05,top),(r0+.03,top),(r0-.01,roof+crown*.4),((w1+r0)/2,roof+crown),(w1+.03,roof)],k,.035),-w,w,.05,False)
    k.prism(mat,[(w0-.02,belt-.02),(w0+.10,belt-.02),(a(top)+.085,top+.01),(a(top)-.03,top+.01)],w-tw,w,.014)
    k.prism(mat,[(r1+.02,belt-.02),(c(top)+.02,top+.01),(c(top)-.1,top+.01),(r1-.13,belt-.02)],w-tw,w,.014)
    for zc,pw in pillars:
        k.prism(mat,[(zc-pw/2,belt-.02),(zc+pw/2,belt-.02),(zc+pw/2,top+.01),(zc-pw/2,top+.01)],w-tw,w-.002,.012)
    g=w-tw*.55;y0=belt-.015;y1=top+.012
    k.quad('Smoke',[[-g+.02,y0,w0+.02],[g-.02,y0,w0+.02],[g-.02,y1,a(top)+.03],[-g+.02,y1,a(top)+.03]])
    k.quad('Smoke',[[g-.02,y0,r1-.03],[-g+.02,y0,r1-.03],[-g+.02,y1,c(top)-.03],[g-.02,y1,c(top)-.03]])
    k.quad('Smoke',[[g,y0,w0+.04],[g,y0,r1-.04],[g,y1,c(top)-.04],[g,y1,a(top)+.04]],True)
    # Rubber seal below the side windows.
    k.tube('Trim',[[w-.02,belt+.004,w0+.03],[w-.02,belt+.004,r1-.04]],.012,6,True)
    k.warp=None
def mirror(k,x,y,z):
    k.tube('Trim',[[x-.06,y-.02,z+.03],[x+.10,y+.03,z]],.014,6,True)
    k.prism('Trim',fillet([(z-.04,y-.07),(z+.05,y-.07),(z+.05,y+.15),(z-.04,y+.15)],k,.03),x+.07,x+.22,.025)
    k.quad('Brightwork',[[x+.085,y-.05,z+.052],[x+.205,y-.05,z+.052],[x+.205,y+.13,z+.052],[x+.085,y+.13,z+.052]],True)
def handles(k,x,y,zs):
    for z in zs:k.box('Trim',x+.012,y,z,.026,.028,.17,.008,True)
def spare(k,R,W,at,axis='z'):
    """A whole wheel, bolted upright on a door or flat in a load bed."""
    sub=Kit(k.fleet);wheel(sub,R,W)
    turn=(lambda v:np.column_stack([-v[:,2],v[:,1],v[:,0]])) if axis=='z' else (lambda v:np.column_stack([-v[:,1],v[:,0],v[:,2]]))
    for mat,g in sub.out.items():
        if mat!='Brakes':k.out.setdefault(mat,[]).extend((turn(p)+np.array(at),turn(n),f) for p,n,f in g)
def face(k,w,L,y0,y1,slats,lampW=.30,led=True):
    """Wide truck grille between two lamp clusters."""
    f=-L;h=y1-y0;m=(y0+y1)/2
    k.box('Trim',0,m,f+.01,w*1.9,h,.06,.035)
    k.box('Intakes',0,m,f-.02,w*1.9-lampW*2-.1,h-.07,.02,.008)
    for y in np.linspace(y0+.06,y1-.06,slats):k.box('Graphite',0,y,f-.034,w*1.9-lampW*2-.14,.026,.03,.008)
    if not led:return
    for s in (-1,1):
        x=s*(w*.95-lampW/2-.03)
        k.box('Crystal',x,m,f-.02,lampW,h-.08,.03,.012)
        for j in (-1,1):k.box('LED',x+s*j*lampW*.22,m+.02,f-.036,lampW*.26,h*.30,.012,.005)
        k.box('LED',x,y0+.065,f-.036,lampW*.86,.016,.012,.003);k.box('Reflector',x+s*lampW*.40,m,f-.030,.035,h*.5,.02,.006)
