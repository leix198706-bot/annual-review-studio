'use strict'
const $=s=>document.querySelector(s),width=1920,height=1080
let fgGain=1,skyGain=1,clockInk=1
let c,clock=0,spin=0,detail=-1,still=false
const {PI,cos,sin,pow,sqrt,min,max,abs,round,floor}=Math,TAU=PI*2
const ink='#f5f9ff',soft='#a4bee1',blue='#55acff',ice='#addefe',cyan='#7befe7',gold='#ffb453',amber='#ff870f'
const fit=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>x*x*(3-2*x),eout=x=>1-pow(1-x,4)
const ramp=(a,b)=>fit((clock-a)/(b-a)),S=(a,b)=>smooth(ramp(a,b)),E=(a,b)=>eout(ramp(a,b))
const num=n=>Math.round(n).toLocaleString('en-US')
function layer(f){c.save();f();c.restore()}
function opacity(a,f){if(a<=0)return;c.save();c.globalAlpha*=fit(a);f();c.restore()}
function place(x,y,scale,fn,angle=0){c.save();c.translate(x,y);if(angle)c.rotate(angle);c.scale(scale,scale);fn();c.restore()}
function blend(g,stops){stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(...s):g.addColorStop(i/(stops.length-1),s));return g}
function lin(a,b,x,y,...stops){return blend(c.createLinearGradient(a,b,x,y),stops)}
function bg(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
function disk(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,max(.05,r),0,TAU);c.fill()}
function poly(p,fill,col,w=1,close=true){if(!p.length)return;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);if(close)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(col){c.strokeStyle=col;c.lineWidth=w;c.stroke()}}
function line(p,color,w=1){poly(p,null,color,w,false)}
function path(points,t=1){const n=fit(t)*(points.length-1),j=floor(n),p=points.slice(0,j+1);if(j<points.length-1)p.push(points[j].map((v,i)=>mix(v,points[j+1][i],n-j)));return p}
function arc(x,y,r,a,b,col,wd=2){c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=wd;c.strokeStyle=col;c.stroke()}
function lumin(x,y,rx,ry,col,a=1,fall=.35){
 if(rx<=0||ry<=0||a<=0)return
 c.save();c.globalAlpha*=fit(a);c.globalCompositeOperation='lighter';c.translate(x,y);c.scale(rx,ry)
 const g=blend(c.createRadialGradient(0,0,0,0,0,1),[[0,col],[fall,col+'64'],[1,col+'00']])
 bg(-1,-1,2,2,g);c.restore()
}
function flare(x,y,r,col=blue,a=1){
 opacity(a,()=>{lumin(x,y,1.33*r,.38*r,col,.48);lumin(x,y,r*.52,r*.52,col,.68);lumin(x,y,r*2,.026*r,col,.9);lumin(x,y,r*.023,r*.71,col,.46);lumin(x,y,r*.12,r*.12,'#fffbe7',.94);disk(x,y,max(1,r*.025),ink)})
}
function beam(ps,col,w=2,a=1){
 opacity(a,()=>{line(ps,col+'14',w*11);line(ps,col+'35',w*4);line(ps,col,w);line(ps,'#ffffffbb',w*.34)})
}
function txt(v,x,y,size,color=ink,align='center',wt=520,ls=0){
 c.font=wt+' '+size+'px "Helvetica Neue","PingFang SC","Microsoft YaHei",Arial,sans-serif'
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fontKerning="normal";c.letterSpacing=ls+'px';if(fgGain>0){const prev=c.globalAlpha;c.globalAlpha*=fgGain;c.fillText(v,x,y);c.globalAlpha=prev}c.letterSpacing='0px'
}
function metal(y,sz,warm=false){return warm?
 lin(0,y-sz*.51,0,y+sz*.48,'#fff9ed','#ffdd9e','#ffaf48','#ff8026'):
 lin(0,y-sz*.55,0,y+sz*.45,'#ffffff','#f3fbff','#c2e3ff','#6ca2ee')}
