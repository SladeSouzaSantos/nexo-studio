# Nexo Studio

Site demonstrativo de design e desenvolvimento web, com quatro serviços, três projetos fictícios, seis perguntas frequentes e um montador de pedido de orçamento. A página gera e copia o resumo localmente, com seleção manual do texto quando a cópia automática falha. Construído com React, Next.js, TypeScript e Tailwind CSS 4.

## Iniciar

Use Node 24 LTS e npm. Execute na raiz do projeto.

~~~powershell
npm install
npm run dev
~~~

Para conferir o build de produção localmente, execute `npm run build` e em seguida `npm run preview`. A compilação pode precisar baixar Geist e Geist Mono do Google Fonts. O Next.js serve as fontes compiladas junto da aplicação.

## Estrutura

- `src/app/page.tsx` compõe as seções da página inicial. `src/features/orcamento/` contém os componentes, as regras de validação, a geração de resumo, a trava de cópia e os testes unitários.
- `src/content/` concentra o catálogo institucional tipado e o adaptador do JSON de mensagens da jornada F01.
- `src/styles/nexo-tokens.css` concentra os tokens da Nexo Studio. `src/styles/institucional.css` e `src/styles/orcamento.css` definem a composição das seções e da bancada do orçamento.
- `phasscode.json` registra as opções do gerador de projetos. A [F01](padrao-frontend/specs/01-pedido-orcamento.md) e a [arquitetura](padrao-frontend/specs/01-pedido-orcamento-arquitetura.md) registram os incrementos.

## Revisar

- Leia o [padrão](padrao-frontend/README.md) e use o [roteiro de QA](padrao-frontend/qa/revisao.md).
- Execute `npm run build`, `npm run typecheck`, `npm run lint` e `npm run qa:base`.
- Execute `node --test src/features/orcamento/__tests__/quote-domain.test.ts` para verificar o domínio e as condições assíncronas da cópia.
- Consulte a [auditoria do Incremento 3](padrao-frontend/qa/f01-incremento-3.md) para reproduzir a jornada e conferir evidências e pendências da F01.

## Skill de front-end

O projeto inclui a skill [padrao-frontend 2.3](.agents/skills/padrao-frontend/SKILL.md), fixada como cópia local para agentes compatíveis. Mantenha a pasta versionada; use as fontes locais do produto como prioridade. Não é necessário instalar essa skill globalmente. A opção skill em phasscode.json registra a escolha para novas gerações; editar esse campo não instala nem remove arquivos de um projeto existente. MCPs e Contextify continuam opcionais.

## Contexto técnico

No Windows, use `npm run qa:contexto:repoctx` após instalar as dependências. O verificador somente leitura usa o RepoCtx `0.10.0` local, com validação SHA-256. O Contextify `0.3.5` continua disponível como opção. A incompatibilidade conhecida com caminhos no Windows nativo afeta sua inicialização. Consulte as [ferramentas de contexto](padrao-frontend/contexto/ferramentas.md) e as condições de aprovação em `AGENTS.md`.
