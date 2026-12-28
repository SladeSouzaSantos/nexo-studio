import {readFileSync, writeFileSync} from 'node:fs';
const path = name => new URL('../design/'+name,import.meta.url);
const guia=readFileSync(path('guia.html'),'utf8');
const css=readFileSync(path('tokens.css'),'utf8');
const start=guia.indexOf('<style>')+7, end=guia.indexOf('*{box-sizing');
if(start<7 || end<=start || /<\/style/i.test(css)) throw new Error('Confira os delimitadores de estilos do guia e o conteúdo do CSS.');
const nome='previa-'+new Date().toISOString().replace(/[:.]/g,'-')+'.html';
writeFileSync(path(nome),guia.slice(0,start)+'\n'+css+'\n'+guia.slice(end),{flag:'wx'});
console.log('Prévia criada em design/'+nome);
