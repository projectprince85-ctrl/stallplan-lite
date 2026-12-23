// Dependency-free logic smoke tests. Run: node test.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const js=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const noop=()=>{}, methods=new Proxy({},{get:()=>noop});
class Element {
 constructor(){this.children=[];this.value='';this.checked=false;this.style={};this.classList={toggle:noop};this.width=0;this.height=0;this.handlers={};}
 append(...a){this.children.push(...a)}replaceChildren(){this.children=[]}getContext(){return methods}getBoundingClientRect(){return {width:390,height:330,left:0,top:0}}
 addEventListener(name,fn){this.handlers[name]=fn}setPointerCapture(){}click(){}remove(){}
}
const els=new Map(), doc={getElementById(id){if(!els.has(id))els.set(id,new Element);return els.get(id)},createElement(){return new Element},createTextNode(a){return a},body:new Element};
const storage=new Map(),ctx={document:doc,window:{devicePixelRatio:1,addEventListener:noop},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},console,confirm:()=>true};
vm.createContext(ctx);vm.runInContext(js,ctx);const run=code=>vm.runInContext(code,ctx);
run("state.width=17;state.depth=9;add(types[0]);");
assert.equal(run('state.items.length'),1);assert.equal(run('state.items[0].w'),1.5);
assert.equal(doc.getElementById('area').textContent,'Booth: 153 m²');
for(const [k,v] of Object.entries({name:'A & B',x:'3',y:'2',w:'2',d:'.7'}))doc.getElementById(k).value=v;
doc.getElementById('apply').onclick();
assert.equal(run('getSelected().x'),3);assert.equal(run('getSelected().w'),2);
doc.getElementById('rotate').onclick();
assert.equal(run('getSelected().w'),.7);assert.equal(run('getSelected().d'),2);
assert.match(run('svg()'),/A &amp; B/);assert.match(run('svg()'),/17 m/);
fs.writeFileSync('/tmp/stallplan-smoke.svg',run('svg()'));
const snapshot=storage.get('stallplan-lite-v1');assert.equal(JSON.parse(snapshot).items[0].name,'A & B');
doc.getElementById('delete').onclick();assert.equal(run('state.items.length'),0);
run('load('+JSON.stringify(JSON.parse(snapshot))+');refresh()');
assert.equal(run('state.items[0].name'),'A & B');
run("selected=state.items[0].id;let a=getSelected();a.x=99;a.y=-2;normalize(a)");
assert.equal(run('getSelected().x'),16.3);assert.equal(run('getSelected().y'),0);
assert.throws(()=>run('load({width:-1,depth:5,items:[]})'),/Invalid/);
console.log('Passed: add, exact edit, rotation, count, area, SVG escaping, JSON persistence, reload, delete, boundaries, validation.');
