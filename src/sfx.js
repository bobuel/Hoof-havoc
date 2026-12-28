let c,noise,muted=false
export function audio(on=true){
 muted=!on
 if(!on)return
 try{
 if(!c){c=new AudioContext();noise=c.createBuffer(1,c.sampleRate*.5,c.sampleRate)
 let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 if(c.state==='suspended')c.resume()
 }catch{}
}
function sound(from,to,vol,len,type='sine',wait=0){
 if(!c||muted||c.state!=='running')return
 let t=c.currentTime+wait,g=c.createGain(),s,f
 if(type==='noise'){s=c.createBufferSource();s.buffer=noise;let filter=c.createBiquadFilter();filter.type='lowpass';s.connect(filter);filter.connect(g);f=filter.frequency}
 else{s=c.createOscillator();s.type=type;f=s.frequency;s.connect(g)}
 f.setValueAtTime(from,t);f.exponentialRampToValueAtTime(to,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 g.connect(c.destination);s.start(t);s.stop(t+len+.01)
}
export function fx(name){
 switch(name){
 case 'vault':sound(480,2900,.19,.32,'noise');sound(136,410,.13,.27,'triangle');break
 case 'mounted':sound(143,39,.19,.15);sound(970,1450,.095,.23,'triangle',.04);break
 case 'smash':sound(3500,98,.22,.31,'noise');sound(181,39,.2,.2,'triangle');break
 case 'arrow':case 'rope':sound(150,2210,.18,.24,'noise');break
 case 'snap':sound(4600,148,.27,.09,'noise');break
 case 'enemyFire':sound(105,32,.18,.28);sound(2400,110,.14,.32,'noise');break
 case 'land':sound(109,35,.18,.16);sound(810,90,.19,.11,'noise');break
 case 'hoof':sound(136,48,.085,.102);sound(610,290,.1,.084,'noise');sound(105,48,.06,.092,'sine',.087);break
 case 'swing':sound(5200,310,.21,.32,'noise');break
 case 'fire':sound(6800,74,.42,.28,'noise');sound(186,38,.27,.19,'triangle');break
 case 'hit':sound(1160,740,.075,.14,'triangle');sound(270,52,.19,.1);break
 case 'kill':sound(560,1136,.13,.21,'triangle');break
 case 'hurt':sound(221,31,.32,.39,'sawtooth');break
 case 'dash':sound(530,4900,.32,.46,'noise');sound(64,281,.145,.39);break
 case 'boom':sound(1200,42,.48,.43,'noise');break
 case 'warn':sound(350,690,.066,.24,'triangle');break
 case 'load':case 'click':sound(1810,581,.08,.08,'square');sound(2380,912,.053,.075,'square',.084);break
 case 'lost':sound(280,42,.2,.85,'triangle');break
 case 'won':case 'pick':sound(378,1512,.163,.42,'triangle');break
 }
}
