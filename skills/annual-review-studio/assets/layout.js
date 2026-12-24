const locs=[
 [604,148,1210,766],[150,257,1620,610],[185,237,1550,690],[164,257,1592,637],[70,222,1780,697],
 [140,245,1640,646],[97,244,1726,665],[140,230,1640,669],[145,255,1630,646],[144,232,1632,663],
 [123,257,1674,659],[118,263,1684,632],[156,235,1608,655],[177,259,1566,619],[148,232,1624,676],
 [107,244,1706,670],[165,256,1590,629],[129,251,1662,630],[111,231,1698,666],[117,241,1686,650],
 [66,237,1788,657],[160,260,1600,622],[124,243,1672,669],[148,260,1624,634],[106,257,1708,637],
 [631,156,1220,765],[63,160,1193,749],[84,204,1752,672],[478,161,1355,743],[208,235,1504,660],
 [140,209,1640,703],[80,239,1760,642],[87,215,1746,706],[133,234,1654,654],[79,233,1762,650],
 [129,247,1662,644],[94,239,1732,650],[171,250,1578,647],[136,229,1648,674],[136,242,1648,658]]
function frame(page){
 const side=[25,26,28].includes(L),right=L===26,center=[1,2,4,6,7,12,14,15,17,19,22,24,29,33,36,38].includes(L)
 const label=d.tag||config.title
 const hero=['cover','ending'].includes(d.type)
 const col=right?1289:111
 const x=side?col:center?960:102
 let rect=locs[L].slice()
 if(d.box)rect=d.box.map((v,i)=>v*(i%2?1080:1920))
 const [left,top,w,h]=rect
 if(typeof customScene==='function'&&customScene({c,page,entry,time,focus,emph,ink,A,B,rect,object,surface,text,glow})===true){
  // The presentation shell keeps fixed page labels outside custom content.
 }else if(hero){
  if(d.photo){
   photo(d.photo,0,0,1920,1080);box(0,0,1920,1080,grad(0,0,1920,0,S.bg+'ff',S.bg+'d9',S.bg+'27'))
  }else{
   const cx=L===26?504:L===4?960:1380
   alpha(L===4?.135:1,()=>sculpture(cx,540,(L===4?695:486)*(1+.16*(1-entry)),K,entry))
  }
  const mx=L===4?960:L===26?919:122,align=L===4?'center':'left',mw=L===4?1690:899
  text(label===page.title?S.family:label,mx,287,32,A,align,mw,600)
  let chars=[...page.title],cut=chars.length>8&&L!==4?Math.ceil(chars.length/2):0
  if(cut){
   const punctuation=page.title.search(/[，。｜·]/);if(punctuation>=3&&punctuation<chars.length-2)cut=punctuation+1
   title(chars.slice(0,cut).join(''),mx,427,mw,113,align,entry)
   title(chars.slice(cut).join(''),mx,570,mw,113,align,ease(entry))
  }else title(page.title,mx,506,mw,L===4?170:123,align,entry)
  box(mx-(L===4?44:0),694,94*entry,6,B,3)
  multiline(d.caption,mx,783,39,ink,mw,align)
 }else{
 const align=side?'left':center?'center':'left'
 const tw=L===28?334:side?510:1610
 if(side){
  text(label,x,276,29,A,align,tw)
  const arr=[...page.title],stride=L===28?5:7,nn=Math.ceil(arr.length/stride),cc=Math.ceil(arr.length/nn)
  for(let i=0;i<nn;i++)title(arr.slice(i*cc,i*cc+cc).join(''),x,482+(i-(nn-1)*.5)*min(88,237/nn),tw,min(78,244/nn),align,entry)
  box(x,658,78*entry,5,B)
  multiline(d.caption,x,752,34,sub,tw,align)
 }else{
  title(page.title,x,L===27?144:160,tw,L===4?98:71,align,entry)
  if(!center)box(105,222,86*entry,5,A)
  if(d.caption)multiline(d.caption,center?960:109,943,36,sub,1674,align)
 }
 const sc=min(w/1400,h/620)
 const Z=1-entry
 const core=()=>at(w/2,h/2,sc,()=>{
 c.translate(-700,-310)
 if(M[4]===9&&emph>0&&focus>=0)c.translate(0,-7*sin(time))
 if(M[4]===5&&focus>=0)c.translate(0,-12)
 if(M[4]===7&&focus>=0)c.translate(14,0)
 if(d.aux!==d.group&&d.aux===6)for(let j=0;j<12;j++)line([[120*j,8],[120*j,599]],A+'13',1)
 if(d.aux!==d.group&&d.aux===1)for(let i=0;i<32;i++)box(37+i*43,605,2,i%5?6:13,lineColor)
 if(L===16||L===21)c.transform(1,0,Z*.4,1-Z*.42,0,0)
 if(L===17)c.scale(1,1-.3*Z)
 if(L===35||L===38)c.translate(0,Z*110)
 if(L===36||L===39)c.translate(Z*180,0)
 if(focus>=0&&M[7]===2){c.translate(-42,-19);c.scale(1.06,1.06)}
 renderDiagram()
 })
 at(left,top,1,()=>camera(M[3],Z,w,h,()=>alpha(.13+.87*entry,()=>{
 if(Z<.005||compact)core();else arrival(M[1],w,h,entry,core)
 })))
 }
 if(!hero&&d.reveal&&K!==52&&emph<1&&d.type!=='compare'){
  const x=side?col:80,y=side?681:879;alpha(1-emph,()=>box(x,y,side?(L===28?332:520):1760,side?175:117,S.bg))
 }
 if(!hero&&focus>=0&&it[focus]){
 const v=it[focus]
 box(85,886,1740,112,S.bg,16,lineColor)
 text(v.label+'   '+(v.detail||(v.value!=null?pointValue(v):'')),960,942,44,ink,'center',1630)
 }
 const n=pages.indexOf(page)
 text([config.simulation?'模拟案例':'',S.footer||(!hero?label:'')].filter(Boolean).join('   /   '),108,1028,24,sub,'left',1490,470)
 text(String(n+1).padStart(2,'0')+'    /    '+String(pages.length).padStart(2,'0'),1816,1028,25,sub,'right',176)
}
function paintPage(i,p,t,reveal,fidx){
 const page=pages[i]
 d=page.data;it=d.items;M=d.motion;K=d.component;L=d.layout
 time=t;focus=fidx;emph=ease(reveal);entry=ease(p);u=ease((p-.05)/.95)
 if(M[2]===1)u=clamp(Math.floor(u*30)/30)
 if(M[2]===10||M[2]===8)u=1-pow(1-u,3)
 if(M[2]===5||M[2]===12)u=clamp(u*.9+.1*entry)
 if(M[2]===16||M[2]===17)u=ease(u)
 if(M[2]===4||M[2]===9)u=clamp(p)
 if(M[2]===2)u=sqrt(u)
 if(M[2]===0)u=1-(1-u)**2
 gloss=!compact&&!['formal','paper'].includes(S.surface)
 layer(()=>{bg();frame(page)})
}
function blendPages(k,a,draw){
 if(compact)k=15
 const b=ease(a),z=1-b
 if(k===15){if(a>.43)draw();return}
 if(k===17){if(a>.73)draw();return}
 if(k===16){box(0,0,1920,1080,'#010205');alpha(ease((a-.3)/.7),draw);return}
 if(k===4||k===5||k===12){clip(k===5?0:1920*z,k===5?1080*z:0,1920,1080,()=>{if(k!==12)c.translate(k===4?690*z:0,k===5?460*z:0);draw()});return}
 if(k===3||k===9||k===14){
 layer(()=>{c.beginPath();let radius=1210*b
 if(k===14)c.rect(960-960*b,540-540*b,1920*b,1080*b)
 else c.arc(960+(k===9?sin(b*PI)*320:0),540,radius,0,T)
 c.clip();draw()})
 if(k===3)arc(960,540,1210*b,0,T,A+'aa',3);return
 }
 alpha(b,()=>at(960,540,1+z*(k===8?1.4:k===6?.45:k===0?.1:.25),()=>{
 c.translate(-960,-540);if(k===7)c.filter='blur('+z*11+'px)'
 if(k===1)c.transform(1,0,.18*z,1,0,0)
 draw()
 },k===6?z*.37:0))
 if(k===0){
 const link=sin(PI*b),x=430+1070*b,y=525+60*link
 alpha(link,()=>{glow(x,y,360,A,.9);at(x,y,.7+link*.45,()=>{
 for(let j=0;j<8;j++)arc(0,0,136+j*7,-b*T+j*.08,T*(.4+link*.45),tones[j%4],3)
 surface(-220,-17,440,34,A,8,12)
 },z*.38)})
 }
 if(k===11||k===2)for(let j=0;j<96;j++)dot(960+cos(j*73+b)*b*j*16,540+sin(j*73+b)*b*j*12,z*(k===2?14:5),tones[j%6])
 if(k===13||k===10)glow(2530*b-260,540,530,k===13?A:ink,sin(PI*b)*.58)
}
function draw(board,v,t,open=1){
 c=board.getContext('2d');c.save()
 const w=board.width,h=board.height
 c.setTransform(1,0,0,1,0,0);box(0,0,w,h,S.bg)
 compact=quality==='compat'||reduced||w<900
 c.lineCap='round';c.lineJoin='round'
 const safe=S.safe||[0,0,0,0], [lt,tp,rt,bt]=safe,ss=min(w*(1-lt-rt)/1920,h*(1-tp-bt)/1080)
 c.save();c.translate((w*(1+lt-rt)-ss*1920)/2,(h*(1+tp-bt)-ss*1080)/2);c.scale(ss,ss)
 c.beginPath();c.rect(0,0,1920,1080);c.clip()
 let l=Math.floor(v),r=Math.ceil(v),a=v-l,b=config.stops[l].page,y=config.stops[r].page
 function show(i,step,prog){
 const item=pages[i],rel=step-item.start,arr=item.data.focus
 const offset=item.end-item.start-arr.length-1
 const current=arr.length&&Math.round(step)<item.end?arr[Math.round(rel)-offset-1]??-1:-1
 paintPage(i,prog,t,item.end>item.start?clamp(rel):1,current)
 }
 if(b===y)show(b,v,v===0?open:1)
 else{
 const k=pages[y].data.motion[6]
 if(a<.996)at(960,540,1+a*([3,8,0,7].includes(k)?.67:0),()=>{c.translate(-960,-540);show(b,l,1)})
 blendPages(k,a,()=>show(y,r,clamp(a*1.02)))
 }
 c.restore()
 if(S.logo){let [x0,y0,w0,h0]=S.logo.box;photo(S.logo.uri,x0*w,y0*h,w0*w,h0*h,true)}
 c.restore()
}
