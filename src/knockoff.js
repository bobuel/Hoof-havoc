import {MathUtils} from 'three'
import {finishRate} from './unseat.js'
import {finishWeight} from './slash.js'

// One scene clock for the whole pack. A second fall can extend slow motion,
// but the rates never multiply, even in a Firestorm chain.
export function knockoffRate(actors,time){
 let rate=1
 for(const {fall} of actors.values()){
   if(fall&&!fall.reduced)rate=Math.min(rate,finishRate(Math.max(0,time-fall.start-fall.delay)))
 }
 return rate
}

// Sample the animated riders themselves. This tracks rope throws and collisions
// whose landing point can be quite different from the normal weapon trajectory.
export function knockoffFrame(actors,time,aspect,z,danger){
 let total=0,x=0,y=0,d=0,push=0
 const targets=[]
 for(const [foe,o] of actors){
   const fall=o.fall
   if(!fall||fall.reduced)continue
   const age=time-fall.start
   const weight=finishWeight(age-Math.min(age*.55,fall.delay*.75))
   if(weight<=0)continue
   const pos=o.flight?o.rider.position:null
   const tx=pos?pos.x:foe.x,ty=pos?pos.y:o.seat,td=pos?-pos.z:foe.d
   x+=weight*tx;y+=weight*ty;d+=weight*td;total+=weight
   push=Math.max(push,weight)
   targets.push({x:tx,d:td,weight})
 }
 if(!total)return null
 x/=total;d/=total;y=2.15+(y/total-2)*.54
 // Fit an entire pileup in one shot. Ease a new subject into the group
 // instead of resetting the lens and cutting away from a rider in flight.
 let halfHeight=4.7
 for(const target of targets){
   const span=(Math.abs(target.x-x)+1.28)/aspect
   const depth=(z+d)/Math.max(4,z+target.d)
   halfHeight=Math.max(halfHeight,MathUtils.lerp(4.7,span*depth,target.weight))
 }
 const fit=2*Math.atan(halfHeight/(z+Math.max(1,d)))*180/Math.PI
 const fov=MathUtils.clamp(fit,16,aspect<1?58:43)
 return {x,y,d,fov,push:push*(danger?.58:1)}
}
