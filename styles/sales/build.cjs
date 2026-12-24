const fs=require('fs');process.chdir(__dirname)
const r=f=>fs.readFileSync(f,'utf8')
const sources=['light.js','launch.js','deep.js','travel.js','show.js']
const js=sources.map(r).join('\n')
new Function(js)
const html=r('shell.html').replace('##CODE##',()=>js).replace('##COVER##',()=>fs.readFileSync('cover.jpg').toString('base64'))
if(/(src|href)=["']https?:|@import\s|fetch\(/.test(html))throw Error('Remote reference')
fs.writeFileSync('../03-销售复盘-环光版.html',html)
console.log('HTML',Buffer.byteLength(html))
