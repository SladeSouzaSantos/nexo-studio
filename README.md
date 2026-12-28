# Meu Projeto

Site · React + Next.js + TypeScript + Tailwind CSS 4

## Iniciar

Use Node 24 LTS atualizado e npm. Em outro terminal execute npm run build para conferir a compilação. A página inicial é uma demonstração local, sem serviço externo.

Execute na pasta que contém este README.

~~~powershell
npm install
npm run dev
~~~

## Primeiro ajuste

Comece em `src/app/page.tsx`. Edite o [briefing do produto](padrao-frontend/briefing-produto.md), escolha a primeira tarefa e preencha a [especificação](padrao-frontend/specs/modelo.md). As escolhas iniciais estão em `phasscode.json`. Esse arquivo serve para gerar outro projeto e não altera a aplicação atual.

## Revisar

- Leia o [padrão](padrao-frontend/README.md) e use o [roteiro de QA](padrao-frontend/qa/revisao.md).
- Com Node, execute `node padrao-frontend/qa/verificar.mjs`. Este teste cobre a base documental. Valide também as cores e o comportamento finais da aplicação.
- Ao fechar a jornada, sincronize spec e auditoria conforme o roteiro de QA. Use o [modelo de auditoria](padrao-frontend/qa/modelo-auditoria.md) e, com Node, `node padrao-frontend/qa/verificar-jornada.mjs <spec.md> <auditoria.md>` (substitua pelos caminhos reais). MCPs e Contextify são [opcionais](padrao-frontend/contexto/ferramentas.md).
- Confira a tela em largura estreita, texto ampliado, teclado e leitor de tela. Teste a abertura e o fechamento dos detalhes ou a ação equivalente no app.
- Verifique as versões instaladas, salve o lockfile após a primeira instalação e revise atualizações antes de publicar.

## Skill de front-end

O projeto inclui a skill [padrao-frontend 2.3](.agents/skills/padrao-frontend/SKILL.md), fixada como cópia local para agentes compatíveis. Mantenha a pasta versionada; use as fontes locais do produto como prioridade. Não é necessário instalar essa skill globalmente. A opção skill em phasscode.json registra a escolha para novas gerações; editar esse campo não instala nem remove arquivos de um projeto existente. MCPs e Contextify continuam opcionais.

## Contexto técnico

Contextify 0.3.5 está incluído em .agents/skills/contextify/ (adaptação pt-BR). Recomenda-se em projetos multiagente ou quando mudarem scripts, dependências, módulos ou infraestrutura. Nenhuma inicialização é automática. Execute node padrao-frontend/qa/verificar-contexto.mjs quando pertinente. O comando só verifica contexto; não altera o AGENTS, não instala hooks e não substitui o QA de jornada. Flags --forcar e --estrito são disponíveis conforme o guia.
