// Optional browser checks. Only run for an audited local build.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict')
let chromium
try{chromium=require('playwright').chromium}catch{console.error('未找到 Playwright，需在宿主浏览器手动检查。');process.exit(2)}
const dir=path.resolve(process.argv[2]),dst=path.resolve(process.argv[3])
const file=path.join(dir,'离线放映.html')
async function main(){
 fs.mkdirSync(dst)
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{})})
 try{
 const ctx=await browser.newContext({offline:true,viewport:{width:1366,height:768}})
 const p=await ctx.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push('外部访问 '+req.url().slice(0,90))})
 p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,120))})
 p.setDefaultTimeout(12000)
 const open=f=>p.goto(pathToFileURL(f).href)
 await open(path.join(dir,'分镜与预演.html'))
 await p.waitForSelector('.tile')
 const pages=await p.locator('.tile').count()
 await p.screenshot({path:path.join(dst,'总览.jpg'),fullPage:true,quality:92})
 await p.click('#demo');await p.waitForTimeout(350);await p.click('#lens')
 assert(!(await p.innerText('#pos')).includes('预演'))
 const release=fs.existsSync(file)
 if(release)await open(file)
 await p.waitForSelector('#lens')
 const check=await p.evaluate(()=>{
 const board=document.createElement('canvas'),ctx=board.getContext('2d')
 board.width=1280;board.height=Math.round(1280/ar)
 let seen=0,still=[],findings=[]
 for(let j=0;j<config.stops.length;j++){
  for(const value of j?[j-.8,j-.5,j-.2]:[0]){render(board,value,4,j?1:.45);seen++}
  const trace=[]
  window.__reviewTrace=o=>trace.push(o)
  render(board,j,3.8,1);seen++
  window.__reviewTrace=null
  const pixels=ctx.getImageData(0,0,board.width,board.height).data,colors=new Set()
  for(let t=0;t<pixels.length;t+=1492)colors.add((pixels[t]<<16)+(pixels[t+1]<<8)+pixels[t+2])
  if(colors.size<4)findings.push({stop:j,error:'可能空白'})
  for(const v of trace){
   const [x,y]=[v.matrix.a*v.x+v.matrix.c*v.y+v.matrix.e,v.matrix.b*v.x+v.matrix.d*v.y+v.matrix.f]
   if(x<0||y<0||x>board.width||y>board.height)findings.push({stop:j,check:'文字锚点越界',text:v.text})
   if(v.size*Math.hypot(v.matrix.a,v.matrix.b)<11)findings.push({stop:j,check:'需复看小字',text:v.text})
  }
  still.push(board.toDataURL('image/jpeg',.9))
 }
 return {pages:config.pages.length,seconds:config.seconds,stops:config.stops.length,preview:config.runtime,seen,findings,still}
 })
 assert.equal(check.pages,pages)
 const images=check.still;delete check.still
 const backup='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>静态备份</title><style>@page{margin:0;size:landscape}body{margin:0;background:#101010}img{display:block;break-after:page;width:100%;object-fit:contain;height:100vh}</style>'+images.map((src,i)=>'<img alt="画面 '+(i+1)+'" src="'+src+'">').join('')+'</html>'
 fs.writeFileSync(path.join(dst,'静态备份.html'),backup)
 if(check.stops>1){const first=await p.innerText('#pos');await p.keyboard.press('Space');assert.notEqual(first,await p.innerText('#pos'));await p.keyboard.press('ArrowLeft');assert.equal(first,await p.innerText('#pos'))}
 await p.keyboard.press('h');await p.waitForSelector('dialog[open]');await p.keyboard.press('Escape');await p.keyboard.press('g');await p.waitForSelector('.tile')
 const report={...check,release,errors}
 fs.writeFileSync(path.join(dst,'技术检查.json'),JSON.stringify(report,null,2))
 console.log(pages+' 页，'+check.stops+' 个停点，'+check.seen+' 个画面，需复看 '+check.findings.length+' 项，运行错误 '+errors.length+' 项')
 if(errors.length||check.findings.some(x=>x.error))process.exitCode=1
 }finally{await browser.close()}
}
main().catch(err=>{console.error(err);process.exitCode=1})
