'use strict'
const $=s=>document.querySelector(s),lens=$('#lens'),width=1920,height=1080
let fgGain=1,skyGain=1,clockInk=1
let c,clock=0,spin=0,detail=-1,still=false
const {PI,cos,sin,pow,sqrt,min,max,abs,round,floor}=Math,TAU=PI*2
const ink='#f5f9ff',soft='#a4bee1',blue='#55acff',ice='#addefe',cyan='#7befe7',gold='#ffb453',amber='#ff870f'
const fit=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>x*x*(3-2*x),eout=x=>1-pow(1-x,4)
const ramp=(a,b)=>fit((clock-a)/(b-a)),S=(a,b)=>smooth(ramp(a,b)),E=(a,b)=>eout(ramp(a,b))
const num=n=>Math.round(n).toLocaleString('en-US')
const time=['全年销售额','季度销售表现','目标达成率','客户收入构成','成交周期','商机转化','续约行动','下一年度目标']
const notes=[
'今年我负责华东区域销售。按财务确认口径，全年销售额达到 3,200 万元。全年第一次突破三千万，关键在第四季度。',
'前两个季度分别完成 500 万和 700 万元，第三季度达到 800 万元。第四季度第一次做到 1,200 万元，环比增长 50%，占全年销售额的 37.5%。',
'年初定下的目标是 3,000 万元。最后两笔续单让全年销售额超出目标 200 万元，全年目标达成率为 106.7%。',
'以年初是否已经签约为界，老客户续约贡献 1,440 万元，增购贡献 480 万元，两项合计占全年销售额的 60%。另外 1,280 万元来自新客户。',
'我把技术评估提前到首次方案会，让客户在报价前就能确认实施范围。按每月签约订单统计，平均成交周期从七月的 46 天缩短到十二月的 31 天。下一步会分开跟踪大客户和小客户。',
'按首次接触的同一批客户去重，360 家里有 120 家形成有效商机，48 家进入正式报价，24 家签约。有效商机到签约的转化率为 20%。72 家没走到报价，下一轮我要更早确认预算和采购人。',
'重点客户的续约准备提前两个月启动。我把用量、预算、采购节点放进同一张跟进表。到期前 60 天确认用量，30 天确认报价，7 天逐项核对合同意见并跟进回签。',
'下一年度销售目标为 3,840 万元，比今年增长 20%。存量客户目标 2,300 万元，新客户目标 1,540 万元。先按到期日排出续约清单，再按季度核对新增订单。']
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
function big(v,x,y,size,warm=false,align='center',wt=650){txt(v,x,y,size,metal(y,size,warm),align,wt,-size*.006)}
function fadeIn(t,fn,d=.68,offset=34){const p=E(t,t+d);opacity(p,()=>{c.translate(0,(1-p)*offset);fn()})}
function title(v,x,y,sz,align='center',t=.06){fadeIn(t,()=>txt(v,x,y,sz,ink,align,650,-.027*sz))}
function kicker(v,x,y,align='center',t=.02){fadeIn(t,()=>txt(v,x,y,25,ice,align,510,3.4),.63,16)}
function seq(n,fn){return Array.from({length:n},(_,i)=>fn(i/(n-1),i))}
let seed=6830
const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646
const motes=seq(320,()=>[rand()*1920,rand()*1080,rand(),rand(),rand()])
function sky(hue=0,focusX=960,focusY=575,amount=1){
 if(skyGain===0)return
 c.save();c.globalAlpha*=skyGain
 bg(0,0,1920,1080,lin(0,0,0,1080,'#01030a','#03091a','#00030b'))
 lumin(focusX,focusY,1290,820,'#0b3b9f',.45*amount)
 if(hue)lumin(1550,755,800,540,'#c34a0b',hue)
 const w=1-E(0,1.85)
 for(let [x,y,k,h,m] of motes){
  const X=x+(x-960)*w*(k-.5)*1.6,Y=y+(y-540)*w*(k-.5)*1.6
  const a=k*.65*amount*(.8+.2*sin(3*clock+42*m))
  opacity(a,()=>{if(k>.89&&w>.04)line([[X,Y],[X+(X-960)*w*.08,Y+(Y-540)*w*.08]],h<.2?gold:blue,.9)
  else disk(X,Y,.27+1.12*k,h<hue?gold:ice)})
 }
 c.restore()
}
function floorLines(y,shift=0){
 opacity(.48,()=>{
 const gr=lin(0,y,0,1080,'#318dff00','#4074ac66','#3687da00')
 for(let j=-14;j<=14;j++)line([[960+j*56+shift,y],[960+j*204+shift,1080]],gr,.86)
 for(let j=0;j<=10;j++){let z=y+(1080-y)*(j/10)**2;line([[0,z],[1920,z]],gr,.92)}
 })
}
function camera(x,y,z,ry=0,rx=0,focal=1950){
 const a=cos(ry),b=sin(ry),h=cos(rx),v=sin(rx)
 return (u,m,l)=>{
 const s=a*u+b*l,q=-b*u+a*l,d=m*v+q*h
 const k=focal/max(250,z-d)
 return [x+s*k,y+(m*h-q*v)*k,d,k]}
}
function surface(p,col,mode=0,sweep=.5){
 const [A,B,C,D]=p
 const horizontal=lin(A[0],A[1],B[0],B[1], [0,col+'dc'],[.014,ink+'d7'],[.035,col+'a0'],[.095,col+'45'],[.26,col+'9f'],[.28,col+'52'],[.62,col+'28'],[.77,col+'73'],[.95,col+'3f'],[.99,col+'ba'],[1,'#ffffffdc'])
 const vertical=lin(A[0],A[1],D[0],D[1], [0,'#ffffff88'],[.08,col+'35'],[.34,'#05287c11'],[.74,'#0006267c'],[.92,col+'23'],[1,col+'b9'])
 poly(p,mode===1?col+'70':'#020b26ee')
 poly(p,horizontal)
 poly(p,vertical,col+'ee',1.6)
 const at=(t,L=A,R=B)=>[mix(L[0],R[0],t),mix(L[1],R[1],t)]
 for(const t of [.018,.047,.056,.093,.185,.207,.813,.92,.946,.98]){
 const pt=at(t),end=at(t,D,C);line([pt,end],col+'73',1)}
 layer(()=>{poly(p,'#0000');c.clip()
 const mid=at(sweep),stripe=lin(mid[0]-74,mid[1]-12,mid[0]+100,mid[1]+24,'#eefaff00','#e9faff45','#dffaff00')
 const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);bg(min(...xs),min(...ys),max(...xs)-min(...xs),max(...ys)-min(...ys),stripe)})
 line([A,B,C],mist(col),1.8)
}
function mist(col){return col===gold?'#fff4dece':'#c4eaffcc'}
function prism(P,x,y,z,w,h,d,col,sweep,bright=false){
 const face=(Y)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>P(x+u*w/2,Y,z+v*d/2))
 const top=face(y-h),base=face(y)
 const order=[0,1,2,3].sort((i,j)=>top[i][2]+top[(i+1)%4][2]-top[j][2]-top[(j+1)%4][2])
 const ends=order.slice(-2)
 for(const i of ends){let j=(i+1)%4;surface([top[i],top[j],base[j],base[i]],col,i===ends[1],sweep)}
 const [a,b,g,o]=top
 poly(top,lin(a[0],a[1],g[0],g[1],col+'9c',col+'ed','#ffffffb0',col+'40',col+'84'),mist(col),2)
 for(const ratio of [.985,.941,.887,.827]){
 const pts=top.map(p=>[mix(P(x,y-h,z)[0],p[0],ratio),mix(P(x,y-h,z)[1],p[1],ratio)])
 poly(pts,null,col+'af',1)}
 for(const i of ends){const j=(i+1)%4;beam([top[i],top[j]],col,2.4);beam([base[i],base[j]],col,1.8);line([top[i],base[i]],'#ffffffcf',1.3)}
 const l=top[ends[1]];flare(l[0],l[1],bright?85:39,col,.85)
 return {top,base}
}

