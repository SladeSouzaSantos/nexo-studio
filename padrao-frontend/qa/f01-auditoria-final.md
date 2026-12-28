# Auditoria da jornada F01 · Auditoria final (Etapas 10 e 12)

Spec: [Especificação F01](../specs/01-pedido-orcamento.md)
Ambiente: Build local de produção (`next build` + `npm run preview -- --hostname 127.0.0.1 --port 3404`), Windows 11 AMD64, Node.js `v24.24.0`, npm `11.21.3`, Next.js `16.5.3`, React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5`, Google Chrome `159.0.8154.113` (HeadlessChrome `159.0.0.0` via Playwright MCP e Chrome DevTools MCP; janela isolada para NVDA real e zoom nativo), Lighthouse `13.8.0` (via Chrome DevTools MCP), NVDA real via `@guidepup` (`%LOCALAPPDATA%\guidepup\nvda` + `nvda-auditor` MCP).
Responsável e data: Antigravity (continuidade pós-Incremento 3 do Codex e revisão complementar) · 2026-12-28
Escopo e revisão: Revisão atual **`8c64428`** (`fix(motion): ajusta duracao do realce de selecao para 180ms`) na branch `dev`, consolidando a auditoria da revisão **`8e9a3ea`** (`feat(motion): refina microinteracoes e movimento reduzido`) e os testes complementares de NVDA real (`E02`, `E05`, `E10`, `E12`, `E16`), zoom nativo real (`200%` e `400%`) e inspeção de contraste interno dos mockups.

### Correspondência verificada entre revisões pré-rebase e publicadas

A reorganização para alinhar `dev` ao e-mail `noreply` publicado em `origin/dev` alterou apenas metadados de autoria, preservando integralmente o conteúdo funcional (comprovado por *tree hash* criptograficamente idêntico via `git show --no-patch --format="%h | tree=%T"`):

| Etapa / Entrega | Revisão pré-rebase | Revisão publicada em `dev` | Tree hash idêntico |
| --- | --- | --- | --- |
| Incremento 2 (institucional) | `4e6a80e` | `3d782ee` | `167b9beb7e6b6772f558e4c0b2629ba927bad2ca` |
| Incremento 3 (orçamento e cópia) | `ecf064a` | `457d92d` | `1fea66b399ee7ff1891e3db0607361804982d2b6` |
| Etapa 10 (motion e microinterações) | `c319f04` | `8e9a3ea` | `23d218dd1b4257a84e7a8245827440d12e679323` |
| Ajuste complementar de duração (`180ms`) | — | `8c64428` | Revisão atual em `dev` |

Históricos anteriores preservados em [auditoria do Incremento 2](f01-incremento-2.md) (`4e6a80e`) e [auditoria do Incremento 3](f01-incremento-3.md) (`ecf064a`).

## Resultados consolidados

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| T01 | passou | `8c64428` | [T01](#t01) | — |
| T02 | passou | `8c64428` | [T02](#t02) | — |
| T03 | passou | `8c64428` | [T03](#t03) | — |
| T04 | passou | `8c64428` | [T04](#t04) | — |
| T05 | passou | `8c64428` | [T05](#t05) | — |
| T06 | passou | `8c64428` | [T06](#t06) | — |
| T07 | passou | `8c64428` | [T07](#t07) | — |
| T08 | passou | `8c64428` | [T08](#t08) | — |
| T09 | passou | `8c64428` | [T09](#t09) | — |
| T10 | passou | `8c64428` | [T10](#t10) | — |
| T11 | passou | `8c64428` | [T11](#t11) | — |
| T12 | passou | `8c64428` | [T12](#t12) | — |
| T13 | parcial | `8c64428` | [T13](#t13) | Obter pontuação de Performance e TBT no Lighthouse completo (3 execuções móveis). |
| T14 | passou | `8c64428` | [T14](#t14) | — |
| T15 | passou | `8c64428` | [T15](#t15) | — |
| A01 | passou | `8c64428` | [A01](#a01) | — |
| A02 | passou | `8c64428` | [A02](#a02) | — |
| A03 | parcial | `8c64428` | [A03](#a03) | Validar no modo Alto Contraste real do sistema operacional Windows. |
| A04 | passou | `8c64428` | [A04](#a04) | — |
| A05 | passou | `8c64428` | [A05](#a05) | — |
| A06 | passou | `8c64428` | [A06](#a06) | — |
| C01 | passou | `8c64428` | [C01](#c01) | — |
| D01 | parcial | `8c64428` | [D01](#d01) | Medir Performance e TBT no Lighthouse completo; INP de campo apenas com dados reais. |
| E01 | passou | `8c64428` | [E01](#e01) | — |
| F01 | passou | `8c64428` | [F01](#f01) | — |
| S01 | passou | `8c64428` | [S01](#s01) | — |

## Resultados visuais complementares

*(Critérios visuais avaliados separadamente por não serem cobertos pela regex de prefixo único de `verificar-jornada.mjs`.)*

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| CV01 | passou | `8c64428` | [CV01](#cv01) | — |
| CV02 | passou | `8c64428` | [CV02](#cv02) | — |
| CV03 | parcial | `8c64428` | [CV03](#cv03) | Confirmar a apresentação no modo Alto Contraste real do sistema operacional Windows. |
| CV04 | passou | `8c64428` | [CV04](#cv04) | — |
| CV05 | passou | `8c64428` | [CV05](#cv05) | — |

## Inventário da Etapa 10 · Motion e microinterações (`8e9a3ea` + `8c64428`)

Todos os ajustes utilizam exclusivamente CSS nativo e os tokens aprovados em `src/styles/nexo-tokens.css` (`--ds-duration-fast: 120ms`, `--ds-duration-normal: 180ms`, `--ds-ease: cubic-bezier(0.2, 0, 0, 1)`, `--nexo-scroll-behavior: smooth`), mantendo todas as durações dentro do intervalo aprovado de **120–200 ms**, sem bibliotecas adicionais, sem ocultar conteúdo inicial e sem timers em React.

| Interação | Finalidade | Gatilho | Estado inicial → final | Duração e curva | Interrupção | Alternativa em `prefers-reduced-motion: reduce` |
| --- | --- | --- | --- | --- | --- | --- |
| Botões, links e marca no cabeçalho | Feedback tátil sutil de hover/ativo/desabilitado acessível | Hover, foco, clique, `aria-disabled` | Cor de fundo, borda e texto padrão → estado interativo | `120ms` · `cubic-bezier(0.2, 0, 0, 1)` | Reverte imediatamente ao sair ou mudar estado | Troca imediata (`0ms`), feedback visual mantido |
| Seleção de solução na matriz (`ServiceMatrix`) | Confirmar visualmente o item ativo sem mover layout | Clique/teclado em `Selecionar solução` | Sem filete → `inset 3px 0` azul-violeta (`box-shadow`) | `180ms` · `cubic-bezier(0.2, 0, 0, 1)` | Troca imediata para outro item selecionado | Indicação estática imediata (`0ms`) |
| Realce do campo `Tipo de serviço` após pré-seleção | Indicar onde o valor foi preenchido ao saltar para `#orcamento` | Seleção via `ServiceMatrix` (`data-highlighted="true"`) | Destaque sutil de borda/fundo marca → borda padrão (`nexo-field-highlight`) | `180ms` (`var(--ds-duration-normal)`, ajustado em `8c64428`) · `cubic-bezier(0.2, 0, 0, 1)` | Limpo em `onAnimationEnd`, edição manual ou limpeza do formulário | `animation: none`; valor preenchido e anúncio `aria-live` preservados |
| Menu mobile (`MobileMenu`) | Continuidade visual na abertura sem atrasar foco | Clique/teclado em `Menu` (`hidden` removido) | `opacity: 0; translateY(-4px)` → `opacity: 1; translateY(0)` (`nexo-reveal`) | `180ms` · `cubic-bezier(0.2, 0, 0, 1)` | `Escape`, seleção ou resize ocultam instantaneamente e devolvem foco | `animation: none`; abre/fecha instantaneamente |
| FAQ (`FaqSection`) | Tornar perceptível a mudança `+` → `−` e a abertura da resposta | Clique/`Enter`/`Espaço` em `<summary>` | Barra vertical `scaleY(1); opacity: 1` → `scaleY(0); opacity: 0`; resposta `nexo-reveal` | `120ms` (ícone) e `180ms` (texto) · `cubic-bezier(0.2, 0, 0, 1)` | Reverte instantaneamente ao recolher | `0ms` e `animation: none`; estado nativo `<details>` preservado |
| Alternância de tema (`ThemeToggle`) | Reforçar mudança de polaridade sem piscar a página inteira | Clique/teclado em `Tema escuro` (`aria-pressed`) | Ícone `0deg` → `180deg` (sem transição global na página) | `180ms` · `cubic-bezier(0.2, 0, 0, 1)` | Inverte suavemente a cada acionamento | `0ms`; troca imediata das superfícies e `aria-pressed` |
| Campos, erros e banners de status | Suavizar transição entre erro inline/corrigido e surgimento de avisos | Validação, correção inline, cópia, falha e bloqueio | `border-color`/`box-shadow` nos campos; `opacity: 0 → 1` em `.nexo-status` (`nexo-fade`) | `120ms` · `cubic-bezier(0.2, 0, 0, 1)` | Sem deslocar controles sob o cursor nem atrasar foco | `0ms` e `animation: none`; alertas e foco imediatos |
| Resumo desatualizado (`data-outdated="true"`) | Diferenciar visualmente texto anterior sem reduzir contraste | Edição de campo após geração do resumo | `border: 1px solid transparent` → `1px dashed var(--ds-warning)` (CLS `0.00`) | `120ms` · `cubic-bezier(0.2, 0, 0, 1)` | Volta a `transparent` ao atualizar ou limpar | Troca imediata (`0ms`); em `forced-colors`, mantém borda tracejada |
| Navegação por âncoras e saltos programáticos | Continuidade na rolagem sem disputar com foco programático | Cliques em âncoras vs. saltos de foco (`#orcamento`, sumário, `#titulo-resumo`) | CSS `scroll-behavior: var(--nexo-scroll-behavior)`; saltos de foco usam `behavior: 'instant'` | Nativo do navegador / imediato | Foco programático nunca espera rolagem | `--nexo-scroll-behavior: auto` |
| Limpeza do formulário | Resposta imediata sem atraso decorativo | Clique/teclado em `Limpar formulário` | Campos, erros e resumo limpos imediatamente; foco em `#tipoServico` | Imediato (`0ms`) | Não há animação bloqueante | Comportamento idêntico |

