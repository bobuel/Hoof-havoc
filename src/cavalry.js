import * as T from 'three'
import {slashPose} from './slash.js'
import {group,V,PI,sin,cos,max,min,clamp,hypot,rng} from './art.js'

// A sweep along the midline. Width, cross-section height and center vary independently.
function sweep(g,mat,rows,n=16,axis='z',warp){
 let positions=[],uv=[],idx=[]
 for(let j=0;j<rows.length;j++){
 const [z,y,w,h,x=0]=rows[j],v=j/(rows.length-1)
 for(let i=0;i<=n;i++){
 let a=i*PI*2/n,pt=V(x+w*sin(a),y+h*cos(a),z)
 if(axis==='y')pt.set(pt.x,z,-pt.y)
 if(warp)warp(pt,a,v,j)
 positions.push(...pt.toArray());uv.push(i/n,v);let k=j*(n+1)+i
 if(i*j)idx.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
 }}
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
 let norm=geo.attributes.normal
 for(let j=0;j<rows.length;j++){
 let k=j*(n+1),u=V().fromBufferAttribute(norm,k).add(V().fromBufferAttribute(norm,k+n)).normalize()
 norm.setXYZ(k,u.x,u.y,u.z);norm.setXYZ(k+n,u.x,u.y,u.z)
 }
 let o=new T.Mesh(geo,mat);o.castShadow=o.receiveShadow=true;g.add(o);return o
}
function ring(p,mat,x,y,z,r,t=.015){
 const o=new T.Mesh(new T.TorusGeometry(r,t,6,20),mat);o.rotation.y=PI/2;o.position.set(x,y,z);p.add(o);return o
}
export function charger(scene,kit){
 const random=rng(8142),root=group(scene),animal=group(root),back=group(animal),neck=group(back,0,1.61,-.72),tail=group(back,0,1.71,1.1)
 const {skin,orb,cord,form}=kit
 const coat=skin(0x7f3622,.04,.56,.0026),hide=skin(0x361c20,.01,.61),hair=skin(0x201522,.025,.52,.003),streak=skin(0x48211c,.08,.68),ivory=skin(0xffe6bb,.02,.68),eye=skin(0x100e17,.27,.18),velvet=skin(0x991629,.02,.73),cobalt=skin(0x133453,.04,.66),leather=skin(0x351b19,.05,.65),gold=skin(0xeab252,.84,.27),steel=skin(0x45586d,.78,.28),glint=new T.MeshBasicMaterial({color:0xfff3cf})
 // Barrel, withers, flanks and croup
 sweep(back,coat,[[-1.23,1.52,.01,.01],[-1.18,1.49,.21,.32],[-1.05,1.49,.35,.47],[-.85,1.48,.445,.543],[-.64,1.49,.455,.551],[-.33,1.465,.415,.526],[0,1.415,.437,.487],[.3,1.426,.42,.434],[.47,1.48,.401,.41],[.69,1.506,.468,.467],[.89,1.498,.49,.475],[1.08,1.453,.44,.45],[1.21,1.47,.31,.338],[1.27,1.46,.165,.213],[1.285,1.46,.008,.014]],26)
 sweep(neck,coat,[[-.31,.028,.327,.322],[-.12,.042,.382,.46],[.13,.108,.354,.467],[.38,.225,.298,.411],[.65,.38,.235,.323],[.87,.514,.197,.234],[1.04,.58,.168,.138],[1.1,.603,.089,.074]],22,'y')
 // The poll, cheek and long nasal bridge leading to a darker soft muzzle
 const face=group(neck,0,1.01,-.67);face.rotation.x=2.39
 sweep(face,coat,[[-.17,0,.03,.03],[-.11,0,.161,.147],[0,.01,.215,.237],[.151,.043,.229,.251],[.27,.04,.208,.235],[.4,.003,.165,.164],[.562,-.01,.148,.139],[.63,-.016,.152,.133],[.69,-.03,.11,.098]],22)
 sweep(face,hide,[[.558,-.013,.146,.13],[.628,-.009,.171,.143],[.744,-.018,.169,.135],[.814,-.021,.139,.097],[.84,-.019,.065,.042],[.844,-.019,0,0]],18)
 for(let s of [-1,1]){
 let ear=group(neck,s*.122,1.08,-.58);ear.rotation.z=-s*.27;ear.rotation.x=-.19
 form(ear,coat,[[0,.064,.064],[.109,.073,.069],[.217,.044,.04],[.31,.002,.005]],undefined,12)
 orb(ear,hide,0,.146,-.037,.036,.108,.024)
 orb(face,eye,s*.197,-.098,.188,.038,.047,.049)
 orb(face,glint,s*.23,-.115,.193,.007)
 orb(face,hair,s*.129,-.092,.733,.038,.053,.059).rotation.z=s*.7
 cord(face,hair,[[s*.151,.043,.696],[s*.124,.062,.776],[0,.072,.832]],.009)
 cord(face,leather,[[s*.144,-.096,-.094],[s*.232,.055,.136],[s*.196,.101,.326],[s*.172,.051,.622]],.023)
 cord(face,gold,[[s*.16,-.119,-.071],[s*.242,.058,.123],[s*.207,.095,.326],[s*.178,.057,.612]],.006)
 ring(face,gold,s*.177,.048,.625,.055,.012)
 orb(face,gold,s*.232,.049,.149,.022,.052,.052)
 // Reins, with slack at the shoulder
 cord(back,leather,[[s*.201,2.15,-1.85],[s*.32,1.947,-1.361],[s*.381,1.947,-.925],[s*.212,2.398,-.532]],.019)
 cord(back,gold,[[s*.458,1.543,-.66],[s*.389,1.46,-1.004],[s*.258,1.405,-1.137],[0,1.36,-1.231]],.036)
 cord(back,leather,[[s*.45,1.633,-.651],[s*.403,1.52,-1.004],[s*.25,1.458,-1.15],[0,1.405,-1.224]],.059)
 for(let j=0;j<6;j++)orb(back,gold,s*(.47-.009*j*j),1.63-.031*j,-.683-.111*j,.02)
 }
 for(let [z,w,h,mat] of [[.134,.236,.254,leather],[.535,.161,.158,leather],[.562,.158,.151,gold],[.509,.162,.159,gold]]){
 let y=z<.2?.043:-.007
 sweep(face,mat,[[z-.015,y,w,h],[z+.016,y,w,h]],28)
 }
 // Gilded chamfron, ridge and inlay
 for(let s of [-1,1]){
 let row=[[0,-.235,0],[s*.095,-.217,.103],[s*.106,-.178,.224],[s*.054,-.168,.391],[0,-.174,.525]]
 cord(face,gold,row,.013)
 }
 cord(face,gold,[[0,-.255,-.01],[0,-.222,.231],[0,-.177,.507]],.024)
 orb(face,steel,0,-.185,.164,.128,.059,.157);orb(face,gold,0,-.247,.129,.042,.019,.065)
 let r=random
 for(let i=0;i<31;i++){
 let u=i/30,x=(r()-.5)*.15,y=1.164-u*.702,z=-.608+u*.833
 sweep(neck,i%6?hair:streak,[[z,y,.061,.098,x],[z+.079,y+.066,.067,.089,x+.035],[z+.241,y+.035,.066,.067,x+.071],[z+.343,y-.086,.042,.049,x+.145],[z+.41+r()*.091,y-.184-r()*.13,.001,.001,x+.148]],6)
 }
 for(let i=0;i<25;i++){
 let x=(r()-.5)*.29,y=r()*.13,l=.99+r()*.525
 sweep(tail,i%6?hair:streak,[[0,0,.086,.06],[.221,.024-y,.103,.103,x*.45],[.485,-.087-y,.091,.09,x],[.792,-.29-y,.059,.066,x*1.21],[l,-.28-y*2.3,.003,.008,x*1.7+r()*.118]],6)
 }
 // Quilted saddle cloth, leather cantle and flank plates
 for(let [m,start,end,R] of [[cobalt,-.56,.767,.022],[gold,-.536,-.5,.031],[gold,.677,.717,.039],[leather,-.285,-.17,.044]]){
 let rows=[]
 for(let i=0;i<=10;i++){let z=start+(end-start)*i/10;rows.push([z,1.514,.449+R+.057*max(0,z),.48+R])}
 sweep(back,m,rows,28,'z',(p,a)=>{p.y=max(p.y,1.29-.137*cos(p.z*5))})
 }
 for(let s of [-1,1]){
 for(let j=0;j<7;j++){let z=.11*j-.053;orb(back,gold,s*(.472+.054*z),1.416-.069*cos(z*6),z,.019,.025,.022)}
 for(let j=0;j<3;j++){
 let a=.45+j*.153
 let cap=group(back,s*(.455+.007*j),1.62-j*.089,.834)
 cap.rotation.z=s*(.28-j*.22)
 form(cap,steel,[[-.054,.067,.337],[.081,.098,.313],[.145,.034,.216]],undefined,16)
 form(cap,gold,[[-.06,.068,.34],[-.04,.078,.342]],undefined,16)
 }
 }
 orb(back,leather,0,1.934,.04,.386,.13,.461)
 let legs=[]
 for(let s of [-1,1])for(let front of [true,false]){
 const hip=group(animal,s*(front?.279:.295),1.48,front?-.784:.834),thigh=group(hip),shin=group(hip),hoof=group(hip)
 const w=front?.19:.236
 sweep(thigh,coat,[[-.791,0,.079,.084],[-.694,0,.092,.107],[-.421,.044,.126,.168],[-.221,.021,w,w*1.22],[.011,0,w*1.04,w*1.41],[.252,-.028,w*.78,w*1.067],[.357,0,.031,.044]],15,'y')
 orb(shin,coat,0,0,0,.106,.111,.117)
 sweep(shin,hide,[[-1,0,.066,.078],[-.832,0,.074,.091],[-.732,0,.06,.059],[-.335,.006,.066,.075],[0,0,.086,.096]],12,'y')
 form(shin,steel,[[-.54,.066,.067],[-.365,.079,.086],[-.15,.102,.122]],undefined,12)
 for(let y of [-.53,-.188])form(shin,gold,[[y,y<-.4?.072:.101,y<-.4?.076:.12],[y+.042,y<-.4?.076:.103,y<-.4?.079:.124]],undefined,12)
 form(shin,ivory,[[-.995,.072,.071],[-.85,.081,.086],[-.737,.064,.067]],undefined,12)
 form(hoof,hair,[[-.093,.104,.147,-.043],[-.065,.114,.148,-.04],[.051,.082,.097,0],[.089,.063,.062,0]],undefined,15)
 form(hoof,steel,[[-.1,.104,.147,-.043],[-.078,.109,.149,-.043]],undefined,14)
 legs.push({hip,thigh,shin,hoof,front,offset:(front?0:2.74)+s*.526})
 }
 kit.consolidate(animal)
 const knight=mountedKnight(back,kit,false,1.965)
 packRig(animal,kit)
 kit.contact(0,.017,0,3.53,5.42);root.add(kit.group.children.at(-1))
 function pose(p,turn,attack=0,shoot=0,stance='sit',flank=1,up=0,out=0,tuck=0){
 let rise=.074*cos(p+.6),bob=.087*sin(2*p-.38)
 back.position.y=bob;back.rotation.x=rise;neck.rotation.x=.079*sin(p+.45)
 tail.rotation.set(.052+.118*sin(p*2),.208*sin(p*.72)-turn*.34,.082*cos(p))
 knight.animate(p,turn,attack,shoot,stance,flank,up,out,tuck)
 for(let l of legs){
 let h=1.447+bob-l.hip.position.z*rise,q=p+l.offset
 l.hip.position.y=h
 let z=-.769*sin(q),lift=max(0,cos(q)),y=h-.089-lift*(l.front?.55:.431)
 let len=hypot(y,z),a=-Math.atan2(z,y)+(l.front?1:-1)*Math.acos(min(1,len/1.58))
 let ky=-.79*cos(a),kz=-.79*sin(a)
 l.thigh.rotation.x=a;l.shin.position.set(0,ky,kz);l.shin.scale.y=hypot(y+ky,z-kz)
 l.shin.rotation.x=-Math.atan2(z-kz,y+ky);l.hoof.position.set(0,-y,z);l.hoof.rotation.x=-.81*lift
 }}
 return {...knight,root,animal,pose,height:3.59,scale:1}
}
// Retarget Wayfarer's champion to the saddle. +Z faces the horse's head in this frame.
export function mountedKnight(parent,kit,ashen,seat){
 const fighter=kit.champion({ashen,autoplay:false}),{actor,blade,torso,head,cape,sash,legs,arms,hips,along,hinge,armor,brass,darkSteel,leather,fire}=fighter
 parent.add(actor);actor.rotation.y=PI;actor.scale.setScalar(ashen?1.34:1.45)
 hips.visible=false
 const gun=group(actor),arm=arms[0].upper
 kit.cord(gun,darkSteel,[[0,.06,-.055],[0,.072,.14],[0,.072,.47]],.046)
 kit.cord(gun,brass,[[0,.118,.01],[0,.116,.17],[0,.116,.46]],.014)
 kit.cord(gun,leather,[[0,.075,.013],[0,0,0],[0,-.112,-.067]],.047)
 kit.orb(gun,brass,0,.068,.094,.068,.061,.098)
 kit.orb(gun,fire,0,.072,.47,.031,.031,.015)
 kit.consolidate(gun)
 const cp=cape.geometry.attributes.position,uv=cape.geometry.attributes.uv
 cape.frustumCulled=false
 for(let i=0;i<cp.count;i++){
 let u=uv.getX(i),v=uv.getY(i),a=Math.abs(u-.5)
 let cross=Math.abs(a-.28*Math.pow(max(0,1-Math.abs(v-.54)*3.3),2))<.021&&a<.27&&v>.27&&v<.81
 let trim=u<.037||u>.963||v<.035||Math.abs(v-.095)<.016||cross
 cape.geometry.attributes.color.setXYZ(i,...new T.Color(trim?0xffc558:ashen?0x591e2f:0xbc0f29).toArray())
 }
 // Boot contacts are expressed in rider space. The inside leg hooks over
 // the saddle while the outside knee opens away from the animal.
 function plant(up,out,drop,tuck){
 for(let {k,boot,shin,thigh,knee} of legs){
 const inside=k>0
 let pelvis=V(k*.144,.083,.012)
 let ankle=V(k*.426,-.514,.087).lerp(V(k*.192,-.69+drop,.119*k),up)
 let joint=V(k*.367,-.119,.235).lerp(V(k*.194,-.28+drop*.5,.22+.06*k+drop),up)
 joint.lerp(inside?V(.476,.13,.19):V(.075,-.26,.289),out)
 ankle.lerp(inside?V(.822,-.09,.013):V(.066,-.64,.163),out)
 joint.lerp(V(k*.251,.019,.411),tuck)
 ankle.lerp(V(k*.296,-.235,.112),tuck)
 boot.position.copy(ankle);boot.position.y-=.086;boot.rotation.set(-out*.4,.167*k,-out*.52*k)
 knee.position.copy(joint);along(thigh,joint,pelvis,.46);along(shin,ankle,joint,.44)
 }
 }
 // Merge small rigid helmet and plume details, retaining animated hinges.
 for(let o of [head,...arms.map(a=>a.pad)]){
 o.updateWorldMatrix(true,true)
 let inv=o.matrixWorld.clone().invert(),items=[]
 o.traverse(b=>{if(b.isMesh&&b.parent!==o)items.push(b)})
 for(let b of items){let m=inv.clone().multiply(b.matrixWorld);o.add(b);m.decompose(b.position,b.quaternion,b.scale)}
 kit.consolidate(o)
 }
 actor.traverse(o=>{if(o.isMesh){o.receiveShadow=false;o.castShadow=o.geometry.attributes.position.count>220}})
 let held=V(),elbowPole=V()
 function animate(p,turn,attack=0,shoot=0,stance='sit',flank=1,up=0,out=0,tuck=0){
 let swing=sin(attack*PI),yaw=slashPose(attack,p,held,blade.rotation,stance)
 const drop=.128*Math.exp(-(((attack-.665)*8)**2))+.027*(1-cos(p*2))
 const mirror=out>.001&&flank<0?-1:1
 actor.scale.x=mirror*actor.scale.y
 actor.position.set( mirror*.664*out,seat+.037*cos(p*2)*(1-up)+up*(1.17-drop*actor.scale.y)-.27*out,.08*up)
 plant(up,out,drop,tuck)
 torso.position.set(0,.054,0);torso.rotation.set(.19+.059*sin(p)-shoot*.18+.125*swing+up*(drop*2.65-.12),yaw,turn*.19-.142*yaw+out*1.32)
 head.rotation.set(-torso.rotation.x+.009,.13-torso.rotation.y*.8-turn*.17,-out*.45)
 torso.updateMatrix()
 let v=shoot?1:0
 if(v)held.set(-.259-.567*out,.393+.078*sin(p*.92)+shoot*.106-out*.35,.741)
 gun.position.copy(held);gun.rotation.x=-.23*shoot
 gun.visible=shoot>0;blade.visible=!gun.visible;blade.position.copy(held)

 for(let {k,upper,lower,hand,pad} of arms){
 let shoulder=V(k*.245,.47,0).applyMatrix4(torso.matrix)
 let grip=k<0?held:V(.122,.235+.041*cos(p),.457).lerp(V(.51,.414,.23),up).lerp(V(.169,.16,.253),out)
 let elbow=hinge(shoulder,grip,elbowPole.set(k*.86,-.97,-.26),.338)
 pad.position.copy(shoulder);pad.rotation.set(.24+.38*swing,0,k*.07)
 along(upper,shoulder,elbow,.31);along(lower,elbow,grip,.305)
 hand.position.copy(grip);if(k<0&&!shoot)hand.quaternion.copy(blade.quaternion);else hand.rotation.set(.27,0,0)
 }
 for(let i=0;i<cp.count;i++){
 let u=uv.getX(i)-.5,v=1-uv.getY(i),t=p*.66
 let fold=.043*cos(31*u+v*3-t)+.035*sin(47*u-v*5+t)
 cp.setXYZ(i,u*(.423+.478*v)+v*(.176+.193*sin(v*4-t*.54)+turn*.45-.12*out),
 .54-(.456+up*.344)*v+.098*sin(v*5-t)*v+fold*(.24+v)+Math.abs(u)*.14*v,
 -.143-v*(1.189+.072*sin(t+u))-.081*cos(u*5)+.09*cos(26*u)*v**6)
 }
 cp.needsUpdate=true;cape.geometry.computeVertexNormals()
 }
 return {actor,blade,arm,gun,torso,animate}
}

