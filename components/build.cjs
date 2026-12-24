const fs=require('fs'),path=require('path')
process.chdir(__dirname)
const file=f=>fs.readFileSync(f,'utf8')
const file64=f=>fs.readFileSync(f).toString('base64')
const names='light engine kit figure range panels chrono compress crystals sprint orbitBars porcelain digits metrics plots velocity business geo stories other products plans'.split(' ')
const lib=file('three.min.js')
function makeJS(){
 const land=JSON.parse(file('coast.geojson')).features.map(i=>i.geometry.coordinates[0].map(([a,b])=>[+a.toFixed(2),+b.toFixed(2)]))
 const source=names.map(n=>fs.existsSync(n+'.js')?file(n+'.js'):'').join('\n')
 const funcs=[...file('engine.js').matchAll(/\['[^']+','([a-zA-Z0-9]+)'\]/g)].map(m=>m[1]).filter(n=>source.includes('function '+n+'('))
 const body=source+'\nconst land='+JSON.stringify(land)+',factories={'+funcs.join(',')+'};\n'
 new Function(body)
 return body
}
function script(t){return '<script>'+t.replace(/<\/script/gi,'<\\/script')+'</script>'}
module.exports={lib,makeJS,script}
if(require.main===module){
 let clips=[],altPosters=[],posters=[],p=makeJS()
 for(let id=0;id<65;id++){
    for(const [ar,path] of [[clips,'clips/'+id+'.mp4'],[posters,'proof/'+id+'-2.jpg'],[altPosters,'proof/'+id+'-3.jpg']]){
      if(!fs.existsSync(path)&&!process.argv.includes('dev'))throw Error('missing '+path)
      ar.push(fs.existsSync(path)?file64(path):'')
    }
 }
 const logic=file('player.js')
 const data=new Function("THREE",p+';return details.map(([name,i,j,fn],id)=>({id,name,group:names[i],groupCode:code(i),family:families.find(a=>a[1].includes(i))[0],fn,sample:dataText(i)}))')({})
 if(data.length!==65||new Set(data.map(a=>a.fn)).size!==65)throw Error('inventory')
 fs.writeFileSync('catalog.json',JSON.stringify(data,null,2))
 new Function(p+logic)
 let page=file('show.html').replace('<!--CODE-->',()=> '<!-- '+file('THREE.LICENSE')+' -->'+script(lib)+clips.map((v,i)=>'<script type="application/octet-stream" id="v'+i+'">'+v+'</script>').join('')+script(p+';const altPosters='+JSON.stringify(altPosters)+',posters='+JSON.stringify(posters)+';\n'+logic))
 fs.writeFileSync('../述职动效组件库-8大类65款.html',page)
 console.log('page MB',Buffer.byteLength(page)/1e6)
}
