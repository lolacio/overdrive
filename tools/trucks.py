"""Build the 4x4 and desert vehicles from scratch: boxy coachwork, tube frames,
open beds and knobbly tyres. Materials come from an existing car, so the game
treats the result like any other model. Metres, -Z front, ground at y=0.
truckparts.py holds the modelling tools.
"""
from pathlib import Path
import json, gzip, struct
import numpy as np
from truckparts import *

def tusk(k,c):
    w,L,wb,belt,roof,*_,R=c['size'];ra=R*1.23;sill=.66
    under(k,R,wb,w,L,.42,.72)
    lower=[(L-.05,sill+.02,.05),*arch(k,wb,R,ra,sill),*arch(k,-wb,R,ra,sill),(-L+.14,sill+.02,.04),(-L+.10,belt-.14,.05),(-L+.16,belt-.03,.05),(-.72,belt+.03,.03),(-.60,belt+.03,.02),(L-.05,belt+.03,.05)]
    k.prism('Paint',fillet(lower,k),-w,w,.045,False,4)
    # Bonnet with a raised centre and side latches.
    k.prism('Paint',fillet([(-L+.22,belt-.03),(-.70,belt),(-.72,belt+.085),(-L+.30,belt+.045)],k,.04),-w*.62,w*.62,.05,False)
    for s in (-1,1):
        k.box('Trim',s*w*.80,belt+.02,-L+.5,.05,.035,.09,.01)
        k.box('Intakes',s*.3,belt+.083,-1.0,.22,.008,.24,.002)
    # Face: upright grille with slots and round lamps.
    f=-L+.10
    k.box('Trim',0,belt-.27,f-.005,w*1.66,.31,.05,.03)
    for x in np.linspace(-.33,.33,8):k.box('Intakes',x,belt-.27,f-.03,.05,.24,.02,.008)
    for s in (-1,1):
        lamp(k,s*.60,belt-.26,f-.035,.105)
        k.box('Reflector',s*.60,belt-.45,f+.01,.16,.045,.03,.01)
    # Steel bumper, winch and recovery hooks.
    k.prism('Graphite',fillet([(f-.28,.60),(f-.02,.52),(f+.04,.60),(f+.04,.78),(f-.28,.78)],k,.03),-w*.98,w*.98,.04,False)
    k.lathe('Brightwork',[(.001,-.2),(.06,-.2),(.06,.2),(.001,.2)],(0,.83,f-.15),'x',16)
    for s in (-1,1):k.tube('Crimson',[[s*.5,.66,f-.27],[s*.5,.66,f-.35],[s*.5,.72,f-.36],[s*.5,.74,f-.28]],.017,8)
    k.tube('Graphite',[[-.42,.78,f-.2],[-.40,1.0,f-.2],[.40,1.0,f-.2],[.42,.78,f-.2]],.028,10)
    for x in (-.22,.22):lamp(k,x,.91,f-.25,.07,.06,'Trim')
    # Doors, vents, handles.
    q=w+.0015
    k.line([(-.62,belt),(-.64,sill+.06),(.40,sill+.06),(.44,belt)],q)
    k.line([(-L+.14,belt-.16),(-.74,belt-.12)],q);handles(k,w,belt-.11,(.28,))
    k.decal('Livery',[(-.50,belt-.36),(.95,belt-.36),(1.04,belt-.24),(-.46,belt-.24)],w+.002)
    k.decal('Accent',[(-.52,belt-.40),(.92,belt-.40),(.95,belt-.375),(-.51,belt-.375)],w+.002)
    glasshouse(k,belt+.03,roof,(-.62,-.44,L-.12,L-.07),w-.02,.07,[(.46,.10),(L-.62,.08)],roofMat='Plate')
    cabin(k,.98,.06,w)
    flares(k,(-wb,wb),R,ra,w-.06,w+.13)
    for s in (-1,1):
        k.tube('Graphite',[[s*(w+.07),.56,-wb+ra+.10],[s*(w+.07),.56,wb-ra-.10]],.045,12)
        for z in (-.35,.35):k.tube('Graphite',[[s*(w-.2),.60,z],[s*(w+.07),.56,z]],.028,8)
    # Snorkel, rack, light bar, spare.
    k.tube('Trim',[[w+.02,belt-.10,-.95],[w+.05,belt+.06,-.80],[w-.005,belt+.16,-.60],[w-.055,roof+.02,-.43],[w-.055,roof+.11,-.42]],.036,12)
    k.prism('Trim',fillet([(-.50,roof+.07),(-.36,roof+.07),(-.36,roof+.20),(-.50,roof+.17)],k,.03),w-.10,w-.01,.02,False)
    rack(k,roof+.09,-.2,L-.3,w*.72);bar(k,roof+.12,-.28,1.1,9)
    k.box('Trim',-.2,roof+.2,.55,.55,.2,.6,.04);k.box('Crimson',.42,roof+.22,.9,.17,.26,.36,.03)
    spare(k,R*.95,.25,(0,belt-.05,L+.07))
    k.box('Graphite',0,.62,L+.02,w*1.9,.16,.16,.04)
    for s in (-1,1):
        k.box('Trim',s*(w-.1),belt-.22,L-.055,.15,.23,.03,.02)
        k.box('Stop',s*(w-.1),belt-.22,L-.040,.11,.19,.03,.015)
    for z in (-wb,wb):shock(k,w*.66,R+.04,.95,z)
    mirror(k,w-.02,belt+.12,-.50)

