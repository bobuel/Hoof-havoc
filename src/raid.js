import * as T from 'three'
import {group,box,oval,cyl,rod,bake,V,PI,sin,cos,clamp} from './art.js'
const wood=0x653326,brass=0xe6a74d,plank=0xb87137,iron=0x343347,ruby=0xad213a
function booth(kind){
 const g=new T.Group()
 const cart=kind==='cart',fence=kind==='fence'
 if(fence){
   for(const s of [-1,1]){
     box(g,wood,s*1.25,.61,0,.19,1.3,.22)
     box(g,brass,s*1.25,1.2,0,.22,.1,.25)
     box(g,plank,0,.7+s*.25,.116,3,.19,.142,0,s*.055)
     for(const y of [.45,.95])oval(g,iron,s*1.25,y,.21,.048,.048,.03)
   }
   box(g,ruby,0,.68,.234,.64,.64,.05,0,PI/4)
   for(const s of [-1,1])box(g,0xffdf9d,0,.68,.27,.51,.09,.04,0,s*.785)
 }else{
   for(const s of [-1,1]){
     box(g,wood,s*.99,1,0,.1,cart?1.04:2.45,.13)
     if(cart)for(const z of [-.58,.58]){
       const hub=group(g,s*1.12,.46,z)
       for(let j=0;j<6;j++)box(hub,wood,0,0,0,.09,.9,.068,j*.524)
       let rim=new T.Mesh(new T.TorusGeometry(.44,.073,6,14));hub.add(rim);rim.userData.color=iron;rim.rotation.y=1.571
       oval(hub,brass,0,0,0,.14,.125,.125)
     }
   }
   for(let j=0;j<4;j++)box(g,j%2?wood:plank,0,.5+.161*j,0,2.19,.15,cart?1.7:.94)
   if(cart){
     for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
       box(g,brass,i*.53,1.1+j*.132,-.21*j,.48,.132,.88)
       box(g,0xffe28a,i*.53,1.16+j*.132,-.21*j,.42,.032,.8)
     }
     for(let x of [-.72,.72])box(g,iron,x,.82,.86,.12,.74,.06)
   }else{
     for(let j=-4;j<=4;j++){
       const c=j%2?0xffe49e:0xcd2841
       box(g,c,j*.29,2.13,0,.3,.12,1.84,.27)
       box(g,c,j*.29,1.77,.86,.294,.27,.061)
       oval(g,c,j*.29,1.64,.86,.15,.116,.043)
     }
     for(let i=-4;i<=4;i++)for(let j=0;j<3;j++)oval(g,i<0?0xf6481c:0x78ac29,i*.21,1.11,.235*j-.24,.118,.126,.115)
   }
 }
 const mesh=bake(g);mesh.castShadow=true;mesh.receiveShadow=true
 return mesh
}
export function addFortress(o){
 const fort=group(o.spine,0,2.24,.13),crew=[]
 box(fort,wood,0,.08,0,3.06,.21,1.43)
 for(const s of [-1,1]){
   const rail=group(fort,s*1.05,.14,0)
   for(const k of [-1,1]){
     box(rail,brass,k*.42,.35,0,.07,.71,.08)
     box(rail,ruby,k*.42,.31,-.27,.18,.48,.044)
   }
   box(rail,iron,0,.28,-.16,.94,.16,.39)
   for(let z of [-.4,-.94])cyl(rail,brass,0,.34,z,.18,.18,.093,12,PI/2)
   cyl(rail,iron,0,.34,-.59,.142,.142,.81,12,PI/2)
   cyl(rail,0x130f19,0,.34,-.997,.105,.105,.028,10,PI/2)
   rod(rail,wood,[s*.4,0,.39],[s*.4,1.99,.39],.044)
   box(rail,ruby,s*.4,1.64,.75,.07,.52,.91,.13)
   cyl(rail,brass,s*.4,2.07,.39,.006,.095,.2)
   bake(rail)
   const a=group(fort,s*1.04,.72,.25)
   cyl(a,0x2c374f,0,.24,0,.21,.16,.52)
   oval(a,iron,0,.65,0,.197,.24,.193)
   box(a,brass,0,.62,-.172,.31,.05,.053)
   oval(a,ruby,0,.86,.07,.057,.15,.155)
   for(let k of [-1,1])rod(a,brass,[k*.14,.36,0],[k*.09,.346,-.36],.069)
   for(let k of [-1,1]){
     rod(a,wood,[0,.34,-.37],[0,.34+k*.38,-.19],.037)
     rod(a,0xffda85,[0,.34,-.075],[0,.34+k*.38,-.19],.009)
   }
   bake(a);crew.push(a)
 }
 return (f)=>{
   fort.visible=f.hp>0
   crew[0].visible=f.hp>15;crew[1].visible=f.hp>8
   for(let i=0;i<2;i++)crew[i].rotation.x=.12*sin(f.age*6+i)+(f.volley>1.28&&f.archer===2*i-1?-.46:0)
 }
}

