import * as T from 'three'
const {clamp,smoothstep,lerp}=T.MathUtils
const {sin,PI,abs,sign}=Math

// Ease back to real time as each unseated rider approaches the ground.
export function finishRate(age){
 return lerp(.39,1,smoothstep(age,.29,.51))
}

// World-space motion after leaving the saddle. Pitch is measured in full turns,
// roll in quarter turns. Every pose settles on a shoulder after the first bounce.
const moves={
 gentle:{air:.39,height:.26,width:1.56,depth:1.3,pitch:0,roll:1,lean:.2},
 lasso: {air:.58,height:2.33,width:2.72,depth:3.3,pitch:0,roll:3,lean:.7},
 collision:{air:.55,height:2.35,width:2.38,depth:3.4,pitch:1,roll:1,lean:.42},
 finish:{air:.555,height:2.4,width:2.42,depth:2.9,pitch:0,roll:1,lean:.94},
 sit:   {air:.55,height:2.18,width:2.46,depth:2.6,pitch:0,roll:1,lean:.88},
 stand: {air:.57,height:2.26,width:1.66,depth:2.9,pitch:-1,roll:1,lean:.17},
 hang:  {air:.51,height:1.78,width:2.92,depth:2,pitch:0,roll:3,lean:.28},
 gun:   {air:.54,height:1.93,width:1.96,depth:3.2,pitch:0,roll:1,lean:1.37},
 dash:  {air:.63,height:2.84,width:2.05,depth:5.16,pitch:1,roll:1,lean:.34},
 blast: {air:.65,height:3.08,width:2.81,depth:3.67,pitch:0,roll:5,lean:.64}
}

export function takedown(ride,f,kind,reduced=false){
 const dx=f.x-ride.x,move=reduced?'gentle':kind==='saber'?ride.stance:kind
 const impact=move==='stand'?.46:move==='hang'?.183:.295-.064*sign(dx)
 const delay=kind==='saber'?clamp(impact-ride.phase*ride.style.duration,.015,.14):0
 // Keep distant and wide targets in the portrait frame. Send loose mounts
 // toward the verge to clear the next charge lane.
 const outward=sign(dx)||(f.id%2?-1:1)
 const side=abs(dx)>.86?-outward:outward
 // Aim for an open patch of road on either side of the player's silhouette.
 const width=clamp((side<0?2.65:2.25)-dx*side,1.72,4.12)
 return {start:ride.time,move,delay,side,width,reduced,saber:kind==='saber',duration:delay+moves[move].air+.26}
}

export function remount(o){
 if(!o.flight)return
 o.spine.add(o.rider)
 o.rider.scale.setScalar(1)
 o.rider.position.set(0,0,0)
 o.rider.rotation.set(0,0,0)
 o.left.rotation.set(0,0,0)
 o.boots.forEach(b=>b.rotation.set(0,0,0))
 const w=o.flight.weapon
 if(w){
   o.arm.add(w.object)
   w.object.position.copy(w.grip)
   w.object.quaternion.copy(w.rest)
   w.object.scale.setScalar(1)
 }
 o.fade(1)
 o.flight=null
 o.pose(0,0)
}

const rollAxis=new T.Vector3(0,0,1)
function releaseWeapon(scene,object){
 const grip=object.position.clone(),rest=object.quaternion.clone()
 scene.attach(object)
 return {object,grip,rest,from:object.position.clone(),rotation:object.quaternion.clone()}
}

export function unseat(scene,o,f,age,delay,side,land,move='finish',width){
 const action=moves[move],elapsed=Math.max(0,age-delay),t=clamp(elapsed/action.air,0,1)
 const skid=clamp((elapsed-action.air)/.15,0,1)
 const lift=smoothstep(elapsed,0,.16),last=move==='finish'
 const gentle=move==='gentle',flee=gentle?.48:last?1:1.36
 o.root.position.set(f.x,0,-f.d)
 o.root.rotation.y=PI-side*(.15+.48*lift)
 o.animal.rotation.z=side*.14*sin(PI*t)
 o.animal.position.y=0
 o.pose(f.age*12.64+f.id+age*14,0,0,0,.48)
 if(age<delay)return
 if(!o.flight){
   scene.attach(o.rider)
   const weapon=move==='dash'||move==='blast'||move==='stand'?releaseWeapon(scene,o.gun.visible?o.gun:o.blade):null
   o.flight={from:o.rider.position.clone(),rotation:o.rider.quaternion.clone(),landed:false,weapon}
 }
 o.root.position.set(f.x-side*elapsed*(1.7+2.4*lift)*flee,0,-f.d+elapsed*6.8*flee)
 const {from,rotation,weapon}=o.flight,scale=o.scale
 const kick=sin(PI*t),reach=t+.12*skid*(2-skid)
 const span=gentle||last||width===undefined?action.width:lerp(action.width,width,.87)
 o.rider.position.set(
   from.x+(gentle||last?side*span:(f.throwX??side*span))*reach,
   lerp(from.y,.51*scale,t)+4*action.height*t*(1-t)+.17*sin(PI*skid),
   from.z-(gentle||last?action.depth:(f.throwD??action.depth))*reach)
 o.rider.quaternion.copy(rotation)
 o.rider.rotateOnWorldAxis(rollAxis,-side*(PI/2*action.roll*t+.19*kick+.12*sin(PI*skid)))
 o.rider.rotateX(action.lean*kick+action.pitch*2*PI*t)
 o.torso.rotation.set(-.42+.4*lift,side*.53*kick,-side*.18*kick)
 o.left.rotation.set(.9*lift,.99*lift,-.32*kick)
 o.arm.rotation.set(.38+.92*kick,-1.1-.41*kick,.46*lift)
 o.boots.forEach((leg,i)=>{
   const s=i?1:-1
   leg.rotation.set((.33+s*.92)*kick,0,s*(-.56*lift+.33*kick))
 })
 if(weapon){
   const w=weapon.object
   w.position.set(weapon.from.x-side*1.65*reach,lerp(weapon.from.y,.17,t)+11*t*(1-t),weapon.from.z-2.1*reach)
   w.quaternion.copy(weapon.rotation)
   w.rotateOnWorldAxis(rollAxis,side*PI*2.5*t)
   w.rotateX(1.32*t)
   // Let a thrown axe settle across the road instead of piercing the ground.
   const settle=smoothstep(t,.78,1)
   if(settle){
     const rest=new T.Quaternion().setFromEuler(new T.Euler(0,side*.48,side*PI/2,'YXZ'))
     w.quaternion.slerp(rest,settle)
   }
 }
 if(t===1&&!o.flight.landed){
   o.flight.landed=true
   land(o.rider.position)
 }
 if(!last&&t===1)o.fade(1-smoothstep(elapsed-action.air,.07,.26))
}
