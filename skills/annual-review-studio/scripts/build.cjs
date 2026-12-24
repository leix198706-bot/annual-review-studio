// node build.cjs <plan.json> <new-output-directory> [review|release]
const fs=require('node:fs'), path=require('node:path')
const [, ,file,out,task='review']=process.argv
function check(cond,msg){if(!cond)throw new Error(msg)}
function hasText(x){return typeof x==='string' && x.trim().length>0}
check(file && out && ['review','release','plan'].includes(task),'node build.cjs plan.json 新目录 review|release')
const dir=path.dirname(path.resolve(file))
const input=JSON.parse(fs.readFileSync(file,'utf8')),legacy=input.legacyScene===true
const {plan,report}=legacy?{plan:input,report:null}:require('./director.cjs').direct(input,dir)
if(!legacy&&input.extension){check(input.extension==='custom.js','定制代码文件名应为 custom.js')}
if(task==='plan'){console.log(JSON.stringify(report,null,2));process.exit(0)}
const {title,pages,mode,approved=[],preview,seconds,simulation}=plan
check(hasText(title)&&Array.isArray(pages)&&pages.length,'请给出标题和页面')
check(['guided','auto'].includes(mode)&&typeof simulation==='boolean','请选择 guided / auto，标注 simulation')
check(Array.isArray(plan.blockers)&&plan.blockers.length===0,'还有影响结论的事实待核对')
if(mode==='guided'){
  const keys=task==='review'?['facts','outline']:['facts','outline','visual']
  check(Array.isArray(approved)&&keys.every(k=>approved.includes(k)),'陪做模式缺少确认 '+keys.filter(k=>!Array.isArray(approved)||!approved.includes(k)).join(', '))
}
function fill(s,data){
 if(typeof s!=='string')return s
 return s.replace(/\{\{([\w.-]+)\}\}/g,(_,key)=>{
  const value=key.split('.').reduce((v,k)=>v&&Object.hasOwn(v,k)?v[k]:undefined,data)
  check(['string','number'].includes(typeof value),'找不到数据 '+key)
  return String(value)
 })
}
const stops=[]
let total=0
for(const [i,p] of pages.entries()){
  check(hasText(p.title)&&hasText(p.notes)&&Number.isInteger(p.seconds)&&p.seconds>0,'第 '+(i+1)+' 页缺少标题、讲稿或秒数')
  check(Array.isArray(p.steps)&&p.steps.length&&p.steps.every(t=>Number.isFinite(t)&&t>=0.1&&t<=10),'检查每个停点的入场时间')
  if(legacy){p.notes=fill(p.notes,p.data);p.title=fill(p.title,p.data)}
  p.start=stops.length
  for(const t of p.steps)stops.push({page:i,duration:t})
  p.end=stops.length-1
  check(p.steps.reduce((a,b)=>a+b,0)<=p.seconds,'动画时长超过讲述预算')
  total+=p.seconds
}
check(seconds===total,'讲述总时长不一致')
check(Array.isArray(preview)&&preview.length,'缺少预演停点')
let runtime=0
for(const [i,s] of preview.entries()){
  check(Number.isInteger(s.stop)&&stops[s.stop]&&Number.isFinite(s.hold)&&s.hold>0,'预演停点或停留秒数无效')
  s.fade=i===0&&s.stop===0||i>0&&preview[i-1].stop+1===s.stop?stops[s.stop].duration:0
  runtime+=s.hold+s.fade
}
check(runtime>=14.999&&runtime<=30.001,'预演总时长须在 15–30 秒')
const read=f=>fs.readFileSync(path.join(dir,f),'utf8')
const bundled=f=>fs.readFileSync(path.join(__dirname,'../assets',f),'utf8')
let scene=legacy?read('scene.js'):['stage','charts','scenes','layout',...(pages.some(p=>p.data.component===7)?['campus']:[])].map(n=>bundled(n+'.js')).join('\n')
if(!legacy&&input.extension)scene+='\n'+read(input.extension)
const land=pages.some(x=>[35,37].includes(x.data?.component))?require('../assets/land.json'):null
check(!/<\/script|\bfetch\s*\(|\bimport\s*\(|https?:\/\//i.test(scene),'请使用可离线运行的场景')
const cover=legacy&&fs.existsSync(path.join(dir,'cover.jpg'))?'data:image/jpeg;base64,'+fs.readFileSync(path.join(dir,'cover.jpg')).toString('base64'):''
const shell=fs.readFileSync(path.join(__dirname,'../assets/player.html'),'utf8')
function make(review){
 const data={theme:plan.theme,quality:plan.quality,land,title,simulation,pages:pages.map(({title,notes,seconds,start,end,data})=>({title,notes,seconds,start,end,data})),stops,preview,review,runtime,seconds}
 const src=shell.replace('/*PLAN*/',()=>JSON.stringify(data).replace(/</g,'\\u003c')).replace('/*COVER*/',()=>cover).replace('/*SCENE*/',()=>scene)
 new Function(src.split('<script>')[1].split('</script>')[0])
 return src
}
function stamp(t){return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}
let elapsed=0
const notes=[(simulation?'模拟案例 · ':'')+title+'　'+stamp(seconds),...pages.map((p,i)=>{
 const line=(i+1)+'　'+p.title+'　'+stamp(elapsed)+' – '+stamp(elapsed+p.seconds)+'　页内点击 '+(p.steps.length-1)+' 次'
 elapsed+=p.seconds
 return line+'\n'+p.notes
})].join('\n\n')
const files={'分镜与预演.html':make(true)}
if(report)files['编排清单.json']=JSON.stringify(report,null,2)
if(task==='release')Object.assign(files,{'离线放映.html':make(false),'逐页讲稿.txt':notes})
check(!fs.existsSync(out)||fs.readdirSync(out).length===0,'输出目录已有文件，选择新版本')
fs.mkdirSync(out,{recursive:true})
for(const [name,value] of Object.entries(files))fs.writeFileSync(path.join(out,name),value,{flag:'wx'})
console.log({mode,task,pages:pages.length,seconds,clicks:stops.length-1,previewSeconds:Math.round(runtime*100)/100,files:Object.keys(files)})