export function roadside(scene){
 const meshes={},pool=[],chips=[],stick=new T.BoxGeometry(),woodMat=new T.MeshStandardMaterial({vertexColors:false})
 const pieces=new T.InstancedMesh(stick,woodMat,100),dummy=new T.Object3D()
 pieces.frustumCulled=false;pieces.count=0;scene.add(pieces)
 const rope=group(scene),twine=new T.MeshBasicMaterial({color:0xffc364})
 const loop=new T.Mesh(new T.TorusGeometry(.66,.036,6,32),twine);rope.add(loop)
 const lines=Array.from({length:15},()=>{let m=new T.Mesh(new T.CylinderGeometry(.028,.028,1,5),twine);rope.add(m);return m})
 const up=V(0,1,0)
 function smash(p){
   for(let i=0;i<22;i++){
     const s=Math.random()
     chips.push({x:p.x+Math.random()*1.8-.9,z:-p.d,y:Math.random()*1.6+.3,vx:(Math.random()-.5)*11,vy:Math.random()*7,vz:Math.random()*9,life:.72,sz:s*.7+.24,c:p.kind==='cart'&&i%2?brass:p.kind==='stall'&&i%3===1?ruby:i%2?wood:plank})
   }
   if(chips.length>100)chips.splice(0,chips.length-100)
 }
 function reset(){
   pool.forEach(m=>m.visible=false);pieces.count=0;chips.length=0;rope.visible=false
 }
 function update(r,dt,hero){
   pool.forEach(m=>m.visible=false)
   for(const p of r.props){
     if(p.broken)continue
     let m=pool.find(m=>!m.visible&&m.name===p.kind)
     if(!m){
       meshes[p.kind]??=booth(p.kind)
       m=meshes[p.kind].clone();m.name=p.kind;pool.push(m);scene.add(m)
     }
     m.visible=true;m.position.set(p.x,0,-p.d);m.rotation.y=p.x>0?-.135:.135
   }
   pieces.count=0
   for(let i=chips.length-1;i>=0;i--){
     let a=chips[i]
     if((a.life-=dt)<=0){chips.splice(i,1);continue}
     a.x+=dt*a.vx;a.y+=dt*a.vy;a.z+=dt*a.vz;a.vy-=dt*18
     if(a.y<.04){a.y=.04;a.vy*= -.4}
     dummy.position.set(a.x,a.y,a.z);dummy.rotation.set(a.vx*a.life,a.vz*a.life,a.vz*2*a.life)
     dummy.scale.set(a.sz,.12,.12).multiplyScalar(Math.min(1,a.life*4));dummy.updateMatrix()
     pieces.setMatrixAt(pieces.count,dummy.matrix);pieces.setColorAt(pieces.count++,new T.Color(a.c))
   }
   if(pieces.count){pieces.instanceMatrix.needsUpdate=true;pieces.instanceColor.needsUpdate=true}
   rope.visible=!!r.rope
   if(rope.visible){
     const {f,age}=r.rope,u=clamp(age/.145,0,1)
     const a=hero.actor.localToWorld(V(.147,.29,.41)),b=a.clone().lerp(V(f.x,f.type==='mammoth'?3.59:2.46,-f.d),u)
     b.y+=sin(u*PI)*1.4
     loop.position.copy(b);loop.rotation.set(PI*.45,.09,age*3);loop.scale.setScalar(1+.4*sin(u*PI))
     let prev=a
     lines.forEach((m,i)=>{
       let t=(i+1)/lines.length,next=a.clone().lerp(b,t)
       next.y-=sin(PI*t)*(.13+.45*(1-u))
       next.x+=sin(PI*t)*sin(age*22+t*6)*.13
       m.position.copy(prev).lerp(next,.5);m.scale.y=prev.distanceTo(next)+.009
       m.quaternion.setFromUnitVectors(up,next.clone().sub(prev).normalize());prev=next
     })
   }
 }
 reset()
 return {smash,reset,update}
}
