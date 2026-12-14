const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const html=fs.readFileSync(__dirname+'/index.html','utf8')
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"(?: min="\d+" max="\d+" value="(\d+)")?/g)].map(m=>[m[1],{value:m[2]}]))
const ctx={document:{getElementById:id=>nodes[id]}}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],ctx)
assert.match(nodes.take.textContent,/A is faster.*B has a 10/)
for(let t=15;t<=45;t++)for(let p=0;p<=100;p++)for(let d=1;d<=25;d++){
 const x=ctx.trip(20,d,p,t)
 assert.equal(x.on,(20<=t?100-p:0)+(20+d<=t?p:0))
 assert.ok(Math.abs(x.mean-((100-p)*20+p*(20+d))/100)<1e-10)
}
nodes.limit.value=32
nodes.controls.oninput()
assert.match(nodes.take.textContent,/same chance/)
console.log('78,275 scenarios and two render checks passed')