## Evidências por critério

### T01

- Cenário, passos, dados de teste, ferramenta e ambiente: Carregamento inicial de `http://127.0.0.1:3404/` em produção (`8e9a3ea` / rebuild verificado em `8c64428`) via Playwright MCP (`1280×900`) e `next build`.
- Esperado: Conteúdo institucional completo, 4 serviços, metodologia, 3 projetos fictícios, 6 perguntas no FAQ, formulário e skip link no HTML inicial com hierarquia semântica e âncoras válidas.
- Observado: Rota `/` pré-renderizada como página estática (`○ /`). `lang="pt-BR"`, `h1` visível com `opacity: 1`, 19 links com 100% dos destinos válidos no DOM, 4 serviços, 3 selos `"Projeto fictício"`, 6 `<details>` no FAQ, 3 imagens WebP decodificadas (`544×340`) com `alt`, zero erros de console.
- Evidência concreta e localização: [layout.tsx](../../src/app/layout.tsx), [page.tsx](../../src/app/page.tsx), capturas [desktop-claro.png](evidencias/f01-auditoria-final/desktop-claro.png) e [mobile-claro.png](evidencias/f01-auditoria-final/mobile-claro.png).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T02

- Cenário, passos, dados de teste, ferramenta e ambiente: Navegação por teclado (`Tab`, `Enter`, `Escape`) em `1280×900` e `390×844` via Playwright MCP + verificação de marcos, skip link e **menu mobile (`E02`) em janela real `420×844` no NVDA real** (Chrome `159`, revisão `8c64428`).
- Esperado: Skip link alcançável no primeiro `Tab`, menu mobile alternando `aria-expanded`, devolvendo foco ao gatilho no `Escape` e fechando sem prender foco ao redimensionar para desktop (`CO05`).
- Observado: Primeiro `Tab` revelou `"Pular para o conteúdo principal"` (`rectTop: 16`) e `Enter` focou `#conteudo-principal`. No NVDA real: `"Pular para o conteúdo principal, mesma página, link"`, `"bâner marco, Nexo Studio, mesma página, link"`, `"Navegação principal, navegação marco, Soluções, mesma página, link"`. Em janela real `420×844` no NVDA real (`E02`): `"Abrir menu de navegação, botão, recolhido"` → `Enter` → `"Fechar menu de navegação, expandido"` → `Escape` → `"Abrir menu de navegação, botão, recolhido"`. Redimensionamento de `390px` para `1280px` no Playwright fechou o painel e moveu foco para `#navegacao-desktop`.
- Evidência concreta e localização: [SiteHeader.tsx](../../src/features/orcamento/components/SiteHeader.tsx), [MobileMenu.tsx](../../src/features/orcamento/components/MobileMenu.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T03

- Cenário, passos, dados de teste, ferramenta e ambiente: Alternância de tema, reload e simulação de falha em `Storage.prototype.setItem` via Playwright MCP + fala real no NVDA.
- Esperado: Atualização imediata de `html[data-theme]`, persistência exclusiva de `nexo-theme` quando escrita bem-sucedida, degradação com mensagem de sessão quando `localStorage` falha, nome estável + `aria-pressed` e zero erro de hidratação.
- Observado: Clique alternou para `dark`, salvou `nexo-theme=dark` e sobreviveu ao reload sem erros de console/hidratação. Com `setItem` lançando `QuotaExceededError`, aplicou o tema e anunciou `"Tema escuro ativado. Tema escuro aplicado apenas nesta visita. Não foi possível salvar a preferência neste navegador."`. No NVDA real: `"bâner marco, Tema escuro, botão de alternância, pressionado"` → `"não pressionado"` → `"Tema escuro ativado. Tema escuro aplicado e salvo apenas neste navegador."`.
- Evidência concreta e localização: [ThemeToggle.tsx](../../src/shared/ui/ThemeToggle.tsx), [layout.tsx](../../src/app/layout.tsx), capturas [desktop-escuro.png](evidencias/f01-auditoria-final/desktop-escuro.png) e [mobile-escuro.png](evidencias/f01-auditoria-final/mobile-escuro.png).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T04

- Cenário, passos, dados de teste, ferramenta e ambiente: Inspeção do portfólio demonstrativo e acionamento do FAQ em Playwright MCP e **NVDA real** sobre Google Chrome `159` em produção.
- Esperado: 3 projetos identificados textualmente como fictícios (inclusive em leitor real), `alt` informativo e estado recolhido/expandido do FAQ anunciado corretamente.
- Observado: No NVDA real: `"Exemplos de projetos demonstrativos, região, Exemplos de projetos demonstrativos, título, nível 2"`, `"Projetos demonstrativos fictícios, — Os exemplos exibidos são ilustrativos e servem apenas para demonstrar como estruturamos soluções digitais."`, `"Mockup fictício da Clínica Aurora Saúde..."`, `"Projeto fictício Site institucional"`, `"Perguntas frequentes, região, Perguntas frequentes, título, nível 2"`, `"O formulário envia meu pedido de orçamento automaticamente?, botão, recolhido"` → `Enter` → `"expandido"` → `Enter` → `"recolhido"`.
- Evidência concreta e localização: [PortfolioShowcase.tsx](../../src/features/orcamento/components/PortfolioShowcase.tsx), [FaqSection.tsx](../../src/features/orcamento/components/FaqSection.tsx).
- Achado, impacto, correção e reteste: Pendência anterior eliminada mediante comprovação em NVDA real.
- Limite, pendência e responsável: Sem pendências.

### T05

- Cenário, passos, dados de teste, ferramenta e ambiente: Pré-seleção de serviço via matriz em Playwright MCP (`8c64428`, validando a duração ajustada para `180ms` e `prefers-reduced-motion: reduce`) e **NVDA real (`E05`)** sobre Chrome `159` (`8c64428`).
- Esperado: Atualizar apenas `tipoServico`, preservar demais campos, mover foco para `#titulo-orcamento`, aplicar realce breve de `180ms` (`0s`/`none` em movimento reduzido) e anunciar a seleção no leitor real.
- Observado: No Playwright (`8c64428`): `highlighted: "true"`, `animationName: "nexo-field-highlight"`, `animationDuration: "0.18s"`, `activeId: "titulo-orcamento"`; em `prefers-reduced-motion: reduce`: `animationName: "none"`, `animationDuration: "0s"`. No NVDA real (`E05`): `"Selecionar solução: Sistemas web, botão de alternância, não pressionado"` → `Enter` → `"Solução selecionada. O campo Tipo de serviço foi preenchido com Sistemas web. Os demais dados preenchidos foram mantidos."`.
- Evidência concreta e localização: [ServiceMatrix.tsx](../../src/features/orcamento/components/ServiceMatrix.tsx), [ServicesAndBudgetFlow.tsx](../../src/features/orcamento/components/ServicesAndBudgetFlow.tsx), [orcamento.css](../../src/styles/orcamento.css).
- Achado, impacto, correção e reteste: Duração ajustada de `360ms` para `180ms` (`8c64428`) e retestada com aprovação no Playwright e NVDA real.
- Limite, pendência e responsável: Sem pendências.

### T06

- Cenário, passos, dados de teste, ferramenta e ambiente: Submissão vazia, navegação pelos links do sumário de erros e correção de campos em Playwright MCP, testes unitários (`quote-domain.test.ts`) e **NVDA real**.
- Esperado: Bloquear geração incompleta, focar sumário de erros sem obstrução pelo header, associar `aria-invalid` e `aria-describedby` aos campos e remover erros conforme correção.
- Observado: Foco movido para `#sumario-erros-orcamento` (`summaryTop: 104 >= headerBottom: 65`, não encoberto; também validado em texto a 200% com `headerStickyAttr: false` e `notObscured: true`). No NVDA real: `"Revise os campos antes de continuar, região, Revise os campos antes de continuar, título, nível 3, Encontramos pendências no preenchimento..."`, link `"Selecione o tipo de serviço, mesma página, link"` moveu foco para `"Tipo de serviço, caixa de combinação, Selecione uma solução, recolhido, exigido, entrada inválida, ..."` e removeu `"entrada inválida"` imediatamente após a seleção.
- Evidência concreta e localização: [QuoteWorkbench.tsx](../../src/features/orcamento/components/QuoteWorkbench.tsx), [quote-validation.ts](../../src/features/orcamento/domain/quote-validation.ts), [quote-domain.test.ts](../../src/features/orcamento/__tests__/quote-domain.test.ts).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T07

- Cenário, passos, dados de teste, ferramenta e ambiente: Geração com opções neutras, quebra de linha e carga de teste HTML/XSS literal (`<img src=x onerror="window.__xss=1"> & "teste"`) via Playwright MCP, testes unitários e **NVDA real**.
- Esperado: Resumo gerado apenas no cliente com exatamente 4 campos e observação local, renderizado como texto puro seguro, foco em `#titulo-resumo` e anúncio único.
- Observado: `xssExecuted: false`, `preChildElements: 0`, texto literal e quebras preservados, `activeId: "titulo-resumo"`. No NVDA real: `"Resumo do pedido pronto. Confira os dados abaixo. Este resumo não foi enviado; copie o texto para usar no canal de sua escolha."`.
- Evidência concreta e localização: [quote-summary.ts](../../src/features/orcamento/domain/quote-summary.ts), [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T08

- Cenário, passos, dados de teste, ferramenta e ambiente: Edição de `#objetivoProjeto` após resumo gerado, verificação do estado `E10` e atualização via `Atualizar resumo` em Playwright MCP, testes unitários e **NVDA real (`E10`)** (`8c64428`).
- Esperado: Banner de desatualizado, borda tracejada em `[data-resumo]`, `aria-disabled="true"` no botão de cópia bloqueando escrita, anúncio claro no leitor real e liberação após `Atualizar resumo`.
- Observado: No Playwright: `#resumo-desatualizado` visível, `data-outdated="true"` (`border-style: dashed`), `copyAriaDisabled: "true"`. No NVDA real (`E10`, `8c64428`): ao focar o botão após edição, o leitor anunciou `"Copiar resumo, botão, indisponível, Resumo desatualizado Você alterou o formulário. Atualize o resumo para liberar a cópia com os dados mais recentes."`; após acionar `"Atualizar resumo, botão"`, anunciou `"Resumo atualizado. As alterações do formulário foram aplicadas ao resumo. Confira o texto antes de copiar."`.
- Evidência concreta e localização: [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx), [orcamento.css](../../src/styles/orcamento.css).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T09

- Cenário, passos, dados de teste, ferramenta e ambiente: Cópia automática com cliques repetidos em voo (Playwright MCP) + acionamento real de `Copiar resumo` pelo teclado no **NVDA real** sobre Chrome `159`.
- Esperado: Foco preservado no botão durante e após operação assíncrona, 1 única chamada à Clipboard API mesmo com clique repetido, 1 única fala de sucesso no NVDA informando permanência na área de transferência/histórico do dispositivo.
- Observado: No Playwright: `pendingState` (`label: "Copiando resumo…"`, `ariaBusy: "true"`, `ariaDisabled: "true"`, `focusPreserved: true`), `callsAfterRepeat: 1`, `afterResolve1` (`callsCount: 1`, `successBanner: true`, `focusPreserved: true`). No NVDA real: `"Copiar resumo, botão"` → `Enter` → `"Resumo copiado. O texto pode permanecer na área de transferência ou no histórico do dispositivo."` (1 única fala, foco mantido no botão).
- Evidência concreta e localização: [clipboard-lock.ts](../../src/features/orcamento/domain/clipboard-lock.ts), [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T10

- Cenário, passos, dados de teste, ferramenta e ambiente: Rejeição controlada de `navigator.clipboard.writeText` em Playwright MCP e **NVDA real (`E12`)** sobre Chrome `159` (`8c64428`).
- Esperado: Sem sucesso falso, anúncio claro de falha + instrução manual (desktop e celular), `<textarea readonly>` íntegro e botão `Selecionar texto` selecionando todo o resumo.
- Observado: No Playwright: `resumo-manual` visível (`readOnly: true`), `Selecionar texto` focou `#resumo-manual` e selecionou `435` caracteres íntegros. No NVDA real (`E12`, `8c64428`): `"Copiar resumo, botão"` → `Enter` → `"Falha na cópia automática. Selecione o texto abaixo e use Ctrl mais C ou Cmd mais C no computador, ou toque e segure no celular para escolher Copiar."`; `Shift+Tab` → `"Texto completo do resumo do pedido para cópia manual, edição, somente leitura, multilinha, Selecione o texto abaixo e use Ctrl mais C ou Cmd mais C no computador, ou toque e segure no celular para escolher Copiar., Pedido de orçamento — Nexo Studio (resumo"`.
- Evidência concreta e localização: [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T11

- Cenário, passos, dados de teste, ferramenta e ambiente: Preenchimento de formulário, recarregamento da página e inspeção de `cookies`, `sessionStorage`, `localStorage` e rede via Playwright MCP.
- Esperado: Campos vazios após reload, ausência de dados do formulário em qualquer armazenamento do navegador e zero requisições externas.
- Observado: Após reload, `tipoServico: ""`, `objetivoProjeto: ""`, `cookies: ""`, `sessionStorageKeys: []`, `localStorageKeys: []` (ou apenas `nexo-theme` quando tema salvo) e `externalRequests: []`.
- Evidência concreta e localização: [ServicesAndBudgetFlow.tsx](../../src/features/orcamento/components/ServicesAndBudgetFlow.tsx) (incluindo listener `pageshow` para `bfcache`).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T12

- Cenário, passos, dados de teste, ferramenta e ambiente: Verificação em `320×568` a `1440×900`, texto a 200%, espaçamento WCAG 1.4.12 (`1280px` e `320px`), resumo extenso de 1.000 caracteres e `prefers-reduced-motion: reduce` via Playwright MCP + **zoom nativo real do Google Chrome `159` a 200% e 400%** em janela `1280×900` acionado via atalho de sistema operacional (`Ctrl + Numpad+`) na revisão `8c64428`.
- Esperado: Zero rolagem horizontal, sem sobreposição ou corte, `sticky` seguro, alvos ≥ 44 CSS px, `prefers-reduced-motion: reduce` zerando transições/animações e jornada completa executável sob zoom nativo a 200% e 400%.
- Observado:
  - **Refluxo por viewport e texto ampliado (Playwright):** zero `overflowX` nas 7 larguras (`320`, `768`, `1024`, `1279`, `1280×759`, `1280×900`, `1440`), em texto a 200% (`headerStickyAttr: false`, `position: relative`) e sob WCAG 1.4.12 (`1280px` e `320px`). Painel de resumo desativa `sticky` em `1024px`, `1279px`, `1280×759` e com resumo longo (`panelHeight: 1511`).
  - **Zoom nativo real do navegador (Google Chrome `159`, `outerWidth: 1280`, revisão `8c64428`):**
    - **100% (referência):** `innerWidth: 1264`, `dpr: 1`, `scrollWidth: 1249`, `overflowX: false`.
    - **200% (`5× Ctrl + Numpad+`):** `innerWidth: 632`, `dpr: 2`, `scrollWidth: 624`, `overflowX: false`, `headerPosition: "relative"`, `summaryPosition: "static"`, `minControlPx: 44`, jornada até cópia concluída (`copiedOk: true`, `successBanner: true`).
    - **400% (`+3× Ctrl + Numpad+`):** `innerWidth: 316`, `dpr: 4`, `scrollWidth: 312`, `overflowX: false`, `headerPosition: "relative"`, `summaryPosition: "static"`, `minControlPx: 44`, jornada até cópia concluída (`copiedOk: true`, `successBanner: true`).
  - **Movimento reduzido (`8c64428`):** `--ds-duration-fast: 0s`, `--ds-duration-normal: 0s`, `scrollBehavior: auto`, `animationName: none` em `.nexo-mobile-nav`, `.nexo-faq details[open] p`, `.nexo-status` e `select[data-highlighted="true"]`.
- Evidência concreta e localização: [StickySiteHeader.tsx](../../src/features/orcamento/components/StickySiteHeader.tsx), [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx), [nexo-tokens.css](../../src/styles/nexo-tokens.css), [orcamento.css](../../src/styles/orcamento.css).
- Achado, impacto, correção e reteste: Pendência anterior de zoom nativo eliminada mediante execução real em Google Chrome `159` a 200% e 400% (distinta da simulação de viewport).
- Limite, pendência e responsável: Sem pendências.

### T13

- Cenário, passos, dados de teste, ferramenta e ambiente: 3 execuções móveis do `lighthouse_audit` (`device: "mobile"`, `mode: "navigation"`, Lighthouse `13.8.0`, `HeadlessChrome/159.0.0.0`) + 3 traços móveis separados do `performance_start_trace` (`412x823x2.625,mobile,touch`, CPU `4x`, `Slow 4G`, `ignoreCache: true`) sobre `http://127.0.0.1:3404/` (`c319f04` = tree idêntica a `8e9a3ea`; em `8c64428` apenas 1 regra CSS de duração foi alterada, sem impacto em HTML, JS, fontes ou ativos).
- Esperado: Zero erros no console, SEO sem domínio inventado e metas móveis (Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95, Best Practices ≥ 90, LCP ≤ 2,5 s, CLS ≤ 0,1, TBT ≤ 200 ms).
- Observado:
  - **Lighthouse móvel (`13.8.0`, 3 execuções — exclui categoria Performance no MCP):**
    - Execução 1: Acessibilidade **100**, Boas práticas **100**, SEO **100** (`57 passed`, `0 failed`, `4153.09 ms`).
    - Execução 2: Acessibilidade **100**, Boas práticas **100**, SEO **100** (`57 passed`, `0 failed`, `4023.62 ms`).
    - Execução 3: Acessibilidade **100**, Boas práticas **100**, SEO **100** (`57 passed`, `0 failed`, `3891.92 ms`).
    - **Medianas Lighthouse:** Acessibilidade **100**, Boas práticas **100**, SEO **100**.
  - **Traços móveis separados (`performance_start_trace`, 3 execuções — não confundir com Lighthouse):**
    - Traço 1: LCP **`2170 ms`** (TTFB `566 ms`, Render delay `1604 ms`), CLS **`0.00`**.
    - Traço 2: LCP **`2018 ms`** (TTFB `569 ms`, Render delay `1449 ms`), CLS **`0.00`**.
    - Traço 3: LCP **`2274 ms`** (TTFB `566 ms`, Render delay `1708 ms`), CLS **`0.00`**.
    - **Medianas dos traços:** LCP **`2170 ms`** (`2,17 s` ≤ `2,5 s`), CLS **`0.00`** (≤ `0,1`). INP de campo: `n/a` (sem dados reais de usuários).
  - Console sem erros (`consoleErrors: []`); `<title>` e `<meta name="description">` presentes sem URL canônica inventada.
- Evidência concreta e localização: [layout.tsx](../../src/app/layout.tsx), relatórios gerados pelo `chrome-devtools` MCP.
- Achado, impacto, correção e reteste: `lighthouse_audit` do `chrome-devtools` MCP exclui `performance` e `TBT`, e o CLI `lighthouse` não está instalado localmente (nenhuma dependência ou ferramenta global foi instalada sem autorização).
- Limite, pendência e responsável: **Parcial.** Obter pontuação de Performance e TBT no Lighthouse completo (3 execuções móveis via aba Lighthouse do Chrome DevTools ou CLI autorizado).

### T14

- Cenário, passos, dados de teste, ferramenta e ambiente: Acionamento de `Limpar formulário` após preenchimento e geração/cópia em Playwright MCP e **NVDA real** sobre Chrome `159`.
- Esperado: Os 4 campos zerados, erros/resumo removidos, foco devolvido a `#tipoServico` e anúncio único no leitor real.
- Observado: No Playwright: todos os 4 campos limpos (`""`), `activeId: "tipoServico"` e `status-orcamento` atualizado. No NVDA real: `"Monte seu pedido de orçamento, formulário, Limpar formulário, botão"` → `Enter` → `"Formulário limpo. Os campos, erros e resumo foram apagados. Você pode iniciar um novo pedido de orçamento quando quiser."` (1 única frase).
- Evidência concreta e localização: [ServicesAndBudgetFlow.tsx](../../src/features/orcamento/components/ServicesAndBudgetFlow.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T15

- Cenário, passos, dados de teste, ferramenta e ambiente: 12 testes unitários (`node --test src/features/orcamento/__tests__/quote-domain.test.ts`) + 4 cenários assíncronos de corrida em navegador real via Playwright MCP + **verificação de fala real do estado `E16` no NVDA real** (`8c64428`).
- Esperado: Nenhuma escrita concorrente na Clipboard API, clique repetido não invalida tentativa vigente, edição+atualização ou limpeza durante cópia mantêm trava até conclusão da Promise anterior e descartam resultado obsoleto sem sucesso falso nem perda de foco.
- Observado: 12/12 testes unitários e 4/4 cenários Playwright aprovados. No NVDA real (`E16`, `8c64428`): ao iniciar cópia pendente (`"Aguarde a conclusão da cópia na área de transferência antes de iniciar uma nova tentativa."`), editar o formulário e acionar `"Atualizar resumo, botão"`, o NVDA anunciou `"Resumo atualizado. As alterações do formulário foram aplicadas ao resumo. Confira o texto antes de copiar. Uma operação anterior na área de transferência ainda está em andamento. Aguarde a liberação para copiar este resumo."`, e no botão anunciou `"Copiar resumo, botão, indisponível, ocupado, Aguarde a cópia anterior..."`. Ao resolver a Promise obsoleta (`resolvedCount: 1`), o log de fala permaneceu vazio (`[]`), comprovando ausência de confirmação falsa no leitor real.
- Evidência concreta e localização: [clipboard-lock.ts](../../src/features/orcamento/domain/clipboard-lock.ts), [quote-flow.ts](../../src/features/orcamento/domain/quote-flow.ts), [quote-domain.test.ts](../../src/features/orcamento/__tests__/quote-domain.test.ts).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### A01

- Cenário, passos, dados de teste, ferramenta e ambiente: Navegação completa por teclado (`Tab`, `Shift+Tab`, `Enter`, `Espaço`, `Escape`), ordem lógica, foco visível e não obstruído em Playwright MCP e NVDA real.
- Esperado: Todas as ações acessíveis por teclado, sem armadilha de foco e sem obstrução por cabeçalho sticky ou painel de resumo.
- Observado: Todos os fluxos operáveis por teclado sem obstrução (`notObscured: true` em 100% e texto 200%, além de zoom nativo 200%/400%).
- Evidência concreta e localização: [styles.css](../../src/styles.css), [StickySiteHeader.tsx](../../src/features/orcamento/components/StickySiteHeader.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### A02

- Cenário, passos, dados de teste, ferramenta e ambiente: Auditoria com **NVDA real** (`%LOCALAPPDATA%\guidepup\nvda` via `nvda-auditor` MCP) sobre janela isolada do Google Chrome `159.0.8154.113` em `http://127.0.0.1:3404/` (fluxo principal em `8e9a3ea` e todos os 5 estados secundários `E02`, `E05`, `E10`, `E12` e `E16` em `8c64428`).
- Esperado: Fala real e foco coerentes em leitor de tela real para marcos, controles, erros, anúncios `aria-live` e estados primários e secundários sem duplicação nem sucesso falso.
- Observado: Cobertura integral comprovada em NVDA real:
  - Fluxo principal: skip link e marcos (`T02`), `ThemeToggle` (`T03`), portfólio fictício e FAQ recolhido/expandido (`T04`), sumário de erros e `aria-invalid`/`aria-describedby` (`T06`), geração do resumo (`T07`), cópia única (`T09`) e limpeza do formulário (`T14`).
  - Estados secundários (`8c64428`):
    - **`E02` (menu mobile em `420×844`):** `"Abrir menu de navegação, botão, recolhido"` → `Enter` → `"Fechar menu de navegação, expandido"` → `Escape` → `"Abrir menu de navegação, botão, recolhido"`.
    - **`E05` (pré-seleção via matriz):** `"Selecionar solução: Sistemas web, botão de alternância, não pressionado"` → `Enter` → `"Solução selecionada. O campo Tipo de serviço foi preenchido com Sistemas web. Os demais dados preenchidos foram mantidos."`.
    - **`E10` (resumo desatualizado):** `"Copiar resumo, botão, indisponível, Resumo desatualizado Você alterou o formulário. Atualize o resumo para liberar a cópia com os dados mais recentes."`.
    - **`E12` (falha + fallback manual):** `"Falha na cópia automática. Selecione o texto abaixo e use Ctrl mais C ou Cmd mais C no computador, ou toque e segure no celular para escolher Copiar."` + `"Texto completo do resumo do pedido para cópia manual, edição, somente leitura, multilinha..."`.
    - **`E16` (concorrência durante cópia pendente):** `"Resumo atualizado... Uma operação anterior na área de transferência ainda está em andamento..."`, `"Copiar resumo, botão, indisponível, ocupado..."` e silêncio (`[]`) após o `resolve` tardio da Promise obsoleta.
- Evidência concreta e localização: Logs literais de `nvda_spoken_phrase_log` detalhados em `T02`, `T03`, `T04`, `T05`, `T06`, `T07`, `T08`, `T09`, `T10`, `T14` e `T15`.
- Achado, impacto, correção e reteste: Causa raiz da falha no Codex documentada (`%LOCALAPPDATA%\guidepup\nvda` + exigência de sessão desktop interativa). Todos os estados primários e secundários comprovados em NVDA real.
- Limite, pendência e responsável: Sem pendências no escopo NVDA + Chrome no Windows.

### A03

- Cenário, passos, dados de teste, ferramenta e ambiente: Verificador automático `npm run qa:base` (`36 pares de contraste`), Lighthouse Acessibilidade `100` (3x), emulação `forcedColors: 'active'` + `contrast: 'more'` no Playwright MCP e **inspeção visual em alta resolução dos 3 mockups** (`aurora.webp`, `brasa.webp`, `vereda.webp`) em `8c64428`.
- Esperado: Contraste ≥ 4,5:1 (texto) e ≥ 3:1 (controles/foco) em claro, escuro, `prefers-contrast: more`, alto contraste real do Windows e legibilidade adequada dos mockups ilustrativos.
- Observado:
  - Tokens e UI validados por `qa:base` (`36 pares`), Lighthouse `100` e emulação `forced-colors` (`--nexo-comp-focus-width: 4px`, bordas explícitas `ButtonBorder` e tracejado em `data-outdated`).
  - **Inspeção de contraste interno dos 3 mockups (`aurora.webp`, `brasa.webp`, `vereda.webp`):**
    - `aurora.webp` (Clínica Aurora Saúde): texto verde-escuro profundo sobre fundo off-white e botão verde-escuro com texto branco — legibilidade alta.
    - `brasa.webp` (Oficina Brasa & Grão): títulos brancos e subtítulos creme sobre marrom muito escuro, com rótulos secundários em âmbar claro — legibilidade adequada para mídia ilustrativa com `alt` descritivo.
    - `vereda.webp` (Painel Vereda Operações): título e linhas em branco/cinza muito claro e estados em verde-menta luminoso sobre ardósia escuro — boa nitidez geral; cabeçalhos secundários em cinza médio-claro permanecem legíveis e não veiculam informação exclusiva (cobertos pelo `alt` e texto da seção).
- Evidência concreta e localização: [nexo-tokens.css](../../src/styles/nexo-tokens.css), [aurora.webp](../../src/features/orcamento/media/aurora.webp), [brasa.webp](../../src/features/orcamento/media/brasa.webp), [vereda.webp](../../src/features/orcamento/media/vereda.webp).
- Achado, impacto, correção e reteste: Inspeção do contraste interno dos mockups concluída; modo Alto Contraste real do Windows não ativado para respeitar a restrição de não alterar configurações pessoais do sistema operacional sem autorização.
- Limite, pendência e responsável: **Parcial.** Validar no modo Alto Contraste real do sistema operacional Windows (verificação manual).

### A04

- Cenário, passos, dados de teste, ferramenta e ambiente: Refluxo em `320px`–`1440px`, texto a 200%, espaçamento WCAG 1.4.12 (`1280px` e `320px`) via Playwright MCP e **zoom nativo real do Google Chrome `159` a 200% e 400%** (`8c64428`).
- Esperado: Zero rolagem horizontal, sem sobreposição ou corte sob refluxo, texto 200%, espaçamento WCAG 1.4.12 e zoom nativo 200%/400%.
- Observado: Zero `overflowX` em todas as 7 larguras, em texto a 200%, sob WCAG 1.4.12 (`1280px` e `320px`) e sob zoom nativo real do Chrome a 200% (`dpr: 2`, `innerWidth: 632`, `scrollWidth: 624`) e 400% (`dpr: 4`, `innerWidth: 316`, `scrollWidth: 312`).
- Evidência concreta e localização: Detalhado em [T12](#t12).
- Achado, impacto, correção e reteste: Pendência anterior de zoom nativo eliminada em `8c64428`.
- Limite, pendência e responsável: Sem pendências.

### A05

- Cenário, passos, dados de teste, ferramenta e ambiente: Medição de todos os controles interativos visíveis nas 7 larguras (`320px` a `1440px`) via Playwright MCP e sob zoom nativo 200%/400% (`8c64428`).
- Esperado: Alvos interativos acessíveis ≥ 44×44 CSS px.
- Observado: `minControlPx: 44` em todas as 7 larguras e também sob zoom nativo a 200% e 400%.
- Evidência concreta e localização: [nexo-tokens.css](../../src/styles/nexo-tokens.css).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### A06

- Cenário, passos, dados de teste, ferramenta e ambiente: Fluxo de erros de validação em Playwright MCP, testes unitários e NVDA real.
- Esperado: Sumário de erros focado, links para os campos inválidos, mensagens associadas (`aria-describedby` + `aria-invalid`), remoção inline ao corrigir e preservação dos dados preenchidos.
- Observado: Comportamento confirmado integralmente no DOM e ouvido no NVDA real sem anúncios duplicados.
- Evidência concreta e localização: [QuoteWorkbench.tsx](../../src/features/orcamento/components/QuoteWorkbench.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### C01

- Cenário, passos, dados de teste, ferramenta e ambiente: Validação do catálogo `node padrao-frontend/qa/verificar.mjs specs/01-pedido-orcamento-mensagens.pt-BR.json`, revisão editorial da copy e inspeção visual em produção.
- Esperado: Mensagens em pt-BR claras, honestas, sem promessa de envio/atendimento real, sem urgência falsa e com aviso explícito de projetos fictícios e permanência na área de transferência.
- Observado: Catálogo aprovado (`25 mensagens`); todos os textos da interface correspondem às fontes aprovadas sem alegações não comprovadas.
- Evidência concreta e localização: [nexo-messages.ts](../../src/content/nexo-messages.ts), [nexo-catalog.ts](../../src/content/nexo-catalog.ts), [nexo-quote-copy.ts](../../src/content/nexo-quote-copy.ts).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### D01

- Cenário, passos, dados de teste, ferramenta e ambiente: 3 execuções móveis do Lighthouse (`13.8.0`) + 3 traços móveis separados do Chrome DevTools (`412x823x2.625,mobile,touch`, CPU `4x`, `Slow 4G`, cache ignorado).
- Esperado: Atingir todas as metas móveis do briefing (Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95, Best Practices ≥ 90, LCP ≤ 2,5 s, CLS ≤ 0,1, TBT ≤ 200 ms; INP ≤ 200 ms apenas quando houver campo).
- Observado: Medianas Lighthouse `13.8.0`: Acessibilidade `100`, SEO `100`, Boas práticas `100`. Medianas dos traços separados: LCP `2170 ms` (`2,17 s`), CLS `0.00`. Performance score e TBT do Lighthouse indisponíveis no `chrome-devtools` MCP; INP de campo `n/a`.
- Evidência concreta e localização: Detalhado em [T13](#t13).
- Achado, impacto, correção e reteste: Métricas de traço mantidas estritamente separadas das execuções do Lighthouse.
- Limite, pendência e responsável: **Parcial.** Medir Performance e TBT no Lighthouse completo; INP de campo apenas com dados reais.

### E01

- Cenário, passos, dados de teste, ferramenta e ambiente: Todos os 16 estados (`E01`–`E16`) validados via Playwright MCP, 12 testes unitários e NVDA real (`8c64428`).
- Esperado: Todos os estados distinguíveis sem depender apenas de cor, com recuperação previsível e sem sucesso falso.
- Observado: Todos os 16 estados verificados com transição coerente, incluindo `E02`, `E05`, `E10`, `E12`, `E15` e `E16`.
- Evidência concreta e localização: [quote-flow.ts](../../src/features/orcamento/domain/quote-flow.ts), [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### F01

- Cenário, passos, dados de teste, ferramenta e ambiente: Reteste integrado ponta a ponta da jornada F01 (Playwright MCP + 12 testes unitários + NVDA real cobrindo fluxo principal e estados secundários `E02`, `E05`, `E10`, `E12` e `E16` + zoom nativo 200%/400% + `typecheck`/`lint`/`build`) em `8c64428`.
- Esperado: Jornada íntegra do acesso inicial até a cópia e limpeza, com concorrência segura e fala real confirmada em todos os estados.
- Observado: Fluxo funcional, concorrência da área de transferência, zoom nativo e fala real no NVDA em todos os estados primários e secundários aprovados sem defeitos.
- Evidência concreta e localização: Consolidação de `T01`–`T15` e `A02` nesta auditoria.
- Achado, impacto, correção e reteste: Pendência anterior dos estados secundários no NVDA eliminada em `8c64428`.
- Limite, pendência e responsável: Sem pendências funcionais.

### S01

- Cenário, passos, dados de teste, ferramenta e ambiente: Inspeção de rede, armazenamento, renderização de entrada HTML/XSS, ausência de segredos e honestidade de avisos via Playwright MCP e inspeção estática.
- Esperado: Zero persistência do formulário, zero envio automático, zero endpoints fictícios, zero telemetria externa, zero XSS, zero segredos e aviso claro sobre área de transferência e dados sensíveis.
- Observado: `externalRequests: []`, `cookies: ""`, `sessionStorageKeys: []`, apenas `nexo-theme` em `localStorage`, payload `<img src=x onerror="window.__xss=1">` renderizado como texto puro (`xssExecuted: false`, `preChildElements: 0`), exceção controlada em `layout.tsx` restrita a string constante sem interpolação, orientação contra dados pessoais visível nos campos e no banner `NEXO_PRIVACIDADE_LOCAL`, e aviso explícito sobre permanência na área de transferência/histórico do dispositivo.
- Evidência concreta e localização: [layout.tsx](../../src/app/layout.tsx), [QuoteWorkbench.tsx](../../src/features/orcamento/components/QuoteWorkbench.tsx), [SiteFooter.tsx](../../src/features/orcamento/components/SiteFooter.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### CV01

- Abertura legível no HTML inicial sem ocultar texto por animações (`h1Visible: true`, `opacity: 1`); imagens com `aspect-ratio` reservado e `CLS: 0.00` em 3 traços móveis (`LCP` mediano `2,17 s`). Aprovado.

### CV02

- Cabeçalho sticky nunca encobriu sumário de erros ou campos focados (`summaryTop: 104 >= headerBottom: 65` em padrão; `headerStickyAttr: false` em texto a 200%). Painel de resumo desativa `sticky` em `1024px`, `1279px`, `1280×759` e com resumo longo (`panelHeight: 1511`). Aprovado.

### CV03

- Contraste claro/escuro validado em `qa:base` (`36 pares`), Lighthouse Acessibilidade `100` (3x), emulação `forced-colors`/`prefers-contrast: more` e inspeção visual em alta resolução dos 3 mockups (`aurora.webp`, `brasa.webp`, `vereda.webp`). **Parcial:** pendente confirmação no modo Alto Contraste real do sistema operacional Windows.

### CV04

- Selos `"Projeto fictício"`, erros inline com mensagem e ícone, resumo desatualizado (banner + borda tracejada + `aria-disabled`) e fallback manual compreensíveis sem depender apenas de cor. Aprovado.

### CV05

- Zero overflow horizontal em `320px`–`1440px`, texto a 200%, WCAG 1.4.12 (`1280px` e `320px`) e **zoom nativo real do Chrome `159` a 200% (`dpr: 2`, `innerWidth: 632`) e 400% (`dpr: 4`, `innerWidth: 316`)**; alvos ≥ `44px`; `prefers-reduced-motion: reduce` zera transições (`0s`), desativa animações (`none`, incluindo `nexo-field-highlight` ajustado para `180ms`) e define `scroll-behavior: auto`. Aprovado em `8c64428`.

## Capturas de produção

- Desktop claro (`1440×900`): [desktop-claro.png](evidencias/f01-auditoria-final/desktop-claro.png)
- Desktop escuro (`1440×900`): [desktop-escuro.png](evidencias/f01-auditoria-final/desktop-escuro.png)
- Mobile claro (`390×844`): [mobile-claro.png](evidencias/f01-auditoria-final/mobile-claro.png)
- Mobile escuro (`390×844`): [mobile-escuro.png](evidencias/f01-auditoria-final/mobile-escuro.png)

## Roteiro manual para as 2 pendências remanescentes

1. **Alto Contraste real do Windows (`A03`, `CV03`):**
   - Ativar um tema de contraste nas Configurações do Windows (`Acessibilidade → Temas de contraste`).
   - Abrir `http://127.0.0.1:3404/` (`npm run build` + `npm run preview -- --hostname 127.0.0.1 --port 3404`) e conferir bordas de botões, foco de `4px`, alertas semânticos, borda tracejada do resumo desatualizado e clareza visual dos 3 mockups.
2. **Lighthouse completo — Performance e TBT (`T13`, `D01`):**
   - No Google Chrome (aba anônima, sem extensões), abrir `http://127.0.0.1:3404/`, ir em **DevTools → Lighthouse → Modo Navegação · Dispositivo Móvel** com todas as categorias marcadas (`Performance`, `Accessibility`, `Best Practices`, `SEO`).
   - Executar 3 medições consecutivas e registrar as medianas de **Performance** (meta ≥ 90) e **TBT** (meta ≤ 200 ms). *(Alternativamente, autorizar o uso do CLI oficial do Lighthouse.)*

## Decisões e histórico

- **2026-12-28 · Revisão `4e6a80e` (publicada como `3d782ee`, tree idêntica):** [Auditoria do Incremento 2](f01-incremento-2.md) — consolidação da entrega institucional.
- **2026-12-28 · Revisão `ecf064a` (publicada como `457d92d`, tree idêntica):** [Auditoria do Incremento 3](f01-incremento-3.md) — entrega completa do orçamento, concorrência da área de transferência e primeiro conjunto de medições.
- **2026-12-28 · Revisão `c319f04` (publicada como `8e9a3ea`, tree idêntica):** Etapa 10 (`feat(motion): refina microinteracoes e movimento reduzido`) + primeira consolidação da auditoria final (`1e13b1f`).
- **2026-12-28 · Revisão `8c64428` (revisão complementar atual):** ajuste da duração do realce de seleção de `360ms` para `180ms` (`var(--ds-duration-normal)`), inspeção de contraste interno dos 3 mockups, execução de NVDA real nos 5 estados secundários (`E02`, `E05`, `E10`, `E12`, `E16`) e execução da jornada completa sob zoom nativo real do Chrome `159` a `200%` e `400%`. Evolução comprovada para `passou` em `T12`, `A02`, `A04`, `F01` e `CV05`.

## Fechamento e passagem

- **Spec sincronizada:** [Especificação F01](../specs/01-pedido-orcamento.md) atualizada com os mesmos 26 registros de `## Resultados consolidados` e os 5 registros de `## Resultados visuais complementares`, apontando para a revisão `8c64428`.
- **Verificação documental (`verificar-jornada.mjs`):** `OK · coerência documental · 26 registros · passou: 23 · falhou: 0 · parcial: 3 · não executado: 0 · não aplicável: 0` (não substitui aprovação funcional).
- **Verificação de contexto técnico (RepoCtx `v0.10.0`):** `npm run qa:contexto:repoctx` (`score 100/100; 8/8 comandos`) e suíte de regressão `node padrao-frontend/qa/testar-contexto-repoctx.mjs` (`8/8 cenários aprovados`) executadas separadamente do QA funcional (sem alterações em `package.json` ou `AGENTS.md`). Contextify `0.3.5` preservado como opcional sem inicialização no Windows nativo.
- **Status geral da jornada:** Sem falhas abertas (`0 falhou`), **23/26** registros de aceite e **4/5** visuais com resultado `passou`, e **3/26** registros de aceite (`T13`, `A03`, `D01`) + **1/5** visual (`CV03`) mantidos honestamente como `parcial` apenas pelas 2 pendências externas restantes (Alto Contraste real do Windows e Lighthouse Performance/TBT). Não é declarada conformidade integral WCAG nem aprovação total enquanto essas verificações permanecerem pendentes.
- **Documentação final (Etapa 05):** consolidada no [README.md](../../README.md) da raiz do projeto.