// One indexed draw per rigid frame. Carry roughness and metalness through consolidation.
function packRig(root,kit){
 const finish=kit.skin(0xffffff,0,.64,.0016)
 finish.vertexColors=true
 finish.onBeforeCompile=shader=>{
 shader.vertexShader='attribute vec2 surfaceFinish; varying vec2 vFinish;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFinish=surfaceFinish;')
 shader.fragmentShader='varying vec2 vFinish;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=vFinish.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vFinish.y;')
 }
 root.traverse(g=>{
 if(!g.isGroup)return
 let items=g.children.filter(o=>o.isMesh&&o.material.isMeshStandardMaterial&&!o.userData.dynamic)
 if(!items.length)return
 let position=[],normal=[],color=[],indices=[],uv=[],values=[]
 for(let o of items){
 o.updateMatrix()
 const geo=o.geometry.applyMatrix4(o.matrix),n=geo.attributes.position.count,off=position.length/3
 for(let i=0;i<n;i++){values.push(o.material.roughness,o.material.metalness);color.push(o.material.color.r,o.material.color.g,o.material.color.b)}
 for(let [name,target] of [['position',position],['normal',normal],['uv',uv]])for(let f of geo.attributes[name].array)target.push(f)
 if(geo.index)for(let i of geo.index.array)indices.push(i+off)
 else for(let j=0;j<n;j++)indices.push(off+j)
 g.remove(o);geo.dispose()
 }
 const geo=new T.BufferGeometry()
 for(let [name,a,n] of [['position',position,3],['normal',normal,3],['color',color,3],['uv',uv,2],['surfaceFinish',values,2]])geo.setAttribute(name,new T.Float32BufferAttribute(a,n))
 geo.setIndex(indices)
 let mesh=new T.Mesh(geo,finish);mesh.castShadow=true;mesh.receiveShadow=false;g.add(mesh)
 })
}
