import * as T from 'three'
import {group,bake,lump,cyl,rod,box,draw,rng,V,sin,cos,PI,max,abs} from './art.js'
export function canyon(scene,kit){
 const {hemi,sun,sky,mist}=kit.lighting()
 sky.visible=false;sun.castShadow=true;sun.position.set(-9,11,-13);sun.color.set(0xffdb97);sun.intensity=3.33
 sun.target.position.set(0,0,-6);scene.add(sun.target)
 Object.assign(sun.shadow.camera,{left:-14,right:14,top:15,bottom:-15,near:.5,far:45})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.00045;sun.shadow.normalBias=.045
 hemi.color.set(0xcce4ff);hemi.groundColor.set(0xff917b);hemi.intensity=1.45
 const rim=new T.DirectionalLight(0xffe2c0,1.13);rim.position.set(6,6,9);scene.add(rim)
 mist.color.set(0xffab75);mist.density=.0169
 kit.atmosphere('motes',76)
 let dome=new T.Mesh(new T.SphereGeometry(170,34,22),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{sx:{value:.36},sy:{value:.21},sz:{value:.1},dusk:{value:0}},
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v; uniform float sx,sy,sz,dusk;
 void main(){vec3 p=normalize(v);float h=p.y;
 vec3 c=mix(vec3(1.,.40,.12),vec3(1.,.69,.29),smoothstep(-.04,.20,h));
 c=mix(c,vec3(.042,.405,.53),smoothstep(.13,.383,h));
 c=mix(c,vec3(.022,.166,.33),smoothstep(.4,.84,h));
 c=mix(c,mix(vec3(.975,.163,.11),vec3(.045,.052,.276),smoothstep(.03,.319,h)),dusk);
 float d=length(p-normalize(vec3(sx,sy,-1.)));
 c+=vec3(.53,.17,.016)*exp(-d*6.)+vec3(.21,.23,.061)*exp(-abs(d-sz)*19.);
 c=mix(c,vec3(1.,.99,.786),1.-smoothstep(sz-.001,sz+.001,d));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 scene.add(dome)
 let r=rng(312),R=(a,b)=>a+r()*(b-a),sign=()=>r()<.5?-1:1
 const land=group(scene),menu=group(scene),horizon=group(scene)
 function mesa(g,x,y,z,w,h){
 let f=R(.55,.88),cur=1.4
 for(let [bottom,top,k,c] of [[0,.26,1,0x923c36],[.26,.36,.84,0xb94e32],[.36,.74,.81,0x953731],[.74,.79,.79,0xe26535],[.79,.93,.768,0xb84426],[.93,1,.802,0xa33420]]){
 let t=cyl(g,c,x,y+(top+bottom)*h/2,z,w*k,w*cur,h*(top-bottom)+.071,8)
 t.scale.z*=f;cur=k
 }
 for(let i=0;i<5;i++){
 let a=i*PI*2/5,l=R(.3,.96)*h
 cyl(g,i%2?0xb3442c:0x94302a,x+w*.72*cos(a),y+l/2,z+w*.69*f*sin(a),w*.239,w*.415,l,6)
 }
 }
 function cactus(p,x,z,h){
 let g=group(p,x,-.08,z);g.rotation.y=R(-.74,.74)
 let c=r()>.5?0x287267:0x225449
 cyl(g,c,0,.5*h,0,.067*h,.081*h,h,7);lump(g,c,0,h,0,.07*h,.085*h,.07*h)
 for(let s of [-1,1]){
 let y=R(.23,.6)*h,dh=R(.16,.37)*h
 rod(g,c,[0,y,0],[s*.205*h,y+.055*h,0],.063*h)
 rod(g,c,[s*.202*h,y+.023*h,0],[s*.202*h,y+dh,0],.059*h,.049*h)
 lump(g,c,s*.202*h,y+dh,0,.053*h,.064*h,.053*h)
 }
 }
 function windmill(g,x,z,h){
 let c=0x50202b
 for(let s of [-1,1]){
 rod(g,c,[x+s*1.27,0,z],[x+s*.18,h,z],.14,.071)
 for(let y=0;y<4;y++)rod(g,c,[x+s*(1.27-y*.26),y*h/4,z],[x-s*(1.01-y*.26),(y+1)*h/4,z],.064)
 }
 box(g,c,x,h*.72,z,2.15,.144,.75)
 for(let i=0;i<12;i++){
 let a=i*PI/6
 rod(g,c,[x,h,z],[x+cos(a)*2.57,h+sin(a)*2.57,z],.042)
 box(g,i%3?0xb65137:0xf6b964,x+cos(a)*2.18,h+sin(a)*2.18,z,.994,.522,.09,0,a)
 }
 cyl(g,c,x,h,z,.32,.32,.44,8,PI*.5)
 }
 for(let i=-7;i<=7;i++){
 let x=i*11;mesa(horizon,x,-3,-76+R(-5,6),R(4,11),R(8,19))
 }
 // Distant wisps
 let clouds=group(scene)
 for(let i=0;i<28;i++){
 let x=R(-95,95),y=R(13,51)
 for(let j=0;j<4;j++)lump(clouds,0xffdf9a,x+R(-9,9),y+R(-1,1),-97,R(3,13),R(.13,.85),1)
 }
 bake(clouds,new T.MeshBasicMaterial({fog:false,vertexColors:true,transparent:true,opacity:.53}))
 bake(horizon)
 // Bake a tileable sand texture with wind ripples, gritty patches and two wagon ruts.
 const cv=document.createElement('canvas');cv.width=cv.height=512
 let cx=cv.getContext('2d'),img=cx.createImageData(512,512),rand=rng(420)
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
 let a=2*PI*y/512,b=2*PI*x/512
 let n=kit.noise(cos(b)*4+sin(a*2),sin(b)*3+cos(a)*3),raw=rand()
 let dist=abs(abs(x-256+6*sin(a)+5*sin(3*a))-51)
 let rut=dist<6?34:dist<9?-11:0
 let value=222+n*23+sin(a*28+sin(b*7)*2.5+4*n)*5+raw*29-rut
 if(raw<.028)value-=72
 let k=4*(x+512*y);img.data[k]=value;img.data[k+1]=value;img.data[k+2]=value;img.data[k+3]=255
 }
 cx.putImageData(img,0,0)
 const sand=new T.CanvasTexture(cv);sand.colorSpace=T.SRGBColorSpace;sand.wrapS=sand.wrapT=T.RepeatWrapping;sand.repeat.set(9,10);sand.anisotropy=4
 function ground(g,title){
 let mesh=new T.PlaneGeometry(130,150,44,50).rotateX(-PI/2),v=mesh.attributes.position
 let cols=[]
 for(let i=0;i<v.count;i++){
 let x=v.getX(i),z=v.getZ(i),n=kit.noise(x*.13,z*.131)
 let a=max(0,abs(x)-(title?13:6.5))
 if(i%65!==0&&i%65!==64)v.setX(i,x+R(-.68,.68))
 v.setY(i,max(0,a*.105)*(1+n)*.69-.058)
 let color=new T.Color(title?0xd56832:a>0?0xd96837:0xf49a50)
 color.multiplyScalar(.92+n*.16+r()*.074);cols.push(...color.toArray())
 }
 mesh.setAttribute('color',new T.Float32BufferAttribute(cols,3));mesh.computeVertexNormals()
 let m=new T.Mesh(mesh,new T.MeshLambertMaterial({map:title?sand.clone():sand,vertexColors:true,flatShading:true}));m.receiveShadow=true;g.add(m);m.position.z=-46;return m
 }
 const floor=ground(land,false);ground(menu,true)
 function clump(g,x,z,h){
 for(let i=-2;i<=2;i++)rod(g,i%2?0xf6a23d:0xd07720,[x,0,z],[x+i*h*.27,h*R(.42,1),z+R(-.22,.22)],h*.123,.004,3)
 }
 let decor=group(menu)
 for(let s of [-1,1]){
 mesa(decor,15*s,-1,-23,5.48,s<0?9:7);mesa(decor,9.1*s,-1,-29,2,s<0?11:8)
 mesa(decor,24*s,-1,-19,4,13);mesa(decor,s*6,-1,-47,4,7)
 for(let i=0;i<16;i++){
 let x=R(3,24)*s,z=R(-21,-3)
 cactus(decor,x,z,R(1.5,4.6));lump(decor,0x8a3830,x-.63,.3,z,1.5,.69,1.2)
 }
 cactus(decor,s*5.4,-1.4,s===1?2.28:1.92)
 for(let i=0;i<100;i++){
 let x=R(4.4,10)*s,z=R(-6,4)
 clump(decor,x,z,R(.19,.63));lump(decor,0x7f3426,x,0,z-.24,R(.09,.46),R(.06,.24),.33)
 }}
 bake(decor).castShadow=true
 let parts=[]
 const scatter=new T.TetrahedronGeometry(1)
 function chunk(i){
 let g=group(land)
 if(i===1||i===5)windmill(g,i===1?9.4:-10.5,-1,7.36)
 if(i===2||i===6){
 for(let s of [-1,1]){
 rod(g,0x582724,[s*7.37,0,0],[s*7.37,7.56,0],.16,.12)
 rod(g,0x643328,[s*7.37,4.2,0],[s*5.23,6.89,0],.13)
 }
 rod(g,0x582724,[-7.93,6.91,0],[7.93,6.91,0],.187)
 for(let j=-10;j<=10;j++)cyl(g,[0xbf2731,0xffca3d,0x128887][(j+10)%3],j*.645,6.4,0,.301,.002,.8,3)
 }

 for(let s of [-1,1]){
 let x=R(16,33)*s,z=R(-3,3)
 mesa(g,x,-1,z,R(3.2,7.3),R(6,19))
 if(r()<.45)mesa(g,x*1.4,-1,z+6,R(2,6),R(12,25))
 for(let j=0;j<11;j++){
 let x=R(7.8,15)*s,z=R(-7.4,7.4),h=R(.3,2)
 lump(g,0xa0412a,x,h*.13,z,h,h*.68,h*.99,.15)
 if(j<3)cactus(g,x+.24,z+.69,R(1.66,4))
 if(j<8)clump(g,x*.89,z+.7,R(.33,.72))
 }
 if(i%3===0){
 for(let j=-2;j<=2;j++)box(g,0x632d26,s*7.03,.5,j*3,.18,1.36,.18,0,R(-.14,.1))
 for(let k of [.45,.92])box(g,0x994623,s*7.03,k,0,.12,.13,12.46)
 }
 }
 let props=bake(g);props.castShadow=true
 let dust=group(g)
 for(let j=0;j<58;j++){
 let x=R(-7.7,7.7),z=R(-7.45,7.45),a=R(.023,.118)
 draw(dust,scatter,j%2?0xd37039:0xffb05c,x,-.038,z,a,.013,a*R(1.53,8.6))
 if(j%5===0)draw(dust,scatter,0xa54c33,x,0,z,a,.068,a)
 }
 bake(dust);parts.push(g)
 }
 for(let i=0;i<7;i++)chunk(i)
 let birds=[]
 for(let i=0;i<6;i++){
 let g=group(scene);for(let s of [-1,1]){
 rod(g,0x451d28,[0,0,0],[.47*s,.21,0],.056,.067,4);rod(g,0x451d28,[.47*s,.21,0],[.93*s,.14,.14],.071,.005,4)}
 bake(g);birds.push(g)
 }
 let route=1;function reset(seed){route=seed;parts.forEach(o=>o.userData.leg=-1);r=rng(seed);parts.sort((a,b)=>a.id-b.id);for(let i=parts.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[parts[i],parts[j]]=[parts[j],parts[i]];parts[i].scale.x=sign()}}
 let tint=0,cell=0
 const sunrise=new T.Color(0xffab75),sunset=new T.Color(0xcf7597),warm=new T.Color(0xffdb97),cool=new T.Color(0xff9c59),ambient=new T.Color(0xcce4ff),twilight=new T.Color(0x949dff)
 function update(t,travel,title,camera,wave=1){
 tint=title?0:Math.min(1,(wave-1)*.237)
 if(cell!==tint){
 cell=tint;mist.color.copy(sunrise).lerp(sunset,tint)
 hemi.color.copy(ambient).lerp(twilight,tint)
 sun.color.copy(warm).lerp(cool,tint);sun.intensity=3.33-.73*tint
 rim.color.set(0xffe2c0).lerp(ambient,tint)
 }
 dome.material.uniforms.dusk.value=tint
 menu.visible=title;land.visible=!title;dome.position.copy(camera.position)
 let u=dome.material.uniforms
 u.sx.value=title?(camera.aspect<1?.084:.395):-.147;u.sy.value=title?.212:.105-.055*tint;u.sz.value=title?.137:.069
 for(let i=0;i<parts.length;i++){
 let distance=travel+(6-i)*15,leg=Math.floor(distance/105)
 parts[i].position.z=distance%105-89
 parts[i].visible=parts[i].position.z> -66&&parts[i].position.z<13
 parts[i].children[0].castShadow=parts[i].position.z> -23
 parts[i].children[1].visible=parts[i].position.z> -29
 if(parts[i].userData.leg!==leg){
 let rr=rng((leg*4377+i*3321+route)*7163)
 parts[i].userData.leg=leg;parts[i].scale.x=(rr()>.5?1:-1)*(.99+rr()*.21)
 parts[i].scale.y=.93+rr()*.23
 }
 }
 floor.position.z=-45;floor.material.map.offset.y=travel/15
 birds.forEach((b,i)=>{b.position.set(-9+sin(t*.084+i*.2)*9+i*2.4,11.7+sin(t*.32+i)*1.1+i*.63,-34-i*2);b.rotation.z=.32*sin(t*.87+i);b.scale.y=.55+.54*sin(t*3+i)})
 kit.update(t)
 }
 return {update,reset}
}
