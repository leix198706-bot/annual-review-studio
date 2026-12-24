function cycleModel(){
 const dat=[46,44,41,37,34,31]
 const px=i=>167+i*317,py=v=>319+(46-v)*30
 function at(u){
 const j=min(4,floor(u*5)),v=u*5-j
 const a=dat[j],b=dat[j+1],m=j===0?b-a:.5*(b-dat[j-1]),n=j===4?b-a:.5*(dat[j+2]-a)
 return [px(u*5),py(a*(2*v*v*v-3*v*v+1)+b*(-2*v*v*v+3*v*v)+m*v*(v-1)*(v-1)+n*v*v*(v-1))]
 }
 const xy=u=>u<0?[px(u*5),319+283*u]:u>1?[px(u*5),769+395*(u-1)]:at(u)
 return {dat,px,py,at,xy}
}
function cycle(guide=0){
 const t=S(.05,2.62),s=eout(t)
 sky(.07,610,476,1.2)
 const {dat,px,py,at,xy}=cycleModel()
 const fg=lin(150,0,1740,0,'#77d6ff','#3682ff','#4eb5ff','#faad58','#ff8a1c')
 const trail=seq(146,u=>xy(-.13+u*(t*1.13+.13)))
 const tip=at(t)
 layer(()=>{
 let scale=1+.33*(1-E(0,2.07))*(1-guide)
 c.translate(tip[0],tip[1]);c.scale(scale,scale);c.translate(-tip[0],-tip[1])
 for(let j=0;j<61;j++){
 let k=j/60,phase=k*5.6+(1-t)*2
 const rib=trail.map(([x,y],i)=>{
 let wave=sin((x/1920)*9.2+phase*.4+clock*.145),f=1.2-.5*cos(x/600)
 return [x,y+(1.6+2.1*wave)*k*37*f +5*k*sin(phase+x*.01)]})
 opacity(.22+.31*abs(cos(k*9)),()=>line(rib,fg,j%9?1:2.5))
 }
 opacity(.24,()=>line(trail,fg,23))
 line(trail,fg,6.5);line(trail,'#eefeff',2)
 flare(...tip,130,t>.66?gold:blue,1)
 for(let i=0;i<6;i++){
 const a=dat[i],x=px(i),y=py(a),hi=i===5,clr=hi?gold:ice
 if(t<i/5-.001)continue
 const r=E([.07,.77,1.11,1.44,1.78,2.33][i],[.43,1.12,1.48,1.81,2.16,2.72][i])
 opacity(r*fgGain,()=>{
 line([[x,y+11],[x,882]],lin(x,y,x,890,clr+'b0',clr+'15'),1.4)
 disk(x,y,13,'#081321');arc(x,y,12,0,TAU,clr,3);disk(x,y,6,ink);lumin(x,y,42,42,clr,.42)
 txt(a+' 天',x,y-64-(1-r)*33,hi?51:39,hi?'#ffda96':ink,'center',590,-1)
 txt((7+i)+' 月',x,920,29,hi?gold:ice,'center',520,1)})
 }
 })
 kicker('每月签约订单     /     平均成交周期',115,100,'left')
 fadeIn(.44,()=>txt('下半年，成交周期缩短了',1747,149,48,ink,'right',600))
 fadeIn(.74,()=>{big(String(round(t*15)),1643,311,212,true,'right');txt('天',1670,356,65,gold,'left',500)})
 fadeIn(1.20,()=>{if(fgGain<.95)c.globalAlpha*=fgGain;line([[117,697],[173,697]],blue,4);txt('我把技术评估',118,760,43,ink,'left',570);txt('提前到首次方案会。',118,824,43,ink,'left',570)})
}
function flow(motion=null){
 const pass=S(.13,2.42),open=motion?1:E(0,1.76)
 sky(.12,640,522,1.26)
 const X=[231,732,1220,1680],R=[251,167,109,77],seg=[360,120,48,24],labels=['初次接触','有效商机','正式报价','新增签约']
 const center=motion?.center??550
 if(motion)for(let i=0;i<4;i++){X[i]=motion.x[i];R[i]=motion.r[i]}
 const portal=(i,a,off=0,r=1)=>{let w=R[i]*r
 return [X[i]+cos(a)*w*(motion?motion.aspect:.315)+off,center+w*sin(a)]}
 const fog=lin(175,0,1730,0,'#1565f6','#2088ff','#55c2ff','#f69d32','#f7c376')
 const front=-220+2320*pass
 layer(()=>{
 c.translate(960,center);c.scale(1+.48*(1-open),1+.13*(1-open));c.translate(-960-(1-open)*390,-center)
 for(let i=0;i<4;i++){
  const hue=i>1?gold:blue
  lumin(X[i],center,R[i]*1.3,R[i]*1.72,hue,.29)
  for(let z=-3;z<=3;z++){
   const ps=seq(65,t=>portal(i,PI/2+PI*t,z*6,1+.025*z))
   line(ps,hue+'65',1.2);if(z===2)beam(ps,hue,2)
  }
 }
 for(let j=0;j<137;j++){
 const a=j*2.39996+clock*.095,ra=sqrt((j+1)/138)
 let ribbon=[]
 for(let k=0;k<5;k++){
 const p=k-1
 const L=p<0?[-222,center+sin(a-.37)*ra*456]:portal(p,a+.47*p,0,ra)
 const H=p===3?[2110,center+sin(a+1.88)*ra*32]:portal(k,a+.47*k,0,ra)
 for(let m=0;m<=15;m++){
 let t=m/15,fade=smooth(t),x=mix(L[0],H[0],t)
 const y=mix(L[1],H[1],fade)+sin(PI*t)*cos(a+k)*13*ra
 ribbon.push([x,y])
 }}
 opacity(.135+(j%17)*.021,()=>line(ribbon,fog,j%11?1.05:2.3))
 let m=fit(pass*1.36-(j%28)*.014)
 if(j%5===0){
 let spike=ribbon[2+floor(74*((j*.726+clock*.124)%1))]
 const clr=spike[0]<1170?'#6abdff':'#ffc476'
 lumin(...spike,32,6,clr,.37);disk(...spike,1.85,clr)
 }
 if(m>0&&m<1){
 let i=floor((ribbon.length-1)*m),[x,y]=ribbon[i]
 opacity(.82,()=>{line(ribbon.slice(max(0,i-3),i+1),x<1150?ice:gold,1.55);disk(x,y,2.2,ink)})}
 }
 for(let i=0;i<4;i++){
 let hue=i>1?gold:'#50aaff',K=X[i],r=R[i]
 const flame=max(0,1-abs(front-K)/290)
 for(let z=-3;z<=3;z++){
 let ps=seq(64,t=>portal(i,PI*(t-.5),z*6,1+.025*z))
 line(ps,hue+'c4',1.7);if(z===2)beam(ps,hue,3.2)
 }
 const rim=seq(45,t=>portal(i,TAU*t,-16,1.115));line(rim,hue+'77',1.1)
 flare(K+12,center-r*1.045,74+flame*100,hue,.8)
 lumin(K,center,126,233,hue,flame*.52)
 const start=.16+.455*i
 fadeIn(start,()=>{
 const y=center-r-91
 txt(num(seg[i]*E(start,start+.67))+' 家',K,y,i===3?59:48,i>1?'#ffd395':ink,'center',630,-1)
 txt(labels[i],K,center+r+78,30,i>1?'#ffd292':ice,'center',520,2)
 },.53,21)
 }
 })
 title('120 家有意向，24 家签约',960,110,68)
 fadeIn(1.66,()=>{txt('商机签约率 20%    ·    72 家未进入报价阶段，下一轮提前核实预算。',960,963,32,ink,'center',510)})
}
function renewal(){
 const times=[60,30,7],labels=['复盘用量','确认报价','跟进回签'],subs=['核对实际用量，问清来年的扩容计划。','确认技术范围、预算和采购负责人。','逐条核对法务意见，落实回签日期。']
 const u=detail>=0?detail:S(.8,1.54)+S(1.74,2.56),i=min(2,round(u)),val=60-min(1,u)*30-max(0,u-1)*23
 const turn=clockInk?1-E(0,1.48):0,cx=508,cy=535
 sky(.035,544,520)
 lumin(cx,cy,612,620,'#215dff',.34)
 place(cx,cy,1+turn*.48,()=>{
 const a=-PI*.5,b=a+TAU*(1-val/60)
 const drift=turn*2.6+clock*.145,edge=(x,y,r)=>{let g=c.createConicGradient?c.createConicGradient(r,x,y):c.createLinearGradient(-470,0,470,0)
 return blend(g,[[0,'#091432'],[.048,'#7693b8'],[.085,'#ebf6ff'],[.14,'#496ea3'],[.23,'#080c19'],[.285,'#111f37'],[.37,'#a2bdd5'],[.411,'#2f526d'],[.45,'#ebfbff'],[.522,'#182c54'],[.641,'#080c1c'],[.71,'#1b2e50'],[.78,'#c7ddf5'],[.84,'#34517f'],[.95,'#1f3351'],[1,'#091432']])}
 disk(0,13,446,edge(0,0,drift-.04))
 disk(0,0,444,edge(0,0,drift+.16))
 for(let j=0;j<270;j++){
  let angle=j/270*TAU+drift,x=cos(angle),y=sin(angle)
  line([[x*429,y*429],[x*442,y*442]],j%2?'#06122cd1':'#f6ffff8f',1.24)}
 arc(0,0,429,0,TAU,edge(0,0,drift-.21),7)
 arc(0,0,418,0,TAU,edge(0,0,drift),15)
 disk(0,0,411,lin(-100,-399,145,392,'#182b54','#061432','#00091a','#0d2241'))
 arc(0,0,405,0,TAU,edge(0,0,drift+.16),3)
 for(let j=0;j<9;j++)arc(0,0,234+j*4,0,TAU,'#5783bb26',.95)
 const light=-2.06+turn*PI
 flare(428*cos(light),428*sin(light),132,ice,.74)
 for(let k=0;k<6;k++){
 const r=420-k*13
 arc(0,0,r,0,TAU,k%2?'#3d76c979':'#76c9ff37',1.45)
 }
 for(let k=0;k<180;k++){
 const u=a+TAU*k/180+turn*2.1,l=k%15===0?46:k%3===0?24:10
 const x=cos(u),y=sin(u)
 line([[x*(356-l),y*(356-l)],[x*356,y*356]],u<b?'#64c4ffcf':'#305894b8',k%15===0?5:2.1)
 }
 for(let k=0;k<60;k++){
 let u=a+TAU*k/60+turn*2.1
 const r=406
 const d=seq(8,t=>[r*cos(u+t*.096),r*sin(u+t*.096)])
 line(d,k<60-val?'#67beff8c':'#3282fc22',11)
 }
 arc(0,0,379,a,a+TAU,'#2063ac9d',8)
 if(b>a)beam(seq(160,t=>[379*cos(mix(a,b,t)),379*sin(mix(a,b,t))]),'#439fff',6)
 arc(0,0,379,b,a+TAU,gold,6)
 flare(379*cos(b),379*sin(b),118,gold)
 for(const d of times){
 let angle=a+TAU*(1-d/60)
 disk(379*cos(angle),379*sin(angle),10,ink)
 }
 lumin(0,0,302,302,'#145bcc',.24)
 txt('距合同到期',0,-130,29,ice,'center',520,5)
 big(round(val)+'',-18,18,226,true,'center',615)
 txt('天',val<9.5?67:130,64,45,gold,'left',550)
 txt(labels[i],0,170,36,ink,'center',590,6)
 },turn*-.19)
 kicker('重点客户     /     续约计划',1022,169,'left')
 title('续约提前两个月启动',1020,257,67,'left')
 opacity(fgGain,()=>{
 const arm=E(.3,2.64)
 line([[1042,421],[1042,422+363*arm]],lin(0,421,0,796,blue,'#39649a',gold),2)
 for(let j=0;j<3;j++){
 const y=405+j*184,dist=fit(1-abs(u-j))
 fadeIn(.27+.49*j,()=>{
 lumin(1042,y+11,65,65,gold,.56*dist);disk(1042,y+11,7+dist*4,dist>.4?gold:ice)
 opacity(.79+.21*dist,()=>{txt('提前 '+times[j]+' 天',1094,y+10,38,dist>.48?gold:ice,'left',650)
 txt(labels[j],1379,y+10,38,ink,'left',610)
 txt(subs[j],1094,y+74,30,ink,'left',460)})
 },.58,18)
 }
 })
}
function newGoal(){
 const p=E(.07,2.12),fly=1-p,w=S(.12,1.66),sun=sin(PI*S(.67,2.63))
 sky(.13,812,688,1.15)
 lumin(952,719,750,318,'#fd6f10',.32);lumin(1152,649,610,276,'#ff990e',.22)
 const y0=714
 for(let k of [-1,1]){
 const color=k===-1?'#339bff':'#ff953d'
 const mat=lin(957,730,960+k*893,464,'#fff3cb',k===1?'#ffcb70':'#91dfff',color,k===1?'#ef6100':'#2453fd')
 const strand=(z,u)=>[960+1085*u*k,y0-(184+186*z)*pow(u,1.52)-238*pow(u,1.19)*sin(5.4*u+z*2.4+.4*k+.37*clock)+k*u*65-130*fly*u]
 for(let n=0;n<93;n++){
 const z=n/92,pts=seq(84,t=>strand(z,1-t*w))
 opacity(.26+.48*pow(z,3),()=>line(pts,mat,n%12?1.04:2.6))
 if(n%12===0){const pt=strand(z,1-w*.93+z*.025);flare(...pt,55,color,.73*sin(w*PI))}
 }
 for(let n=1;n<50;n++){
 const u=n/49,pts=seq(54,t=>strand(t,u));opacity(.078,()=>line(pts,mat,1))}
 for(let n=0;n<98;n++){
 let u=((n*.3183+.8*fly)%1),q=strand(n/98,u)
 disk(q[0],q[1]-n*1.72*u,1.45,n%5?color:ice)}
 }
 lumin(960,y0,1120,59,'#ff9c43',.24)
 bg(0,y0,1920,372,lin(0,y0,0,1080,'#071632eb','#000415','#000107'))
 for(let j=0;j<140;j++){
 let x=(j-70)*5
 opacity(.24,()=>line([[960+x,y0],[960+3*x,1075]],lin(0,y0,0,1030,j<70?'#4dbeff':'#ff973c','#0164ff00'),1))}
 for(let j=0;j<168;j++){
 let a=-PI*(j%130)/130,r=1+pow(.5+.5*sin(149*j),6)*380+34
 const ray=lin(960,y0,960+r*cos(a),y0+r*sin(a),'#ffcb7f61','#ffbd5b00')
 opacity(w*.72,()=>line([[960,y0],[960+r*cos(a),y0+r*sin(a)]],ray,1.3))}
 flare(960,y0,326+sun*325,'#ffbb55',w)
 beam([[328,y0],[1588,y0]],'#fbb761',1.1,.84)
 kicker('下一年度     /     销售目标',960,140,'center',.19)
 const v=3200+640*S(.34,1.8)
 opacity(E(.16,.86),()=>place(960,350,.83+.17*p+sun*.018,()=>{
 big(num(v),-51,0,274,true,'center',670)
 txt('万元',367,63,55,ink,'left',570)}))
 fadeIn(1.25,()=>txt('比今年再增长 20%',960,538,49,ink,'center',580,2))
 fadeIn(1.64,()=>{
 txt('存量客户',645,854,30,ice,'center',520,3)
 txt('新增客户',1275,854,30,'#ffcd8c','center',520,3)
 txt('2,300 万元',645,930,56,ink,'center',610)
 txt('1,540 万元',1275,930,56,ink,'center',610)
 line([[960,838],[960,958]],'#c6dfff73',1)})
}
