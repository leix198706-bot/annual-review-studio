const T=THREE,V=T.Vector3,W=1920,H=1080
const clamp=fit, g=(x,a=0,b=1)=>smooth(fit((x-a)/(b-a))), ease=(x,a,b)=>{const u=fit((x-a)/(b-a));return u*u*u*(10-15*u+6*u*u)},o=(x,a,b)=>eout(fit((x-a)/(b-a)))
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i,i/(n-1)))
const random=seed=>()=>((seed=seed*16807%2147483647)-1)/2147483646
const names=['超级数字','多指标看板','柱状对比','折线趋势','占比构成','目标达成','优化前后','排名榜单','转化漏斗','瀑布增减','地理分布','项目进度']
const catalog=[
 [['巨型立体数字','figure'],['粒子聚合数字','swarm'],['机械翻牌数字','reels'],['物体堆叠数字','boxes']],
 [['发布会拼贴','panels'],['悬浮玻璃矩阵','paneGrid'],['中心放射','radiate'],['微缩医院','campus']],
 [['水晶光柱','crystals'],['陶瓷积木','porcelain'],['横向赛道','sprint'],['光纤环柱','orbitBars'],['立体建筑群','skyline']],
 [['发光轨迹','tracePlot'],['数据山脉','rangeChart'],['丝带曲线','silk'],['双线追逐','duet']],
 [['水晶圆环','ratioRing'],['扇形拆解','splitDisc'],['单元矩阵','matrix']],
 [['超额突破环','chrono'],['目标突破线','breach'],['能量仪表盘','dial']],
 [['双轨时间轴','twoTracks'],['空间压缩','compress'],['同屏对照','splitClock']],
 [['立体领奖台','awards'],['动态排名赛道','contest'],['悬浮阶梯','floating']],
 [['透明玻璃漏斗','funnel'],['分层筛选平台','sieve'],['粒子分流通道','divide']],
 [['悬浮积木增减','falls'],['搭建与拆除','rebuild'],['收支阶梯','moneyRoad']],
 [['三维地球','planet'],['城市微缩沙盘','districts'],['平面发光地图','flatmap']],
 [['时间长廊','gallery'],['立体里程碑道路','avenue'],['多项目甘特图','gantt']]
]

names.push('数字特写','交互对照','流程关系','产品展示','故事成果','规划展望')
catalog.push(
 [['巨型数字海报','typeClose'],['悬浮数字','levitate']],
 [['天平','balance'],['滑动对比','slider'],['空间距离','distanceLab']],
 [['自动流水线','delivery'],['联动齿轮组','cogs'],['节点网络','network'],['树状结构','branches'],['立体流程图','flowchart']],
 [['产品三维模型','device'],['爆炸拆解','exploded'],['软件界面','interfaceLab'],['设备样机','mockup'],['结构剖面','sectionView']],
 [['项目照片墙','photoWall'],['案例档案','caseFile'],['翻页书','book'],['人物场景','team']],
 [['目标阶梯','futureSteps'],['战略道路','futureRoad'],['并行轨道','railway'],['年度里程碑','futureMilestones'],['未来蓝图','blueprint']]
)
const families=[['核心数字',[0,12]],['数据统计',[1,2,3,4,5,7,8,9]],['对比分析',[6,13]],['流程关系',[14]],['产品展示',[15]],['空间展示',[10]],['故事成果',[11,16]],['规划展望',[17]]]
const stages=['提交报修','智能派单','到场维修','验收归档']
const agenda=['启动试点','接入设备','跨院推广','全域复盘']

