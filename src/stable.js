import * as T from 'three'
import {mount,group,clamp,PI,sin,cos} from './art.js'
import {leapTime} from './ride.js'
const {lerp,smoothstep}=T.MathUtils

// One champion and one blade trail. Move their parent between saddle frames,
// keeping the knight at human scale on both small and large animals.
export function stable(scene,kit,hero,reduced){
 const horseBack=hero.actor.parent,carrier=group(scene),rides=new Map([['horse',hero]])
 const gold=new T.MeshBasicMaterial({color:0xffce52,transparent:true,opacity:.96,depthWrite:false})
 const halo=new T.Mesh(new T.RingGeometry(.925,1,48),gold)
 halo.rotation.x=-PI/2;scene.add(halo);halo.visible=false
 const marker=group(scene)
 for(let j=0;j<2;j++)for(let s of [-1,1]){
   let m=new T.Mesh(new T.BoxGeometry(.32,.082,.09),gold)
   m.position.set(s*.132,j*.18,0);m.rotation.z=s*.52;marker.add(m)
 }
 marker.visible=false
 function get(type){
   if(!rides.has(type)){
     const m=mount(scene,type,kit,true)
     m.rider.visible=false
     rides.set(type,m)
   }
   return rides.get(type)
 }
 function reset(){
   for(const m of rides.values())m.root.visible=m===hero
   horseBack.add(hero.actor)
   halo.visible=marker.visible=false
   hero.root.position.set(0,0,0)
 }
 function run(m,x,z,yaw,p,bank,alt=0){
   m.root.visible=true;m.root.position.set(x,0,z);m.root.rotation.y=yaw
   m.animal.rotation.x=0;m.animal.rotation.z=bank;m.animal.position.y=alt
   if(m!==hero){m.shadow.visible=true;m.pose(p,bank)}
 }
 function update(r,turn){
   const offer=r.offer,jump=r.leap,base=get(r.mount),p=r.distance*1.098
   const yaw=hero.root.rotation.y,bank=-turn*.1
   for(const m of rides.values())m.root.visible=false
   halo.visible=marker.visible=false
   const phase=r.dash?1-r.dash/r.beast.time:0
   const arc=4*phase*(1-phase)
   const lift=r.mount==='bird'?arc*(reduced?.65:2.15):r.mount==='mammoth'?.48*sin(PI*Math.min(1,phase*2)):.32*arc
   run(base,r.x,0,yaw,p,bank,lift)
   if(base!==hero){
     if(r.mount==='bird'){
       base.animal.rotation.x=.18*sin(2*PI*phase)
       base.shadow.visible=!(r.edge<0&&r.edge> -8)
     }
     else base.head.rotation.x-=.35*arc
   }
   if(r.mount==='horse'&&!jump){
     if(hero.actor.parent!==horseBack)horseBack.add(hero.actor)
   }else{
     if(hero.actor.parent!==carrier)carrier.add(hero.actor)
     carrier.position.set(r.x,(base.seat||1.965)-1.965+lift+.085*sin(p*2),0)
     carrier.rotation.set(.053*cos(p),yaw,bank,'YXZ')
   }
   if(jump){
     const to=get(jump.type),u=clamp((r.time-jump.start)/leapTime,0,1)
     const step=smoothstep(u,0,1),tilt=jump.side
     const escape=smoothstep(u,.24,1)
     run(base,r.x-tilt*escape*3.9,escape*5.8,yaw+tilt*.53*escape,p,bank)
     const shift=tilt*2.08*(1-step)
     run(to,r.x+shift,-1.54*(1-step),lerp(.025*tilt,yaw,step),p,bank*step)
     // Target comes alongside as the old mount breaks away. The knight
     // transfers laterally, tucks the legs and drops into the new saddle.
     const arch=4*u*(1-u)
     carrier.position.set(r.x+tilt*1.17*arch,lerp(base.seat||1.965,to.seat,step)-1.965+arch*(reduced?.36:1.66),-arch*.87)
     carrier.rotation.set(.17*arch,yaw-tilt*.35*arch,-tilt*.29*arch,'YXZ')
   }else if(offer&&r.time-offer.start>=.16){
     const m=get(offer.type),f=offer.foe,s=offer.side
     const t=smoothstep(r.time,offer.start+.16,offer.ready),leave=smoothstep(r.time,offer.until,offer.until+.38)
     const x=lerp(f.x+s*.52,r.x+s*2.08,t)+s*3.7*leave
     const z=lerp(-f.d+1.39,-1.54,t)+5.9*leave
     run(m,x,z,s*lerp(-PI+.5,.025,t)-s*.6*leave,p,-s*.14*sin(PI*t))
     if(r.available){
       marker.visible=halo.visible=true
       halo.position.set(x,.05,z);halo.scale.setScalar(m.scale*(1.14+.065*sin(r.time*9)))
       marker.position.set(x,m.seat+.48+.078*sin(r.time*9),z)
     }
   }
 }
 return {update,reset}
}
