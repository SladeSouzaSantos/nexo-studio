import { existsSync, readFileSync, realpathSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

// Integração somente leitura com a versão fixada do Contextify. Não inicializa,
// não corrige contexto, não instala nada e não declara aprovação funcional.
const root = realpathSync(fileURLToPath(new URL('../../', import.meta.url)));
const skill = join(root,'.agents','skills','contextify');
const stampFile = join(root,'.contextify','stamp.json');
const flags = process.argv.slice(2);
const strict = flags.includes('--estrito');
const force = flags.includes('--forcar') || strict;
const expected = {"ctx_check.py": "075d3a0aa69899f4ea88caccc0502204576944ec6514edb695298d65b6726095", "ctxlib.py": "3e953cf01c89525055f7773792d36c4461cdc55780b75a21df2590bc9ba6c5e9"};
const env = {...process.env,GIT_OPTIONAL_LOCKS:'0',PYTHONDONTWRITEBYTECODE:'1'};
function run(bin,args,timeout=20000){
 return spawnSync(bin,args,{cwd:root,env,encoding:'utf8',timeout,maxBuffer:4*1024*1024,windowsHide:true});
}
function out(status,reason,code=0){
 console.log('Contexto técnico: '+status+' · '+reason);
 process.exitCode=code;
}
function git(args){return run('git',['-C',root,...args]);}
function relevant(file,status){
 const p=file.replaceAll('\\','/'), name=p.split('/').at(-1);
 if(p.startsWith('.contextify/')||p.startsWith('.agents/skills/contextify/'))return false;
 if(/[ADRC?]/.test(status))return true; // alterações de caminho podem invalidar referências
 return /^(AGENTS(?:\.override)?\.md|CLAUDE\.md|GEMINI\.md|package\.json|package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?|pubspec\.yaml|pubspec\.lock|pom\.xml|build\.gradle(?:\.kts)?|Makefile|justfile|Dockerfile(?:\..*)?|docker-compose\..*|compose\..*|\.gitignore|\.env\.example|phasscode\.json|angular\.json|tsconfig(?:\..*)?\.json|.*\.config\..*|.*\.lock|pyproject\.toml|requirements(?:[-.].*)?\.txt|go\.mod|Cargo\.toml)$/i.test(name)||
  /^(\.github\/workflows\/|\.gitlab-ci\.yml|scripts\/|infra\/|infrastructure\/|docs\/context\/|\.agents\/skills\/padrao-frontend\/)/i.test(p);
}
function changed(stamp){
 const status=git(['status','--porcelain=v1','-z','--untracked-files=all','--no-renames']);
 if(status.status!==0)return {unknown:true,files:[]};
 const pairs=status.stdout.split('\0').filter(Boolean).map(entry=>[entry.slice(0,2),entry.slice(3)]);
 const commit=stamp?.commit;
 if(typeof commit!=='string'||!/^[0-9a-f]{7,64}$/i.test(commit))return {unknown:true,files:[]};
 const diff=git(['diff','--name-status','-z','--no-renames',commit,'HEAD','--']);
 if(diff.status!==0)return {unknown:true,files:[]};
 const parts=diff.stdout.split('\0').filter(Boolean);
 if(parts.length%2)return {unknown:true,files:[]};
 for(let i=0;i<parts.length;i+=2)pairs.push([parts[i],parts[i+1]]);
 return {unknown:false,files:[...new Set(pairs.filter(([s,p])=>relevant(p,s)).map(([,p])=>p))]};
}
function python(){
 for(const [bin,args] of [['python3',[]],['python',[]],['py',['-3']]]){
  const r=run(bin,[...args,'--version'],5000);
  const m=/Python\s+(\d+)\.(\d+)/.exec((r.stdout||'')+(r.stderr||''));
  if(r.status===0&&m&&(Number(m[1])>3||(Number(m[1])===3&&Number(m[2])>=11)))return {bin,args};
 }
}
function main(){
 if(flags.some(x=>!['--forcar','--estrito','--ajuda','--help'].includes(x)))throw Error('Opção inválida. Use --forcar, --estrito ou --ajuda.');
 if(flags.includes('--ajuda')||flags.includes('--help')){
  console.log('Verificador somente leitura do contexto técnico.\nPadrão: detectar mudanças relevantes. --forcar: checar independentemente da heurística. --estrito: forçar e sinalizar pendências com código 1.');return;
 }
 if(!existsSync(skill)){out('dispensado','Contextify local não incluído. Confira as referências manualmente quando necessário.');return;}
 for(const [name,hash] of Object.entries(expected)){
  const path=join(skill,'scripts',name);
  if(!existsSync(path)||!lstatSync(path).isFile()||realpathSync(path)!==resolve(path)||
     createHash('sha256').update(readFileSync(path)).digest('hex')!==hash) throw Error('Script Contextify não corresponde à versão revisada: '+name+'. Revise manualmente antes de executar.');
 }
 const gitRoot=git(['rev-parse','--show-toplevel']);
 if(gitRoot.status!==0||!gitRoot.stdout.trim()||realpathSync(gitRoot.stdout.trim())!==root){
  out('não executado','Inicialize ou confirme a raiz Git do próprio projeto. Não usar um repositório pai.',strict?1:0);return;
 }
 if(!existsSync(stampFile)){
  out('pendente','Contextify init (recomendado) após revisar o projeto e aprovar o diff. Nenhum arquivo foi modificado.',strict?1:0);return;
 }
 const stamp=JSON.parse(readFileSync(stampFile,'utf8'));
 const detect=changed(stamp);
 if(!force&&!detect.unknown&&!detect.files.length){
  out('dispensado','Nenhuma mudança relevante encontrada pela heurística; não equivale a check aprovado. Use --forcar se houver dúvida.');return;
 }
 const py=python();
 if(!py){out('não executado','Python 3.11+ não encontrado. Use equivalente manual; não instalar automaticamente.',strict?1:0);return;}
 console.log('Contextify check (recomendado): '+(force?'verificação solicitada':detect.unknown?'baseline incerto; verificação conservadora':detect.files.length+' caminho(s) técnico(s) afetado(s).'));
 const script=join(skill,'scripts','ctx_check.py');
 // O launcher upstream chama esse script. A chamada direta também funciona sem Bash.
 const result=run(py.bin,[...py.args,'-B',script,'--root',root,'--json','--strict'],60000);
 if(result.error)throw Error('Falha ao executar o check: '+result.error.message);
 if(result.stderr?.trim())console.error('Saída técnica (original): '+result.stderr.trim());
 const body=result.stdout?.trim()||'';
 if(result.status===0&&!body&&!result.stderr?.trim()){
  out('sem divergências sinalizadas','Check executado na revisão atual. Não valida código, spec ou auditoria.');return;
 }
 let report;
 try{report=JSON.parse(body);}catch{}
 if(report?.status==='drift'&&result.status===0){
  // Exit 0 da ferramenta não prova ausência de drift.
  console.log('Evidência técnica (JSON original): '+body);
  out('divergência encontrada','Revise a evidência. Update é recomendado se houver regra desatualizada; accept só quando o texto continua correto. Nenhuma escrita realizada.',strict?1:0);return;
 }
 if(report?.status==='nostamp'||result.status===3){
  out('pendente','Contextify init (recomendado) após aprovação explícita.',strict?1:0);return;
 }
 if(body)console.log('Saída técnica (original): '+body);
 throw Error('Check inconclusivo ou erro (código '+result.status+').');
}
try{main()}catch(e){out('erro',e.message,1)}
