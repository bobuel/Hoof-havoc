// Run after npm install with node src/test-falls.mjs
import * as T from 'three'
import assert from 'node:assert/strict'
import {mount} from './art.js'
import {unseat,remount,finishRate,takedown} from './unseat.js'
import {styles} from './ride.js'

const scene=new T.Scene()
const kit={group:scene,contact(){scene.add(new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial()))}}
const attacks=[['saber','sit'],['saber','stand'],['saber','hang'],['gun','sit'],['collision','sit'],['lasso','sit'],['dash','sit'],['blast','sit']]
for(const type of ['boar','bull','bird','rhino','mammoth']){
 const actor=mount(scene,type,kit)
 const idle=scene.children.length
 for(const x of [-1.4,1.4]){
   const f={id:1,x,d:4,age:.64}
   for(const [kind,stance] of attacks){
     const r={time:2,x:0,phase:.3,stance,style:styles[stance]}
     const {delay,duration,move,side,width}=takedown(r,f,kind)
     assert.equal(side,-Math.sign(x))
     assert(duration<1)
     for(const fps of [15,60]){
       let lands=0
       for(let i=0;i/fps<duration;i++){
         let age=i/fps
         unseat(scene,actor,f,age,delay,side,()=>lands++,move,width)
         assert.equal(actor.rider.parent===scene,age>=delay)
         assert(Number.isFinite(actor.rider.position.y))
         if(age>delay+.21&&age<delay+.31){
           assert(actor.rider.position.y>2.5)
           assert((actor.root.position.x-x)*(actor.rider.position.x-x)<0)
         }
       }
       assert.equal(lands,1)
       assert(actor.rider.position.y<1)
       remount(actor)
       assert.equal(scene.children.length,idle)
       assert(actor.rider.parent===actor.spine&&actor.blade.parent===actor.arm&&actor.gun.parent===actor.arm)
       assert.equal(actor.rider.scale.x,1)
       assert.equal(actor.rider.rotation.z,0)
     }
     // Leaving the game in mid-air also releases the detached pieces.
     unseat(scene,actor,f,.32,delay,side,()=>assert.fail(),move,width)
     remount(actor)
     assert.equal(scene.children.length,idle)
   }
   let lands=0,frames=0
   for(let age=0;age<.799;age+=finishRate(age)/60){
     unseat(scene,actor,f,age,.112,1,()=>lands++)
     frames++
   }
   assert.equal(lands,1)
   assert(frames/60>1.29&&frames/60<1.5)
   remount(actor)
 }
}
console.log('Passed all eight attacks on five mount types, both sides, low and high frame rates, interruption, reuse and finisher timing')

import {knockoffFrame,knockoffRate} from './knockoff.js'
// Regular kills, simultaneous kills and delayed chain reactions must all
// get time in the camera, with no compounded time dilation.
for(const [kind,stance] of attacks){
 const state={time:0,x:0,phase:.25,stance,style:styles[stance]}
 const a={x:1.2,d:3,age:0,id:1},b={x:-1.2,d:8,age:0,id:2}
 const actors=new Map([[a,{seat:2,fall:takedown(state,a,kind)}]])
 assert.equal(knockoffRate(actors,.1),.39)
 const single=knockoffFrame(actors,.29,.46,9,false)
 assert.equal(single.push,1)
 assert.equal(single.x,a.x)
 actors.set(b,{seat:2,fall:takedown(state,b,kind)})
 assert.equal(knockoffRate(actors,.2),.39)
 const group=knockoffFrame(actors,.29,.46,9,false)
 assert.equal(group.x,0)
 assert(group.fov>single.fov)
 actors.get(b).fall.start=.44
 assert.equal(knockoffRate(actors,.6),.39)
 assert(knockoffFrame(actors,.75,.46,9,false).x<0)
 assert.equal(knockoffRate(actors,1.6),1)
 assert.equal(knockoffFrame(actors,1.6,.46,9,false),null)
 const gentle=takedown(state,a,kind,true)
 const low=new Map([[a,{seat:2,fall:gentle}]])
 assert.equal(knockoffRate(low,.21),1)
 assert.equal(knockoffFrame(low,.21,.46,9,false),null)
 assert.equal(gentle.move,'gentle')
}
console.log('Single and grouped tracking, chained slow motion, recovery and reduced motion passed')
