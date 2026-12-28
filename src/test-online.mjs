import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {arena} from '../worker/arena.js'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_races.sql','utf8'))
const DB={
 prepare(sql){
   const stmt=db.prepare(sql)
   return {bind(...args){return {first:()=>stmt.get(...args),run:()=>({meta:stmt.run(...args)})}}}
 },batch:stmts=>stmts.map(s=>s.run())
}
let now=1788230000000
Date.now=()=>now
async function call(op,data={},status=200){
 const res=await arena(new Request('https://test.invalid/api/race',{method:'POST',body:JSON.stringify({...data,op})}),DB)
 const result=await res.json()
 assert.equal(res.status,status,result.error)
 assert(!result.players?.some(p=>p.key))
 return result
}
let host=await call('create'),code=host.code
const players=[host]
await call('start',{code,key:host.key},400)
for(let i=1;i<4;i++)players.push(await call('join',{code}))
await call('join',{code},409)
await call('start',{code,key:players[2].key},400)
await call('sync',{code,key:'invalid'},403)
const credentials=players.map(({key})=>({code,key}))
const s=await call('start',credentials[0])
assert.equal(s.players.length,4)
await call('join',{code},400)
now=s.start
let events=new Set(),v
for(let i=0;i<670;i++){
 now+=125
 const snapshots=await Promise.all(credentials.map((c,id)=>call('sync',{...c,input:{move:Math.sin(now*.002+id),dash:i%38===id*2,swing:id===1,shoot:id===2,lasso:id===3}})))
 v=snapshots[0];v.events.forEach(e=>events.add(e.kind))
 if(v.winner!=null)break
}
assert(v.winner!=null)
for(const c of credentials)assert.equal((await call('sync',c)).winner,v.winner)
for(const k of ['swing','fire','dash','smash','lasso','down'])assert(events.has(k),k)
now+=1000000
await call('sync',credentials[1],404)
console.log('Four clients, full-room rejection, room expiry, host permissions, concurrent updates, attack types and shared winner passed')
