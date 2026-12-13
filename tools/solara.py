"""Build the Solara collection with python tools/solara.py from the project root.
The same analytic coachwork profiles drive both LODs, including the arches,
lamp glass, sill inserts, trim lines, diffusers and the window apertures.
All coordinates in metres, nose towards -Z. Requires numpy and Pillow.
"""
import json, gzip, hashlib, math, struct, sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from trucks import pack
from truckparts import Kit,fillet,PI

CARS=json.loads(Path('src/solara-cars.json').read_text())
# Nose height, tail height, end rounding, waist pinch, canopy width, shoulder
# radius, spoke count, split angle, rim finish, tail signature and headlight.
SHAPES={
 32:(.68,.85,.26,.066,.781,.17, 8,.10,'silver','arch','matrix'),
 33:(.55,.82,.33,.095,.733,.16, 7,.13,'dark','beam','sabre'),
 35:(.45,.74,.39,.169,.625,.22, 6,.18,'gold','wing','blade'),
 55:(.61,.83,.31,.076,.806,.14,12,.00,'dark','pixels','matrix'),
 56:(.58,.79,.35,.126,.700,.21, 9,.09,'gold','rings','ovals'),
 28:(.54,.85,.24,.064,.788,.09, 5,.20,'dark','fork','blade'),
 29:(.56,.79,.29,.096,.757,.16, 5,.14,'silver','pairs','sabre'),
 26:(.55,.77,.37,.112,.725,.21,10,.00,'dark','arch','sabre'),
 57:(.64,.91,.32,.084,.80,.20, 7,.07,'gold','beam','round'),
 58:(.60,.83,.34,.096,.77,.18, 5,.16,'silver','rings','sabre'),
 59:(1.04,1.08,.16,.018,.86,.108,18,.00,'silver','pillar','matrix'),
 60:(.81,.97,.24,.035,.838,.13, 6,.13,'dark','fork','matrix'),
 61:(.89,.99,.23,.045,.83,.17,10,.08,'silver','pairs','ovals'),
 62:(.96,1.13,.212,.037,.864,.094, 5,.24,'dark','wing','blade'),
 63:(1.22,1.24,.087,.006,.922,.047, 8,.10,'dark','pillar','round')
}
P,B,G,C,T,A,D,H,S='Paint','Intakes','Graphite','Brightwork','Trim','Accent','LED','Smoke','Stop'
def palette(i,finish,grid):
    m={}
    def add(name,rgb,metal=.08,rough=.34,alpha=1,glow=None):
        v=dict(name=name,doubleSided=True,pbrMetallicRoughness=dict(baseColorFactor=[*rgb,alpha],metallicFactor=metal,roughnessFactor=rough))
        if alpha<1:v['alphaMode']='BLEND'
        if glow:v['emissiveFactor']=glow
        m[name]=v
    add(P,[.55,.035,.025],.58,.21)
    add(G,[.034,.042,.056],.54,.28)
    add(C,[.65,.68,.73],.87,.19)
    add(T,[.012,.015,.021],.23,.33)
    add(B,[.004,.005,.008],.08,.65)
    add(H,[.024,.043,.061],.27,.088,1 if grid else .39)
    add('Rubber',[.022,.024,.027],0,.72)
    add('Alloy',dict(silver=[.43,.47,.51],dark=[.082,.094,.113],gold=[.51,.32,.119])[finish],.8,.238)
    add('Brakes',[.185,.192,.199],.71,.44)
    add('Leather',[.34,.091,.038] if i in (56,58,61,63) else [.072,.078,.094],0,.69)
    add('Lens',[.018,.032,.048],.47,.098)
    add(A,([.98,.4,.02] if i in (29,35,57,62) else [.055,.63,.84] if i in (33,55) else [.56,.36,.165] if i in (32,56,59,61) else [.82,.018,.008]),.52,.26)
    add(S,[.42,.002,.006],.28,.156,glow=[1,.009,.014])
    add(D,[.50,.75,.95],.14,.146,glow=[.89,.96,1])
    add('Crimson',[.38,.002,.005],.38,.17)
    return m
def mix(a,b,u):return a+(b-a)*u
def clamp(x):return max(0,min(1,x))
def sweep(k,mat,rows,normal):
    q=np.asarray(rows);j=len(q)//2;i=len(q[0])//2
    a=q[j,i]-q[j,i-1];b=q[j,i]-q[j-1,i]
    if np.dot(np.cross(a,b),normal)<0:q=q[:,::-1]
    k.grid(mat,q)
    # Derivatives on irregularly spaced fender stations avoid ripples in
    # specular highlights when the wheel opening crosses the shoulder.
    if mat==P and len(q)>10 and len(q[0])>4:
        def tangent(q,axis):
            v=np.diff(q,axis=axis)
            v/=np.maximum(1e-10,np.linalg.norm(v,axis=2,keepdims=True))
            return np.concatenate([v.take([0],axis),v],axis)+np.concatenate([v,v.take([-1],axis)],axis)
        n=np.cross(tangent(q,1),tangent(q,0))
        n/=np.maximum(1e-10,np.linalg.norm(n,axis=2,keepdims=True))
        k.out[mat][-1][1][:]=n.reshape(-1,3)