def dingo(k,c):
    w,L,wb,belt,roof,*_,R=c['size'];b=.60
    # Belly pan and narrow tub.
    k.prism('Graphite',fillet([(-L+.28,.42),(-L+.5,.34),(wb-.35,.34),(wb+.3,.44),(wb+.3,.50),(-L+.28,.52)],k,.03),-b,b,.03,False)
    k.prism('Paint',fillet([(-L+.06,.50),(-.62,.44),(-.50,.80),(-.86,.97),(-L+.30,.80),(-L+.04,.64)],k,.05),-.46,.46,.10,False,5)
    k.prism('Paint',fillet([(-.60,.44),(.82,.44),(1.0,.74),(.52,.86),(-.12,.74),(-.50,.82)],k,.05),b-.05,b,.02)
    k.prism('Livery',fillet([(-.44,.53),(.74,.53),(.84,.66),(-.44,.66)],k,.03),b,b+.004,0)
    k.box('Suede',0,.46,.1,b*1.9,.05,1.3,.01)
    for x in (-.29,.29):seat(k,x,.52,.10,'Leather')
    k.box('Suede',0,.86,-.62,1.0,.2,.22,.06)
    k.tube('Suede',[[-.29+.16*np.cos(t),.92+.14*np.sin(t),-.36+.07*np.sin(t)] for t in np.linspace(0,2*PI,k.n(22)+1)],.015,6)
    # Safety cage.
    P=lambda m,r=.026:k.tube('Accent',m,r,12,True)
    P([[b,.46,-.62],[b,.86,-.66],[.50,roof-.03,-.12],[.48,roof,.0],[.48,roof,.52],[.54,roof-.06,.62],[b,.92,.80],[b,.46,.86]])
    P([[b,.86,-.66],[.42,.80,-1.28],[.30,.62,-L+.16]]);P([[b,.46,-.62],[.40,.46,-1.3],[.30,.50,-L+.16]])
    P([[.54,roof-.06,.62],[.44,1.02,1.28],[.42,.84,wb+.26],[.42,.52,wb+.24]]);P([[b,.92,.80],[.44,.80,wb+.2]])
    P([[b,.70,-.64],[b,.82,.82]],.022);P([[b,.46,.86],[.44,1.02,1.28]],.022)
    for y,z,x in ((roof-.02,-.08,.49),(roof-.02,.56,.50),(.86,-.66,b),(.92,.80,b),(1.02,1.28,.44),(.84,wb+.26,.42),(.62,-L+.16,.30)):
        k.tube('Accent',[[-x,y,z],[x,y,z]],.024,10)
    k.tube('Accent',[[-.48,roof,.0],[.48,roof,.52]],.02,8);k.tube('Accent',[[.48,roof,.0],[-.48,roof,.52]],.02,8)
    k.box('Paint',0,roof+.03,.26,.98,.018,.6,.008)
    # Rear engine with stacks and a side exhaust.
    k.box('Graphite',0,.66,1.16,.52,.36,.56,.05);k.box('Alloy',0,.88,1.14,.34,.12,.48,.03)
    for s in (-1,1):
        for z in (.98,1.14,1.30):k.lathe('Brightwork',[(.036,0),(.036,.12),(.052,.17),(.044,.17),(.03,.1)],(s*.10,.93,z),'y',14)
        for z in (1.0,1.16,1.32):k.tube('Brightwork',[[s*.24,.72,z],[s*.36,.66,z+.04],[s*.36,.58,1.55]],.022,8)
        k.lathe('Brightwork',[(.06,0),(.066,.36),(.05,.37),(.046,.1)],(s*.36,.58,1.5),'z',16)
    k.lathe('Trim',[(.15,0),(.16,.03),(.16,.16),(.001,.18)],(0,1.12,1.14),'y',20)
    # Long travel arms, driveshafts and springs.
    for z in (-wb,wb):
        for y,o in ((.46,.22),(.46,-.22),(.62,.16),(.62,-.16)):k.tube('Graphite',[[.36,y,z+o],[w-.22,R+(.05 if y>.5 else -.05),z]],.022,8,True)
        k.tube('Brightwork',[[-w+.2,R,z],[w-.2,R,z]],.024,8)
    shock(k,.68,.50,1.0,-wb+.06,'Crimson');shock(k,.66,.50,1.08,wb-.08,'Crimson')
    # Fenders, lamps, bars.
    a=np.linspace(.35,2.5,k.n(16));q=R*1.17
    k.prism('Paint',[(-wb+q*np.cos(t),R+q*np.sin(t)) for t in a]+[(-wb+(q+.022)*np.cos(t),R+(q+.022)*np.sin(t)) for t in a[::-1]],w-.27,w,.006)
    for s in (-1,1):lamp(k,s*.20,.74,-L+.10,.085,.08)
    k.tube('Graphite',[[-.40,.50,-L+.14],[-.38,.46,-L-.03],[.38,.46,-L-.03],[.40,.50,-L+.14]],.026,10)
    k.tube('Graphite',[[-.36,.70,-L+.14],[-.34,.66,-L-.02],[.34,.66,-L-.02],[.36,.70,-L+.14]],.022,10)
    bar(k,roof+.075,-.06,.94,8)
    for s in (-1,1):k.box('Stop',s*.36,.92,wb+.30,.12,.06,.03,.01)
    k.tube('Trim',[[-.42,.9,wb+.24],[-.46,1.6,wb+.32],[-.5,2.25,wb+.46]],.006,5)
    k.quad('Crimson',[[-.5,2.25,wb+.46],[-.49,2.07,wb+.42],[-.49,2.09,wb+.74],[-.5,2.19,wb+.76]])
    digits(k,'8',b+.004,.61,.12,.62)

