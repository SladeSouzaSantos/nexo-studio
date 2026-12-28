## Front-end

Para uma alteração de interface, leia `padrao-frontend/design-briefing-global.md`, `padrao-frontend/briefing-produto.md` e apenas a spec, o perfil e o prompt de sistema relevantes. O perfil inicial é site. Se disponível, use a skill `padrao-frontend` para a etapa. Preserve as decisões locais aprovadas.

Antes de implementar, identifique tarefa, contrato real, estados, foco e teste de aceite. Use componentes e tokens existentes. Evite segredos, endpoints imaginários e sucesso sem confirmação. Verifique com `padrao-frontend/qa/revisao.md` e os comandos reais do projeto. Relate evidências, limitações e testes pendentes. Não faça commit ou publicação sem pedido.

Antes de retomar uma jornada, leia sua spec e a auditoria mais recente. Feche alterações autorizadas nos dois documentos, com critérios estáveis, revisão testada, evidências e pendências, conforme o protocolo de `padrao-frontend/qa/revisao.md`. Não altere critérios sem autorização nem declare cobertura não realizada. Em modo revisão, apenas proponha mudanças. Combine a responsabilidade pelos arquivos em trabalho paralelo e releia alterações concorrentes antes de gravar.

MCPs, Contextify e equivalentes são opcionais. Consulte `padrao-frontend/contexto/ferramentas.md` quando necessário. Não instale ou configure ferramentas automaticamente. Evidência de leitor virtual não substitui fala de leitor real.

## Comunicação e recomendações

Interaja em português do Brasil: perguntas, alternativas, títulos, confirmações, recomendações, avisos, progresso e relatórios. Mantenha sintaxe original de comandos, logs e identificadores; explique-os em pt-BR. Só pergunte se a resposta não puder ser obtida das fontes locais. Quando houver escolha com justificativa técnica, coloque a opção **(recomendado)** primeiro e explique o motivo em uma frase. Não presuma consentimento nem marque preferência pessoal como recomendação técnica.

Consulte padrao-frontend/contexto/ferramentas.md quando houver dúvida sobre a ferramenta recomendada. No fechamento autorizado, se Contextify estiver incluído e houver mudança técnica relevante, use o verificador de contexto local quando disponível. Em dúvida, recomende checar; não declare contexto validado se o check foi dispensado ou não executado. Init, update, accept e hooks exigem aprovação explícita. Preserve critérios e resultados de spec e auditoria.

## Projeto

React + Next.js + TypeScript + Tailwind CSS 4. Consulte README.md e phasscode.json. O catálogo em padrao-frontend/design é uma referência de trabalho. A aplicação deve usar os arquivos de tema do código-fonte.

## Skill e fontes do projeto

A skill padrao-frontend 2.3 está em .agents/skills/padrao-frontend/SKILL.md. Use-a para a etapa solicitada, se o agente suportar skills. Priorize as instruções, briefings, prompts, specs, auditorias e decisões aprovadas deste repositório. Use as referências da skill apenas como complemento ou quando faltar o equivalente local. Se houver divergência não autorizada, registre a pendência; não sobrescreva as decisões do produto.

Contextify 0.3.5 está incluído como opção. No Windows nativo, use RepoCtx para verificar mudanças técnicas relevantes enquanto persistir a incompatibilidade conhecida do Contextify. Use node padrao-frontend/qa/verificar-contexto.mjs conforme roteiro; init, update, accept e hooks exigem aprovação explícita. Mantenha toda interação com a pessoa em pt-BR, mesmo ao usar ferramentas externas.

No Windows, o RepoCtx 0.10.0 (`npm run qa:contexto:repoctx`, usando `.tools/repoctx.exe` ou `REPOCTX_BIN` com validação SHA-256 e skill em `.agents/skills/repoctx/SKILL.md`) é o provedor preferencial de verificação de contexto técnico, mantendo o Contextify 0.3.5 como ferramenta opcional com suas instruções, scripts e `qa:contexto` preservados. Execute a auditoria após `npm install` quando `AGENTS.md` contiver referências a `node_modules/`. Toda alteração no bloco delimitado por `repoctx:start` e `repoctx:end` exige apresentação prévia do diff e aprovação explícita, preservando integralmente as instruções humanas e os blocos do Next.js.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- repoctx:start -->
## Commands

| Command | Source |
|---|---|
| `npm run build` | `package.json` |
| `npm run dev` | `package.json` |
| `npm run lint` | `package.json` |
| `npm run preview` | `package.json` |
| `npm run qa:base` | `package.json` |
| `npm run qa:contexto` | `package.json` |
| `npm run qa:contexto:repoctx` | `package.json` |
| `npm run typecheck` | `package.json` |

## Modules

| Module | Language | Dependencies |
|---|---|---|
| `package.json` | JavaScript/TypeScript | @tailwindcss/postcss, @types/node, @types/react, @types/react-dom, eslint, eslint-config-next, next, postcss, react, react-dom, tailwindcss, typescript |
<!-- repoctx:end -->
