const fs=require('fs'),{d,photos}=require('./catalog.json'),stories=require('./stories.cjs')
const read=f=>fs.readFileSync(f,'utf8'),files=d.map(([code,name,area],j)=>j===2?'03-销售复盘-环光版.html':code+'-'+name+'-'+area+'.html')
const root='../交付/'
const canvas=require('@napi-rs/canvas')
function inputs(id){
 const theme=d[id-1],pages=[{kind:'cover',title:theme[3]},...stories[id-1]],assets=id===5?[0,1,2,3,4,5,6,7].map(j=>'w'+j):['art'+id,...([4,7,8].includes(id)?['s'+id]:[])]
 const intro=['','围绕低频噪声做了 36 轮声学校准，降噪深度提升 8 dB。','差旅报销从 7 步缩短到 3 步，平均用时缩短 58%。','','现场有 6,800 人出发，线上共计获得 320 万次曝光。','乌镇夜游全年接待 38.6 万人次，比上年增长约 27%。','上海至南京、杭州的直发线减少了中转时间。12 月次日达率达到 96.8%。','团队走访 12 座庄园，完成 24 部产地短片。','2,400 平方米的城市书房，168 天按期交付。','本次主要汇报窗口服务和办事流程优化工作。','橘子和伙伴们负责 3 个小区，一年送了 8.4 万件包裹。'][id]
 return {id,theme,pages,assets,intro}
}
function source(id,web=true){
 let files=['light.js','stage.js','plots.js','scenes.js','finale.js']
 if(fs.existsSync('flight.js'))files.push('flight.js')
 if(web)files.push('player.js','controls.js')
 return 'const {id,theme,pages,intro}='+JSON.stringify(inputs(id))+';\n'+files.map(read).join('\n')
}
async function simulation(id){
 const {createCanvas,loadImage}=canvas,images={}
 for(let k of inputs(id).assets)images[k]=await loadImage('assets/'+k+'.jpg')
 const forge=new Function('document','imagesMap',source(id,false).replaceAll("wt+' '","(wt>=580?'bold':'normal')+' '").replaceAll("'px '+font","'px \"Helvetica Neue\",\"PingFang SC\"'")+'\nreturn {render,durations,flight:typeof fly==="function"?fly:null}')
 return forge({querySelector:()=>null},images)
}
module.exports={root,canvas,inputs,read,files,source,simulation,d,photos}
