function globe(x,y,r,p,locs){
 const flat=K===37,center=locs[0]||{lon:114,lat:25},rot=(1-p)*2.1+(!locs.length?time*.11:0)
 const lat0=locs.reduce((s,g)=>s+g.lat,0)/max(1,locs.length),lon0=locs.reduce((s,g)=>s+g.lon,0)/max(1,locs.length)
 const spread=max(1,...locs.map(g=>max(abs(g.lat-lat0),abs(g.lon-lon0)*.66)))
 const zoom=flat?min(36,68/spread,167/(max(1,...locs.map(g=>abs(g.lon-lon0))))):1
 function geo([lon,lat]){
 if(flat)return [x+(lon-lon0)/180*r*1.58*zoom,y-(lat-lat0)/90*r*zoom,1]
 let a=(lon-center.lon)*PI/180+rot,h=lat*PI/180,b=center.lat*PI/180
 return [x+r*cos(h)*sin(a),y-r*(sin(h)*cos(b)-cos(h)*cos(a)*sin(b)),sin(h)*sin(b)+cos(h)*cos(a)*cos(b)]
 }
 if(flat){c.save();c.beginPath();c.rect(0,12,894,594);c.clip();box(0,12,894,594,A+"0a",14);for(let i=0;i<15;i++)line([[i*64,0],[i*64,620]],A+"25",1)}
 if(!flat){glow(x,y,r*1.32,A,.4);dot(x,y,r,grad(x-r,y-r,x+r,y+r,A+'77',S.bg));arc(x,y,r,0,T,A,2)}
 function coast(points,col,w){
 let part=[]
 for(let v of points){let q=geo(v)
 if(q[2]>0)part.push(q)
 else if(part.length){line(part,col,w);part=[]}
 }
 if(part.length)line(part,col,w)
 }
 for(let i=-180;i<180;i+=30)coast(Array.from({length:31},(_,j)=>[i,j*6-90]),A+'45',1)
 for(let i=-75;i<90;i+=15)coast(Array.from({length:121},(_,j)=>[j*3-180,i]),A+'45',1)
 for(let g of config.land||[])coast(g,A,1.8)
 if(flat)for(let j=1;j<locs.length;j++){const a=geo([locs[0].lon,locs[0].lat]),b=geo([locs[j].lon,locs[j].lat]);line([a,b],tones[j]+'aa',2)}
 locs.forEach(({lon,lat},i)=>{let [a,b,z]=geo([lon,lat])
 if(z>0){dot(a,b,10,tones[i]);arc(a,b,13+(time*19)%14,0,T,tones[i],2);glow(a,b,32,tones[i],.66);if(flat)text(locs[i].label,a,b+(b>520?-42:42),28,ink,'center',136)}
 })
 if(flat)c.restore()
}
function mapPage(){
 if(K===36)sculpture(455,310,324,K,entry)
 else globe(456,313,K===37?266:288,entry,it)
 it.forEach((v,i)=>{let y=314+(i-(it.length-1)/2)*min(100,564/it.length)
 dot(968,y,8,tones[i]);text(v.label,996,y,32,ink,'left',224)
 text(v.value!=null?pointValue(v):v.detail,1380,y,37,tones[i],'right',165)})
}
function journey(){
 const n=it.length,dx=1200/max(1,n-1)
 if(K===40){
 let top=max(1,...it.map(x=>x.to))
 it.forEach((v,i)=>{let y=(i+.5)*566/n+10,col=tones[i]
 text(v.label,15,y,35,ink,'left',322)
 line([[376,y],[1354,y]],lineColor,2)
 const x=376+960*v.from/top,w=960*(v.to-v.from)/top
 surface(x,y-11,max(2,w*flow(i,n)),22,col,6)
 text(num(v.from)+' – '+num(v.to)+d.unit,x+w/2,y-35,24,col,'center',max(110,w))})
 return
 }
 if([38,46,47,48,49,50,62,64].includes(K)){
 let nodes=it.map((v,i)=>{
 let a=i*T/n-PI/2
 if(K===49)return i?[675+((i-1)-(n-2)/2)*min(281,1100/max(1,n-2)),396]:[685,125]
 if([48,64].includes(K))return [694+507*cos(a+.33),275+211*sin(a+.33)]
 if(K===62)return [300+797*(i%2),119+182*Math.floor(i/2)]
 if(K===38)return [159+i*1070/max(1,n-1),i%2?400:154]
 return [n===1?700:122+i*1156/max(1,n-1),253+(K===50?88*sin(i*2):0)]
 })
 nodes.forEach(([x,y],i)=>{
 let [a,b]=K===49?nodes[0]:[48,64].includes(K)?[694,277]:nodes[i-1]||nodes[0]
 if(K===62){a=140;b=y}
 line([[a,b],[mix(a,x,u),mix(b,y,u)]],K===64?A:lineColor,4)
 if(!compact){const t=(time*.42)%1;glow(mix(a,x,t),mix(b,y,t),24,A,.75)}
 })
 if([48,64].includes(K)){arc(694,277,66,0,T,A+'77',2);dot(694,277,36,A)}
 nodes.forEach(([x,y],i)=>{
 let p=flow(i,n),v=it[i],w=min(278,1210/max(n-1,1)),col=tones[i]
 alpha(p,()=>at(x,y,p*.2+.8,()=>{
 if(K===46){box(-111,-50,222,100,lineColor,50,A);for(let i=0;i<7;i++)dot(-93+i*31,25,9,A);surface(-31,-92,64,58,col,10)}
 else if(K===47)sculpture(0,0,119,K,1)
 else if(K===38)surface(-85,-61,152,100,col,10,4)
 else if(K===50)object(0,0,.36,[[0,0,0,223,192,223,col]],.36,-.53)
 else if(K===62)surface(-175,-18,340,38,col,5)
 else{glow(0,0,59,col,.29);dot(0,0,29,col)}
 text(i+1,0,0,27,S.bg,'center',77,740)
 text(v.label,0,96,33,ink,'center',w,670)
 multiline(v.detail,0,148,22,sub,w,'center')
 }))
 })
 return
 }
 const point=(i)=>[n===1?700:118+i*1164/max(1,n-1),K===60?425-i*294/max(1,n-1):K===61?291+62*sin(i*1.7):K===39?264+i*94/n:291]
 const points=it.map((v,i)=>point(i))
 if(K===39||K===61)line(points,lineColor,54)
 line(points,A,4)
 if(!compact&&points.length>1){const t=time*.33%(n-1),j=Math.floor(t);glow(mix(points[j][0],points[j+1][0],t-j),mix(points[j][1],points[j+1][1],t-j),44,A,.8)}
 it.forEach((v,i)=>{
 const [x,y]=point(i),p=flow(i,n),col=tones[i],q=i%2&&K!==60?1:-1,w=min(320,dx*.91)
 alpha(p,()=>{
 if(K===60)surface(x-w*.31,y,w*.62,528-y,col,9)
 else{line([[x,y],[x,y+q*54]],col,3);dot(x,y,20,col);dot(x,y,9,S.bg)}
 text(v.label,x,y+q*76,37,col,'center',min(w,231))
 multiline(v.detail,x,y+q*151,26,ink,min(w,230),'center')
 })
 })
}
function product(){
 const hardware=![53,54].includes(K),items=it.length?it:[{label:d.tag||'整体'}]
 const n=items.length,spread=K===52?emph:K===55?1:.12
 const x=K===54?465:494,angle=-.49+(.17*sin(time*.4))*(focus<0?1:0)-.8*(1-entry)
 if(hardware){
 const boxes=[]
 for(let i=0;i<n;i++)boxes.push([0,(i-(n-1)*.5)*(49+spread*(min(88,420/n)-49)),0,403,32,254,i===focus?B:tones[i]])
 if(K===51)boxes.push([0,57*n/2,0,438,20,293,sub],[0,-56*n/2,0,414,19,273,A])
 if(K===55){boxes.push([-193,0,8,8,n*70,276,A]);for(let i=0;i<n;i++)boxes.push([158,(i-n*.5)*70,38,65,39,74,B])}
 object(x,305,min(1.32,560/(n*73+79)),boxes,.45+spread*.045,angle)
 }else{
 const w=K===54?324:817,h=K===54?550:486
 at(x,307,1,()=>{
 box(-w/2-12,-h/2-12,w+24,h+24,grad(-w/2,-h/2,w/2,h/2,sub,ink,A),29)
 box(-w/2,-h/2,w,h,S.bg,18)
 if(d.photo)photo(d.photo,-w*.49,-h*.48,w*.98,h*.96,true)
 else{
 const X=-w*.4
 text(d.tag||'功能示意',X,-h*.35,29,A,'left',w*.8,700)
 items.forEach((v,i)=>{let y=-h*.21+i*h*.64/n
 box(X,y,w*.8,h*.52/n,blend(S.bg,i===focus?B:A,.17),8)
 dot(X+23,y+h*.26/n,6,tones[i]);text(v.label,X+43,y+h*.26/n,min(25,h*.38/n),ink,'left',w*.8-57)
 })
 }
 },(1-entry)*.34)
 }
 items.forEach((v,i)=>{let y=309+(i-(n-1)/2)*min(136,580/n)
 alpha(flow(i,n)*(focus===-1||i===focus?1:.42),()=>{
 text(String(i+1).padStart(2,'0'),991,y-12,29,tones[i],'right',65)
 text(v.label,1025,y-12,41,ink,'left',347,640)
 multiline(v.detail,1025,y+27,24,sub,343)
 })})
}
function story(){
 const n=it.length
 if(d.photo&&K===56&&!it.some(x=>x.image)){
 photo(d.photo,15,15,n?774:1370,582)
 if(n)it.forEach((v,i)=>{let y=290+(i-(n-1)/2)*min(166,569/n);text(v.label,836,y-12,42,A,'left',526);multiline(v.detail,836,y+38,30,ink,526)})
 return
 }
 const cols=n<=2?n:n===4?2:3,rows=Math.ceil(n/cols),w=1348/cols,h=586/rows
 it.forEach((v,i)=>{
 let x=26+(i%cols+.5)*w,y=17+(Math.floor(i/cols)+.5)*h,q=flow(i,n)
 alpha(q*(focus<0||i===focus?1:.48),()=>at(x,y+39*(1-q),1,()=>{
 let X=-w/2+15,Y=-h/2+12
 if(K===58){
 const fold=blend(S.bg,ink,.18)
 box(X,Y,w-30,h-24,grad(X,0,w/2,0,fold,blend(S.bg,ink,.04),fold),5)
 line([[X+15,Y],[X+15,Y+h-24]],sub,2)
 }else if(K===57){line([[X,Y+4],[X+w-30,Y+4]],tones[i],4);text(String(i+1).padStart(2,'0'),0,Y+h*.2,43,tones[i])}
 if(v.image)photo(v.image,X,Y,w-30,h*.54)
 else if(K===59){dot(0,Y+h*.19,h*.085,tones[i]);box(-h*.13,Y+h*.29,h*.26,h*.11,tones[i],24)}
 else if(K===56)surface(X,Y,w-30,h*.47,tones[i],6)
 text(v.label,0,h*(v.image?.17:.025),min(54,h*.15),ink,'center',w-60,670)
 multiline(v.detail,0,h*(v.image?.32:.262),min(33,h*.092),sub,w-71,'center')
 },K===56?(i%2?1:-1)*.017:0))
 })
}
function renderDiagram(){
 switch(d.type){
 case 'metric':metric();break
 case 'kpi':stats();break
 case 'bars':bars();break
 case 'rank':if(K===26){
 const order=it.length>=3?[1,0,2,...it.slice(3).map((_,i)=>i+3)]:it.map((_,i)=>i)
 const sorted=it;it=order.map(i=>({...it[i],label:'#'+(i+1)+' '+it[i].label}));bars();it=sorted
 }else bars();break
 case 'trend':trend();break
 case 'share':share();break
 case 'target':target();break
 case 'compare':compare();break
 case 'bridge':bridge();break
 case 'funnel':funnel();break
 case 'map':mapPage();break
 case 'product':product();break
 case 'process':case 'goals':case 'timeline':journey();break
 case 'story':story();break
 }
}
