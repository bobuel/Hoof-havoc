import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const {sin,cos,PI,abs,min,max,sqrt,hypot}=Math, V=(...a)=>new T.Vector3(...a), clamp=(x,a,b)=>max(a,min(x,b))
export function rng(n){return ()=>((n=(1664525*n+1013904223)>>>0)/4294967296)}
export function group(parent,x=0,y=0,z=0){let o=new T.Group();parent.add(o);o.position.set(x,y,z);return o}
let ball=new T.IcosahedronGeometry(1,1),small=new T.IcosahedronGeometry(1,0), rock=new T.DodecahedronGeometry(1), cube=new T.BoxGeometry(),mat=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide}), cylinders=new Map()
// Warm, grazing-angle light on silhouettes. The sunward side carries more gold.
const characters=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.57,metalness:.18})
characters.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.65);
 float key=clamp(dot(normal,normalize(vec3(-.68,.38,-.56)))+.46,.0,1.);
 outgoingLight+=vec3(1.,.54,.154)*edge*(.09+key*.6);
 #include <opaque_fragment>`)
}
export function draw(p,g,c,x,y,z,w=1,h=1,d=1,tilt=0,roll=0){
 let o=new T.Mesh(g,mat);o.userData.color=c;o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(tilt,0,roll);p.add(o);return o
}
export const oval=(p,...a)=>draw(p,a[4]<.09?small:ball,...a), lump=(p,...a)=>draw(p,rock,...a),box=(p,...a)=>draw(p,cube,...a)
export function cyl(p,c,x,y,z,rt,rb,h,n=9,tilt=0,roll=0){
 let k=rt/rb+'-'+n;if(!cylinders.has(k))cylinders.set(k,new T.CylinderGeometry(rt/rb,1,1,n))
 return draw(p,cylinders.get(k),c,x,y,z,rb,h,rb,tilt,roll)
}
const up=V(0,1,0)
export function rod(p,c,a,b,r,s=r,n=7){
 let t=V(...b).sub(V(...a)),o=cyl(p,c,...V(...a).lerp(V(...b),.5).toArray(),s,r,t.length(),n)
 o.quaternion.setFromUnitVectors(up,t.normalize());return o
}
export function chain(p,c,pts){for(let i=1;i<pts.length;i++)rod(p,c,pts[i-1].slice(0,3),pts[i].slice(0,3),pts[i-1][3],pts[i][3])}
export function bake(g,material=mat){
 let items=[];g.updateWorldMatrix(true,true);let inv=g.matrixWorld.clone().invert()
 g.traverse(o=>{if(!o.isMesh)return
 let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.deleteAttribute('uv');a.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
 let col=new T.Color(o.userData.color),colors=new Float32Array(a.attributes.position.count*3)
 for(let i=0;i<colors.length;i+=3)col.toArray(colors,i)
 a.setAttribute('color',new T.BufferAttribute(colors,3));items.push(a)})
 let m=new T.Mesh(mergeGeometries(items),material);g.clear();g.add(m);return m
}
// All animals face negative Z. The saddle moves with the spine. Each leg has a planted foot phase.
const black=0x24182c,ink=0x211526,leather=0x58282a, gold=0xffb43b,ivory=0xffefc3,white=0xfffaf0,teal=0x00c3bd
export function mount(parent,type,kit,friendly=false){
 const hero=type==='horse',rhino=type==='rhino',bird=type==='bird',bull=type==='bull',boss=type==='mammoth',pig=type==='boar'
 const root=group(parent),animal=group(root),spine=group(animal),base=group(spine),head=group(spine,0,1.52,-.69),tail=group(spine,0,1.49,1),legs=[]
 const fur=rhino?0x586578:hero?0xb9491f:bird?0x212340:bull?0x733228:boss?0x514051:0x543448,mane=hero?0x411e28:bull?0x391d25:0x2d2031,accent=hero||friendly?teal:boss?gold:0xf33421
 let coat=fur
 let tall=bird?1.64:boss?2:rhino?1.88:1.75
 if(bird){
 oval(base,fur,0,1.27,0,.53,.54,.85)
 for(let s of [-1,1]){oval(base,0xf3dcc4,.4*s,1.33,.24,.22,.36,.69,-.3);lump(base,black,.48*s,1.4,.18,.21,.34,.61,-.29)}
 chain(head,0xbb7157,[[0,-.26,.21,.22],[0,.51,-.18,.13],[0,1.18,-.08,.097],[0,1.57,-.35,.14]])
 oval(head,0xb47350,0,1.58,-.39,.245,.22,.26)
 rod(head,gold,[0,1.55,-.5],[0,1.51,-.96],.17,.024)
 for(let s of [-1,1]){oval(head,white,.155*s,1.64,-.55,.095,.108,.1);oval(head,black,.17*s,1.66,-.63,.048,.061,.051)}
 for(let s of [-1,1])for(let i=0;i<8;i++){
 oval(base,i%2?0x465471:0x262639,s*(.484+.012*i),1.53-i*.041,-.183+i*.106,.108,.164,.44,-.58)
 rod(head,i%2?0xe6ad5f:0xb33911,[.04*s,1.71,-.363],[s*(.05+i*.024),2.06-.043*i,-.09+.05*i],.058,.002)
 }
 for(let i=-1;i<=1;i++)lump(tail,ivory,.15*i,.16,-.12,.15,.44,.18,.89)
 }else if(rhino){
 // A low ironclad silhouette, with a double horn and riveted shoulder plates.
 oval(base,fur,0,1.34,.07,.76,.8,1.26)
 oval(base,0x424a5d,0,1.55,-.56,.82,.8,.82)
 oval(head,fur,0,-.16,-.79,.65,.68,.94)
 oval(head,0x414756,0,-.42,-1.46,.51,.36,.54)
 chain(head,ivory,[[0,-.2,-1.62,.26],[0,.23,-1.77,.16],[0,.6,-1.92,.088],[0,1.04,-1.96,.003]])
 chain(head,0xd0b67b,[[0,.21,-1.17,.18],[0,.69,-1.26,.006]])
 for(let s of [-1,1]){
   oval(head,black,s*.22,-.39,-1.905,.092,.073,.06)
   oval(head,0x261d24,s*.48,-.02,-1.26,.14,.108,.1)
   oval(head,0xffae2b,s*.5,.01,-1.31,.089,.044,.067)
   oval(head,fur,s*.43,.526,-.43,.14,.274,.13,-.28,-s*.4)
   for(let i=0;i<4;i++){
     let z=-.88+i*.488
     oval(base,0x23354b,s*.639,1.53,z,.24,.535,.374)
     oval(base,0xad7230,s*.703,1.55,z,.208,.461,.307)
     oval(base,0x546b83,s*.73,1.57,z,.193,.43,.281)
     oval(base,gold,s*.922,1.61,z,.04,.065,.065)
   }
   rod(head,leather,[s*.55,-.17,-1.07],[s*.53,.315,-.65],.083)
 }
 rod(tail,black,[0,0,0],[0,-.64,.21],.066,.036)
 }else{
 oval(base,fur,0,1.32,.08,.65,boss?.86:.67,1.18)
 oval(base,mane,0,1.52,-.55,.72,.78,.78)
 oval(head,fur,0,-.08,-.57,.66,.65,.6)
 oval(head,mane,0,.3,-.5,.72,.54,.65)
 for(let i=-3;i<=3;i++)lump(head,mane,.175*i,.18,-.93,.19,.38,.24)
 let rr=rng(34)
 for(let side of [-1,1])for(let j=0;j<29;j++){
 let a=rr()*3.8-.61,x=side*(.33+rr()*.31),y=.137+.39*cos(a),z=-.63-.345*sin(a)
 rod(head,choiceFur(j),[x*.87,y,z],[x*1.17,y-.201-rr()*.288,z-.09],.133,.005,5)
 }
 function choiceFur(j){return j%3?mane:fur}
 for(let side of [-1,1]){
 oval(head,0x321922,.418*side,-.022,-1.011,.145,.104,.105)
 rod(head,gold,[.17*side,.027,-1.175],[.56*side,.134,-1.057],.029)
 if(boss){
 for(let j=0;j<5;j++)cyl(head,0xd5ad5a,(.138*j+.024)*side,.626-.045*j,-.91,.002,.084,.48-.05*j,8,0,-side*.17)
 for(let j=0;j<4;j++)oval(head,0x51344a,side*(.747+j*.085),.146-j*.05,-.35,.244,.566-j*.054,.134)
 }
 }
 if(bull||boss){
 let plate=boss?gold:0x8596ad
 for(let j=0;j<3;j++){
 box(head,plate,0,.48-j*.185,-1.093,.89-j*.23,.188,.085,-.12)
 for(let side of [-1,1])oval(head,gold,side*(.37-j*.114),.46-j*.18,-1.151,.035,.035,.027)
 }
 box(head,boss?0xff2534:gold,0,.345,-1.177,.195,.195,.071,0,.785)
 }
 if(!boss)oval(head,pig?0x8a3c35:0x342338,0,-.31,-1.06,pig?.37:.44,.256,.27)
 for(let s of [-1,1]){
 oval(head,black,.145*s,-.31,-1.29,.067,.085,.04)
 oval(head,new T.Color(4.8,.39,.016),.42*s,-.046,-1.102,.069,.044,.048)
 lump(head,boss?fur:mane,.67*s,.099,-.39,boss?.39:.22,boss?.59:.14,.16)
 if(bull)chain(head,ivory,[[.45*s,.25,-.64,.183],[.82*s,.216,-.68,.131],[1.024*s,.267,-.72,.098],[1.224*s,.428,-.713,.068],[1.32*s,.72,-.679,.009]])
 else chain(head,ivory,[[.34*s,-.43,-.89,.16],[.63*s,-.5,-1.32,.124],[.788*s,-.361,-1.525,.088],[(boss?.944:.796)*s,boss?-.098:-.239,boss?-1.86:-1.624,.054],[(boss?1.037:.861)*s,boss?.31:-.03,boss?-2:-1.69,.004]])
 }
 if(boss)chain(head,fur,[[0,-.16,-.88,.34],[0,-.9,-1.38,.214],[0,-1.08,-1.82,.126],[0,-.84,-2.13,.12]])
 rod(tail,black,[0,0,0],[0,-.66,.38],.062,.027)
 }
 for(let s of [-1,1]) for(let front of bird?[false]:[false,true]){
 let hip=group(animal,s*(bird?.23:hero?.29:.39),1.39,bird?0:front?-.647:.72),upper=group(hip),lower=group(hip),foot=group(hip)
 let leg=bird?0xffad67:fur,w=bird?.078:rhino?.226:hero?.14:boss?.26:.185
 rod(upper,leg,[0,0,0],[0,-.77,0],w*1.62,w*.81)
 if(!bird)oval(upper,front?fur:coat,0,-.21,0,w*1.4,.39,w*1.79)
 rod(lower,bird?leg:boss?fur:mane,[0,.035,0],[0,-1,0],w*.87,w*.71)
 if(hero)rod(lower,ivory,[0,-.65,0],[0,-.98,0],.099,.102)
 cyl(foot,bird?gold:black,0,0,-.028,w*.82,w*1.07,.155)
 if(bird)lump(foot,gold,0,0,-.15,.103,.105,.31)
 ;[upper,lower,foot].forEach(g=>bake(g));legs.push({hip,upper,lower,foot,front,off:bird?s*PI*.5:(front?0:2.5)+s*.51})
 }
 // Saddle blanket, stirrups and bedroll
 let saddle=group(base,0,tall,0)
 box(saddle,leather,0,.24,.09,1.04,.28,1.08)
 for(let s of [-1,1]){
 box(saddle,accent,.498*s,.076,.135,.083,.56,.958)
 box(saddle,ivory,.545*s,-.12,.135,.016,.045,.934)
 box(saddle,leather,.55*s,.055,.423,.19,.369,.387)
 box(saddle,0xa55126,.559*s,.17,.422,.21,.17,.405)
 box(saddle,gold,.67*s,.087,.422,.045,.093,.09)
 }
 rod(saddle,0xcc8a49,[-.52,.41,.51],[.52,.41,.51],.15)
 for(let s of [-1,1])rod(saddle,black,[s*.33,.41,.51],[s*.385,.41,.51],.155)
 if(friendly){
   // The captured animal wears the champion's colors and a larger, trimmed saddlecloth.
   for(let s of [-1,1]){
     for(let j=0;j<4;j++){
       const x=s*(bird?.535:rhino?.852:.686),z=.16+j*.22,y=-.12+j*.013
       box(saddle,0x153455,x,y,z,.072,.64,.248,-.07)
       box(saddle,gold,x+s*.035,y-.257,z,.036,.04,.25,-.07)
       box(saddle,0x149d9d,x+s*.032,y-.16,z,.037,.07,.245,-.07)
       oval(saddle,gold,x+s*.053,y+.054,z,.044,.044,.044)
     }
   }
 }
 const rider=group(spine,0,tall+.36,0),torso=group(rider),cloak=group(torso),scarf=group(torso,0,.72,.123)
 const boots=[]
 for(let s of [-1,1]){
 const hip=group(rider,.17*s,.07,0),leg=group(hip,-.17*s,-.43,0)
 boots.push(hip)
 chain(leg,0x29253c,[[.17*s,.43,0,.192],[.546*s,.234,-.267,.151],[.587*s,-.147,-.046,.106]])
 rod(leg,leather,[.575*s,.028,-.16],[.591*s,-.27,-.026],.134,.106)
 oval(leg,black,.59*s,-.251,-.139,.137,.104,.222)
 box(leg,gold,.592*s,-.26,-.205,.299,.056,.058)
 bake(hip)
 }
 const suit=hero?0x0a5472:boss?0x622674:bird?0x203c7e:pig?0x961b1b:0x432037
 cyl(cloak,ink,0,.24,0,.299,.231,.554)
 cyl(cloak,0x8e462b,0,.127,0,.29,.289,.12)
 cyl(cloak,suit,0,.494,0,.418,.33,.43,8)
 cyl(cloak,accent,0,.59,0,.23,.484,.264,8)
 cyl(cloak,ivory,0,.477,0,.432,.471,.048,8)
 for(let s of [-1,1])box(cloak,ivory,s*.099,.448,.349,.055,.294,.042,0,-s*.783)
 box(cloak,gold,0,.573,.385,.13,.13,.035,0,.785)
 const steel=boss?0xa27749:pig?0x77555a:bird?0x365674:0x435166
 const hat=group(cloak,0,1.033,-.067)
 oval(hat,steel,0,.023,0,.242,.296,.254)
 cyl(hat,0x251c29,0,-.061,0,.247,.193,.251,14)
 cyl(hat,gold,0,.052,0,.256,.268,.032,14)
 cyl(hat,steel,0,-.159,-.025,.241,.182,.195,12)
 cyl(hat,gold,0,-.088,-.018,.25,.248,.021,12)
 box(hat,new T.Color(4,.171,.01),0,-.026,-.239,.32,.035,.049)
 box(hat,gold,0,-.026,-.272,.034,.154,.032)
 for(let s of [-1,1]){
 for(let j=0;j<3;j++){
 cyl(cloak,steel,(.31+j*.031)*s,.637-j*.067,0,.156,.215,.136,10,0,-s*.235)
 cyl(cloak,gold,(.323+j*.031)*s,.575-j*.067,0,.221,.216,.019,10,0,-s*.235)
 box(hat,ink,s*(.047+.036*j),-.161,-.241+.012*j,.014,.102,.025)
 }
 oval(hat,gold,.24*s,0,0,.048,.069,.068)
 if(!bird)chain(hat,boss?gold:ivory,[[s*.19,.12,.01,.087],[s*.334,.22,.01,.061],[s*.414,.432,-.053,.006]])
 else for(let j=0;j<4;j++)rod(hat,0xd38c2b,[s*.09,.199,0],[s*(.15+j*.061),.456-j*.044,.182],.058,.007)
 }
 if(boss)for(let i=0;i<9;i++)cyl(hat,gold,.211*sin(i*.698),.314,.211*cos(i*.698),.005,.092,.37)
 chain(scarf,accent,[[0,0,0,.121],[-.235,.026,.53,.11],[-.44,-.084,.88,.083],[-.51,.061,1.274,.006]])
 chain(scarf,suit,[[0,0,0,.092],[-.117,-.085,.47,.077],[-.245,-.195,1.07,.008]])
 const left=group(torso,-.307,.56,0),rein=group(left,.307,-.56,0)
 chain(rein,suit,[[-.307,.56,0,.128],[-.419,.306,-.22,.121],[-.24,.328,-.49,.088]])
 oval(rein,leather,-.246,.327,-.494,.1,.106,.124)
 const arm=group(torso,.341,.565,0),sleeve=group(arm),blade=group(arm,0,0,-.625),gun=group(arm,0,0,-.618)
 chain(sleeve,suit,[[0,0,0,.13],[.144,-.166,-.286,.109],[.024,0,-.56,.083]])
 oval(sleeve,leather,0,0,-.616,.113,.113,.121)
 cyl(blade,leather,0,0,0,.05,.047,.468)
 cyl(blade,gold,0,.158,0,.146,.146,.059)
 rod(blade,gold,[0,.163,.132],[0,-.151,.078],.028)
 chain(blade,hero?0xe0fcff:0xffb647,[[0,.185,0,.073],[0,1.253,.048,.068],[0,1.55,.182,.005]])
 for(let s of [-1,1]){
 rod(blade,steel,[0,1.12,0],[.031*s,1.37,.056],.169,.114)
 rod(blade,steel,[.046*s,1.08,.02],[s*.304,1.271,.021],.134,.09)
 rod(blade,0xfdf1ce,[s*.221,1.006,.012],[s*.34,1.429,.011],.041,.036)
 oval(blade,new T.Color(4,.177,.008),0,1.166,-.137,.041,.069,.061)
 }
 box(gun,black,0,.113,-.176,.123,.15,.555)
 box(gun,gold,0,.185,-.197,.075,.043,.481)
 cyl(gun,0x787377,0,.12,-.069,.106,.106,.18,8,PI*.5)
 ;[base,head,tail,cloak,scarf,left,sleeve,blade,gun].forEach(g=>bake(g))
 const scale=boss?1.35:rhino?1.12:pig?.86:1;animal.scale.setScalar(scale)
 kit.contact(0,.024,0,3.55*scale,5.24*scale);let sh=kit.group.children.at(-1);root.add(sh)
 let phase=0
 function pose(p,turn,attack=0,shoot=0,tell=0,side=1){
 phase=p;let bob=.093*sin(p*2+.65),rise=.095*cos(p)
 spine.position.y=bob;spine.rotation.x=rise*.56
 head.rotation.x=.088*sin(p+.35)-tell*.33;tail.rotation.x=.176*sin(p*2);tail.rotation.y=.258*sin(p)
 scarf.rotation.set(.12*sin(p*2),.156*cos(p)-turn,.15)
 torso.rotation.x=-.196+.084*sin(p)-tell*.28+shoot*.33;torso.rotation.z=-turn*.26
 rider.position.y=tall+.365+.042*cos(2*p)
 arm.rotation.x=shoot?.04+shoot*.31:-.255+tell*1.321
 arm.rotation.y=shoot?0:-.96-tell*.21;arm.rotation.z=0
 torso.rotation.y=0;blade.rotation.z=-.53;blade.rotation.x=-.38
 gun.visible=shoot>0||bird;blade.visible=!gun.visible
 if(attack>0){
 let k=clamp((attack-.16)/.62,0,1),f=sin(PI*attack)
 torso.rotation.y=side*(k-.52)*2.53*f
 arm.rotation.y=-.75+(k-.5)*1.49*f*side
 arm.rotation.x=.28*f;blade.rotation.z=-1.43*f;blade.rotation.x=-.79
 }
 for(let l of legs){
 let q=p+l.off,h=1.39+bob-l.hip.position.z*spine.rotation.x
 l.hip.position.y=h
 let z=-.69*sin(q),y=h-.085-max(0,cos(q))*.51
 let len=hypot(y,z),a=-Math.atan2(z,y)+(l.front?1:-1)*Math.acos(min(1,len/1.54))
 let ky=-.77*cos(a),kz=-.77*sin(a)
 l.upper.rotation.x=a;l.lower.position.set(0,ky,kz)
 l.lower.scale.y=hypot(y+ky,z-kz);l.lower.rotation.x=-Math.atan2(z-kz,y+ky)
 l.foot.position.set(0,-y,z);l.foot.rotation.x=-.52*max(0,cos(q))
 }
 }
 animal.traverse(o=>{if(o.isMesh){o.material=characters;o.castShadow=hero}})
 if(!hero){
 // One simplified shadow caster per hostile mount, including saddle and legs.
 let proxy=group(animal)
 lump(proxy,0,0,1.32,0,.556,.68,1.15)

 lump(proxy,0,0,bird?2.51:1.56,-1.25,.48,.49,.65)
 for(let s of [-1,1])for(let z of bird?[0]:[-.61,.61])rod(proxy,0,[s*.33,1.26,z],[s*.35,.05,z+.12],.176,.11,4)
 let shadow=bake(proxy);shadow.material=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})
 shadow.castShadow=true;shadow.layers.set(1)
 // The simplified rider shadow travels with the rider even after separation.
 let caster=lump(rider,0,0,.43,0,.469,.85,.41)
 caster.material=shadow.material;caster.castShadow=true;caster.layers.set(1)
 }
 // Cache the rigid pieces before detachment. Only fading actors need a
 // translucent material. Restore the shared opaque material on reuse.
 const pieces=[],casters=[],shadowOpacity=sh.material?.opacity
 animal.traverse(o=>{
   if(o.isMesh&&o.material===characters)pieces.push(o)
   else if(o.castShadow)casters.push(o)
 })
 let fading
 function fade(alpha){
   if(alpha<1&&!fading){
     fading=characters.clone()
     fading.onBeforeCompile=characters.onBeforeCompile
     fading.transparent=true;fading.forceSinglePass=true
   }
   if(fading)fading.opacity=alpha
   for(const mesh of pieces)mesh.material=alpha===1?characters:fading
   if(sh.material)sh.material.opacity=shadowOpacity*alpha
   for(const proxy of casters)proxy.visible=alpha>.5
 }
 pose(0,0)
 return {root,pose,fade,animal,spine,head,shadow:sh,seat:(tall+.365)*scale,rider,boots,left,torso,arm,gun,blade,height:scale*(tall+1.94),scale}
}