def word(k,label,point,scale=.0035,mat=C):
    # Raised lettering, batched as thin strips. No texture sampler or font
    # is needed by the game.
    im=Image.new('1',(180,14))
    ImageDraw.Draw(im).text((0,-2),label,fill=1,font=ImageFont.load_default())
    im=im.crop(im.getbbox());w,h=im.size
    for j,row in enumerate(np.asarray(im).astype(int)):
        for a,b in np.diff(np.r_[0,row,0]).nonzero()[0].reshape(-1,2):
            k.quad(mat,[point((x-w/2)*scale,(h/2-y)*scale) for x,y in [(a,j+1),(b,j+1),(b,j),(a,j)]])
def wheel(k,r,width,count,split,colour,truck):
    outer=width/2;rim=r*(.696 if truck else .754)
    n=56 if k.fleet else 84
    # Rounded shoulders, channels cut into the tread and two raised bead rings.
    profile=[(rim*.96,-outer*.9),(r*.88,-outer),(r*.972,-outer*.93),(r,-outer*.76)]
    if not k.fleet:
        for x in (-.53,-.18,.18,.53):
            profile.extend([(r,(x-.04)*outer),(r-.008,(x-.019)*outer),(r-.008,(x+.019)*outer),(r,(x+.04)*outer)])
    profile.extend([(r,outer*.76),(r*.977,outer*.93),(r*.918,outer*1.006),(r*.84,outer*1.025),(rim,outer*.985)])
    k.lathe('Rubber',profile,n=n)
    k.lathe('Alloy',[(rim,-outer*.95),(rim,outer*.91),(rim*.97,outer),(rim*.91,outer),(rim*.89,outer*.78)],n=n)
    k.lathe('Brakes',[(.002,outer*.40),(rim*.83,outer*.40),(rim*.84,outer*.50),(rim*.41,outer*.50),(.005,outer*.6)],n=n)
    if not k.fleet:
        k.lathe(C,[(rim*.945,outer*1.005),(rim*.978,outer*1.005)],n=n)
        for z in (.849,.931):
            k.lathe('Rubber',[(r*z,outer*1.017),(r*z+.002,outer*1.036),(r*z+.005,outer*1.016)],n=72)
        for a in np.arange(28)*PI/14:
            for b in [.66,.76]:
                k.lathe(B,[(.0001,.001),(.004,.001)],(outer*.505,b*rim*math.cos(a+b),b*rim*math.sin(a+b)),n=6)
    def radial(x,r,a):return (x,r*math.cos(a),r*math.sin(a))
    for a in np.arange(count)*2*PI/count:
        for side in ([-1,1] if split else [1]):
            rows=[]
            for t,x,s in [(.14,.84,0),(.38,1.07,.05),(.72,1.09,.62),(.945,.96,1)]:
                alpha=a+s*split*side+(.14 if colour=='dark' else .02)*t
                span=(.061 if split else .122)*(.85/t**.52)
                rows.append([radial(outer*x+d,rim*t,alpha+v*span) for v,d in [(-1,-.034),(-.97,-.004),(-.67,0),(.72,0),(1,-.006),(1,-.034)]])
            sweep(k,'Alloy',rows,[1,0,0])
            if not k.fleet and (side==1 or colour=='dark'):
                sweep(k,C,[[np.array(q[j])+[.001,0,0] for j in [1,2]] for q in rows],[1,0,0])
    k.lathe('Alloy',[(.001,outer*.61),(.069,outer*.74),(.063,outer*.96),(.026,outer*1.015),(.001,outer*1.015)],n=32)
    k.lathe(A,[(.028,outer*1.024),(.021,outer*1.035)],n=28)
    if not k.fleet:
        for a in np.arange(5)*2*PI/5:k.lathe(C,[(.009,0),(.008,.011),(.001,.011)],radial(outer,.044,a),n=6)