def boulder(k,c):
    w,L,wb,belt,roof,*_,R=c['size'];ra=R*1.2;sill=.64;bed=.72
    under(k,R,wb,w,L,.44,.74)
    front=[(bed-.03,sill,.02),*arch(k,-wb,R,ra,sill),(-L+.10,sill+.1,.05),(-L+.04,belt-.06,.08),(-L+.22,belt+.02,.06),(-1.02,belt+.07,.04),(bed-.03,belt+.07,.02)]
    k.prism('Paint',fillet(front,k),-w,w,.05,False,4)
    # Open load bed: two walls, front panel, tailgate and liner.
    side=[(L-.06,sill+.06,.05),*arch(k,wb,R,ra,sill+.06),(bed+.02,sill+.06,.02),(bed+.02,belt+.05,.02),(L-.06,belt+.05,.05)]
    k.prism('Paint',fillet(side,k),w-.13,w,.035)
    k.box('Trim',w-.065,belt+.06,(bed+L)/2,.15,.035,L-bed-.1,.012,True)
    k.box('Paint',0,(belt+.8)/2+.02,L-.09,w*2-.22,belt-.74,.08,.02);k.box('Paint',0,(belt+.8)/2,bed+.06,w*2-.22,belt-.76,.07,.02)
    k.box('Trim',0,.83,(bed+L)/2,w*2-.22,.05,L-bed-.1,.01)
    for s in (-1,1):k.box('Trim',s*(w-.30),.98,wb,.32,.3,ra*1.7,.05)
    k.prism('Paint',fillet([(-L+.40,belt),(-1.04,belt+.05),(-1.06,belt+.13),(-L+.62,belt+.075)],k,.04),-w*.56,w*.56,.05,False)
    for s in (-1,1):k.box('Intakes',s*.34,belt+.122,-1.42,.2,.008,.34,.002)
    face(k,w*.98,L-.04,.86,belt-.08,4,.31)
    k.box('Brightwork',0,(belt+.78)/2,-L-.005,.34,.05,.02,.01)
    f=-L
    k.prism('Graphite',fillet([(f-.20,.60),(f+.1,.50),(f+.16,.6),(f+.16,.82),(f-.14,.82),(f-.20,.76)],k,.04),-w,w,.06,False)
    for s in (-1,1):
        lamp(k,s*.62,.70,f-.215,.065,.05,'Trim')
        k.tube('Crimson',[[s*.36,.62,f-.19],[s*.36,.62,f-.27],[s*.36,.69,f-.28],[s*.36,.72,f-.2]],.018,8)
    k.box('Brightwork',0,.545,f-.04,.9,.03,.3,.01)
    q=w+.0015
    k.line([(-1.04,belt+.04),(-1.06,sill+.06),(-.10,sill+.06),(-.08,belt+.04)],q);k.line([(-.08,sill+.06),(.62,sill+.06),(.64,belt+.04)],q);handles(k,w,belt-.06,(-.24,.50))
    k.prism('Trim',fillet([(-wb+ra+.07,sill+.05),(bed-.08,sill+.05),(bed-.08,sill+.15),(-wb+ra+.04,sill+.15)],k,.02),w-.01,w+.022,.008)
    glasshouse(k,belt+.07,roof,(-1.06,-.46,bed-.20,bed-.05),w-.03,.12,[(-.06,.09)])
    cabin(k,.98,-.36,w)
    flares(k,(-wb,wb),R,ra,w-.06,w+.10)
    for s in (-1,1):k.box('Graphite',s*(w+.02),.56,-.28,.17,.05,wb*2-ra*2-.95,.02)
    # Roll bar with lamps, cargo and a spare in the bed.
    h=roof+.05;u=w-.22
    k.tube('Graphite',[[-u,belt+.05,bed+.22],[-u+.05,h-.08,bed+.20],[-u+.16,h,bed+.20],[u-.16,h,bed+.20],[u-.05,h-.08,bed+.20],[u,belt+.05,bed+.22]],.04,12)
    for s in (-1,1):k.tube('Graphite',[[s*(u-.06),h-.1,bed+.22],[s*u,belt+.06,L-.45]],.035,12)
    for x in (-.45,-.15,.15,.45):lamp(k,x,h+.12,bed+.17,.095,.07,'Trim')
    spare(k,R*.93,.27,(0,1.0,bed+.95),'y')
    k.box('Crimson',-.55,1.02,L-.42,.2,.34,.38,.03);k.box('Trim',.42,.98,L-.45,.7,.26,.42,.04)
    for s in (-1,1):k.box('Stop',s*(w-.07),1.05,L-.065,.13,.24,.055,.01)
    k.box('Trim',0,belt-.12,L-.045,.30,.06,.02,.01);k.box('Livery',0,belt-.30,L-.046,w*1.2,.10,.006,.002)
    k.box('Graphite',0,.66,L+.03,w*1.92,.17,.18,.04)
    k.decal('Livery',[(-L+.5,belt-.20),(-1.10,belt-.20),(-.96,belt-.10),(-L+.48,belt-.10)],w+.002)
    k.decal('Livery',[(bed+.10,belt-.14),(L-.3,belt-.14),(L-.34,belt-.04),(bed+.10,belt-.04)],w+.002)
    for z in (-wb,wb):shock(k,w*.66,R+.04,1.0,z)
    mirror(k,w-.02,belt+.18,-.80)

