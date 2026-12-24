const {canvas:{createCanvas},simulation,inputs}=require('./bundle.cjs'),fs=require('fs')
;(async()=>{
let ids=process.argv.slice(2).map(Number);if(!ids.length)ids=[1,2,4,5,6,7,8,9,10]
fs.mkdirSync('校样',{recursive:true})
const w=464,h=261
for(const id of ids){
 const {render,flight}=await simulation(id),sheet=createCanvas(w*2,h*4),ctx=sheet.getContext('2d')
 for(let i=0;i<8;i++){
 const shot=createCanvas(w*2,h*2)
 render(shot,i,2,0,.41)
 if(!i)fs.writeFileSync('校样/'+id+'-封面.jpg',shot.toBuffer('image/jpeg',91))
 ctx.drawImage(shot,i%2*w,Math.floor(i/2)*h,w,h)
 }
 fs.writeFileSync('校样/'+id+'.jpg',sheet.toBuffer('image/jpeg',92))
 if(flight){
 for(let i=1;i<=7;i++){
  for(let time of [.05,.22,.31,.40,.5,.7,.85,1]){
   const shot=createCanvas(w,h);flight(shot,i,time,0,.5)
   if(time===.4)ctx.drawImage(shot,(i-1)%2*w,Math.floor((i-1)/2)*h,w,h)
  }
 }
 fs.writeFileSync('校样/'+id+'-转场.jpg',sheet.toBuffer('image/jpeg',87))
 }
 console.log(id,'ok')
}
})().catch(e=>{console.error(e);process.exitCode=1})