def build(car,grid):
    i=car['id']
    w,L,wb,belt,roof,foot,header,back,deck,r=car['size']
    nose,tail,rounding,pinch,canopy,edge,spokes,split,alloy,signature,head=SHAPES[i]
    suv=i in (62,63);gt=i in (59,60,61);classic=i in (56,59,61,63)
    openair=i==58;race=car.get('wing')=='track';active=car.get('wing')=='active'
    k=Kit(grid);t=Kit(grid);wing=Kit(grid) if active and not grid else None
    width=.31 if suv or i in (32,33,35) else .274
    track=w-width*.5-.015
    wheel(t,r,width,spokes,split,alloy,suv)
    def seq(a,b,n):return np.linspace(a,b,k.n(n)+1)
    def arc(z):return math.sqrt(max(0,(r+.042+.033*suv)**2-(abs(z)-wb)**2))
    def span(z):
        return w*(1-pinch*math.exp(-((z+.075)/(.64*wb))**2)-(.024 if suv else .077)*clamp((abs(z)-wb-.18)/(L-wb-.18))**2)
    def bend(z,x):
        return z-math.copysign(rounding*(.83 if z>0 else 1)*(abs(x)/w)**(4 if i==63 else 3.1)*clamp((abs(z)-wb-r-.065)/(L-wb-r-.065))**2,z)
    def top(z):
        u=clamp((z+L)/(L+foot))
        if z<foot:return mix(nose,belt,1-(1-u)**1.6)
        if z<deck:return belt+.018*math.sin(PI*(z-foot)/(deck-foot))
        return mix(belt,tail,clamp((z-deck)/(L-deck))**1.45)
    def shoulder(z):
        hump=math.exp(-((abs(z)-wb)/.45)**2)
        return max(top(z)+hump*(.033 if suv or gt else (.148 if i==35 else .073)),r+arc(z)+.058)
    sill=.284 if suv else .162 if gt else .116
    def bottom(z):return r+arc(z) if arc(z)>0 else sill
    def hood(z,u):
        a=abs(u);y=top(z)+(shoulder(z)-top(z))*a**2.6
        # The paired hood creases blend into the rising fender crowns.
        y+=.023*math.exp(-((a-.63)/.074)**2)*clamp((-z+foot)*4)*clamp((z+L)*4)
        return y+.012*(1-a*a)-edge*.39*clamp((a-.84)/.16)**2
    def flank(z,y):
        u=clamp((y-sill)/(shoulder(z)-sill))
        return span(z)-(.016 if suv else .061)*(1-u)**2-.016*math.exp(-((u-.55)/.12)**2)-edge*.24*clamp((u-.79)/.21)**2
    def side(z,y,d=0,s=1):
        x=s*(flank(z,y)+d)
        return [x,y,bend(z,x)]
    def deckpt(z,u,h=0):
        x=u*(span(z)-edge*.40)
        return [x,hood(z,u)+h,bend(z,x)]
    # Concentrate body stations at wheel openings and tangency changes.
    ra=r+.042+.033*suv
    zs=sorted(set([*seq(-L,L,105),foot,deck,0.,*[zc+ra*math.cos(a) for zc in (-wb,wb) for a in seq(0,PI,48)]]))
    zs=[z for j,z in enumerate(zs) if not j or z-zs[j-1]>.00001]
    for s in (-1,1):
        rows=[]
        for z in zs:
            b=bottom(z);h=hood(z,1)
            hi=max(b+.008,h-.044)
            rows.append([side(z,y,0,s) for y in np.linspace(b,hi,5 if grid else 13)]+[
                [s*mix(flank(z,hi),span(z)-edge*.40,.31),h-.009,bend(z,span(z)-edge*.30)],deckpt(z,s)])
        sweep(k,P,rows,[s,0,0])
        # Carry the shutline around the side of the fender.
        if not grid:
            k.tube(T,[side(z,shoulder(z)-edge*.39-.091,.004,s) for z in seq(-L+.15,L-.19,96)],.0035,6)
        # Tunnel liners and the painted rolled arch flange.
        for zc in (-wb,wb):
            pts=[(zc+ra*math.cos(a),r+ra*math.sin(a)) for a in seq(0,PI,54)]
            pts=[(zc+ra,sill)]+pts+[(zc-ra,sill)]
            sweep(k,B,[[side(z,y,0,s),[s*(w-width-.13),y,z]] for z,y in pts],[0,-1,0])
            k.tube(G if suv else P,[side(z,y,.003,s) for z,y in pts],.025 if suv else .012,9)
            if not grid:
                k.box(A,s*(track+width*.326),r+.016,zc+.153,.059,.24,.092,.021)
                k.box(C,s*(track+width*.44),r+.016,zc+.153,.003,.09,.019,.001)
        # Sculpted sill and rising side duct with a floating lip.
        reach=wb-ra-.025
        zz=seq(-reach,reach,39)
        for mat,y0,y1,d in [(G,-.03,.068,.046),(A if race else C,.012,.022,.051)]:
            sweep(k,mat,[[side(z,sill+y+.067*(z/reach)**4,d,s) for y in (y0,y1)] for z in zz],[s,0,0])
        if not gt and not suv and i!=57:
            lo=-.66 if i==35 else -.27 if i in (32,33,26) else .05
            for mat,x0,x1,height,depth in [(G,lo,reach,.53,.016),(B,lo+.12,reach-.04,.47,.024)]:
                sweep(k,mat,[[side(mix(x0,x1,u),sill+.11+v*height*(.07+.93*u**(.54 if i in (32,56) else 1.42)),depth,s) for v in seq(0,1,9)] for u in seq(0,1,27)],[s,0,0])
            k.tube(A if i in (33,35,55) else P,[side(mix(lo,reach,u),sill+.111+.53*(.07+.93*u**(.54 if i in (32,56) else 1.42)),.028,s) for u in seq(0,1,24)],.015,9)
        elif gt and not grid:
            for j in range(3):k.tube(C,[side(-reach+.09+.045*j,y,.004,s) for y in seq(.52,.72,5)],.008,6)
        if not grid:
            for z in [max(-reach+.028,foot+.13),reach-.048]+([.156] if suv else []):
                k.tube(B,[side(z-.025*math.sin(PI*u),mix(sill+.065,belt-.062,u),.003,s) for u in seq(0,1,25)],.004,6)
            for z in ([.024,.79] if suv else [.505]):
                k.tube(C if classic else G,[side(z+q,belt-.122,.007,s) for q in seq(-.074,.074,8)],.012,10)
    # Finish the upper shell. Leave a genuine opening for the two-seat tub.
    for z0,z1 in [(-L,foot),(deck,L)]:
        sweep(k,P,[[deckpt(z,u) for u in seq(-1,1,54)] for z in zs if z0<=z<=z1],[0,1,0])
    for s in (-1,1):
        sweep(k,P,[[deckpt(z,u*s) for u in seq(.68,1,12)] for z in zs if foot<=z<=deck],[0,1,0])
    k.box(B,0,sill+.021,0,w*1.47,.059,2*L-.34)
    # Compound curved canopy. Frame the panes with seals, rails and pillars.
    glassW=w*canopy;shrink=.083 if i==63 else .196 if gt or suv else .242
    headerY=roof-.055
    def pane(a,v,rear=False):
        z0,z1=(deck,back) if rear else (foot,header)
        bow=(.05 if i==63 else .155)*(a*a)*(1-.59*v)
        return [a*glassW*(1-shrink*v),mix(belt-.011,headerY,v)+.038*(1-a*a)*v+.036*math.sin(v*PI),
                mix(z0,z1,v)+bow*(-1 if rear else 1)]
    for rear in [False,True]:
        if rear and openair:continue
        depth=1 if rear else -1
        sweep(k,H,[[pane(u,v,rear) for u in seq(-1,1,36)] for v in seq(0,1,17)],[0,1,depth])
        for v in (0,1):
            k.tube(G if v==0 else P,[pane(u,v,rear) for u in seq(-1,1,32)],.021 if v==0 else .031,9)
    for s in (-1,1):
        def window(u,v):
            a=np.array(pane(s,v));b=np.array(pane(s,v,True))
            return mix(a,b,u)+[s*.035*math.sin(u*PI),0,0]
        k.tube(P,[pane(s,v) for v in seq(0,1,16)],.034,12)
        if not openair:
            sweep(k,H,[[window(u,v) for u in seq(0,1,20)] for v in seq(0,1,13)],[s,0,0])
            k.tube(C if classic else T,[window(u,1) for u in seq(0,1,18)],.024,10)
            for u in ([.43,.78] if suv else [.66]):
                k.tube(T,[window(u,v) for v in seq(0,1,13)],.036 if suv else .019,8)
            # Quarter buttress runs from roof to rear haunch.
            sweep(k,P,[[window(mix(.76-.085*v,1,u),v)+[s*.016,0,0] for u in seq(0,1,8)] for v in seq(0,1,13)],[s,0,0])
            k.tube(P,[pane(s,v,True) for v in seq(0,1,16)],.046,12)
        k.tube(C if classic else T,[window(u,0) for u in seq(0,1,24)],.016,8)
        z=foot+.38
        k.tube(T,[[s*(glassW-.06),belt,z],[s*w,belt+.093,z-.085]],.023,8)
        k.prism(P,fillet([(z-.185,belt+.11),(z-.056,belt+.056),(z-.044,belt+.166),(z-.146,belt+.155)],k,.02),
                s*(w+.029)-.098,s*(w+.029)+.098,.035,False,4)
        k.box(C,s*(w+.029),belt+.11,z-.043,.155,.061,.013,.006)
    if not openair:
        def crown(a,u):
            return mix(np.array(pane(a,1)),np.array(pane(a,1,True)),u)+[0,.02+.026*math.sin(PI*u),0]
        sweep(k,G if i in (33,35,55,57,60,62) else P,[[crown(a,u) for a in seq(-1,1,24)] for u in seq(0,1,18)],[0,1,0])
        for s in (-1,1):
            k.tube(P,[crown(s,u) for u in seq(0,1,18)],.031,11)
            if suv:k.tube(C,[crown(.83*s,u)+[0,.041,0] for u in seq(.05,.98,19)],.018,8)
    else:
        for x in (-.405,.405):
            k.tube(G,[[x+.174*math.cos(a),belt+.179*math.sin(a),.554] for a in seq(0,PI,20)],.038,12)
        k.box(P,0,belt-.023,1.08,1.49,.065,.988,.024)
    # Seats, consoles and an inset instrument panel visible through the glass.
    if not grid:
        k.box(T,0,belt-.224,foot+.25,glassW*1.94,.395,.537,.061)
        k.box(G,0,belt-.044,foot+.325,glassW*1.82,.108,.332,.04)
        k.tube(A,[[x,belt-.051,foot+.497] for x in (-glassW*.89,glassW*.89)],.004,7)
        for x in (-.412,-.30):
            k.lathe('Lens',[(.001,-.07),(.071,-.022),(.072,.01),(.001,.012)],(x,belt-.031,foot+.514),'z',24)
            k.lathe(C,[(.069,.012),(.062,.018)],(x,belt-.031,foot+.514),'z',24)
            k.tube(A,[[x,belt-.031,foot+.535],[x+.024,belt+.006,foot+.535]],.004,6)
        k.box(B,0,belt-.181,deck-.19,glassW*1.93,.36,.42,.06)
        k.box(G,0,belt-.345,.09,.238,.239,1.31,.036)
        k.box(C,0,belt-.221,-.179,.189,.016,.35,.008)
        k.box('Lens',0,belt-.213,-.179,.144,.012,.31,.006)
        k.box('Lens',0,belt-.078,foot+.524,.371,.166,.047,.012)
        for j in range(8):k.box(A if j%3 else D,-.14+j*.04,belt-.086,foot+.549,.026,.021+j%4*.022,.005,.002)
        for x in (-.35,.35):
            k.box('Leather',x,belt-.382,-.029,.457,.124,.54,.056)
            k.prism('Leather',[(-.002,belt-.35),(.106,belt-.34),(.259,belt+.073),(.139,belt+.064)],x-.213,x+.213,.045,False)
            k.prism('Leather',fillet([(.111,belt+.038),(.143,belt+.179),(.237,belt+.181),(.287,belt+.042)],k,.033),x-.134,x+.134,.039,False,4)
            k.box(G,x,belt+.106,.261,.089,.044,.018,.008)
            for dx in (-.172,.172):
                k.tube(A,[[x+dx,belt-.315,-.229],[x+dx,belt-.294,.008],[x+dx,belt+.037,.137]],.009,8)
                k.box(T,x+dx,belt-.174,.05,.093,.341,.135,.037)
            for j in range(6):
                k.tube(G,[[x+dx,belt-.287+j*.05,.011+j*.016] for dx in (-.113,.113)],.005,6)
        x=-.35;y=belt-.096;z=foot+.677
        k.tube(T,[[x+.161*math.cos(a),y+.154*math.sin(a),z] for a in seq(0,PI*2,42)],.019,10)
        for a in [0,PI,1.5*PI]:
            k.tube(C,[[x,y,z],[x+.15*math.cos(a),y+.14*math.sin(a),z]],.019,9)
        k.lathe(T,[(.001,-.22),(.047,-.18),(.057,.02),(.001,.021)],(x,y,z),'z',24)
    for s in (-1,1):
        k.box(T,s*(glassW-.05),belt-.241,.07,.136,.456,2*wb-.3,.042)
    if suv:
        # Second row, rear head restraints and a luggage cover behind them.
        k.box(T,0,belt-.11,1.72,glassW*1.95,.167,.91,.044)
        if not grid:
            k.box('Leather',0,belt-.218,1.19,glassW*1.88,.41,.161,.068)
            k.box('Leather',0,belt-.389,.913,glassW*1.88,.142,.618,.056)
            for x in (-.487,0,.487):
                k.box('Leather',x,belt+.056,1.19,.28,.187,.144,.045)
                k.box(G,x,belt-.145,1.102,.23,.246,.023,.009)
    # Wrapped fascias. Every badge, lamp blade and grille strip shares the
    # depth function of its own panel, including its edge return.
    for sign in (-1,1):
        rear=sign>0
        height=tail if rear else nose
        half=span(L)-edge*.40
        def face(x,y,d=0):
            return [x,y,bend(sign*L,x)+sign*(d-.045*(1-clamp((y-sill)/.17))**2)]
        def patch(mat,a,b,y0,y1,d,n=24):
            rows=[]
            for x in seq(a,b,n):
                low=y0(x) if callable(y0) else y0;high=y1(x) if callable(y1) else y1
                rows.append([face(x,y,d) for y in (low,high)])
            sweep(k,mat,rows,[0,0,sign])
        def line(mat,a,b,y,r,d):
            k.tube(mat,[face(x,y(x) if callable(y) else y,d) for x in seq(a,b,25)],r,8)
        sweep(k,P,[[face(x,mix(sill,hood(sign*L,x/half),u)) for u in seq(0,1,14)] for x in seq(-half,half,72)],[0,0,sign])
        for s in (-1,1):
            sweep(k,P,[[face(s*half,y),side(sign*L,y,0,s)] for y in seq(sill,hood(sign*L,1)-.001,15)],[s,0,sign])
        lip=sill+.049
        patch(G,-half,half,sill-.016,lambda x:lip+.04*(x/half)**4,.014,48)
        line(C if classic else A,-half*.974,half*.974,sill+.008,.006,.021)
        if not rear:
            grille=.388 if classic else .543 if gt else .423 if i in (32,28) else .375
            high=height*(.944 if classic else .836 if gt else .708)
            def chin(x):return lip+.024+.024*(x/grille)**2
            def brow(x):return high-.044*(x/grille)**4
            patch(C if classic or i==32 else T,-grille,grille,chin,brow,.012)
            patch(B,-grille+.017,grille-.017,lambda x:chin(x)+.016,lambda x:brow(x)-.015,.018)
            if not grid:
                if classic or i in (32,60):
                    for x in seq(-grille+.043,grille-.043,21):
                        k.tube(C if classic else G,[face(x,y,.027) for y in seq(chin(x)+.02,brow(x)-.02,8)],.007,6)
                else:
                    for y in np.linspace(chin(grille)+.009,brow(grille)-.025,5):
                        patch(G,-grille*.93,grille*.93,y,y+.008,.025)
            for s in (-1,1):
                a=s*(grille+.069);b=s*half*.923
                ventTop=max(lip+.136,height-(.44 if head=='round' and suv else .294 if head=='ovals' else .216))
                patch(B,a,b,lambda x:lip+.036+.045*abs(x-a),lambda x:ventTop+.063*abs(x-a),.011)
                if not grid:
                    for u in np.linspace(.08,.91,7):
                        x=mix(a,b,u)
                        k.tube(G,[face(x,y,.014) for y in seq(lip+.063,ventTop,6)],.0045,6)
                for y in (.066,.112):
                    line(G,a,b,lambda x:lip+y+.046*abs(x-a),.009,.021)
                if head in ('ovals','round'):
                    for x,rad in ([(.638,.131)] if head=='round' else [(.575,.079),(.749,.065)]):
                        y=height-rad-.069
                        for m,sz,d in [(C,rad,.014),('Lens',rad-.012,.019),(D,rad-.022,.023)]:
                            ring=[face(s*x+sz*math.cos(a),y+sz*math.sin(a),d) for a in seq(0,2*PI,42)]
                            if m==D:k.tube(m,ring,.0075,8)
                            else:sweep(k,m,[ring,[face(s*x+.001*math.cos(a),y+.001*math.sin(a),d+.01) for a in seq(0,2*PI,42)]],[0,0,-1])
                else:
                    a=s*(.586 if gt else .415);b=s*half*.91
                    def lamp(x):return height-.116+(.026 if head=='matrix' else .054)*(abs(x)-.53)
                    patch('Lens',a,b,lambda x:lamp(x)-.051,lambda x:lamp(x)+.044,.018)
                    line(D,a,b,lambda x:lamp(x)+.03,.007,.033)
                    if head=='blade':
                        k.tube(D,[face(b, lamp(b)-.042,.028),face(mix(a,b,.35),lamp(a)-.014,.028),face(a,lamp(a)+.031,.028)],.011,9)
                    else:
                        for u in seq(.14,.85,5 if head=='matrix' else 2):
                            x=mix(a,b,u)
                            patch(D,x-.016,x+.016,lamp(x)-.026,lamp(x)+.001,.028,3)
            if i==63:
                k.box(G,0,.39,-L-.006,1.93,.19,.187,.056)
                k.box(C,0,.362,-L-.105,1.25,.063,.021,.01)
                for s in [-1,1]:
                    k.box(T,s*.764,.406,-L-.106,.239,.092,.043,.017)
                    k.box(D,s*.764,.416,-L-.13,.143,.025,.014,.006)
                    k.box(G,s*.778,height+.01,-L+.31,.137,.053,.205,.024)
                    k.box(A,s*.778,height+.036,-L+.31,.121,.026,.192,.01)
                    k.tube(G,[[s*(w+.018),belt-.076,z] for z in (-1.84,1.96)],.026,8)
                    for z in (-.804,.177):
                        for y in (.61,1.034):k.box(G,s*(w+.012),y,z,.043,.067,.106,.012)
                line(C,-.91,.91,1.134,.007,.018)
            if i in (59,61):
                for q in [.267,.291]:
                    line(C,-.85,.85,q,.008,.024)
                line(C,-.85,.85,height-.02,.009,.024)
            if i in (33,35,29,57,28,26,62):
                for s in [-1,1]:
                    for j in range(2):
                        sweep(k,G,[[face(s*x,lip+.028+.043*j+.13*(x-.59),d) for x in seq(.595,.85,16)] for d in (.012,.064-.013*j)],[0,1,0])
            k.tube(C,[face(x,height-.048+y,.026) for x,y in [(-.037,.01),(0,-.017),(.037,.01),(-.037,.01)]],.006,7)
        else:
            y=height-.132
            patch(T,-half*.965,half*.965,y-.082,y+.066,.008,58)
            if signature in ('beam','pixels','wing','arch'):
                line(S,-.812,.812,lambda x:y+.039-(.058 if signature=='arch' else .012)*(x/.82)**2,.0095,.02)
            for s in (-1,1):
                if signature in ('rings','pairs'):
                    for x in [.535,.733]:
                        for m,rad in [('Crimson',.077),(S,.061),(S,.041)]:
                            k.tube(m,[face(s*x+rad*math.cos(a),y+rad*math.sin(a),.027) for a in seq(0,PI*2,36)],.009,8)
                elif signature=='pillar':
                    patch('Crimson',s*.697,s*.862,y-.22,y+.041,.019)
                    for x in [.728,.776,.824]:k.tube(S,[face(s*x,v,.031) for v in seq(y-.206,y+.028,14)],.009,7)
                else:
                    if signature=='fork':
                        line(S,s*.23,s*.83,lambda x:y+.044-.035*abs(x),.012,.024)
                        line(S,s*.55,s*.82,lambda x:y+.023-(abs(x)-.55)*.33,.012,.024)
                    if signature=='wing':
                        line(S,s*.24,s*.84,lambda x:y-.063+.26*(abs(x)-.25)**2,.013,.023)
                    count=16 if signature=='pixels' else 7 if signature=='beam' else 4
                    for x in np.linspace(.39,.744,count):
                        dx=.013 if signature=='pixels' else .036
                        k.tube(S,[face(s*x,y-.056,.024),face(s*(x+dx),y+.008,.024)],.007 if count>8 else .01,7)
            # The body-colour valance wraps around the carbon centre.
            patch(B,-.833,.833,y-.134,y-.096,.009,44)
            for s in (-1,1):
                line(S,s*.624,s*.799,y-.115,.0065,.019)
                if not grid:
                    for x in np.linspace(.37,.584,6):
                        k.tube(G,[face(s*x,y-.133,.014),face(s*(x+.011),y-.098,.014)],.006,6)
            if not grid:word(k,car['name'].split()[0].upper(),lambda x,v:face(x,y-.022+v,.023),.0054)
            # Recessed number plate, aerodynamically shaped lower tray.
            plateY=max(y-.227,sill+.201)
            patch(B,-.216,.216,plateY-.061,plateY+.061,.016)
            if not grid:word(k,'OD - %03d'%i,lambda x,v:face(x,plateY+v,.022),.0062)
            patch(G,-.79,.79,sill-.034,lambda x:sill+.138+.11*abs(x),.027,52)
            for x in np.linspace(-.494,.494,6):
                k.prism(T,[(L-.48,sill-.019),(L+.064,sill-.035),(L+.046,sill+.116),(L-.14,sill+.095)],x-.009,x+.009,.004,False)
            if i not in (55,59,63):
                for s in (-1,1):
                    for x in ([.553,.704] if i in (28,60,61,62) else [.643]):
                        pos=face(x*s,sill+.115,.038)
                        k.lathe(C,[(.072,-.069),(.074,.021),(.068,.034),(.058,.032),(.058,-.018)],pos,'z',36)
                        k.lathe(B,[(.058,.027),(.001,.026)],pos,'z',36)
    # Graded louvres and contrasting racing stripe follow the panels.
    if not classic:
        for s in (-1,1):
            for z0,z1 in [(-L+.32,foot-.154)]:
                if z1-z0<.23:continue
                for z in np.linspace(z0,z1,6 if race else 4):
                    sweep(k,B,[[deckpt(z+v+q*.063,s*(.296+.205*q),.004) for q in seq(0,1,10)] for v in (0,.033)],[0,1,0])
    if i==35:
        for s in [-1,1]:
            k.tube(A,[deckpt(z,s*.635,.011) for z in seq(-L,foot,48)],.012,9)
    if race or i in (33,56,59):
        for a,b in [(-L,foot),(deck,L)]:
            for s in (-1,1):
                for m,x0,x1 in [(G if i!=59 else C,0,.076),(A,.083,.101)]:
                    sweep(k,m,[[deckpt(z,s*x,.004) for x in (x0,x1)] for z in seq(a,b,38)],[0,1,0])
    if race or active:
        # Rising airbrakes slide on twin struts. Fixed wings have swept endplates.
        z=L-.213;h=max(top(z),tail)+(.31 if race else .068);half=.93 if race else .76
        part=wing or k
        for x in (-.45,.45):
            part.prism(G,[(z-.13,h-(.475 if race else .31)),(z-.036,h+.025),(z+.049,h+.024),(z-.04,h-(.475 if race else .31))],x-.021,x+.021,.006,False)
            if race:
                part.prism(G,[(z-.22,h+.048),(z+.147,h+.095),(z+.124,h-.068),(z-.161,h-.076)],2*x-.014,2*x+.014,.008,False)
        for y,mat in [(0,G),(.024,A if race else P)]:
            sweep(part,mat,[[[x,h+.048*(x/half)**2+y+.04*u*u,z-.175+.282*u+.064*x*x] for x in seq(-half,half,29)] for u in seq(0,1,7)],[0,1,0])
        for u in [0,1]:
            sweep(part,G,[[[x,h+.048*(x/half)**2+y+.04*u*u,z-.175+.282*u+.064*x*x] for x in seq(-half,half,29)] for y in (0,.024)],[0,0,u-.5])
    if i in (32,33,35,28,29,55,56,26):
        # Rear engine panels or battery cooling. Deep channels with raised
        # trailing edges and a brushed metal centre ridge.
        for s in [-1,1]:
            for j in range(5):
                z=mix(deck+.045,L-.17,j/5)
                sweep(k,T,[[deckpt(z+offset,s*u,d) for u in seq(.21,.625,17)] for offset,d in [(0,.008),(.037,.023),(.048,.008)]],[0,1,0])
    if i==63:
        k.lathe(T,[(.02,-.044),(.371,-.043),(.393,.093),(.35,.158),(.001,.159)],(0,1.014,L),'z',60)
        k.lathe(C,[(.346,.161),(.326,.165)],(0,1.014,L),'z',60)
        k.lathe(P,[(.32,.162),(.303,.176),(.001,.176)],(0,1.014,L),'z',60)
        k.box(G,w+.033,.304,0,.154,.058,1.88,.021,True)
    for kit in [k,t,wing]:
        if not kit:continue
        for mat,parts in kit.out.items():
            for pts,norm,f in parts:
                assert np.isfinite(pts).all() and np.isfinite(norm).all(),(car['name'],mat)
    def paint(pts):
        x,y,z=pts.T
        radius=np.hypot(abs(z)-wb,y-r)
        arch=np.exp(-((radius-ra)/.047)**2)*np.clip((abs(x)-w+.14)*8,0,1)
        sillShade=np.clip((sill+.27-y)/.31,0,1)
        seal=np.exp(-((y-belt)/.034)**2)*np.clip(1.2-abs(z),0,1)
        weight=1-.34*arch-.48*sillShade-.155*seal
        return np.repeat(weight.clip(.35,1)[:,None],3,axis=1)
    return pack(car,grid,k,t,palette(i,alloy,grid),['KHR_materials_emissive_strength'],width,track,wing,None if grid else paint)

if __name__=='__main__':
    results={}
    for car in CARS:
        if len(sys.argv)>1 and str(car['id']) not in sys.argv:continue
        models=[]
        for grid in [False,True]:
            data=gzip.compress(build(car,grid),compresslevel=6,mtime=0)
            stem='solara-'+str(car['id'])+('-grid-' if grid else '-')
            name='cars/'+stem+hashlib.sha256(data).hexdigest()[:14]+'.bin'
            Path(name).write_bytes(data)
            models.append(name)
        results[car['id']]=models
    if len(results)==len(CARS):Path('src/solara-models.json').write_text(json.dumps(results,indent=2)+'\n')
