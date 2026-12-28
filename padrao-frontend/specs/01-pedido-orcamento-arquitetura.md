# Arquitetura e plano incremental · Jornada F01 (Nexo Studio)

Etapa 11 · Aprovada em 2026-12-28 (execução incremental em andamento; testes de jornada pendentes) · Origem [01-pedido-orcamento.md](01-pedido-orcamento.md), [01-pedido-orcamento-fluxos.md](01-pedido-orcamento-fluxos.md), [01-pedido-orcamento-ux-writing.md](01-pedido-orcamento-ux-writing.md), [01-pedido-orcamento-mensagens.pt-BR.json](01-pedido-orcamento-mensagens.pt-BR.json), [01-pedido-orcamento-copy.md](01-pedido-orcamento-copy.md), [01-pedido-orcamento-direcao-visual.md](01-pedido-orcamento-direcao-visual.md) e [01-pedido-orcamento-design-system.md](01-pedido-orcamento-design-system.md) · Stack verificada `Next.js 16.5.3` + `React 19.3.1` + `TypeScript 5.9.3` + `Tailwind CSS 4.3.5` · Revisão 2026-12-28

> **Linha de base técnica consolidada antes do Incremento 1:** branch `dev` nos commits `b691ae0` (lockfile/`.gitignore`), `baa64b2` (integração inicial RepoCtx `v0.10.0`), `69acd54` (versões e evidências na F01), `ee3c3de` (endurecimento JSON/confinamento/completude do verificador RepoCtx) e `8d07121` (RepoCtx como provedor preferencial no Windows + Skill). Verificações reais confirmadas nessa base: `npm run qa:contexto:repoctx` (`auditoria aprovada`, `score 100/100`, completude `6/6`), `node padrao-frontend/qa/testar-contexto-repoctx.mjs` (`8/8` cenários de regressão aprovados) e `npm run qa:base` (`OK`). *Registro histórico preservado:* Contextify 0.3.5 mantido opcional sem inicialização no Windows nativo devido à limitação upstream de `\` em `ctxlib.py`.
>
> **Status dos testes e auditorias:** **Todos os critérios `T01`–`T15`, `CV01`–`CV05` e `QA A01`–`QA S01` permanecem `não executado`** até a implementação e auditoria real com evidências.

---

## 1. Princípios arquiteturais e fronteiras

1. **Server Components por padrão, ilhas Client mínimas:** `src/app/layout.tsx`, `src/app/page.tsx` e seções puramente editoriais renderizam no servidor (SSR/SSG) para entregar todo o conteúdo essencial no HTML inicial (`Estado E01`, `T01`, `SEO >= 95`, `LCP <= 2,5 s`). Client Components (`'use client'`) ficam restritos a controles interativos (`ThemeToggle`, `MobileMenu`, coordenação `ServicesAndBudgetFlow`, `QuoteWorkbench`).
2. **Separação clara entre UI, regras puras e conteúdo:** regras de validação (`DEC-03`), formatação em texto puro do resumo e máquina de estados/trava única de cópia (`DEC-04`, `Estado E16`) vivem em funções puras TypeScript testáveis sem DOM.
3. **Fonte única de verdade (sem duplicação):**
   - **Tokens Nexo Studio (`DEC-01`):** promovidos para fonte única em `src/styles/nexo-tokens.css` (importado por `src/styles.css` com `@theme inline` e `@custom-variant dark`), preservando `padrao-frontend/design/tokens.css`, `tailwind-v4.css`, `guia.html` e `design-briefing-global.md` intactos.
   - **Mensagens `NEXO_`:** `src/content/nexo-messages.ts` importa diretamente o JSON validado `padrao-frontend/specs/01-pedido-orcamento-mensagens.pt-BR.json` (`resolveJsonModule: true` já ativo em `tsconfig.json`), eliminando divergência entre catálogo e código.
4. **Modelagem explícita de estados (sem combinações impossíveis de booleanos):**
   - `summaryPhase`: `'empty' | 'ready' | 'updated' | 'outdated'`
   - `copyPhase`: `'idle' | 'copying' | 'copied' | 'failed' | 'blocked_pending'`
   - `inFlightCopyRef` (trava exclusiva single-flight liberada apenas em `finally`) + `summaryRevisionRef` (contador monotônico de revisão local).
5. **Privacidade e segurança por construção (`DEC-02`, `RNF04`, `RNF05`):**
   - Nenhum dado do formulário persiste em cookies, `localStorage`, `sessionStorage` ou backend; `localStorage` técnico guarda exclusivamente a escolha manual de tema em `try/catch` (confirmando salvamento apenas quando bem-sucedido).
   - Escape nativo do React (proibido `dangerouslySetInnerHTML`), `autoComplete="off"` no formulário para evitar restauração indesejada após reload (`CO09`) e zero chamadas a endpoints inexistentes.

---

## 2. Estrutura de arquivos proposta (`src/`)

```text
src/
├── app/
│   ├── layout.tsx                       # Server Component: <html lang="pt-BR">, next/font Geist + Geist_Mono, Metadata API (SEO sem domínio inventado), script mínimo pré-pintura de data-theme sem erro de hidratação
│   └── page.tsx                         # Server Component: composição da Jornada F01
├── styles/
│   └── nexo-tokens.css                  # Fonte única de verdade dos tokens Nexo Studio (claro/escuro, reduced-motion, prefers-contrast, forced-colors)
├── styles.css                           # @import "tailwindcss", @import "./styles/nexo-tokens.css", @custom-variant dark, @theme inline, foco visível e scroll-margin-top
├── content/
│   ├── nexo-catalog.ts                  # Dados estáticos tipados: 4 serviços, 4 diferenciais, 4 etapas (01–04), 3 projetos fictícios, 6 FAQs e copy aprovada (Etapa 04)
│   └── nexo-messages.ts                 # Import tipado do JSON NEXO_ aprovado + rótulos, opções e textos auxiliares (Etapa 03)
├── shared/
│   └── ui/
│       ├── SectionHeader.tsx            # Rótulo editorial (sem numeração decorativa), H2 e introdução (max-w 62ch)
│       ├── StatusBanner.tsx             # Banner acessível com filete lateral 4px, ícone decorativo e texto explícito
│       └── ThemeToggle.tsx              # Client Component: nome estável "Tema escuro" + aria-pressed + persistência condicional em localStorage (E03)
└── features/
    └── orcamento/
        ├── domain/
        │   ├── quote-types.ts           # Tipos e uniões discriminadas (sem booleanos conflitantes)
        │   ├── quote-validation.ts      # Regras puras DEC-03 (trim, limites 5–140 e 20–1.000, opções válidas)
        │   ├── quote-summary.ts         # Montagem determinística em texto puro (apenas os 4 campos + nota local)
        │   └── clipboard-lock.ts        # Trava single-flight (copiaEmAndamento) + revisão (resumoVersion) cobrindo E10, E11, E12, E15 e E16
        ├── components/
        │   ├── SiteHeader.tsx           # Skip link, marca, nav desktop, MobileMenu acessível (E02, Escape, CO05) e ThemeToggle
        │   ├── HeroSection.tsx          # Split 7/5 + composição autoral dos 4 serviços reais (DV03, sem dashboards/métricas inventadas)
        │   ├── ServicesAndBudgetFlow.tsx# Ilha cliente coordenando pré-seleção de serviço (E05) e formulário (E06–E16) preservando campos preenchidos
        │   ├── ServiceMatrix.tsx        # Matriz arquitetônica 2×2 (sem numeração artificial) com estado selecionado acessível
        │   ├── ValuePillars.tsx         # Split aberto 4/8 (sem cards) para os 4 diferenciais
        │   ├── MethodologyTrack.tsx     # Trilha sequencial numerada 01–04 horizontal/vertical
        │   ├── PortfolioShowcase.tsx    # Aviso NEXO_PORTFOLIO_FICTICIO + 3 faixas 6/6 (DV01) com selo "Projeto fictício" e mídia 16:10 otimizada
        │   ├── FaqSection.tsx           # Split 4/8 com 6 perguntas acessíveis (divisores 1px, alvo >= 48px)
        │   ├── QuoteWorkbench.tsx       # Bancada 7/5 (sticky condicional >= 1280px e min-height >= 760px — DV02): ErrorSummary GOV.UK, campos, QuoteSummaryPanel, fallback manual e aria-live="polite" única
        │   └── SiteFooter.tsx           # Links reais + nota demonstrativa e de privacidade
        └── __tests__/
            └── quote-domain.test.ts     # Testes unitários puros via node:test nativo (validação, resumo, limpeza, trava concorrente e corrida assíncrona)