def safar(k,c):
    w,L,wb,belt,roof,*_,R=c['size'];ra=R*1.2;sill=.62
    under(k,R,wb,w,L,.42,.72)
    lower=[(L-.04,sill+.12,.08),*arch(k,wb,R,ra,sill),*arch(k,-wb,R,ra,sill),(-L+.14,sill+.10,.06),(-L+.05,belt-.16,.10),(-L+.20,belt-.02,.08),(-1.08,belt+.05,.05),(L-.06,belt+.05,.05)]
    k.prism('Paint',fillet(lower,k),-w,w,.06,False,5)
    k.prism('Paint',fillet([(-L+.36,belt-.03),(-1.08,belt+.03),(-1.10,belt+.11),(-L+.56,belt+.05)],k,.05),-w*.54,w*.54,.06,False)
    face(k,w*.94,L-.05,.88,belt-.12,3,.27,False)
    for s in (-1,1):lamp(k,s*(w*.893-.165),(.88+belt-.12)/2,-L+.0,.10,.04)
    f=-L
    k.prism('Graphite',fillet([(f-.24,.60),(f+.08,.50),(f+.14,.6),(f+.14,.84),(f-.18,.84),(f-.24,.78)],k,.04),-w*.98,w*.98,.05,False)
    k.tube('Graphite',[[-.62,.80,f-.14],[-.58,1.12,f-.12],[-.46,1.16,f-.12],[.46,1.16,f-.12],[.58,1.12,f-.12],[.62,.80,f-.14]],.032,12)
    for s in (-1,1):
        k.tube('Graphite',[[s*.24,.82,f-.14],[s*.24,1.16,f-.12]],.026,10);lamp(k,s*.40,.99,f-.19,.085,.07,'Trim')
    k.lathe('Brightwork',[(.001,-.18),(.055,-.18),(.055,.18),(.001,.18)],(0,.88,f-.10),'x',16)
    q=w+.0015;b=belt+.02
    k.line([(-1.02,b),(-1.06,sill+.08),(-.06,sill+.08),(-.04,b)],q);k.line([(-.04,sill+.08),(.74,sill+.08),(.96,.95),(.96,b)],q);handles(k,w,belt-.08,(-.22,.78))
    k.decal('Livery',[(-L+.42,belt-.335),(-1.12,belt-.335),(L-.16,belt-.335),(L-.16,belt-.25),(-L+.40,belt-.25)],w+.002)
    k.decal('Accent',[(-wb+ra*1.12,sill+.10),(wb-ra*1.12,sill+.10),(wb-ra*1.1,belt-.37),(-wb+ra*1.1,belt-.37)],w+.0012)
    glasshouse(k,belt+.05,roof,(-1.08,-.68,L-.20,L-.07),w-.03,.09,[(-.03,.08),(.98,.09),(L-.70,.05)],roofMat='Plate')
    cabin(k,.98,-.34,w,True)
    flares(k,(-wb,wb),R,ra,w-.06,w+.09)
    for s in (-1,1):
        k.tube('Graphite',[[s*(w+.06),.55,-wb+ra+.12],[s*(w+.06),.55,wb-ra-.12]],.042,12)
        for z in (-.6,0,.6):k.tube('Graphite',[[s*(w-.2),.58,z],[s*(w+.06),.55,z]],.026,8)
    k.tube('Trim',[[w+.01,belt-.10,-1.30],[w+.05,belt+.05,-1.18],[w+.0,belt+.16,-1.04],[w-.07,roof-.02,-.70],[w-.075,roof+.10,-.69]],.036,12)
    k.prism('Trim',fillet([(-.78,roof+.06),(-.62,roof+.06),(-.62,roof+.19),(-.78,roof+.16)],k,.03),w-.12,w-.03,.02,False)
    # Roof load: rack, folded tent, cases, fuel cans and an awning.
    rack(k,roof+.09,-.55,L-.28,w*.80,slats=9);bar(k,roof+.15,-.63,1.3,11)
    k.prism('Suede',fillet([(.65,roof+.11),(L-.36,roof+.11),(L-.36,roof+.34),(.65,roof+.34)],k,.05),-.62,.62,.05,False)
    for z in (.9,1.5):k.box('Accent',0,roof+.23,z,1.262,.245,.05,.006)
    k.box('Trim',-.28,roof+.21,.12,.62,.2,.72,.04);k.box('Brightwork',-.28,roof+.315,.12,.5,.012,.5,.004)
    for z in (-.16,.06,.28):k.box('Crimson',.36,roof+.25,z,.34,.28,.15,.03)
    k.lathe('Graphite',[(.001,-.95),(.07,-.95),(.07,.95),(.001,.95)],(w*.80+.07,roof+.12,.55),'z',14)
    # Back door: ladder and spare.
    spare(k,R*.95,.25,(.26,belt-.02,L+.09))
    for x in (-.66,-.36):k.tube('Graphite',[[x,.82,L+.05],[x,belt+.04,L+.05],[x*.97,roof-.02,L-.10],[x*.97,roof+.12,L-.26]],.017,8)
    for y in (.95,1.15,1.35,1.58,1.8):k.tube('Graphite',[[-.66,y,L+.05-max(0,y-belt)*.22],[-.36,y,L+.05-max(0,y-belt)*.22]],.014,8)
    for s in (-1,1):k.box('Stop',s*(w-.10),1.08,L-.045,.12,.25,.05,.01)
    k.box('Graphite',0,.64,L+.04,w*1.9,.17,.16,.04)
    for z in (-wb,wb):shock(k,w*.66,R+.04,1.0,z)
    mirror(k,w-.02,belt+.17,-.88)

