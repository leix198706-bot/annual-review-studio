function pointValue(s,n=0){return num(s.value)+(s.unit??d.unit)}
const amount=(v,p)=>num(p>=1?v:Math.round(v*p*100)/100)
function flow(i,n){
 const k=M[2],a=k===7?n-1-i:k===15?i*7%n:k===14?abs(i-n/2):i
 let p=ease(u*1.42-a/max(n,1)*.42)
 return k===6?p*p:k===11?sqrt(p):k===13?1-(1-p)**3:k===3?Math.ceil(18*p)/18:p
}
function digit(str,x,y,w,size,p,col){
 const arr=[...str],s=min(size,w/max(.65,arr.length*.65))
 if(K===2||M[2]===1)arr.forEach((v,i)=>{
  const l=s*.65,X=x+l*(i-(arr.length-1)/2)
  box(X-l*.47,y-s*.59,l*.94,s*1.18,blend(ink,S.bg,.88),12,lineColor)
  at(X,y,1,()=>text(v,0,0,s,col,'center',l*.92,750),0,abs(cos(PI*(p-1)*3)))
  line([[X-l*.47,y],[X+l*.47,y]],S.bg,3)
 })
 else{
 const g=grad(0,y-size*.32,0,y+size*.37,blend(col,ink,.62),col,blend(col,S.bg,.35),col)
 if(K===0)for(let i=15;i>0;i-=2)text(str,x+i,y+i,s,blend(col,S.bg,.7),'center',w,800)
 text(str,x,y,s,K===41?ink:g,'center',w,800)
 }
}
function metric(){
 const val=d.value,p=ease(u*1.13),s=amount(val,p)+d.unit
 if(K===1){
 const count=compact?40:460
 for(let j=0;j<count;j++){const r=80+480*abs(sin(j*1.3)),a=j*17+time*.12
 dot(700+r*cos(a)*(1.6-p*.55),300+r*sin(a)*.55,1+(j%3),j%2?A+'74':B+'80')}
 }
 if(K===3)for(let j=0;j<40;j++)if(j<40*p)surface(157+j%20*55,520-Math.floor(j/20)*50,44,37,j>=20?A:B,7)
 if(K===42){for(let i=0;i<3;i++)arc(700,290,256+i*23,time*.4+i,PI*1.4,tones[i]+'99',4);glow(700,270,380,A,.3)}
 if(K===41)box(128,492,1144*p,12,A)
 digit(s,700,K===3?242:310,1310,K===41?404:331,p,K===0?A:B)
}
function stats(){
 const n=it.length,rad=[12,14,15,18].includes(L)
 if(rad){

 if(K===7)sculpture(700,302,265,7,entry)
 else{arc(700,306,151,0,T,lineColor,3);arc(700,306,133,time*.2,T*.79,A,10);text(d.tag||'年度成果',700,306,39,ink,'center',216)}
 }
 it.forEach((v,i)=>{
 let cols=n===4?2:min(3,n),rows=Math.ceil(n/cols),ww=1320/cols,hh=556/rows,
 x=40+(i%cols+.5)*ww,y=32+(Math.floor(i/cols)+.5)*hh
 if(L===11&&n>1){x=i?1050:351;hh=i?547/(n-1):547;ww=647;y=i?34+(i-.5)*hh:305}
 if(rad){
 if(L===18){x=i%2?1180:220;y=312+(Math.floor(i/2)-(Math.ceil(n/2)-1)/2)*187}
 else if(L===14){const a=T*i/n;x=700+508*cos(a);y=308+222*sin(a)}
 else{x=i%2?1156:244;y=310+(Math.floor(i/2)-(Math.ceil(n/2)-1)/2)*193}
 ww=348;hh=160
 }
 let p=flow(i,n),col=tones[i],z=focus===i
 alpha(p*(focus<0||z?1:.42),()=>at(x,y+48*(1-p),z?1.05:1,()=>{
 if(!rad){
 box(-ww/2+10,-hh/2+10,ww-20,hh-20,grad(0,-hh/2,0,hh/2,col+(K===5?'33':'23'),col+'05'),S.surface==='formal'?1:20,col+'62')
 box(-ww/2+28,-hh/2+25,ww*.13,4,col)
 }else if(L!==18)line([[x<700?148:-148,0],[x<700?208:-208,0]],lineColor)
 text(amount(v.value,p)+(v.unit??d.unit),0,-hh*.096,min(hh*.37,170),col,'center',ww-60,720)
 text(v.label,0,hh*.233,min(36,hh*.19),ink,'center',ww-46)
 }))
 })
}
function bars(){
 const n=it.length,top=max(...it.map(v=>v.value)),w=1270/n
 if(K===11){
 const x=972,y=306,limit=max(top,d.goal||0),scale=T*.79/limit
 it.forEach((v,i)=>{
  const r=121+i*152/max(n-1,1),col=tones[i],a=v.value*scale*flow(i,n),start=-PI/2
  arc(x,y,r,start,T*.79,lineColor,23)
  for(let j=-10;j<=10;j+=compact?5:2)arc(x,y,r+j,start,a,blend(col,ink,(sin(j*1.3+time)+1)*.28),compact?5:2.7)
  if(a>0){let spin=start+(time*.4)%a;glow(x+r*cos(spin),y+r*sin(spin),23,col,.8);dot(x+r*cos(spin),y+r*sin(spin),3,ink)}
  const k=start+a;dot(x+r*cos(k),y+r*sin(k),6,ink);glow(x+r*cos(k),y+r*sin(k),36,col,.88)
  const yy=290+(i-(n-1)/2)*106
  dot(95,yy,9,col);text(v.label,130,yy,37,ink,'left',226)
  text(pointValue(v),589,yy,52,col,'right',225,710)
 })
 text('最高值',x,y-31,26,sub);text(num(top)+d.unit,x,y+22,44,ink,'center',180)
 return
 }
 line([[45,526],[1340,526]],lineColor,2)
 it.forEach((v,i)=>{
 let p=flow(i,n),x=56+w*(i+.5),h=409*v.value/top*p,col=v.value===top?B:A,bw=min(157,w*.58)
 if(K===10||K===27){
 let cy=(i+.5)*595/n+6,dist=827*v.value/top*p
 box(240,cy-12,920,24,lineColor,12);box(240,cy-12,dist,24,grad(240,0,240+dist,0,S.bg,col),12)
 text(v.label,207,cy,35,ink,'right',190);text(pointValue(v),1201,cy,40,col,'left',198)
 if(K===10)at(240+dist,cy,.85,()=>{path([[-56,11],[-40,-8],[-15,-24],[23,-23],[48,-5],[68,2],[67,15],[-56,15]],col,ink);for(const xx of [-30,38])dot(xx,14,12,ink)})
 else{dot(240+dist,cy,22,col);text(i+1,240+dist,cy,25,S.bg)}
 return
 }
 if(K===9||K===28){
 let r=max(1,Math.ceil(h/43));for(let m=0;m<r;m++)surface(x-bw/2,526-(m+1)*h/r,bw,max(.8,h/r-4),col,6,11)
 }else if(h>.5){
 surface(x-bw/2,526-h,bw,h,col,16,3)
 if(K===12)for(let m=0;m<h-30;m+=23)for(let l=-bw/2+12;l<bw/2-6;l+=16)box(x+l,507-m,7,9,Math.floor(l*m)%3?ink+'88':B)
 }
 text(v.label,x,582,35,sub,'center',w*.86)
 text(pointValue(v),x,472-h,48,col,'center',w*.92,710)
 })
}
function trend(){
 const n=it.length,top=max(...it.flatMap(v=>[v.value,K===16?v.other:0]))
 for(let j=0;j<5;j++)line([[66,520-j*110],[1337,520-j*110]],lineColor,1)
 const axis=(v,i)=>[86+1228*i/(n-1),520-413*v/top]
 for(const f of K===16?['other','value']:['value']){
 const pts=it.map((v,i)=>axis(v[f],i)),col=f==='value'?A:B
 clip(48,0,u*1338,550,()=>{
 if(K===14){for(let i=0;i<n-1;i++){
 const [x,y]=pts[i],[xx,yy]=pts[i+1]
 path([[x,y],[xx,yy],[xx,520],[x,520]],grad(x,0,xx,0,col+'99',col+'18'))
 path([[x,y],[x+26,y-22],[xx+26,yy-22],[xx,yy]],blend(col,ink,.25))
 }}
 else if(K!==16)path([[86,520],...pts,[1314,520]],grad(0,70,0,530,col+'a2',col+'00'))
 if(K===15)for(let j=23;j>0;j--)line(pts.map(([x,y])=>[x,y+j]),blend(col,S.bg,j/30),3)
 line(pts,col,7)
 pts.forEach(([x,y],i)=>{dot(x,y,10,col);glow(x,y,31,col,.5)
 text(num(it[i][f])+d.unit,x,y+(K!==16?-37:((it[i].value>=it[i].other)===(f==='value')?-36:34)),32,col,'center',min(145,1120/n),690)})
 })
 }
 it.forEach((v,i)=>text(v.label,axis(0,i)[0],570,30,sub,'center',1180/n))
}
function share(){
 const total=it.reduce((v,x)=>v+x.value,0);let a=-PI/2,n=it.length
 for(let i=0;i<n;i++){
 const val=it[i],part=val.value/total,len=T*part,col=tones[i],mid=a+len/2
 if(K!==19){
 let off=K===18?28*entry:0,x=375+off*cos(mid),y=310+off*sin(mid)
 if(K===18&&part>0){c.beginPath();c.moveTo(x,y);c.arc(x,y,238,a,a+len*u);c.fillStyle=col;c.fill()}
 else{
 arc(x,310,201,a,len*u,blend(col,S.bg,.43),98)
 arc(x,294,201,a,len*u,col,94)
 }
 }else{
 for(let z=0;z<100;z++)if(T*(z+.5)/100-PI/2>=a&&T*(z+.5)/100-PI/2<a+len&&z<u*100)box(97+55*(z%10),53+53*Math.floor(z/10),44,42,col,9)
 }
 a+=len
 let y=307+(i-(n-1)/2)*min(115,566/n)
 dot(791,y,10,col);text(val.label,824,y,36,ink,'left',262)
 text(num(+(100*part).toFixed(1))+'%',1325,y,54,col,'right',206)
 }
 if(K===17){text('合计',375,264,29,sub);text(num(total)+d.unit,375,326,58,ink,'center',251)}
}
function target(){
 let ratio=d.value/d.goal,frac=min(1,ratio*u),txt=num(+(100*ratio).toFixed(1))+'%'
 if(K===21){box(67,321,1270,22,lineColor,11);const x=1270/max(1.15,ratio)
 box(67,321,x*ratio*u,22,A,11);line([[67+x,272],[67+x,400]],B,6)
 glow(67+x*ratio*u,333,70,A,.8);digit(txt,700,157,1200,196,u,A)}
 else{
 let start=K===20?-PI/2:PI*.8,len=K===20?T:PI*1.4
 arc(700,276,226,start,len,lineColor,30);arc(700,276,226,start,len*frac,A,30)
 if(ratio>1)arc(700,276,253,start,len*clamp(ratio*u-1),B,11)
 if(K===22)for(let i=0;i<=50;i++){let a=start+len*i/50;line([[700+190*cos(a),276+190*sin(a)],[700+205*cos(a),276+205*sin(a)]],sub,2)}
 digit(txt,700,272,343,90,u,B)
 }
 text('目标  '+num(d.goal)+d.unit+'      实际  '+num(d.value)+d.unit,700,564,44,ink)
}
function compare(){
 const [a,b]=[d.before,d.after],top=max(a[1],b[1]),p=ease(emph),range=v=>num(v[0])+(v[0]!==v[1]?' – '+num(v[1]):'')+d.unit
 if(K===23&&d.emphasis&&d.model==='delivery'){
 const x0=112+466*p, width=1180-471*p
 ;[a,b].forEach((v,j)=>{
 let x=x0,y=161+241*j,col=j?B:A,right=x0+width,n=width*v[1]/top*u
 text(it[j]?.label||['之前','之后'][j],x,y-49,31,ink,'left',width*.54)
 text(range(v),right,y-55,51,col,'right',width*.43,670)
 box(x,y+26,width,42,col+'16',3,lineColor)
 if(n>0)surface(x,y+26,n,42,col,8)
 for(let q=0;q<8;q++)line([[x+width*q/8,y+26],[x+width*q/8,y+68]],ink+'58',1)
 if(v[1]>v[0])clip(x+n*v[0]/v[1],y+26,n*(1-v[0]/v[1]),42,()=>{for(let i=0;i<width+48;i+=14)line([[x+i,y+68],[x+i+22,y+26]],ink+'a1',2)})
 glow(x+n,y+27,54,col,.7)
 })
 alpha(p,()=>{
 const m=d.emphasis.match(/([0-9.]+%)/)
 text('交付周期缩短约',286,127,41,ink,'center',475)
 digit(m?m[1]:'',286,277,473,205,p,B)
 multiline(d.emphasis,286,452,30,sub,460,'center')
 })
 return
 }
 if(K===43){
 let h=(b[1]-a[1])/top*178*p
 path([[640,493],[700,259],[760,493]],A+'90',A)
 line([[241,269-h],[1159,269+h]],sub,9)
 ;[a,b].forEach((v,i)=>{let x=241+i*918,y=269+(i?1:-1)*h;dot(x,y,22,i?B:A);text(range(v),x,y-72,69,i?B:A,'center',450);text(it[i]?.label||['之前','之后'][i],x,y+72,34)})
 }else if(K===25||K===44){
 const cut=K===44?700+200*(1-p):700
 ;[a,b].forEach((v,i)=>{let x=i?(1400+cut)/2:cut/2
 box(i?cut:12,41,i?1388-cut:cut-12,407,(i?B:A)+'16',24)
 text(it[i]?.label||['之前','之后'][i],x,144,39)
 digit(range(v),x,280,490,99,u,i?B:A)})
 line([[cut,52],[cut,444]],A,4)
 }else{
 ;[a,b].forEach((v,i)=>{
 let col=i?B:A,y=170+i*219,ratio=K===24&&i?mix(a[1],b[1],p):v[1]
 text(it[i]?.label||['之前','之后'][i],95,y-43,37,ink,'left',510)
 text(range(v),1287,y-54,65,col,'right',630,720)
 let w=1187*ratio/top*u,x=96
 line([[x,y+44],[1285,y+44]],lineColor,3)
 if(K===45){line([[x,y+44],[x+w,y+44]],col,7);dot(x+w,y+44,18,col)}
 else if(w>1){
 surface(x,y+16,w,52,col,7)
 if(v[1]!==v[0])clip(x+w*v[0]/v[1],y+16,w*(1-v[0]/v[1]),52,()=>{for(let z=0;z<1300;z+=18)line([[x+z,y+70],[x+z+30,y+16]],ink+'ae',3)})
 }
 })
 }
 const pre=(a[0]+a[1])/2,post=(b[0]+b[1])/2,delta=pre?Math.round((post/pre-1)*1000)/10:null
 alpha(p,()=>{let msg=d.emphasis||(delta===null?'':(delta===0?'中值持平':'按中值估算，'+(delta>0?'增加':'减少')+'约 '+abs(delta)+'%'))
 text(msg,700,574-30*p,56,B,'center',1290,720);if([1,4].includes(M[4]))highlight(700,535,105,0)})
}
function funnel(){
 const n=it.length,step=542/n,m=it[0].value
 it.forEach((v,i)=>{
 const y=39+i*step,p=flow(i,n),w=780*v.value/m*p,t=780*(it[i+1]?.value??v.value)/m*p,col=tones[i]
 if(K===29)path([[493-w/2,y],[493+w/2,y],[493+t/2,y+step-7],[493-t/2,y+step-7]],grad(102,0,880,0,col,col+'23',col),col)
 else if(K===30)surface(495-w/2,y,w,step*.7,col,14,5)
 else for(let j=0;j<132*p;j++)dot(498+(w-6)*sin(j*238.4)*.5,y+step*((j*.12+time*.39)%1),4,col)
 text(v.label,946,y+step*.42,33,ink,'left',214)
 text(pointValue(v),1366,y+step*.42,43,col,'right',195)
 })
}
function bridge(){
 let sums=[0];it.forEach(v=>sums.push(sums.at(-1)+v.value))
 let low=min(...sums),hi=max(...sums),y=v=>476-357*(v-low)/(hi-low||1),w=1250/it.length
 line([[38,y(0)],[1350,y(0)]],sub,2)
 it.forEach((v,i)=>{
 let p=flow(i,it.length),a=y(sums[i]),b=y(sums[i]+v.value*p),x=72+w*i,q=v.value>=0?A:B
 if(K===32)surface(x,min(a,b),w*.69,abs(a-b),q,10)
 else if(K===33){let n=Math.ceil(abs(a-b)/26);for(let z=0;z<n;z++)surface(x,min(a,b)+z*26,w*.65,min(abs(a-b)-z*26,23),q,5)}
 else{line([[x,a],[x,b],[x+w*.84,b]],q,13)}
 if(i<it.length-1)line([[x+w*.69,b],[x+w,b]],sub,1.5)
 text((v.value>0?'+':'')+pointValue(v),x+w*.34,min(a,b)-47,34,q,'center',w*.88);text(v.label,x+w*.34,551,31,ink,'center',w*.89)
 })
}