const details=catalog.flatMap((row,i)=>row.map(([name,func],j)=>[name,i,j,func,8]))
const palettes=['#8df1d4','#9fc5ff','#bcaafe','#ffbf84','#fd988b']
const quarters=['一季度','二季度','三季度','四季度'], code=n=>(n<12?'D':'X')+String(n<12?n+1:n-11).padStart(2,'0')
let variant=0,values,users,closed,after,amount,staff,rankV,leads,cities,revenue,steps,score,rangeL,rangeR,matMode=0
function changeData(which){
 variant=which
 values=which?[400,600,900,1100]:[500,700,800,1200]
 users=which?[10,17,29,28,42,53,49,63,71,69,77,90]:[10,15,19,31,35,47,52,68,73,79,92,100]
 closed=which?8:6;after=which?4:3;amount=which?3450:3200
 staff=which?[10,180,120,8,12]:[10,180,150,10,15]
 rankV=which?[86,72,62]:[98,83,67];leads=which?[1000,720,360,150]:[1000,600,240,90]
 cities=which?[52,39,29]:[48,32,20]
 revenue=which?[180,90,-30,40,-20]:[160,80,-40,60,-20]
 steps=which?[[1,3],[3,6],[6,8],[8,11]]:[[1,3],[4,6],[6,9],[9,12]]
 score=+(100*amount/3000).toFixed(1);rangeL=which?'8–10':'6–8';rangeR=which?'4–5':'3–4'
}
changeData(0)
const dataText=i=>[
 '交付周期 '+rangeL+' 个月 → '+rangeR+' 个月，按区间中值估算缩短约 50%',
 '10 个医院项目，已验收 '+closed+' 个。需求 '+staff[1]+' 项，设计 '+staff[2]+' 项，优化 '+staff[3]+' 个模块，发布 '+staff[4]+' 版',
 '四季销售额 '+values.map(num).join('、')+' 万元，第四季度首次突破千万',
 '月活用户从 10 万增至 '+users[11]+' 万，双线版同时展示月度计划',
 '10 个项目中 '+closed+' 个已验收，另有 '+(10-closed)+' 个实施或试运行',
 '目标 3,000 万元，实际 '+num(amount)+' 万元，达成率 '+score+'%',
 '同样一批质检，耗时从 8 小时缩短至 '+after+' 小时',
 '三支团队年度签约额分别为 '+rankV.join('、')+' 万元',
 '线索、意向、试用、成交依次为 '+leads.map(num).join('、')+' 人',
 '年初结余 '+revenue[0]+' 万元，全年增减后结余 '+revenue.reduce((a,b)=>a+b)+' 万元',
 '北京、上海、深圳的模拟客户数分别为 '+cities.join('、')+' 家',
 '四个项目依次于 '+steps.map(v=>v[1]).join('、')+' 月验收',
 '两个已验收项目的交付周期按区间中值估算缩短 50%', '质检 8 小时 → '+after+' 小时，节省 '+(8-after)+' 小时', '报事报修从提交到验收的协作流程','智慧医院 · 巡检终端与后勤系统概念演示','智慧医院 · 年度项目归档与团队协作，画面为模拟素材','下一年度计划示例，按季度展示目标与实施路径'
][i]
let R,buffer,sceneIndex=-1,renderOne
function cv(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
function ensureGL(b){
 if(!R){
  buffer=cv(16,9)
  R=new T.WebGLRenderer({canvas:buffer,alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
  R.setClearColor(0,0);R.outputColorSpace=T.SRGBColorSpace
  R.debug.onShaderError=(gl,pr,vs,fs)=>{throw Error('shader '+gl.getShaderInfoLog(vs)+gl.getShaderInfoLog(fs))}
 }
 if(buffer.width!==b.width||buffer.height!==b.height)R.setSize(b.width,b.height,false)
 if(R.getContext().isContextLost())throw Error('WebGL context lost')
}
function group(a,x=0,y=0,z=0){const obj=new T.Group();a.add(obj);obj.position.set(x,y,z);return obj}
function mesh(a,ge,m,x=0,y=0,z=0){if(matMode&&ge.type!=='PlaneGeometry'&&!m.map&&!m.userData.variation&&ge.attributes.normal){
  m.userData.variation=true
  if(m.isShaderMaterial&&m.vertexShader.includes('varying vec3 nrm')&&m.fragmentShader.includes('varying vec3 seen')){
     m.fragmentShader=m.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,'void originalShade(){')+`
       void main(){
        originalShade();vec3 nn=normalize(nrm);vec3 rr=reflect(-normalize(seen),nn);
        float gloss=.6+.4*cos(17.*rr.y+rr.x*4.);
        vec3 base=gl_FragColor.rgb;
        gl_FragColor.rgb=${matMode===1?'base*.69+vec3(.27,.28,.32)*(.85+.3*nn.y)':matMode===2?'base*(.45+.88*gloss)+vec3(.20)*pow(gloss,6.)':'base*(.8+.2*sin(gl_FragCoord.y*.92))+vec3(.0,.35,.43)*pow(1.-abs(nn.z),2.)'};
       }`
  }else if(m.isMeshPhongMaterial){m.shininess=[36,3,138,50][matMode];m.specular.set([0,0x222233,0xffffff,0x39faff][matMode]);if(matMode===1)m.color.lerp(new T.Color(0xffffff),.35);if(matMode===3)m.wireframe=true}
 }let obj=new T.Mesh(ge,m);a.add(obj);obj.position.set(x,y,z);return obj}
function plain(color){return new T.MeshBasicMaterial({color,side:T.DoubleSide})}
function material(frag,uniforms={},opts={}){
 const fs='varying vec3 nrm;varying vec3 seen;varying vec3 p;varying vec2 v;uniform float age;\n'+frag
 return new T.ShaderMaterial({uniforms:{age:{value:0},...uniforms},vertexShader:'varying vec3 nrm;varying vec3 seen;varying vec3 p;varying vec2 v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=position;v=uv;nrm=normalMatrix*normal;seen=-q.xyz;gl_Position=projectionMatrix*q;}',fragmentShader:fs,...opts})
}
function world(){
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(32,W/H,10,30000)
 function cam(x,y,z,tx,ty,tz,focus,roll=0){
  eye.position.set(x,y,z);eye.lookAt(tx,ty,tz);eye.rotateZ(roll)
  eye.fov=Math.atan(540/focus)*360/PI;eye.updateProjectionMatrix();eye.updateMatrixWorld()
  scene.updateMatrixWorld(true)
 }
 function screen(o,x=0,y=0,z=0){
  const v=(o?o.localToWorld(new V(x,y,z)):new V(x,y,z)).project(eye)
  return [(v.x+1)*960,(1-v.y)*540]
 }
 function render(){R.render(scene,eye)}
 function put(a=1){opacity(a,()=>c.drawImage(buffer,0,0,W,H))}
 function mirror(y,extent,a){
   layer(()=>{c.beginPath();c.rect(0,y,1920,extent);c.clip();c.translate(0,y*1.52);c.scale(1,-.52);c.globalAlpha*=a;c.drawImage(buffer,0,0,W,H)})
 }
 return {scene,eye,cam,screen,render,put,mirror}
}
function generate(b,id,s,t=s){
 ensureGL(b)
 if(sceneIndex!==id){
   if(renderOne){let gone=new Set();renderOne.scene.traverse(x=>{if(x.geometry)gone.add(x.geometry);if(x.material){gone.add(x.material);if(x.material.map)gone.add(x.material.map)}});gone.forEach(x=>x.dispose());R.renderLists.dispose()}
   const w=world()
   const run=factories[details[id][3]](w)
   sceneIndex=id;renderOne={scene:w.scene,run}
 }
 c=b.getContext('2d',{alpha:false});clock=t
 c.save();c.setTransform(b.width/W,0,0,b.height/H,0,0);c.lineJoin='round';c.lineCap='round'
 try{renderOne.run(min(s,details[id][4]),t)}finally{c.restore()}
}
function titleIn(a,fn,dy=19){opacity(a,()=>{c.translate(0,(1-a)*dy);fn()})}
function caption(str,x,y,color=ice){line([[x,y],[x+50,y]],color,3);txt(str,x+73,y,27,color,'left',530,2)}
function fog(t,h1,h2,accent,x=960,y=540){
 bg(0,0,W,H,lin(0,0,0,H,h1,h2));lumin(x,y,1130,825,accent,.29)
 const pr=random(411)
 for(let j=0;j<165;j++){
  let x=pr()*1920,y=pr()*1080,r=pr(),h=pr()
  opacity(.2+r*.33,()=>disk(x+9*sin(t*.1+6*h),y+13*cos(9*h+t*.14),.38+r,pr()>.6?accent:'#d2efff'))
 }
}
function loop(n,fn){return Array.from({length:n},(_,i)=>fn(i/n,i))}
function wire(a,p,col,alpha=1){
 const mat=new T.LineBasicMaterial({color:col,transparent:true,opacity:alpha,depthWrite:false})
 const q=new T.Line(new T.BufferGeometry().setFromPoints(p.map(a=>new V(...a))),mat);a.add(q);return q
}
function rgb(hex){let s=parseInt(hex.replace('#',''),16);return new V((s>>16)/255,((s>>8)&255)/255,(s&255)/255)}
function chrome(base='#76b5cb',bright=.7){
 return material(`
 uniform vec3 hue;uniform float key;
 float band(float v,float m,float w){return exp(-pow(abs(v-m)/w,2.));}
 void main(){
 vec3 N=normalize(nrm);vec3 E=normalize(seen);vec3 ref=reflect(-E,N);
 float fr=pow(1.-max(0.,dot(N,E)),2.25);
 float dir=ref.y+.19*ref.x+.043*sin(.023*p.x+.02*p.y+age*.73);
 float y=p.y*.0027+.12*sin(p.x*.009+age*.87)+.1*cos(.011*p.y)+.4*dir;
 float b=.095+.58*band(y,.29,.30)+.36*band(y,-.44,.22)+.30*band(y,-.16,.089)+.45*band(dir,.42,.19);
 float sp=band(dir,.88,.12)+.91*band(dir,-.22,.046)+.92*band(ref.x,-.64,.11)+.8*band(ref.x,.89,.052)+.36*band(y,-.36,.065);
 float shine=band(p.x*.0021+p.y*.00055,.87*sin(age*.86-1.5),.096);
 float grain=fract(sin(dot(floor(p.xy*vec2(.45,1.8)),vec2(58.53,91.71)))*7143.27);
 vec3 col=mix(hue,vec3(1.),.36)*b*key+mix(hue,vec3(1.),.72)*(sp*.72+shine*.38+fr*.8)+grain*.026;
 col+=hue*(.24+.11*sin(16.*dir))*(1.-abs(N.z));
 gl_FragColor=vec4(col,1.);
 }`,{hue:{value:rgb(base)},key:{value:bright}})
}
