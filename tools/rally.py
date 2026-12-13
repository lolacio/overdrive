"""Rally parts for the off-road cars: livery, flares, lamps, flaps, cage, wings.
Everything is placed on the finished coachwork by projection, batched by
material and added to the meshes that the game already draws. Metres, -Z front.
"""
import numpy as np

# Reference points of each base body: cowl, roof, windscreen foot and head,
# roof end, rear glass foot.
DIM={10:(.967,1.419,-1.08,-.51,1.17,1.758),9:(1.012,1.513,-1.09,-.5,1.85,2.246),
     18:(.948,1.312,-.842,-.17,.67,1.86),22:(1.03,1.443,-1.237,-.465,1.624,2.241),
     11:(1.01,1.442,-1.16,-.47,1.17,1.86),24:(.882,1.261,-1.206,-.45,.254,1.818)}
WHITE,BLACK=[.78,.8,.82],[.012,.014,.019]
# side: [colour, z0, low0, high0, z1, low1, high1], z as a share of the half
# length. top: [colour, x0, x1] stripes over bonnet and roof in half widths.
SPEC={
 'Pika R2':dict(colors=[WHITE,[.035,.16,.42]],number='22',rim=WHITE,flap='B',flare=.03,lamps=4,wing='roof',
   side=[['A',-.12,.24,.36,.9,.62,.8],['B',-.12,.385,.43,.9,.83,.87],['B',-.7,.34,.37,-.14,.34,.37]],top=[['A',-.36,.10],['B',.14,.2]]),
 'Norr 240 Rally':dict(colors=[[.03,.12,.46],[.8,.06,.03]],number='24',rim=WHITE,flap='B',flare=.025,lamps=4,wing='roof',bar=True,
   side=[['A',-.93,.28,.5,.94,.28,.5],['B',-.93,.53,.575,.94,.53,.575]],top=[['A',-.34,.0],['B',.05,.13]]),
 'Vela S':dict(colors=[WHITE,[.03,.28,.16]],number='7',rim=[.46,.3,.09],flap='T',flare=.05,lamps=4,wing='duck',
   side=[['A',-.9,.40,.50,.92,.62,.74],['B',-.9,.335,.375,.92,.545,.59]],top=[['A',-.22,.22],['B',-.31,-.26],['B',.26,.31]]),
 'Torvik RX':dict(colors=[[.92,.6,.03],WHITE],number='43',rim=[.5,.33,.09],flap='A',flare=.045,lamps=4,wing='tall',scoop=True,
   side=[['A',-.92,.5,.53,.1,.28,.5],['A',.1,.28,.5,.94,.3,.86],['B',-.86,.45,.475,.1,.235,.26]],top=[['A',.02,.42],['B',-.06,-.01]]),
 'Kuro B6':dict(colors=[[.42,.8,.02],WHITE],number='86',rim=[.42,.8,.02],flap='A',flare=.085,lamps=4,wing='tall',scoop=True,
   side=[['A',-.6,.27,.34,.2,.27,.62],['A',.2,.27,.62,.94,.66,.9],['B',-.6,.225,.25,.6,.225,.25]],top=[['A',-.5,-.2],['B',-.16,-.12]]),
 'Skadi RX':dict(colors=[[.02,.13,.2],[.95,.28,.03]],number='61',rim=[.95,.28,.03],flap='B',flare=.07,lamps=4,wing='duck',scoop=False,
   side=[['A',-.92,.24,.46,.2,.30,.60],['A',.2,.30,.60,.95,.42,.82],['B',-.92,.485,.515,.2,.63,.66]],top=[['A',-.5,.0],['B',.05,.12]])
}
SEG={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgedc','7':'abc','8':'abcdefg','9':'abcdfg'}
LINE={'a':(-1,2,1,2),'b':(1,2,1,0),'c':(1,0,1,-2),'d':(-1,-2,1,-2),'e':(-1,0,-1,-2),'f':(-1,2,-1,0),'g':(-1,0,1,0)}

def dress(car,fleet,side,top,length,width,axle,radius):
    spec=SPEC[car['name']]
    sx,roofScale,size=car['scale']
    cowl,roof,w0,w1,r0,r1=DIM[car['base']]
    up=lambda y:(.83+(y-.83)*roofScale)*size if y>.83 else y*size
    cowl,roof=up(cowl),up(roof)
    w0,w1,r0,r1=[v*size for v in (w0,w1,r0,r1)]
    out={}
    def mesh(mat,pts,faces):
        # Flat or smooth follows vertex sharing; normals match the winding.
        pts=np.asarray(pts,float);faces=np.asarray(faces)
        n=np.zeros_like(pts)
        t=pts[faces];c=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])
        for k in range(3):np.add.at(n,faces[:,k],c)
        n/=np.maximum(1e-12,np.linalg.norm(n,axis=1,keepdims=True))
        out.setdefault(mat,[]).append((pts,n,faces))
    def grid(mat,rows):
        a=np.array(rows,float);h,w,_=a.shape
        k=np.arange(h*w).reshape(h,w)[:-1,:-1].reshape(-1,1)
        mesh(mat,a.reshape(-1,3),(k+np.array([0,1,w,1,w+1,w])).reshape(-1,3))
    def hull(mat,front,back):
        a,b=np.array(front,float),np.array(back,float)
        for k in range(4):grid(mat,[[a[k-1],a[k]],[b[k-1],b[k]]])
        grid(mat,[[a[0],a[1]],[a[3],a[2]]]);grid(mat,[[b[0],b[1]],[b[3],b[2]]])
    def box(mat,x,y,z,w,h,d,lean=0):
        ring=lambda q,s:[[x-w/2,y-h/2,q],[x+w/2,y-h/2,q],[x+w/2,y+h/2,q+lean],[x-w/2,y+h/2,q+lean]]
        hull(mat,ring(z-d/2,0),ring(z+d/2,0))
    def tube(mat,points,r,n=8):
        p=np.array(points,float);rows=[]
        for i,q in enumerate(p):
            t=p[min(i+1,len(p)-1)]-p[max(i-1,0)];t/=np.linalg.norm(t)
            u=np.cross(t,[0,0,1] if abs(t[2])<.8 else [1,0,0]);u/=np.linalg.norm(u);v=np.cross(t,u)
            rows.append([q+r*(np.cos(b)*u+np.sin(b)*v) for b in np.linspace(0,2*np.pi,n+1)])
        grid(mat,rows)
    fine=1 if not fleet else .45
    steps=lambda n:max(3,int(n*fine))
    # Split a projected ribbon wherever the body has a hole or a step.
    def ribbon(mat,rows,both):
        run=[]
        def flush():
            if len(run)>1:
                for s in ((1,-1) if both else (1,)):grid(mat,np.array(run)*[s,1,1])
            run.clear()
        for r in rows:
            if r is None or run and np.abs(np.array(r)-run[-1])[:,0 if both else 1].max()>(.09 if fleet else .07):flush()
            if r is not None:run.append(r)
        flush()
    for mat,z0,a0,b0,z1,a1,b1 in spec['side']:
        rows=[]
        for t in np.linspace(0,1,steps(64)):
            z=(z0+(z1-z0)*t)*length
            yy=np.linspace(a0+(a1-a0)*t,b0+(b1-b0)*t,3)*size
            # Keep clear of the wheel openings.
            if min(np.hypot(abs(z)-axle,y-radius) for y in yy)<radius*1.3:rows.append(None);continue
            xx=[side(y,z) for y in yy]
            rows.append(None if None in xx else [[x+.001,y,z] for x,y in zip(xx,yy)])
        ribbon(mat,rows,True)
    for mat,x0,x1 in spec['top']:
        for start,end in ((-length*.93,w0-.1),(w1+.12,r0-.05)):
            rows=[]
            for z in np.linspace(start,end,steps(30)):
                xx=np.linspace(x0,x1,4)*width*(.72 if z>w1 else 1)
                yy=[top(x,z) for x in xx]
                rows.append(None if None in yy else [[x,y,z] for x,y in zip(xx,yy)])
            ribbon(mat,rows,False)
    # Number plate on both doors. Digits read left to right on each side.
    cz,cy,rr=.12*size,.57*size,.205*size
    flat=side(cy,cz)
    if flat:
        for s in (1,-1):
            def on(dz,dy,rise):
                # Door gaps and handles must not tear the plate.
                x=side(cy+dy,cz+dz)
                if x is None or abs(x-flat)>.05:x=flat
                return [s*(x+rise),cy+dy,cz+dz]
            rings=[[on(q*rr*1.18*np.cos(b),q*rr*np.sin(b),.003) for b in np.linspace(0,2*np.pi,steps(40)+1)] for q in (.02,.5,1)]
            if all(p for r in rings for p in r):grid('P',rings)
            digits=spec['number']
            for j,c in enumerate(digits):
                mid=(j-(len(digits)-1)/2)*.145*size
                for seg in SEG[c]:
                    x0,y0,x1,y1=LINE[seg]
                    a=np.array([mid+x0*.045*size,y0*.052*size]);b=np.array([mid+x1*.045*size,y1*.052*size])
                    t=(b-a)/np.linalg.norm(b-a);n=np.array([-t[1],t[0]])*.0135*size;e=t*.0135*size
                    rows=[[on(-s*q[0],q[1],.006) for q in (p-n,p+n)] for p in (a-e,(a+b)/2,b+e)]
                    if all(p for r in rows for p in r):grid('T',rows)
    # Arch flares, one smooth lip around every wheel.
    ext=spec['flare']
    for zc in (-axle,axle):
        ang=np.linspace(-.16,np.pi+.16,steps(34))
        base=[side(radius+1.4*radius*np.sin(t),zc+1.4*radius*np.cos(t)) for t in ang]
        known=[b for b in base if b and b>width*.8]
        mean=np.median(known) if known else width*.97
        base=np.array([b if b and abs(b-mean)<.09 else mean for b in base])
        for _ in range(3):base[1:-1]=(base[:-2]+2*base[1:-1]+base[2:])/4
        for s in (1,-1):
            rows=[]
            for q,e in ((1.43,-.006),(1.40,.22*ext+.004),(1.29,.82*ext),(1.205,ext),(1.17,ext-.004),(1.165,-.07)):
                rows.append([[s*(b+e),radius+q*radius*np.sin(t),zc+q*radius*np.cos(t)] for b,t in zip(base,ang)])
            grid('T' if ext>.04 and car['name']!='Kuro B6' else 'Paint',rows)
    # Flaps hang from the sills behind each wheel.
    for zc in (-axle,axle):
        for s in (1,-1):
            z=zc+radius*1.36
            box(spec['flap'],s*(width-.115),.205,z,.225,.27,.012,-.02)
    # Lamp pods on a bar over the nose.
    lamp=.088*size;zl=-length*.885
    xs=(-.46,-.17,.17,.46)
    yy=[top(x*width/.88,zl) for x in xs]
    if None not in yy:
        yl=max(yy)+lamp*.92
        tube('Graphite',[[-.60*width,yl-lamp*.7,zl+.05],[.60*width,yl-lamp*.7,zl+.05]],.014,steps(8))
        n=steps(22)
        for x in xs:
            x*=width/.88
            ring=lambda r,z:[[x+r*np.cos(b),yl+r*np.sin(b),zl+z] for b in np.linspace(0,2*np.pi,n+1)]
            grid('T',[ring(lamp*.45,.10),ring(lamp*.85,.075),ring(lamp,.0),ring(lamp,-.032),ring(lamp*.9,-.034)])
            grid('Brightwork',[ring(lamp*.9,-.030),ring(lamp*.62,-.016),ring(lamp*.34,-.004)])
            grid('LED',[ring(lamp*.34,-.012),ring(.001,-.018)])
    # Skid plate below the front bumper.
    w=width*.62
    hull('Brightwork',[[-w,.155,-length*.955],[w,.155,-length*.955],[w,.175,-length*.955],[-w,.175,-length*.955]],
         [[-w*.9,.09,-length*.72],[w*.9,.09,-length*.72],[w*.9,.11,-length*.72],[-w*.9,.11,-length*.72]])
    # Roof intake.
    zi=w1+.17
    h=top(0,zi+.16)
    if h:
        a,b,c=.17,.085,.40
        hull('Paint',[[-a,h-.01,zi],[a,h-.01,zi],[a*.92,h+b,zi+.02],[-a*.92,h+b,zi+.02]],
             [[-a*.7,h-.015,zi+c],[a*.7,h-.015,zi+c],[a*.62,h+.008,zi+c],[-a*.62,h+.008,zi+c]])
        grid('T',[[[-a*.86,h+.008,zi-.002],[a*.86,h+.008,zi-.002]],[[-a*.8,h+b-.012,zi+.015],[a*.8,h+b-.012,zi+.015]]])
    if spec.get('scoop'):
        z0=-axle*.98;h=top(0,z0+.1);k=top(0,z0+.52)
        if h and k:
            hull('Paint',[[-.21,h-.02,z0],[.21,h-.02,z0],[.19,h+.085,z0+.03],[-.19,h+.085,z0+.03]],
                 [[-.17,k-.02,z0+.52],[.17,k-.02,z0+.52],[.15,k+.02,z0+.52],[-.15,k+.02,z0+.52]])
            grid('T',[[[-.185,h+.01,z0-.002],[.185,h+.01,z0-.002]],[[-.17,h+.072,z0+.024],[.17,h+.072,z0+.024]]])
    # Rear aero.
    def blade(mat,y,z,half,chord,tilt,thick=.022):
        rows=[]
        for x in np.linspace(-half,half,steps(9)):
            rows.append([[x,y,z],[x,y+thick*1.1,z+chord*.22],[x,y+tilt+thick,z+chord],[x,y+tilt,z+chord],[x,y+tilt*.22-.004,z+chord*.3],[x,y,z]])
        grid(mat,rows)
    half=width*.8
    if spec['wing']=='duck':
        z=length*.86;h=top(0,z) or cowl
        blade('Paint',h-.01,z,half*.94,.2,.11,.02)
    else:
        h=top(0,r0-.25) or roof
        tall=.17 if spec['wing']=='tall' else .045
        z=r0-.1 if spec['wing']!='tall' else r0-.2
        half*=.86 if spec['wing']!='tall' else 1.0
        blade('Paint',h+tall,z,half,.3,.055)
        if spec['wing']=='tall':
            blade('T',h+tall*.42,z+.03,half*.97,.2,.04)
            for s in (1,-1):box('T',s*half,h+tall*.62,z+.15,.014,.23,.38,.04)
            # Struts reach down to the coachwork, whatever its slope.
            for s in (1,-1):
                foot=(top(s*half*.5,z+.15) or h)-.02
                box('Graphite',s*half*.5,(h+tall+.03+foot)/2,z+.15,.02,h+tall+.03-foot,.16)
        else:
            for s in (1,-1):box('T',s*half*.72,h+tall*.4,z+.1,.03,tall*1.2,.12)
    # Cage: hoop, diagonals and side bars just inside the glass.
    if not fleet:
        x0,x1=width*.70,width*.565;y0,y1=cowl-.22,roof-.055
        hoop=w1+.62*size
        tube('Brightwork',[[-x0,y0,hoop],[-x0*.97,cowl,hoop],[-x1,y1-.03,hoop],[-x1+.07,y1,hoop],[x1-.07,y1,hoop],[x1,y1-.03,hoop],[x0*.97,cowl,hoop],[x0,y0,hoop]],.02)
        tube('Brightwork',[[-x0,y0,hoop+.01],[x1,y1-.02,hoop+.01]],.016)
        for s in (1,-1):
            tube('Brightwork',[[s*x1,y1-.02,hoop],[s*x1,y1-.015,w1+.05],[s*x0*.96,cowl+.02,w0+.17]],.018)
            tube('Brightwork',[[s*x1,y1-.02,hoop],[s*x0*.86,cowl-.12,min(r1-.35,hoop+.8)]],.018)
    join=lambda group:(np.vstack([g[0] for g in group]),np.vstack([g[1] for g in group]),
        np.vstack([g[2]+o for g,o in zip(group,np.cumsum([0]+[len(g[0]) for g in group]))]))
    names={'A':'Livery','B':'Accent','P':'Plate','T':'Trim'}
    merged={}
    for mat,group in out.items():merged.setdefault(names.get(mat,mat),[]).extend(group)
    colors={'Livery':spec['colors'][0],'Accent':spec['colors'][1],'Plate':[.86,.87,.86]}
    return {mat:join(g) for mat,g in merged.items()},colors,spec