def titan(k,c):
    w,L,wb,belt,roof,*_,R=c['size'];cw=w*.80;ra=R*1.30
    k.prism('Graphite',fillet([(-L+.36,.62),(-L+.75,.50),(wb-.5,.50),(wb-.2,.72),(wb-.2,.80),(-L+.36,.78)],k,.04),-cw*.72,cw*.72,.04,False)
    # Cab and nose.
    body=[(1.0,.66,.03),(-wb+ra*1.15,.66,.03),(-wb+ra*.95,.98,.08),(-wb+ra*.5,1.16,.10),(-L+.30,1.10,.08),(-L+.20,.98,.05),(-L+.12,1.12,.05),(-L+.34,belt-.06,.08),(-1.0,belt+.06,.04),(1.0,belt+.06,.03)]
    k.prism('Paint',fillet(body,k),-cw,cw,.06,False,5)
    # Huge flared front wings and rear quarters.
    def wing(zc,front,back,top,x0):
        a=np.linspace(.12,PI-.12,k.n(22))
        arcp=[(zc+ra*np.cos(t),R+ra*.98*np.sin(t),0) for t in a]
        k.prism('Paint',fillet([*arcp,(front,.94,.05),(front+.10,top-.08,.10),(zc-.1,top,.16),(back,top-.05,.05),(back,.80,.03)],k),x0,w,.075,True,5)
    wing(-wb,-L+.06,-wb+ra+.34,belt+.03,cw-.12);wing(wb,wb-ra-.30,wb+ra+.22,belt+.10,cw-.10)
    k.prism('Paint',fillet([(-L+.02,.82),(-L+.30,.70),(-L+.40,.96),(-L+.30,1.10),(-L+.08,1.06)],k,.05),-w*.86,w*.86,.09,False,4)
    k.box('Intakes',0,.96,-L+.03,.92,.16,.06,.03)
    for s in (-1,1):
        k.box('Crystal',s*.70,1.0,-L+.10,.30,.13,.08,.03)
        for j in (-1,1):k.box('LED',s*.70+j*.07,1.0,-L+.055,.09,.06,.012,.01)
    k.prism('Brightwork',fillet([(-L+.06,.80),(-L+.5,.52),(-L+.62,.54),(-L+.12,.84)],k,.015),-.56,.56,.02,False)
    k.prism('Paint',fillet([(-1.9,belt-.02),(-1.10,belt+.03),(-1.12,belt+.15),(-1.80,belt+.07)],k,.04),-.36,.36,.05,False)
    for s in (-1,1):k.box('Intakes',s*.60,belt+.03,-1.36,.24,.012,.34,.003)
    # Doors and livery.
    q=cw+.0015
    k.line([(-.86,belt+.03),(-.92,.74),(.30,.74),(.36,belt+.03)],q)
    k.decal('Livery',[(-.80,.72),(.0,.72),(.98,belt-.06),(.98,belt+.03),(.30,belt+.03)],cw+.0014)
    for zc in (-wb,wb):
        t=belt+(.03 if zc<0 else .10)
        k.decal('Livery',[(zc-.40,t-.19),(zc+.48,t-.19),(zc+.58,t-.08),(zc-.36,t-.08)],w+.002)
        k.decal('Accent',[(zc-.44,t-.23),(zc+.44,t-.23),(zc+.465,t-.205),(zc-.43,t-.205)],w+.002)
    digits(k,'50',cw+.003,1.02,-.22,1.02)
    glasshouse(k,belt+.06,roof,(-1.0,-.40,.50,.86),cw-.03,.20,[(.30,.08)])
    cabin(k,1.0,-.12,cw)
    k.prism('Paint',fillet([(-.34,roof-.02),(.42,roof-.02),(.42,roof+.04),(-.10,roof+.13),(-.34,roof+.11)],k,.03),-.24,.24,.03,False);k.box('Intakes',0,roof+.055,-.345,.38,.09,.02,.01)
    bar(k,roof+.19,-.30,1.24,12)
    for s in (-1,1):
        k.box('Graphite',s*.5,roof+.09,-.28,.02,.16,.06,.004);lamp(k,s*.30,.88,-L-.02,.085,.07,'Trim')
    # Open rear frame, twin spares, fuel cell.
    T=lambda m,r=.034:k.tube('Accent',m,r,12,True)
    T([[cw-.10,roof-.10,.56],[cw-.12,belt+.22,1.35],[cw-.14,belt+.10,L-.30],[cw-.14,.86,L-.18]]);T([[cw-.10,belt+.02,.95],[cw-.12,belt+.22,1.35]],.028);T([[cw-.14,.78,1.0],[cw-.14,belt+.10,L-.30]],.028)
    for y,z in ((belt+.22,1.35),(belt+.10,L-.30),(.86,L-.18)):k.tube('Accent',[[-cw+.13,y,z],[cw-.13,y,z]],.03,12)
    k.box('Trim',0,.84,1.65,cw*1.5,.05,1.5,.01);k.box('Alloy',0,1.0,1.18,.9,.3,.36,.04)
    for j,z in enumerate((1.66,1.98)):spare(k,R*.96,.30,(0,1.22+.02*j,z))
    for s in (-1,1):
        k.box('Stop',s*.62,belt+.02,L-.24,.22,.07,.04,.012)
        k.tube('Brightwork',[[s*.36,.72,.9],[s*.44,.70,1.9],[s*.44,.80,L-.1]],.05,12)
    k.box('Stop',0,belt+.30,1.36,.5,.04,.04,.01)
    # Exposed long-travel suspension.
    for z in (-wb,wb):
        k.tube('Graphite',[[-w+.16,R,z],[w-.16,R,z]],.06 if z>0 else .03,12)
        for y,o in ((.62,.34),(.62,-.30),(.82,.2),(.82,-.2)):k.tube('Accent',[[.40,y,z+(o if z<0 else -abs(o)*2.4)],[w-.28,R+(.06 if y>.7 else -.06),z]],.028,10,True)
    k.lathe('Graphite',[(.001,-.2),(.15,-.14),(.19,0),(.15,.14),(.001,.2)],(0,R,wb),'x',18)
    for o in (-.10,.10):
        shock(k,w*.66,R+.05,1.14,-wb+o);shock(k,w*.64,R+.05,1.28,wb-.25+o)
    for zc in (-wb,wb):k.box('Trim',w-.18,.47,zc+R*1.36,.32,.30,.012,.003,True)
    mirror(k,cw-.02,belt+.18,-.72)

