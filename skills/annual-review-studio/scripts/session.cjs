// Versioned local conversation state. Confirm only after the corresponding user decision.
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
const [,,op,folder,arg]=process.argv
const assert=(ok,msg)=>{if(!ok)throw Error(msg)}
assert(folder,'node session.cjs init|status|update|confirm|review|release 工作目录 [文件或节点]')
const dir=path.resolve(folder),read=p=>JSON.parse(fs.readFileSync(p,'utf8')),put=(f,v)=>fs.writeFileSync(f,JSON.stringify(v,null,2),{flag:'wx'})
if(op==='init')fs.mkdirSync(dir,{recursive:true})
let entries=fs.readdirSync(dir).filter(f=>/^v\d{5}\.json$/.test(f)).sort()
const version=entries.length,prev=entries.at(-1),old=prev?read(path.join(dir,prev)):null
const keys=['facts','outline','visual']
let p=old?structuredClone(old):null,save=false
const missing=()=>p.mode==='guided'?keys.find(k=>!p.approved.includes(k)):undefined
function ready(){assert(p,'请先 init')}
if(op==='init'){
 assert(!old,'已有进度请用 update')
 p=arg?read(arg):{title:'',role:'',facts:{},pages:[],blockers:[],simulation:false,mode:'guided'}
 p.approved=[];delete p.reviewed;save=true
}else if(op==='update'){
 ready();const v=read(arg)
 assert(!('approved' in v||'reviewed' in v),'请用 confirm 记录确认')
 const pageChanges=v.changePages||{}
 delete v.changePages
 Object.assign(p,v)
 for(const [id,patch] of Object.entries(pageChanges)){
  const idx=p.pages.findIndex(x=>x.id&&x.id===id)
  assert(idx!==-1,'找不到页面 '+id)
  p.pages[idx]={...p.pages[idx],...patch}
 }
 const cmp=q=>JSON.stringify(q)
 const outline=z=>[z.title,z.role,z.audience,z.seconds,z.pages.map(x=>[x.id,x.title,x.type,x.seconds])]
 const revision=cmp([old.facts,old.blockers,old.simulation])!==cmp([p.facts,p.blockers,p.simulation])?0:cmp(outline(old))!==cmp(outline(p))?1:2
 const same=cmp({...old,mode:p.mode})===cmp(p)
 if(!same){delete p.delivered;p.approved=p.approved.filter(k=>keys.indexOf(k)<revision);delete p.reviewed}
 save=true
}else if(op==='confirm'){
 ready();assert(arg&&arg===missing(),'请按顺序确认适用节点')
 assert(p.blockers?.length===0,'有待处理事实')
 require('./director.cjs').factsOf(p)
 if(arg==='facts')assert(Object.keys(p.facts||{}).length||p.pages.length,'缺少本人工作内容')
 if(arg==='outline')assert(p.pages.length&&p.title,'尚无提纲')
 if(arg==='visual')assert(p.reviewed&&fs.existsSync(path.join(dir,p.reviewed,'分镜与预演.html')),'请先生成当前版本的实际预演')
 p.approved.push(arg);save=true
}else if(['review','release'].includes(op)){
 ready();const name=prev.slice(0,6)+'-'+op
 const src=path.join(dir,prev)
 const run=spawnSync(process.execPath,[path.join(__dirname,'build.cjs'),src,path.join(dir,name),op],{stdio:'inherit'})
 if(run.status!==0)process.exit(1)
 if(op==='review'){p.reviewed=name;save=true}
 else p.delivered=name,save=true
}else assert(op==='status','未知操作')
ready();assert(['guided','auto'].includes(p.mode),'mode 应为 guided 或 auto')
const latest=save?'v'+String(version+1).padStart(5,'0')+'.json':prev
if(save)put(path.join(dir,latest),p)
let next=p.blockers?.length?'集中核对关键缺口':!p.pages?.length&&!Object.keys(p.facts||{}).length?'从岗位和一件工作开始':missing()==='visual'&&!p.reviewed?'制作预演':missing()||(!p.pages?.length?'整理大纲':p.delivered?'已交付，可局部修改':'生成放映文件')
console.log(JSON.stringify({version:latest,mode:p.mode,next,approved:p.approved,review:p.reviewed,delivery:p.delivered,blockers:p.blockers},null,2))