```

---

## 3. Configuração de `typecheck` e `ESLint` (`DEC-07`)

Conforme verificado na documentação oficial instalada em `node_modules/next/dist/docs/app/api-reference/config/eslint.md` (`Next.js 16.5.3`):

- **`next lint` foi removido no Next.js 16** em favor da CLI oficial do ESLint com flat config (`eslint.config.mjs`).
- **Scripts propostos em `package.json`:**
  - `"typecheck": "tsc --noEmit"` (usa `typescript@5.9.3` já instalado, zero dependência nova).
  - `"lint": "eslint ."`
  - `"test:unit": "node --test src/features/orcamento/__tests__/*.test.ts"` (quando criado no Incremento 3, usando `node:test` nativo do Node `v24.24.0` sem instalar framework extra).
- **Dependências de desenvolvimento compatíveis para `ESLint` (`DEC-07`):**
  - `eslint@^9` (recomendado pela doc local do Next.js `16.5.3` para evitar avisos de peer dependencies com ESLint 10)
  - `eslint-config-next@16.5.3` (versão exata alinhada ao `next@16.5.3` instalado)
- **Configuração (`eslint.config.mjs`):** `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript` + `globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', '.tools/**', '.agents/**', 'padrao-frontend/**'])`.
- **Sincronização de contexto técnico:** ao incluir novos scripts e `devDependencies` em `package.json`, gerar e apresentar o diff atualizado do bloco `<!-- repoctx:start -->` em `AGENTS.md` para aprovação antes de gravar, confirmando `npm run qa:contexto:repoctx` com completude 100%.

---

## 4. Plano de implementação incremental e rastreabilidade

| Incremento | Escopo entregue | Requisitos, Estados e Critérios alvo | Ferramentas de verificação recomendadas |
| --- | --- | --- | --- |
| **Incremento 1 (recomendado iniciar primeiro)** | Configurar `typecheck` + `ESLint` (`DEC-07`), promover `src/styles/nexo-tokens.css` como fonte única + `src/styles.css` (`@theme inline`), estruturar `layout.tsx` (Geist/Geist Mono + SEO + tema pré-pintura sem hydration mismatch), `SiteHeader` (`E02`, `E03`), `SiteFooter` e esqueleto semântico de `page.tsx`. | `RF01`, `RF02`, `RF11`, `RNF01`–`RNF08`, `DEC-01`, `DEC-02`, `DEC-05`, `DEC-07` · `E01`, `E02`, `E03`, `E14` · `T01`, `T02`, `T03`, `T12` | `npm run typecheck`, `npm run lint`, `npm run build`, `npm run qa:base`, `npm run qa:contexto:repoctx`, **Next DevTools MCP** (sob demanda para hidratação). |
| **Incremento 2** | `src/content/nexo-catalog.ts` + seções editoriais completas: `HeroSection` (composição autoral dos 4 serviços `DV03`), `ServiceMatrix`, `ValuePillars`, `MethodologyTrack` (01–04), `PortfolioShowcase` (3 faixas `6/6` `DV01` com ativos otimizados `16:10` e selo `Projeto fictício`) e `FaqSection` (6 perguntas). | `RF01`, `RF03`–`RF06`, `RNF01`–`RNF03`, `RNF06`–`RNF09`, `DEC-06` · `E01`, `E04`, `E14` · `T01`, `T04`, `T12`, `CV01`, `CV04`, `CV05` | `npm run typecheck`, `npm run lint`, `npm run build`, **Playwright MCP** (viewports `320px`, `768px`, `1024px`, `1279px`, `1280px` e FAQ por teclado). |
| **Incremento 3** | Domínio puro (`quote-validation`, `quote-summary`, `clipboard-lock`) + testes unitários `node:test` + `ServicesAndBudgetFlow` e `QuoteWorkbench` (GOV.UK `ErrorSummary`, campos com aviso contra dados sensíveis, resumo desatualizado com bloqueio `DEC-04`, trava single-flight `copiaEmAndamento`, preservação de foco, fallback manual desktop/mobile, `Limpar formulário` `E15`, `aria-live="polite"` única). | `RF03`, `RF07`–`RF12`, `RNF01`, `RNF04`, `RNF05` · `DEC-03`, `DEC-04` · `E05`–`E16` · `T05`–`T11`, `T14`, `T15` | `node --test`, `npm run typecheck`, `npm run lint`, `npm run build`, **Playwright MCP** (erros, limpeza, falha e corrida assíncrona da Clipboard API, reload sem persistência). |
| **Incremento 4 (Auditoria — Etapa 12)** | Verificação integrada da Jornada F01 no build de produção, preenchimento da auditoria detalhada a partir de `padrao-frontend/qa/modelo-auditoria.md` e fechamento coerente `spec ↔ auditoria` via `verificar-jornada.mjs`. | Todos `T01`–`T15`, `CV01`–`CV05` e `QA A01`–`QA S01` | **Playwright MCP** (teclado/foco/zoom/reduced-motion), **Chrome DevTools MCP** (console + mediana de 3 execuções Lighthouse mobile), **NVDA Auditor MCP** (fala e foco reais em `QA A02`), **Next DevTools MCP** (se necessário). |

---

## 5. Decisões pontuais antes de iniciar o Incremento 1

1. **Ativos visuais do Portfólio demonstrativo (para o Incremento 2, respeitando `DEC-06`):**
   - **(recomendado)** Criar composições/mockups autorais em alta resolução (combinando ilustrações/mockups próprios da Nexo Studio no estilo Linear, 100% livres de terceiros e com suporte a claro/escuro) ou incorporar fotografias licenciadas que você fornecer previamente, sempre com `aspect-ratio: 16/10` reservado via `next/image`.
2. **Início do Incremento 1:**
   - **(recomendado)** Aprovar esta arquitetura e autorizar a execução do **Incremento 1** (instalação de `eslint@^9` + `eslint-config-next@16.5.3`, criação de `eslint.config.mjs`, scripts `typecheck` e `lint`, fonte única `src/styles/nexo-tokens.css` e shell acessível `layout.tsx` + `SiteHeader` + `SiteFooter`).

## 6. Consolidação do Incremento 1

- O shell usa `next/font/google` com Geist e Geist Mono. O download de CSS e fontes depende de acesso ao Google Fonts durante o build ou de cache disponível. O build passou no ambiente Windows verificado. Os navegadores recebem os arquivos do próprio Next.js. Uma compilação limpa sem acesso à rede segue sem verificação.
- O lint foi executado com ESLint `9.39.5` e `eslint-config-next` fixado em `16.5.3`, na mesma versão do Next.js instalado. A verificação cobre essa combinação. Uma troca de versão principal exige validar as dependências pares e o flat config.
- A regra de escape do React se aplica ao conteúdo da interface. A exceção controlada em `src/app/layout.tsx` usa `dangerouslySetInnerHTML` apenas com o script constante de tema, executado antes da primeira pintura e sem interpolação de dados externos ou de usuário. O script aceita somente `light` e `dark` da preferência local, com recuperação para a preferência do sistema e depois para o tema claro. Revisar a exceção se a origem do script ou a política de execução mudar.
- A [prévia visual](../design/previa-nexo-studio.html) foi regenerada a partir de `src/styles/nexo-tokens.css`. O recálculo de luminância conferiu 74 pares, incluindo os 33 pares explicitados no Design System, com os valores hexadecimais correspondentes. Os mínimos observados foram 5,91:1 para texto com limiar de 4,5:1 e 3,86:1 para bordas, foco e demais pares com limiar de 3:1. A verificação é de cores opacas dos tokens.
- `typecheck`, `lint`, `build` e `qa:base` passaram. O RepoCtx `v0.10.0` passou com pontuação 100/100, completude 8/8 e integridade SHA-256 verificada. Sua suíte de regressão passou 8/8. A limitação do gerador com marcadores citados em prosa está registrada na [origem da integração](../../.agents/skills/repoctx/ORIGEM.md). Os scripts e hashes do Contextify foram preservados.

## 7. Entrega institucional do Incremento 2

A página inicial da revisão `4e6a80e` compõe Hero, matriz de serviços, diferenciais, trilha de metodologia, portfólio fictício e FAQ em Server Components. Os Client Components do shell cuidam do menu e da preferência de tema. O FAQ usa um disclosure nativo com `details` e `summary`. O catálogo está em `src/content/nexo-catalog.ts`, o aviso fictício continua no catálogo JSON e as composições do portfólio em WebP são servidas pelo `next/image`. A validação e as ações do orçamento pertencem ao Incremento 3. Consulte a [auditoria institucional](../qa/f01-incremento-2.md) para resultados e evidências.

## 8. Montador de pedido do Incremento 3

- `quote-validation.ts`, `quote-summary.ts` e `quote-flow.ts` concentram validação dos quatro campos, geração de texto e transições de revisão. `clipboard-lock.ts` recebe o adaptador de escrita, mantém a exclusividade até `finally` e só efetiva o resultado se a revisão ainda for vigente. Os 12 testes usam o runner nativo do Node com Promises controladas.
- `ServicesAndBudgetFlow` coordena a pré-seleção e a bancada no cliente. A página mantém as seções institucionais como filhos renderizados no servidor. `QuoteWorkbench` apresenta campos e sumário de erros, e `QuoteSummaryPanel` apresenta os estados da cópia e a alternativa manual. Um status dedicado informa os resultados. Os valores do formulário vivem em memória e a preferência de tema segue o contrato `DEC-02`.
- A bancada usa os tokens existentes e muda a posição do painel conforme viewport e altura real do conteúdo. O cabeçalho também volta ao fluxo quando o conteúdo ampliado excede a folga de rolagem. Resultados, erros corrigidos e limitações da revisão `ecf064a` estão na [auditoria do Incremento 3](../qa/f01-incremento-3.md).