def boreal(k,c):
    """Cab-over expedition truck on balloon tyres, with a cargo box behind."""
    w,L,wb,belt,roof,w0,w1,r0,r1,R=c['size'];ra=R*1.16;sill=.92
    under(k,R,wb,w,L,.62,.98)
    z0=-L+.02;back=-.42
    cab=[(back,sill,.04),(-wb+ra*1.02,sill,.03),*arch(k,-wb,R,ra,sill),(z0+.10,sill,.06),(z0,sill+.22,.08),(z0+.02,belt-.1,.08),(z0+.14,belt,.06),(back,belt,.03)]
    k.prism('Paint',fillet(cab,k),-w,w,.09,False,5)
    glasshouse(k,belt-.02,roof,(w0-.12,w1-.10,back-.16,back-.04),w-.02,.07,[(-1.32,.10)],tw=.07)
    cabin(k,1.32,-1.36,w)
    # Face: dark grille band, square lamps and a steel bumper.
    k.box('Trim',0,1.28,z0+.005,w*1.62,.30,.05,.05)
    for y in np.linspace(1.19,1.37,4):k.box('Graphite',0,y,z0-.025,w*.86,.026,.03,.008)
    for s in (-1,1):
        k.box('Crystal',s*w*.62,1.28,z0-.02,.30,.22,.03,.02)
        for j in (-1,1):k.box('LED',s*w*.62+j*.07,1.29,z0-.036,.10,.10,.012,.02)
        k.box('Reflector',s*w*.86,1.28,z0-.012,.06,.16,.03,.01)
    k.prism('Graphite',fillet([(z0-.20,.86),(z0-.02,.74),(z0+.16,.78),(z0+.16,1.04),(z0-.16,1.04)],k,.04),-w*.97,w*.97,.06,False)
    k.lathe('Brightwork',[(.001,-.2),(.06,-.2),(.06,.2),(.001,.2)],(0,1.07,z0-.08),'x',16)
    for s in (-1,1):
        k.tube('Crimson',[[s*.62,.90,z0-.19],[s*.62,.90,z0-.27],[s*.62,.97,z0-.28],[s*.62,.99,z0-.20]],.02,8);lamp(k,s*.36,.92,z0-.20,.07,.05,'Trim')
    # Cargo box with panel ribs, cases, a side window and a rear door.
    b0,b1,top=back+.10,L-.04,roof+.10
    k.prism('Plate',fillet([(b0,1.04),(b1-.05,1.04),(b1,1.16),(b1,top-.10),(b1-.10,top),(b0+.16,top),(b0,top-.22)],k,.05),-w,w,.06,False,4)
    for z in np.linspace(b0+.28,b1-.28,5):k.box('Graphite',w+.004,(1.06+top)/2,z,.018,top-1.20,.035,.004,True)
    q=w+.006
    k.decal('Livery',[(b0+.04,1.22),(b1-.05,1.22),(b1-.05,1.46),(b0+.5,1.46)],w+.0025);k.decal('Accent',[(b0+.56,1.49),(b1-.05,1.49),(b1-.05,1.545),(b0+.62,1.545)],w+.0025)
    k.decal('Livery',[(z0+.30,1.09),(back-.02,1.09),(back-.02,1.22),(z0+.24,1.22)],w+.0022)
    for s in (-1,1):k.box('Smoke',s*(w+.002),1.88,.82,.02,.34,.62,.04)
    digits(k,'88',w+.008,1.93,1.86,1.05)
    k.line([(back-.10,belt),(back-.12,sill+.10),(-1.52,sill+.10),(-1.56,belt)],q);handles(k,w,belt-.10,(back-.28,))
    flares(k,(-wb,wb),R,ra,w-.10,w+.15,t=.09)
    for s in (-1,1):
        for z in (-.46,.30):k.box('Trim',s*(w-.10),.82,z,.24,.34,.56,.04)
        k.tube('Graphite',[[s*(w+.10),.60,-.72],[s*(w+.10),.60,.72]],.045,12)
        k.box('Stop',s*(w-.13),1.16,L+.0,.14,.22,.04,.012);k.tube('Graphite',[[s*.30,1.10,L+.02],[s*.30,top-.06,L+.02]],.017,8)
    for y in np.linspace(1.16,top-.14,6):k.tube('Graphite',[[-.30,y,L+.03],[.30,y,L+.03]],.014,8)
    k.box('Graphite',0,.82,L-.06,w*1.8,.18,.16,.04)
    # Roof: light bar, rack, drums and a flag-high exhaust stack.
    bar(k,roof+.10,w1+.02,1.5,12)
    rack(k,top+.06,b0+.30,b1-.25,w*.78,slats=8)
    k.box('Trim',-.30,top+.19,.40,.78,.22,.9,.05);spare(k,R*.96,.36,(.30,top+.26,1.55),'y')
    for z in (.1,.36):k.box('Crimson',.46,top+.23,z,.36,.28,.17,.03)
    k.tube('Brightwork',[[w-.06,1.0,back+.02],[w-.02,1.5,back+.03],[w-.02,top+.18,back+.03],[w-.02,top+.28,back+.12]],.052,14)
    k.tube('Trim',[[-w+.04,1.1,back+.02],[-w+.02,1.6,back+.03],[-w+.02,top+.14,back+.03]],.06,12);k.box('Trim',-w+.02,top+.20,back+.0,.17,.17,.2,.03)
    for z in (-wb,wb):shock(k,w*.62,R+.05,1.18,z)
    mirror(k,w-.02,belt+.20,w0+.16)

