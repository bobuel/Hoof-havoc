import * as T from 'three'

// Pose in the mounted fighter's frame. Its right hand is on the -X side.
// Time, grip x/y/z, blade pitch/yaw/roll, torso yaw. Times are fractions of the 640 ms attack.
const sweep=[
 [0,   -.462,.393,.363, .31,   0, .34, 0],
 [.13, -.61, .755,.065, .76,-1.74,.21,-.66],
 [.20, -.769,.757,.203,1.08,-1.42,.14,-.62],
 [.34, -.60, .737,.578,1.19, -.72,.03,-.32],
 [.46, -.255,.674,.766,1.29,  .07,  0, .19],
 [.61,  .222,.548,.73, 1.65, 1.12,  0, .78],
 [.72,  .411,.421,.482,1.94,1.99,  0,1.02],
 [.79,  .424,.413,.39, 1.76,2.18,  0,1.04],
 [.89,  .124,.605,.56,  .77,1.21,.11, .59],
 [1,   -.462,.393,.363, .31,   0, .34, 0]
]
// A vertical cleave and an outside draw cut, sampled by the blade and its wake.
const chop=[
 [0,-.45,.52,.31,.17,-.16,.31,-.09],
 [.15,-.39,.92,.08,-.63,-.24,.16,-.25],
 [.29,-.26,1.03,-.12,-1.08,-.09,.07,-.34],
 [.4,-.2,1.04,.27,.12,.02,.1,-.24],
 [.54,-.14,.62,.68,1.71,.13,.06,.16],
 [.67,-.1,.078,.68,2.56,.22,.03,.35],
 [.77,-.18,.13,.67,2.32,.19,.11,.26],
 [.92,-.48,.42,.52,.69,-.19,.38,-.05],
 [1,-.45,.52,.31,.17,-.16,.31,-.09]
]
const slice=[
 [0,-.89,.27,.29,.59,-.95,.75,-.12],
 [.14,-.85,.18,-.32,1.48,-2.57,.34,-.61],
 [.23,-1.03,.06,-.16,1.69,-2.21,.25,-.43],
 [.43,-1.13,-.09,.14,1.86,-1.33,.15,-.2],
 [.62,-.92,.06,.57,1.65,-.44,.04,.28],
 [.76,-.63,.19,.63,1.21,.12,.04,.4],
 [.89,-.75,.31,.48,.88,-.26,.4,.04],
 [1,-.89,.27,.29,.59,-.95,.75,-.12]
]
function sample(poses,k,i,u){
 const a=poses[i-1][k],b=poses[i][k]
 const da=i===1?0:(b-poses[i-2][k])*.5
 const db=i===poses.length-1?0:(poses[i+1][k]-a)*.5
 return a+(da+((3*(b-a)-2*da-db)+(2*(a-b)+da+db)*u)*u)*u
}
export function slashPose(phase,stride,grip,rot,stance='sit'){
 const poses=stance==='stand'?chop:stance==='hang'?slice:sweep
 let i=1
 while(i<poses.length-1&&poses[i][0]<phase)i++
 const t=(phase-poses[i-1][0])/(poses[i][0]-poses[i-1][0])
 const idle=1-T.MathUtils.smoothstep(phase,0,.12)+T.MathUtils.smoothstep(phase,.89,1)
 grip.set(sample(poses,1,i,t),sample(poses,2,i,t)+idle*.078*Math.sin(stride*.92),sample(poses,3,i,t))
 rot.set(sample(poses,4,i,t)+idle*.101*Math.cos(stride),sample(poses,5,i,t),sample(poses,6,i,t),'YXZ')
 return sample(poses,7,i,t)
}

// Reconstruct the blade's actual path from elapsed swing time, including samples between frames.
// One strip draws the white cutting edge, translucent blue wake and fine filament behind the tip.
export function saberTrail(actor){
 const count=42,points=new Float32Array(count*6),indices=[],uv=[]
 for(let i=0;i<count;i++){
  const u=i/(count-1),a=2*i
  uv.push(u,0,u,1)
  if(i)indices.push(a-2,a-1,a,a,a-1,a+1)
 }
 const geo=new T.BufferGeometry(),position=new T.BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',position);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices)
 const strength={value:1}
 const mesh=new T.Mesh(geo,new T.ShaderMaterial({
  side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{strength},
  vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 st; uniform float strength;
  void main(){
   float u=st.x,y=st.y;
   float fade=pow(1.-u,.92)*strength;
   float edge=1.-smoothstep(.007,.044,abs(y-.943));
   float wire=1.-smoothstep(.0,.012,abs(y-.74-.13*u));
   float wake=pow(y,2.)*(1.-smoothstep(.915,1.,y));
   vec3 color=vec3(.016,.82,1.85)*wake+vec3(1.9,2.97,3.9)*edge+vec3(.13,.69,1.3)*wire;
   gl_FragColor=vec4(color,fade);
   #include <colorspace_fragment>
  }`
 }))
 mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=2;actor.add(mesh)
 const grip=new T.Vector3(),rot=new T.Euler(),v=new T.Vector3()
 function update(phase,stride,reduced,stance){
  const end=stance==='stand'?.706:.773,stop=Math.min(phase,end),span=reduced?.26:.52
  mesh.visible=phase>(stance==='stand'?.302:.115)&&phase<.986
  if(!mesh.visible)return
  strength.value=T.MathUtils.smoothstep(phase,.115,.265)*(1-T.MathUtils.smoothstep(phase,.698,.986))*(reduced?.63:1)
  for(let i=0;i<count;i++){
   let u=i/(count-1),p=stop-u*Math.min(span,stop-(stance==='stand'?.298:.109))
   slashPose(p,stride,grip,rot,stance)
   let inner=.18+.91*u*u
   v.set(0,inner,0).applyEuler(rot).add(grip).toArray(points,i*6)
   v.set(0,1.382,0).applyEuler(rot).add(grip).toArray(points,i*6+3)
  }
  position.needsUpdate=true
 }
 return {mesh,update}
}

export function finishWeight(time){
 return T.MathUtils.smootherstep(time,0,.144)*(1-T.MathUtils.smootherstep(time,.385,.782))
}
