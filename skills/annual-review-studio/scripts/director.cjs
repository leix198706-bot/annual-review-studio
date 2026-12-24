const {styles,components,layouts,motions,types,compat}=require('./library.cjs')
const fs=require('node:fs'),path=require('node:path')
const ok=(v,m)=>{if(!v)throw Error(m)}
const str=(v,n=100)=>typeof v==='string'&&v.trim()&&[...v].length<=n
const finite=Number.isFinite, id=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
function factsOf(p){
 const raw=p.facts||{},values=Object.create(null),visiting=new Set()
 function get(k){
  if(Object.hasOwn(values,k))return values[k]
  ok(Object.hasOwn(raw,k)&&!visiting.has(k),'缺少事实或循环引用 '+k)
  visiting.add(k)
  const a=raw[k]
  ok(a&&a.status!=='pending'&&a.status!=='conflict','待核实 '+k)
  let v=a.value
  if(a.op){
    const x=a.args.map(get),[b,c]=x
    ok(x.length&&x.every(finite),'公式输入无效 '+k)
    const n={sum:()=>x.reduce((t,u)=>t+u,0),mid:()=>(b+c)/2,diff:()=>b-c,ratio:()=>b/c*100,drop:()=>(b-c)/b*100,rise:()=>(c-b)/b*100}[a.op]?.()
    ok(finite(n)&&id(a.precision??1,7),'公式或分母无效 '+k)
    v=+n.toFixed(a.precision??1)
  }else if(!p.simulation)ok(str(a.source,1000),'真实事实要有内部出处 '+k)
  ok(finite(v)||str(v,1000),'事实值无效 '+k)
  visiting.delete(k);return values[k]=v
 }
 for(const k of Object.keys(raw))get(k)
 function expand(x){
  if(typeof x==='string'){
   const a=x.match(/^\{\{([^{}]+)\}\}$/)
   if(a)return get(a[1])
   return x.replace(/\{\{([^{}]+)\}\}/g,(_,k)=>String(get(k)))
  }
  return Array.isArray(x)?x.map(expand):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,expand(v)])):x
 }
 return {expand,values}
}
function asset(file,dir){
 if(!file)return ''
 ok(typeof file==='string'&&/\.(png|jpe?g|webp)$/i.test(file),'仅支持本地 PNG、JPEG 和 WebP')
 const loc=fs.realpathSync(path.resolve(dir,file))
 ok(loc.startsWith(fs.realpathSync(dir)+path.sep)&&fs.statSync(loc).size<8*1024*1024,'素材路径或体积无效')
 return 'data:image/'+path.extname(file).slice(1).toLowerCase().replace('jpg','jpeg')+';base64,'+fs.readFileSync(loc).toString('base64')
}
const styleGuess=text=>/履职|政务|机关/.test(text)?24:/影像|人文|公益|培训/.test(text)?18:/文旅|景区/.test(text)?12:/教研|幼儿/.test(text)?27:/运动|活动营销/.test(text)?9:/物流|网络覆盖/.test(text)?15:/硬件|机械/.test(text)?0:/建筑/.test(text)?21:/产品|研发/.test(text)?3:6
function themeOf(p,dir){
 const raw=p.style??styleGuess((p.role||'')+p.title)
 const n=Number.isInteger(raw)?raw:styles.findIndex(v=>[v.name,v.family].includes(raw))
 ok(styles[n],'风格索引不存在')
 const theme={...styles[n],...p.palette}
 if(p.template){
  const brand=p.template,c=brand.colors||{}
  if(c.accent1)theme.a=c.accent1
  if(c.accent2)theme.b=c.accent2
  if(c.lt1)theme.bg=c.lt1
  theme.font=brand.font||brand.fonts?.find(f=>/[\u3400-\u9fff]/.test(f))||theme.font
  theme.footer=brand.footer||''
  ok(!brand.strict||brand.checked===true,'严格模板需核对母版、字体、留白与固定章节')
  if(brand.ratio)ok(brand.ratio>1&&brand.ratio<=2.5,'当前仅支持横向模板')
  theme.ratio=brand.ratio||16/9
  if(brand.logo!==undefined){
   const logo=brand.pictures?.[brand.logo]
   ok(logo&&/^data:image\/(png|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(logo.uri),'模板标识无效')
   theme.logo=logo
  }
  theme.safe=brand.safe
 }
 if(p.logo)theme.logo={uri:asset(p.logo,dir),box:p.logoBox||[.82,.025,.12,.06]}
 for(const k of ['bg','a','b'])ok(/^#[0-9a-f]{6}$/i.test(theme[k]),'颜色格式应为 #RRGGBB')
 if(theme.logo)ok(theme.logo.box?.length===4&&theme.logo.box.every(v=>finite(v)&&v>=0&&v<=1),'Logo 位置无效')
 if(theme.safe)ok(theme.safe.length===4&&theme.safe.every(v=>finite(v)&&v>=0&&v<.4),'模板留白无效')
 return theme
}
function hash(s){return [...s].reduce((n,c)=>(n*31+c.codePointAt(0))>>>0,29)}
function kind(p,i,n){
 if(p.type)return p.type
 if(!i&&!p.items?.length)return 'cover'
 if(p.before!=null)return 'compare'
 if(p.goal!=null)return 'target'
 if(p.value!=null)return 'metric'
 const title=p.title
 if(p.items?.every(x=>finite(x.value))&&p.items.length){
 if(/占比|构成/.test(title))return 'share'
 if(/转化|漏斗/.test(title))return 'funnel'
 if(/排名/.test(title))return 'rank'
 if(/趋势|月度/.test(title))return 'trend'
 return p.unit?'bars':'kpi'
 }
 return /规划|下一年|展望/.test(title)?'goals':/步骤|流程/.test(title)?'process':/产品|系统/.test(title)?'product':p.items?.length?'story':'ending'
}
function direct(p,dir){
 const {expand}=factsOf(p),theme=themeOf(p,dir),n=p.pages?.length
 ok(n>=1&&n<=50&&str(p.title),'需提供主题与 1–50 页内容')
 const group=Math.floor(theme.id/3)+1,speed=theme.power,history=p.history||[],seen=[],warnings=[]
 const plan={title:expand(p.title),mode:p.mode,approved:p.approved,simulation:p.simulation,blockers:p.blockers,theme,quality:p.quality||'standard'}
 ok(['high','standard','compat'].includes(plan.quality),'画质应为 high、standard 或 compat')
 const pages=p.pages.map((raw,i)=>{
  const a=expand(raw),k=kind(a,i,n),t=types[k],j='第 '+(i+1)+' 页 '
  ok(t&&str(a.title,32)&&str(a.notes,5000),'检查'+j+'类型、标题或讲稿')
  ok(!a.caption||str(a.caption,74),j+'说明请控制在 74 字内')
  ok(!a.unit||str(a.unit,10),j+'单位过长')
  let items=(a.items||[]).map(x=>typeof x==='string'?{label:x}:x)
  const axis=['bars','trend','rank','share','bridge','funnel']
  if(axis.includes(k)||k==='kpi')ok(items.length>=(k==='kpi'?1:2)&&items.every(x=>finite(x.value)&&(k==='bridge'||x.value>=0)),j+'请提供有效数列')
  if(['bars','trend','share','funnel','rank'].includes(k))ok(items.some(x=>x.value>0),j+'空数列请改用定性页')
  if(k==='rank')items.sort((u,v)=>v.value-u.value)
  if(k==='funnel')ok(items.every((x,l)=>!l||x.value<=items[l-1].value),j+'转化漏斗数值须递减或持平')
  if(['process','timeline','story','goals','map'].includes(k))ok(items.length||a.photo&&k==='story',j+'请提供内容')
  if(k==='map')ok(items.every(x=>finite(x.lon)&&finite(x.lat)&&Math.abs(x.lat)<=90&&Math.abs(x.lon)<=180),j+'位置必须有经纬度')
  if(k==='target')ok(finite(a.value)&&a.value>=0&&finite(a.goal)&&a.goal>0,j+'缺少有效目标')
  if(k==='metric')ok(finite(a.value),j+'缺少数字')
  if(k==='compare'){
   for(const b of ['before','after']){
    if(finite(a[b]))a[b]=[a[b],a[b]]
    ok(Array.isArray(a[b])&&a[b].length===2&&a[b].every(v=>finite(v)&&v>=0)&&a[b][0]<=a[b][1],j+'区间应为非负升序')
   }
   ok(a.before[1]+a.after[1]>0,j+'两个区间均为零')
  }
  ok(items.length<=(k==='trend'?12:k==='bars'?8:k==='share'||k==='kpi'||k==='story'||k==='process'||k==='product'||k==='goals'||k==='timeline'?6:7),j+'内容密集，请合并或拆页')
  for(const x of items){
   ok(str(x.label,22)&&(!x.detail||str(x.detail,48)),j+'请压缩项目文字')
   if(x.photo)x.image=asset(x.photo,dir)
  }
  let seed=hash([p.seed||p.title,a.id||a.title,k,theme.id].join('/'))
  function choose(pool,key,manual){
   if(manual!==undefined){ok(pool.includes(manual),j+'不兼容的 '+key+' '+manual);return manual}
   const score=v=> (seen.at(-1)?.[key]===v?100:0)+seen.filter(y=>y[key]===v).length*3+(history.some(h=>h[i]?.[key]===v)?6:0)
   const l=pool.map((_,m)=>pool[(m+seed)%pool.length])
   return l.sort((x,y)=>score(x)-score(y))[0]
  }
  let pool=t[0].slice()
  if(k==='cover'&&!/医院|医疗|病区/.test(p.title+' '+p.role))pool=pool.filter(c=>c!==7)
  if(k==='kpi'&&!/医院|医疗|病区/.test(p.title+' '+p.role)&&a.component!==7)pool=pool.filter(c=>c!==7)
  if(k==='cover'&&a.component===7)pool=t[0].slice()
  if(k==='trend'&&!items.every(x=>finite(x.other)&&x.other>=0))pool=pool.filter(c=>c!==16)
  if(k==='timeline'&&!items.every(x=>finite(x.from)&&finite(x.to)&&x.from>=0&&x.to>=x.from))pool=pool.filter(c=>c!==40)
  if(k==='bars'&&items.length>5)pool=pool.filter(c=>c!==11)
  if(k==='story'&&!items.some(x=>x.image)&&!a.photo)pool=pool.filter(c=>c!==56)
  if(k==='story'&&!items.length)pool=[56]
  const component=choose(pool,'component',a.component)
  let deckLayouts=t[1]
  if(k==='compare')deckLayouts=[[6],[8],[5],[7],[9],[6]][component-23>2?component-40:component-23]
  if(k==='kpi')deckLayouts=component===6?[12,14,15]:component===7?[18,11]:[10,11,13]
  if(component===11)deckLayouts=[25,26]
  if(component===52)deckLayouts=[19,37,38]
  if(k==='product'&&component===53)deckLayouts=[3,33]
  if(k==='map'&&component===36)deckLayouts=[18]
  if(k==='map'&&component===37&&items.length===1)warnings.push(j+'单点地图需复看比例')
  if(k==='timeline'&&items.every(x=>x.to===0))pool=pool.filter(v=>v!==40)
  if(a.layout!=null)ok(id(a.layout,40),j+'布局无效')
  const layout=a.layout??choose(deckLayouts,'layout')
  if(!deckLayouts.includes(layout))warnings.push(j+'手动布局需复看可读性')
  if(a.box)ok(a.box.length===4&&a.box.every(v=>finite(v)&&v>=0)&&a.box[2]>.24&&a.box[3]>.26&&a.box[0]+a.box[2]<=1&&a.box[1]+a.box[3]<=1,j+'自定义区域越界')
  const aux=a.aux??({product:1,process:6,map:6,kpi:2,story:7}[k]||group)
  const match=(compat[group-1].match(/10|[1-9]/g)||[]).includes(String(aux))
  ok(aux===group||a.allowMix===true||match||a.aux==null,j+'辅助风格冲突')
  let second=aux===group||a.aux!=null||match?aux:group
  ok(id(second-1,10),'辅助风格为 1–10')
  const dataMotion=[0,13,1,3,14,15,14,12,2,3,7,5,2,4,6,4,4,5,14,3,8,8,5,9,10,16,7,7,3,6,14,11,14,15,2,12,12,12,12,12,4,0,0,10,16,10,12,13,12,12,14,13,14,16,16,14,15,16,16,13,3,12,12,12,4]
  const strong=['cover','metric','product','compare','target','ending'].includes(k)
  let cameras=group===9?[4,0,2,3]:!strong?[4,2,3,4,1,9]:({product:[5,10,14,9],cover:[6,7,8,11,17],compare:[9,12,4],ending:[1,15,19]}[k]||[0,1,5,12])
  if(seen.slice(-2).length===2&&seen.slice(-2).every(x=>x.strong))cameras=[4,2]
  const cam=choose(cameras,'camera')
  const shared=!!(i&&a.anchor&&a.anchor===p.pages[i-1].exit)
  let motion=[group===4?8:group===9?2:[0,1,2,3,9,6][seed%6],({1:7,2:3,3:9,4:4,5:0,6:13,7:1,8:12,9:0,10:14})[group],dataMotion[component],cam,seed%12,[0,1,4,7,6,2,5,9,11,8][group-1],shared?0:choose(group===9?[4,15,16]:strong?[3,8,10,14,16]:[1,4,5,7,12,13,15,17],'transition'),k==='compare'?5:component===52?3:a.focus?4:0]
  motion=motion.map((v,m)=>a.motion?.[m]??v)
  ok(motion.every((v,m)=>id(v,motions[m].length)),j+'动效编号越界')
  const decision={type:k,component,layout,camera:motion[3],transition:motion[6],strong:strong&&motion[3]!==4,aux:second,motion}
  seen.push(decision)
  if(a.model==='delivery')ok(k==='compare'&&component===23&&a.emphasis?.includes('%')&&a.before[0]+a.before[1]>a.after[0]+a.after[1],j+'交付估算要有缩短比例')
  const focus=a.focus||([2,4].includes(motion[7])&&items.length?[0]:[])
  ok(Array.isArray(focus)&&focus.every(x=>id(x,items.length)),j+'焦点编号无效')
  let steps=[+(1.1+speed*(strong?1.35:.55)).toFixed(2)]
  if(k==='compare'||component===52||a.reveal||[1,3,5].includes(motion[7]))steps.push(1.35)
  for(const f of focus)steps.push(.88)
  if(focus.length)steps.push(.86)
  if(a.steps) {ok(a.steps.length===steps.length,j+'点击次数与内容不匹配');steps=a.steps}
  return {title:a.title,notes:a.notes,steps,seconds:a.seconds,data:{...decision,items,focus,group,box:a.box,reveal:!!a.reveal||[1,3,5].includes(motion[7]),anchor:a.anchor,exit:a.exit,caption:a.caption||'',unit:a.unit||'',value:a.value,goal:a.goal,before:a.before,after:a.after,emphasis:a.emphasis,photo:asset(a.photo,dir),tag:a.tag,model:a.model,seed}}
 })
 plan.pages=pages
 const total=pages.reduce((s,a)=>s+a.seconds,0)
 if(pages.every(x=>x.seconds==null)){
  let budget=p.seconds||Math.max(n*42,60)
  const w=pages.map(x=>Math.max(x.notes.length,26)+x.steps.length*15),sum=w.reduce((a,b)=>a+b)
  let left=budget
  pages.forEach((x,i)=>{x.seconds=i===n-1?left:Math.round(w[i]/sum*budget);left-=x.seconds})
 }else ok(total>0,'逐页秒数应全部填写或全部省略')
 plan.seconds=p.seconds||pages.reduce((s,a)=>s+a.seconds,0)
 let offsets=[],time=[]
 for(const page of pages){offsets.push(time.length);time.push(...page.steps)}
 let hero=pages.findIndex(pg=>pg.steps.length>1)
 if(hero===-1)hero=Math.floor(n/2)
 const idx=[...new Set([0,1,offsets[hero]-1,offsets[hero],offsets[hero]+1,offsets[hero]+2].filter(x=>id(x,time.length)))].sort((a,b)=>a-b)
 const travel=idx.reduce((v,x,i)=>v+(i===0||idx[i-1]+1===x?time[x]:0),0)
 plan.preview=p.preview||idx.map(stop=>({stop,hold:Math.max(.8,(22-travel)/idx.length)}))
 return {plan,report:{style:theme.name,decisions:seen.map((d,i)=>({...d,page:i+1,visual:components[d.component][3],composition:layouts[d.layout],actions:d.motion.map((m,k)=>motions[k][m])})),warnings}}
}
module.exports={direct,factsOf}