def monsoon(k,c):
    """Low, wide rally raid prototype: short cab, pontoon wings, tall intake."""
    w,L,wb,belt,roof,w0,w1,r0,r1,R=c['size'];cw=w*.74;ra=R*1.24
    k.prism('Graphite',fillet([(-L+.30,.50),(-L+.62,.40),(L-.60,.40),(L-.28,.56),(L-.28,.70),(-L+.30,.66)],k,.04),-cw*.86,cw*.86,.04,False)
    # Centre body with a falling nose and a short fastback tail.
    body=[(L-.30,.56,.05),(-L+.46,.54,.05),(-L+.10,.66,.06),(-L+.06,.78,.06),(-L+.34,.93,.14),(w0-.04,belt+.02,.10),(r1,belt+.14,.12),(L-.14,belt+.06,.08),(L-.08,.86,.06)]
    k.prism('Paint',fillet(body,k),-cw,cw,.09,False,6)
    def wing(zc,front,back,top,x0):
        a=np.linspace(.10,PI-.10,k.n(24))
        arcp=[(zc+ra*np.cos(t),R+ra*.97*np.sin(t),0) for t in a]
        k.prism('Paint',fillet([*arcp,(front,.64,.06),(front+.03,.80,.14),(zc-.30,top-.02,.30),(zc+.16,top,.30),(back-.02,top-.26,.16),(back,.58,.05)],k),x0,w,.12,True,6)
    wing(-wb,-L+.06,-wb+ra+.20,belt-.04,cw-.16);wing(wb,wb-ra-.36,L-.08,belt+.16,cw-.16)
    # Sills join the wings. The gap above them is the side intake.
    k.prism('Paint',fillet([(-wb+ra+.02,.46),(wb-ra-.06,.46),(wb-ra-.02,.72),(-wb+ra+.04,.66)],k,.05),cw-.10,w-.03,.06,True)
    k.box('Intakes',cw+.06,.86,wb-ra-.33,.20,.30,.06,.02,True)
    # Nose: lower intake, slim lamps, pod lights and a skid plate.
    f=-L+.06
    k.box('Intakes',0,.74,f+.01,.98,.16,.07,.03);k.box('Graphite',0,.74,f-.028,.94,.022,.02,.006)
    for s in (-1,1):
        k.prism('Crystal',fillet([(f-.005,.80),(f+.10,.80),(f+.16,.885),(f+.06,.885)],k,.012),min(s*.60,s*1.02),max(s*.60,s*1.02),.01,False)
        for j in range(3):k.box('LED',s*(.68+j*.13),.838,f+.016,.085,.034,.03,.008)
        k.box('Intakes',s*.80,.66,f+.03,.30,.13,.06,.03)
        k.box('Intakes',s*.36,.985,-1.40,.30,.012,.30,.003)
    k.prism('Brightwork',fillet([(f-.02,.60),(f+.40,.40),(f+.52,.42),(f+.04,.64)],k,.015),-.60,.60,.02,False)
    k.tube('Graphite',[[-.60,.66,f-.04],[-.56,.94,f-.02],[.56,.94,f-.02],[.60,.66,f-.04]],.024,10)
    for x in (-.42,-.14,.14,.42):lamp(k,x,1.02,f+.01,.085,.06,'Trim')
    # Doors, stripes and numbers.
    q=cw+.0015
    k.line([(w0+.22,belt+.05),(w0+.16,.70),(.42,.70),(.52,belt+.08)],q)
    k.decal('Livery',[(w0+.10,.68),(-.20,.68),(.50,belt+.06),(-.06,belt+.04)],cw+.0012)
    for zc,top in ((-wb,belt-.04),(wb,belt+.16)):k.decal('Livery',[(zc-.32,top-.14),(zc+.28,top-.14),(zc+.20,top-.07),(zc-.22,top-.07)],w+.002)
    digits(k,'12',cw+.003,.92,.08,.95)
    glasshouse(k,belt+.06,roof,(w0,w1,r0,r1),cw-.03,.24,[(r0-.10,.10)],tw=.06)
    cabin(k,.92,.02,cw)
    # Tall roof intake, light bar, spine and a full-width wing.
    k.prism('Paint',fillet([(w1+.02,roof-.02),(r0+.30,roof-.08),(r0+.10,roof+.05),(w1+.22,roof+.17),(w1+.04,roof+.16)],k,.04),-.20,.20,.05,False,4);k.box('Intakes',0,roof+.075,w1+.018,.30,.12,.03,.02)
    bar(k,roof+.035,w1-.03,.40,4)
    for s in (-1,1):
        k.prism('Trim',fillet([(L-.58,belt+.06),(L-.34,belt+.06),(L-.06,belt+.52),(L-.28,belt+.52)],k,.03),min(s*.62,s*.65),max(s*.62,s*.65),.01,False)
        k.box('Trim',s*(w-.06),belt+.50,L-.12,.03,.26,.46,.01)
        k.box('Stop',s*.74,belt-.06,L-.085,.46,.05,.04,.015);k.box('Intakes',s*.62,.86,L-.075,.40,.20,.03,.02)
        k.tube('Brightwork',[[s*.22,.72,L-.5],[s*.22,.74,L-.02]],.055,14)
    k.prism('Paint',fillet([(L-.36,belt+.50),(L+.06,belt+.56),(L+.05,belt+.60),(L-.36,belt+.545)],k,.012),-w+.06,w-.06,.012,False)
    k.box('Stop',0,belt+.30,r1+.12,.42,.035,.03,.01)
    # Spare wheels lie flat in the open bay under the wing.
    k.box('Graphite',0,.70,L-.16,w*1.3,.16,.10,.03)
    for z in (-wb,wb):
        shock(k,w*.66,R+.05,1.0,z)
        for y,o in ((.46,.30),(.46,-.26),(.66,.18),(.66,-.18)):k.tube('Graphite',[[.40,y,z+o],[w-.26,R+(.05 if y>.6 else -.05),z]],.026,10,True)
        k.tube('Graphite',[[-w+.16,R,z],[w-.16,R,z]],.035,10);k.box('Trim',w-.18,.40,z+R*1.34,.30,.28,.012,.003,True)
    mirror(k,cw-.02,belt+.20,w0+.24)

BUILD={'Tusk 4':tusk,'Dingo':dingo,'Boulder LT':boulder,'Safar':safar,'Titan TT':titan,'Boreal 4':boreal,'Monsoon T1':monsoon}
# Stripe, frame or second stripe, roof and number plate.
COLORS={'Tusk 4':([.02,.022,.025],[.9,.36,.02],WHITE),'Dingo':(WHITE,[.035,.04,.05],WHITE),'Boulder LT':([.62,.63,.65],[.03,.03,.03],WHITE),
        'Safar':([.85,.36,.03],[.05,.045,.04],[.74,.72,.64]),'Titan TT':([.85,.07,.03],[.04,.045,.055],[.86,.87,.86]),
        'Boreal 4':([.93,.30,.03],[.02,.05,.10],[.84,.87,.9]),'Monsoon T1':([.93,.62,.04],[.015,.018,.022],WHITE)}
