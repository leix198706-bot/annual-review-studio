const fs=require('fs'),path=require('path')
process.chdir(__dirname)
const {source,inputs,read,d,photos,files,root,canvas:{createCanvas,loadImage}}=require('./bundle.cjs')
const standalone='03-销售复盘-环光版.html'
const entry='00-打开这里.html',out=(f,v)=>fs.writeFileSync(root+f,v)
const encoded=f=>fs.readFileSync(f).toString('base64')
const bib=photos.map(a=>({...a,type:a.lic==='zero'?'CC0':'CC '+a.lic.replace('/',' ').toUpperCase()}))
function licurl(a){return 'https://creativecommons.org/'+(a.lic==='zero'?'publicdomain/zero/1.0/':'licenses/'+a.lic+'/')}
const credits=bib.map(a=>a.title+'   /   '+a.by+'   /   '+a.type+'\n'+a.url+'\n'+licurl(a)).join('\n\n')
const directions=['','振膜与声波','审批确认与界面拆分','光柱与光环','冲线红带与起跑分组','水面倒影与蓝印花布','航线与调度时间轴','咖啡果与纪实胶片','木构屋盖与分层模型','红绸与金色分隔线','包裹与配送路线']
fs.mkdirSync(root+'报告',{recursive:true})
async function build(){
const montage=createCanvas(1440,2025),ctx=montage.getContext('2d')
const nav=[]
// Render the original third report at its actual first stop.
const original=read(standalone).split('<script>').at(-1).split('</script>')[0].split('const menu=')[0]
const still3=createCanvas(928,522)
const compiler=original.replace("c.font=wt+' '","c.font=(wt>=580?'bold':'normal')+' '").replace('"Helvetica Neue","PingFang SC","Microsoft YaHei",Arial,sans-serif','"Helvetica Neue","PingFang SC"')
new Function('coverArt','document',compiler+'\nc=lens.getContext("2d");c.scale(928/1920,522/1080);clock=3.28;premiere()')(await loadImage('assets/art3.jpg'),{querySelector:()=>still3})
fs.writeFileSync('校样/3-封面.jpg',still3.toBuffer('image/jpeg',91))
for(let id=1;id<=10;id++){
 const {assets,theme,pages}=inputs(id),[code,name,area,title,role]=theme
 const file=files[id-1],dest='报告/'+file
 const three=[1,8,10].includes(id)
 if(id===3)out(dest,fs.readFileSync(standalone))
 else{
 const data=Object.fromEntries(assets.map(k=>[k,'data:image/jpeg;base64,'+encoded('assets/'+k+'.jpg')]))
 const notes='本报告使用模拟资料。'+(id===6?'地理路线为示意。':id===9?'单位和事例均为虚构。':'')+(pages.some(v=>v.kind==='ring')?'环形图可拖动。':'')+'启用系统减弱动态效果时画面静止。'+(three?'第 '+(id===10?'2':'3')+' 页可左右拖动三维模型。未开启硬件加速时显示备用图。':'')+
 (id===5?'<details><summary>乌镇实景图片来源与授权</summary>照片来自 Wikimedia Commons，按画面比例缩放裁切，保留各自许可。<br>'+bib.map(a=>'<a rel="noopener" target="_blank" href="'+a.url+'">'+a.title+'</a> / '+a.by+' / <a rel="noopener" target="_blank" href="'+licurl(a)+'">'+a.type+'</a>').join('<br>')+'</details>':'')+
 (three?'<details><summary>Three.js · MIT</summary>'+read('THREE.LICENSE')+'</details>':'')
 const import3=three?'<script>'+read('three.min.js').replace(/<\/script/gi,'<\\/script')+'</script>':''
 const codejs='const imagesMap={};for(const [key,url] of Object.entries('+JSON.stringify(data)+')){const img=new Image();imagesMap[key]=img;img.src=url}\n'+(three?read('model.js'):'')+'\n'+source(id)
 new Function(codejs)
 const html=read('shell.html').replaceAll('##TITLE##',name+' · '+area+'年度述职').replace('##NOTE##',()=>notes).replace('##THREE##',()=>import3).replace('##CODE##',()=>codejs)
 if(/(?:src|href)=["']https?:/.test(html)&&id!==5)throw Error('remote asset in '+file)
 out(dest,html)
 }
 let cov='校样/'+id+'-封面.jpg'
 const im=await loadImage(cov)
 let x=(id-1)%2*720,y=Math.floor((id-1)/2)*405
 ctx.drawImage(im,x,y,720,405)

 const small=createCanvas(720,405);small.getContext('2d').drawImage(montage,x,y,720,405,0,0,720,405)
 let thumb=small.toBuffer('image/jpeg',88).toString('base64')
 nav.push('<article><a class="preview" href="'+dest+'" target="_blank" rel="noopener"><img alt="'+title+'" src="data:image/jpeg;base64,'+thumb+'"><em>放映　↗</em></a><div><span>'+code+'</span><h2>'+name+' <small>'+area+'</small></h2><a href="'+dest+'#all" target="_blank" rel="noopener">选页 ↗</a></div><p>'+directions[id]+'</p></article>')
 ctx.fillStyle='#080e1dda';ctx.fillRect(x,y+357,212,48)
 ctx.fillStyle='#ffffff';ctx.font='bold 21px "PingFang SC"';ctx.fillText(code+'    '+name,x+19,y+389)
 console.log(id,fs.statSync(root+dest).size)
}
out(entry,read('index.html').replace('##LIST##',()=>nav.join('\n')))
out('十套封面总览.jpg',montage.toBuffer('image/jpeg',91))
let desc=read('sources.txt').split('05 乌镇实景')[0].replace('离线放映版','连续运镜版 v07').replace('点「逐页预览」','点「选页」').replace(/三维页位于.*?。支持.*?。/,'01 和 08 第 3 页、10 第 2 页可左右拖动三维模型。WebGL 不可用时有备用图。03 保留 v06 的原文件，可拖动第 2 至 4 页。')+'每套 8 页。单击只推进一页，反向键沿镜头回退。为照顾系统辅助功能，打开「减弱动态效果」会停用转场和循环。\n\n05 乌镇照片仅做版面缩放、裁切和文字叠加，保留原许可。\n'+credits+'\n\nThree.js\n'+read('THREE.LICENSE')
out('放映说明与图片来源.txt',desc)
fs.writeFileSync('files.json',JSON.stringify(files,null,2))
}
build().catch(e=>{console.error(e);process.exitCode=1})
