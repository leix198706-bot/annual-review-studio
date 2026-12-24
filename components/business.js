const crews=['华东团队','华南团队','华北团队'],ranks=['#ffc77c','#9acaed','#ff9771']
function awards({scene,cam,render,put,screen}){
 illuminate(scene)
 const x=[0,-521,521],h=[421,291,186]
 const podium=x.map((pos,i)=>{
   const a=group(scene,pos,-362,0)
   cylinder(a,0,h[i]/2,0,203,h[i],paint3(['#964e0f','#335985','#763020'][i]))
   cylinder(a,0,h[i],0,217,27,chrome(ranks[i]))
   rim3(a,0,h[i]-29,0,202,5,plain(ranks[i])).rotation.x=PI/2
   plaque(a,0,h[i]/2,211,227,145,()=>txt('0'+(i+1),113,77,117,ink,'center',650))
   return a
 })
 return(s,t)=>{
   back(t,'#241515','#05060b','#61300f')
   let k=1-ease(s,.1,4.59);home(cam,-1.69*k,.15+.4*k,5711-2860*k,1+.34*k)
   podium.forEach((a,i)=>a.scale.y=.001+.999*ease(s,(2-i)*1.04,2.25+(2-i)*1.09))
   render();put()
   note(s,'年度签约前三名','签约额   /   万元',ink,3.11)
   x.forEach((v,i)=>{
     const [X,Y]=screen(podium[i],0,h[i]+22,0)
     lumin(X,Y,267,81,ranks[i],.43)
     titleIn(g(s,3.34+(2-i)*.57,4.42+(2-i)*.57),()=>{
       txt(crews[i],X,Y-178,37,ink);txt(rankV[i],X,Y-84,90,ranks[i],'center',650)
     })
   })
 }
}
function contest(){
 return(s,t)=>{
   back(t,'#04182d','#020713','#17336b')
   note(s,'年度签约额排名','万元  /  模拟销售团队')
   let p=g(s,1.81,4.82)
   for(let i=0;i<3;i++){
     const v=rankV[i],y=336+222*mix([2,0,1][i],i,p)
     const d=v*g(s,[.83,.05,.35][i],[5.43,4.27,5.29][i]),x=398+d*12
     opacity(.11,()=>box2(398,y-48,1200,96,18,ink))
     if(x>400)box2(398,y-48,x-398,96,17,lin(398,y,x,y,'#264387',ranks[i]))
     for(let j=0;j<24;j++)bg(398+j*50,y+57,1.7,11,'#bbd9ff65')
     flare(x,y,75,ranks[i],.56)
     txt(crews[i],350,y,42,ink,'right',570);txt(round(d),x+55,y,66,ranks[i],'left',680)
     opacity(p,()=>txt(i+1,114,y,51,ranks[i],'left',660))
   }
   titleIn(g(s,4.78,5.86),()=>txt('第一名领先 '+(rankV[0]-rankV[1])+' 万元',960,966,41,ink))
 }
}
function floating({scene,cam,render,put,screen}){
 illuminate(scene)
 const row=ranks.map((v,i)=>{
   let a=group(scene);brick(a,0,0,0,446,68,307,['#7250f9','#6292f8','#40bdad'][i],18)
   brick(a,0,-54,0,418,13,275,'#eeeeff',5)
   plaque(a,0,12,159,302,71,()=>txt('NO. 0'+(i+1),151,42,36,ink,'center',630,3))
   return a
 })
 return(s,t)=>{
    paper();note(s,'销售团队前三名','年度签约额  /  万元',navy,3.55)
    const k=1-ease(s,.14,5.13)
    row.forEach((a,i)=>{let f=1-ease(s,.69*(2-i),3.26+.71*(2-i))
      a.position.set(525-525*i,121-215*i+510*f+8*sin(t+i),-90+90*i)
      a.rotation.set(f*4,-.11+2*f,0)
    })
    home(cam,1.06*k,.27+.45*k,5840-3720*k,1+.28*k)
    row.forEach(a=>{const [x,y]=screen(a);shadow(x,y+170,263,59,.16)})
    render();put()
    row.forEach((a,i)=>titleIn(g(s,3.88+.4*(2-i),5.11+.4*(2-i)),()=>{
      let [x,y]=screen(a);txt(crews[i],x,y-207,42,navy);txt(rankV[i],x,y-125,84,'#332d88','center',650)
    }))
 }
}
const funnelNames=['潜在线索','确认意向','开通试用','正式成交'],fc=['#6c8bff','#40c9ff','#47efca','#ffc655']
function funnel({scene,cam,render,put,screen}){
 let tiers=leads.map((n,i)=>{
   const r=[381,304,217,129,68]
   const a=group(scene,0,228-i*166,0)
   const m=glass(fc[i],[r[i]*2,138,r[i]*2],.8)
   mesh(a,new T.CylinderGeometry(r[i],r[i+1],138,99,1,true),m)
   rim3(a,0,69,0,r[i],4,plain(fc[i])).rotation.x=PI/2
   rim3(a,0,-69,0,r[i+1],2,plain(fc[i])).rotation.x=PI/2
   return [a,m]
 })
 return(s,t)=>{
   back(t);const k=1-ease(s,.34,4.75)
   home(cam,.54*k,.15+1.03*k,7280-4770*k,1+.34*k)
   tiers.forEach(([a,m],i)=>{let d=1-ease(s,i*.39,2.7+i*.63);a.position.x=-300+384*d*cos(i*1.5);a.position.y=228-i*166+d*640;a.rotation.z=1.48*d;m.uniforms.age.value=t+i})
   render();put()
   note(s,'从线索到成交','整体转化率  '+leads[3]/10+'%',ink,2.71)
   tiers.forEach(([a],i)=>titleIn(g(s,3.84+.37*i,4.74+.37*i),()=>{
     const y=screen(a)[1]
     disk(1194,y,11,fc[i]);txt(funnelNames[i],1231,y,41,ink,'left');txt(num(leads[i])+' 人',1768,y,53,fc[i],'right',620)
   }))
 }
}
function sieve({scene,cam,render,put}){
 illuminate(scene)
 const stages=leads.map((n,i)=>{
  const b=group(scene)
  let w=[610,501,372,243][i]
  brick(b,0,0,0,w,39,300,['#4254cd','#2771f9','#058f98','#ea8a16'][i],14)
  for(let j=0;j<13;j++)for(let z=0;z<4;z++)cylinder(b,(j-6)*(w/15),21,(z-1.5)*62,7,3,plain('#153962'))
  return b
 })
 const seeds=scatterBox(scene,112,new T.SphereGeometry(6.2,8,6),paint3('#477cf6'))
 return (s,t)=>{
   paper('#e0e1ff');let k=1-ease(s,.11,4.1)
   home(cam,-1.04*k,.31+.54*k,6210-3400*k,1+.25*k)
   stages.forEach((a,i)=>{
     let v=1-ease(s,i*.59,2.7+i*.6)
     a.position.set(336-i*57+920*v,220-i*182,0);a.rotation.y=.29+v*4
   })
   for(let j=0;j<112;j++){let d=((j*.37+t*.29)%1);seeds.set(j,330-d*170+(1-d*.68)*267*cos(j*23),345-676*d,119*sin(j*7),sin(PI*d))}
   seeds.ready();render();put()
   note(s,'分阶段转化','从线索到成交  '+leads[3]/10+'%',navy,3.22)
   leads.forEach((v,i)=>titleIn(g(s,2.03+i*.56,3.24+i*.62),()=>{
    let y=322+175*i
    txt(funnelNames[i],148,y,37,navy,'left',540);txt(num(v)+' 人',690,y,64,'#243dac','right',640)
   }))
 }
}
function divide({scene,cam,render,put}){
 const seed=random(1278)
 const points=list(1000,j=>[seed(),seed(),seed(),leads.filter(n=>j<n).length])
 let cloud=scatterBox(scene,1000,new T.SphereGeometry(4.6,6,5),plain('#ffffff'))
 points.forEach(([u,v,w,q],i)=>cloud.m.setColorAt(i,new T.Color(fc[q-1])))
 return(s,t)=>{
   back(t,'#0a091d','#02031a','#281b6d')
   const k=1-ease(s,0,4.66),p=g(s,.18,5.93)
   home(cam,-k*.92,.53*k,5100-3500*k,1+.45*k)
   for(let i=0;i<1000;i++){
     const [u,v,w,q]=points[i],d=fit(p*1.39-u*.37),e=q/4
     const off=q===4?0:fit((d-e)*4.31)
     let x=-715+1420*(min(d,e)+off*.081),y=23+sin(6.28*w+t)*(.28+.72*(1-d))*v*201
     y+=off*(w>.5?1:-1)*(136+116*v)
     const finish=g(s,4.53,6.25)
     if(q===4){x+=finish*62*cos(v*TAU)*sqrt(w);y=mix(y,23+62*sin(v*TAU)*sqrt(w),finish)}
     else{x+=finish*(u-.5)*225;y-=off*(w>.5?1:-1)*75}
     cloud.set(i,x,y,(u-.5)*211,(q===4?1.64:1.09-.36*finish)+v*.59)
   }
   opacity(g(s,3.6,5.83),()=>{
     for(let j=0;j<62;j++){
       const r=j/61-.5
       let ps=list(40,(_,u)=>[250+1401*u,515+r*(376-302*u)+11*sin(7*u+t+6*r)])
       line(ps,lin(250,515,1651,515,'#8b7cff','#3abdff','#65f9cd','#ffdf75'),1.8,.19)
       const u=(j*.013+t*.21)%1;disk(250+1401*u,515+r*(376-302*u)+11*sin(7*u+t+6*r),2.9,ink)
     }
     for(let n=0;n<4;n++)arc(253+n*465,515,199-n*45,0,TAU,fc[n]+'73',2.3)
   })
   cloud.ready();render();put();note(s,'1,000 条线索的转化路径','最终转化率  '+leads[3]/10+'%',ink,2.4)
   lumin(1660,515,211,198,'#ffb52d',.89*g(s,4.5,6.3))
   leads.forEach((n,i)=>titleIn(g(s,1.36+i*.9,2.36+i*.94),()=>{
      let x=253+i*465;txt(funnelNames[i],x,840,38,ice);txt(num(n)+' 人',x,931,65,fc[i],'center',655)
   }))
 }
}
function falls(w){return balanceBars(w,0)}
function rebuild(w){return balanceBars(w,1)}
function moneyRoad(w){return balanceBars(w,2)}
function balanceBars({scene,cam,render,put,screen},mode){
 illuminate(scene)
 const series=revenue.concat(revenue.reduce((a,b)=>a+b,0))
 const titles=['年初结余','主营收入','运营支出','其他收入','专项支出','年末结余']
 const base=mode===1?-311:-297
 let sum=0
 const bars=series.map((v,i)=>{
   let start=i===5?0:sum;sum=start+v
   const x=-707+i*283,a=group(scene,x,base,0),col=i===0||i===5?'#6484f4':v<0?'#fc764b':'#10c6aa'
   if(mode===1){
     for(let j=0;j<sum/10;j++)brick(a,0,11+j*21,0,155,18,128,j<start/10?'#aebde2':col,3)
     if(v<0)for(let j=0;j<-v/10;j++){let piece=brick(a,0,sum*2.1+11+j*21,0,155,18,128,col,3);piece.userData.removed=true}
   }else if(mode===0)brick(a,0,(start+v*.5)*2.2,0,156,abs(v)*2.2,123,col,7)
   else {brick(a,0,sum*2.05,0,245,49,221,col,9);brick(a,0,sum*1.025-10,0,86,max(2,sum*2.05-50),109,'#293753')}
   return {v,i,x,a,start,end:sum,col}
 })
 return(s,t)=>{
   if(mode===1)paper();else back(t,mode?'#151221':'#041626','#050817',mode?'#342266':'#113957')
   let k=1-ease(s,.3,5.36),tone=mode===1?navy:ink
   home(cam,(mode===2?-1.44:.84)*k,.105+.59*k,7960-k*5770,1+k*.58,mode==2?-459*k:0,-132*k)
   for(let {a,i,v,end,x} of bars){
     let q=ease(s,.13+i*.73,1.68+i*.8)
     if(mode===1){
       a.children.forEach((m,j)=>{
         let d=g(s,i*.55+.046*j,1.66+i*.55+.05*j)
         m.position.y=11+21*j+(1-d)*619;m.visible=d>.026
         if(m.userData.removed){
          const f=g(s,2.63+i*.59,3.64+i*.59)
          m.position.z=800*f;m.position.y+=388*f;m.rotation.z=1.51*f;m.scale.setScalar(1-f)
         }
       })
     }else if(!mode){a.position.z=(1-q)*730;a.rotation.y=(1-q)*2.9;a.scale.setScalar(max(.001,q))}
     else {a.position.y=base-713*(1-q);a.rotation.x=(1-q)*1.24}
   }
   if(mode!==1)gridFloor(screen,base);render();put()
   note(s,mode===0?'年度结余变化':mode===1?'收入与支出如何影响结余':'从年初走到年末','金额  /  万元',tone,3.3)
   bars.forEach(({v,i,x,a,start,end,col})=>titleIn(g(s,4.43+.18*i,5.35+.2*i),()=>{
     let [xx,yy]=screen(null,x,base+(mode===0?max(start,end)*2.2:end*(mode===1?2.1:2.05)),0)
     if(i<5&&mode===0){
       let z=screen(null,x,base+end*2.2,0);line([[xx+81,z[1]],[xx+199,z[1]]],'#ffffff77',2)
     }
     txt(i===0||i===5?v:(v>0?'+':'')+v,xx,yy-62,57,(i===0||i===5)?tone:mode===1?(v>0?'#007569':'#be3117'):col,'center',640)
     txt(titles[i],xx,937,35,tone,'center',515)
   }))
 }
}