# Rim colour, rim to tyre ratio, spoke style, tyre width.
RIMS={'Tusk 4':([.05,.055,.065],.56,0,.30),'Dingo':([.62,.64,.67],.54,1,.30),'Boulder LT':([.05,.055,.065],.56,2,.31),'Safar':([.72,.70,.63],.54,0,.28),'Titan TT':([.60,.62,.66],.52,1,.36),
      'Boreal 4':([.07,.075,.085],.48,2,.48),'Monsoon T1':([.86,.60,.06],.55,1,.34)}

def build(car,fleet):
    source=gzip.decompress(next(Path('cars').glob(('46' if fleet else '10')+'-*.bin')).read_bytes())
    base=json.loads(source[20:20+struct.unpack_from('<I',source,12)[0]])
    mats={m['name']:m for m in base['materials']}
    livery,accent,plate=COLORS[car['name']]
    def finish(name,c,metal=.08,rough=.36):
        mats[name]=dict(name=name,doubleSided=True,pbrMetallicRoughness=dict(baseColorFactor=[*c,1],metallicFactor=metal,roughnessFactor=rough))
    rim,ratio,style,width=RIMS[car['name']]
    finish('Livery',livery);finish('Accent',accent,.3,.42);finish('Plate',plate,.05,.4)
    finish('Leather',[.05,.05,.055],0,.7);finish('Alloy',rim,.5,.36);finish('Trim',[.014,.015,.018],.05,.62);finish('Graphite',[.028,.03,.034],.45,.48)
    if 'Reflector' not in mats:finish('Reflector',[.8,.16,.01])
    finish('Smoke',[.012,.022,.032],.2,.07)
    if not fleet:
        mats['Smoke']['pbrMetallicRoughness']['baseColorFactor'][3]=.58;mats['Smoke']['alphaMode']='BLEND'
    k=Kit(fleet);BUILD[car['name']](k,car)
    R=car['size'][9];t=Kit(fleet);wheel(t,R,width,'Alloy',ratio,style)
    return pack(car,fleet,k,t,mats,base['extensionsUsed'],width)

def pack(car,fleet,k,t,mats,extensions,width,track=None,wing=None,paint=None):
    """Shared glTF writer for the garage and grid. Reuse one wheel mesh four times."""
    blob=bytearray();doc=dict(asset=dict(version='2.0',generator='overdrive trucks.py'),scene=0,scenes=[dict(nodes=[0])],extensionsUsed=extensions,
        nodes=[dict(name=car['name'].replace(' ','_'),children=[1]),dict(name='Coachwork',children=[])],meshes=[],materials=[],accessors=[],bufferViews=[],buffers=[{}])
    ids={}
    def put(data,kind,typ):
        blob.extend(bytes(-len(blob)%4));raw=data.astype(kind).tobytes()
        doc['bufferViews'].append(dict(buffer=0,byteOffset=len(blob),byteLength=len(raw)));blob.extend(raw)
        a=dict(bufferView=len(doc['bufferViews'])-1,componentType=5126 if kind=='<f4' else 5123,count=data.size if typ=='SCALAR' else len(data),type=typ)
        if typ=='VEC3':a.update(min=data.astype('<f4').min(0).tolist(),max=data.astype('<f4').max(0).tolist())
        doc['accessors'].append(a);return len(doc['accessors'])-1
    def part(mat,group):
        p=np.vstack([g[0] for g in group]);n=np.vstack([g[1] for g in group])
        f=np.vstack([g[2]+o for g,o in zip(group,np.cumsum([0]+[len(g[0]) for g in group]))])
        assert len(p)<65536,(mat,len(p))
        if mat not in ids:ids[mat]=len(doc['materials']);doc['materials'].append(mats[mat])
        doc['meshes'].append(dict(primitives=[dict(attributes=dict(POSITION=put(p,'<f4','VEC3'),NORMAL=put(n,'<f4','VEC3')),indices=put(f.ravel(),'<u2','SCALAR'),material=ids[mat])]))
        if mat=='Paint' and paint:
            doc['meshes'][-1]['primitives'][0]['attributes']['COLOR_0']=put(paint(p),'<f4','VEC3')
        return len(doc['meshes'])-1,len(f)
    def node(**n):doc['nodes'].append(n);return len(doc['nodes'])-1
    total=0
    for mat,g in k.out.items():
        m,c=part(mat,g);total+=c;doc['nodes'][1]['children'].append(node(name=mat,mesh=m))
    if wing:
        group=node(name='Airbrake',children=[])
        doc['nodes'][1]['children'].append(group)
        for mat,g in wing.out.items():
            m,c=part(mat,g);total+=c;doc['nodes'][group]['children'].append(node(name=mat,mesh=m))
    rims=[(mat,*part(mat,g)) for mat,g in t.out.items()];total+=4*sum(r[2] for r in rims)
    R=car["size"][9]
    w,_,wb=car['size'][:3];track=w-width/2+.02 if track is None else track
    for side,x in (('L',-track),('R',track)):
        for end,z in (('F',-wb),('R',wb)):
            kids=[node(name=mat,mesh=m) for mat,m,_ in rims]
            turn=node(children=kids,**({'matrix':[-1,0,0,0,0,1,0,0,0,0,-1,0,0,0,0,1]} if side=='L' else {}))
            doc['nodes'][0]['children'].append(node(name='Wheel_'+end+side,children=[turn],matrix=[1,0,0,0,0,1,0,0,0,0,1,0,x,R,z,1]))
    blob.extend(bytes(-len(blob)%4));doc['buffers'][0]['byteLength']=len(blob)
    meta=json.dumps(doc,separators=(',',':')).encode();meta+=b' '*(-len(meta)%4)
    print(car['name'],'grid' if fleet else 'player',total,'triangles')
    return struct.pack('<4sIIII',b'glTF',2,len(meta)+len(blob)+28,len(meta),0x4e4f534a)+meta+struct.pack('<I4s',len(blob),b'BIN\0')+blob
