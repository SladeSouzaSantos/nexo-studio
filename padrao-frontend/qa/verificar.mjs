// Validação parcial de formato, documentação e pares opacos da paleta inicial.
import {readFileSync, readdirSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const base = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(resolve(base,p),'utf8');
const sys = readdirSync(resolve(base,'prompts/system')).filter(p => /^\d\d-.*\.md$/.test(p) && !p.startsWith('00-'));
assert(sys.length >= 13, 'Faltam etapas');
for (const p of sys) for (const folder of ['system','user']) assert(read('prompts/'+folder+'/'+p).trim(),p);
const data = JSON.parse(read(process.argv[2] || 'exemplos/mensagens.pt-BR.json'));
assert(data && typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length,'Catálogo vazio ou inválido');
for (const [k,v] of Object.entries(data)){
  assert(/^[A-Z][A-Z0-9]*(_[A-Z0-9]+)+$/.test(k), k);
  assert.deepEqual(Object.keys(v).sort(),['action_label','message','title'],k);
  for (const key of Object.keys(v)) assert.equal(typeof v[key],'string',k);
  assert(v.title.trim() && [...v.title].length<=40 && v.message.trim() && [...v.message].length<=140,k);
}
const css=read('design/tokens.css'), doc=read('design-briefing-global.md');
const records=[...doc.matchAll(/^\| ([a-z-]+) \| (#[A-Fa-f0-9]{6}) \| (#[A-Fa-f0-9]{6}) \|/gm)];
assert.equal(records.length,14,'Conferir tabela de cores do briefing');
function luminance(hex){
  const [r,g,b]=hex.slice(1).match(/../g).map(h=>parseInt(h,16)/255)
    .map(c=>c<=0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b;
}
let count=0;
for (const [index,selector] of [':root','html[data-theme="dark"]'].entries()){
  assert(css.includes(selector+' {'),selector);
  const block=css.split(selector+' {')[1].split('}')[0];
  const colors={};
  for (const [,name,light,dark] of records){
    const found=[...block.matchAll(new RegExp('--ds-'+name+':\\s*(#[a-fA-F0-9]{6});','g'))];
    assert.equal(found.length,1,selector+' '+name);
    colors[name]=found[0][1].toUpperCase();
    assert.equal(colors[name],(index?dark:light).toUpperCase(),'Divergência no briefing para '+name);
  }
  function check(a,b,min){
    const l=luminance(colors[a]),r=luminance(colors[b]);
    const ratio=(Math.max(l,r)+.05)/(Math.min(l,r)+.05);
    assert(ratio>=min,selector+' '+a+' / '+b+' = '+ratio.toFixed(3)+' < '+min);
    count++;
  }
  for (const bg of ['surface','background']) {
    for (const fg of ['foreground','muted','info','warning','success','error']) check(fg,bg,4.5);
    for (const fg of ['control-border','focus-ring']) check(fg,bg,3);
  }
  for (const bg of ['primary','primary-hover']) check('primary-foreground',bg,4.5);
}
console.log('OK · '+sys.length+' pares de prompts · '+Object.keys(data).length+' mensagens · '+count+' pares de contraste. Revisão manual pendente para o produto.');
