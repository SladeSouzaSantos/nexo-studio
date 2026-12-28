# Auditoria da jornada F01 · Auditoria final (Etapas 10 e 12)

Spec: [Especificação F01](../specs/01-pedido-orcamento.md)
Ambiente: Build local de produção (`next build` + `npm run preview -- --hostname 127.0.0.1 --port 3404`), Windows 11 AMD64, Node.js `v24.24.0`, npm `11.21.3`, Next.js `16.5.3`, React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5`, Google Chrome `159.0.8154.113` (HeadlessChrome `159.0.0.0` via Playwright MCP e Chrome DevTools MCP; janela isolada para NVDA real), Lighthouse `13.8.0` (via Chrome DevTools MCP), NVDA real via `@guidepup` (`%LOCALAPPDATA%\guidepup\nvda` + `nvda-auditor` MCP).
Responsável e data: Antigravity (continuidade pós-Incremento 3 do Codex) · 2026-12-28
Escopo e revisão: Revisão `8e9a3ea` (`feat(motion): refina microinteracoes e movimento reduzido`) na branch `dev`, cobrindo a jornada integrada F01 após os refinamentos da Etapa 10. Históricos anteriores preservados em [auditoria do Incremento 2](f01-incremento-2.md) (`4e6a80e`) e [auditoria do Incremento 3](f01-incremento-3.md) (`ecf064a`).

## Resultados consolidados

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| T01 | passou | `8e9a3ea` | [T01](#t01) | — |
| T02 | passou | `8e9a3ea` | [T02](#t02) | — |
| T03 | passou | `8e9a3ea` | [T03](#t03) | — |
| T04 | passou | `8e9a3ea` | [T04](#t04) | — |
| T05 | passou | `8e9a3ea` | [T05](#t05) | — |
| T06 | passou | `8e9a3ea` | [T06](#t06) | — |
| T07 | passou | `8e9a3ea` | [T07](#t07) | — |
| T08 | passou | `8e9a3ea` | [T08](#t08) | — |
| T09 | passou | `8e9a3ea` | [T09](#t09) | — |
| T10 | passou | `8e9a3ea` | [T10](#t10) | — |
| T11 | passou | `8e9a3ea` | [T11](#t11) | — |
| T12 | parcial | `8e9a3ea` | [T12](#t12) | Repetir a jornada com o controle nativo de zoom do navegador a 200% e 400%. |
| T13 | parcial | `8e9a3ea` | [T13](#t13) | Obter pontuação de Performance e TBT no Lighthouse completo. |
| T14 | passou | `8e9a3ea` | [T14](#t14) | — |
| T15 | passou | `8e9a3ea` | [T15](#t15) | — |
| A01 | passou | `8e9a3ea` | [A01](#a01) | — |
| A02 | parcial | `8e9a3ea` | [A02](#a02) | Confirmar fala real no NVDA para estados secundários (menu mobile, resumo desatualizado, falha manual e pré-seleção). |
| A03 | parcial | `8e9a3ea` | [A03](#a03) | Validar no modo Alto Contraste real do Windows e inspecionar contraste visual interno dos mockups. |
| A04 | parcial | `8e9a3ea` | [A04](#a04) | Confirmar zoom nativo do navegador a 200% e 400%. |
| A05 | passou | `8e9a3ea` | [A05](#a05) | — |
| A06 | passou | `8e9a3ea` | [A06](#a06) | — |
| C01 | passou | `8e9a3ea` | [C01](#c01) | — |
| D01 | parcial | `8e9a3ea` | [D01](#d01) | Medir Performance e TBT no Lighthouse completo; INP de campo apenas com dados reais. |
| E01 | passou | `8e9a3ea` | [E01](#e01) | — |
| F01 | parcial | `8e9a3ea` | [F01](#f01) | Confirmar fala real no NVDA dos estados secundários assíncronos e degradados (E10, E12 e E16). |
| S01 | passou | `8e9a3ea` | [S01](#s01) | — |

## Resultados visuais complementares

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| CV01 | passou | `8e9a3ea` | [CV01](#cv01) | — |
| CV02 | passou | `8e9a3ea` | [CV02](#cv02) | — |
| CV03 | parcial | `8e9a3ea` | [CV03](#cv03) | Confirmar a apresentação no modo de alto contraste real do Windows. |
| CV04 | passou | `8e9a3ea` | [CV04](#cv04) | — |
| CV05 | parcial | `8e9a3ea` | [CV05](#cv05) | Repetir refluxo com zoom nativo do navegador a 200% e 400%. |

## Inventário da Etapa 10 · Motion e microinterações (`8e9a3ea`)

Todos os ajustes utilizaram exclusivamente CSS nativo e os tokens aprovados em `src/styles/nexo-tokens.css` (`--ds-duration-fast: 120ms`, `--ds-duration-normal: 180ms`, `--ds-ease: cubic-bezier(0.2, 0, 0, 1)`, `--nexo-scroll-behavior: smooth`), sem bibliotecas adicionais, sem ocultar conteúdo inicial e sem timers em React.

| Interação | Finalidade | Gatilho | Estado inicial → final | Duração e curva | Interrupção | Alternativa em `prefers-reduced-motion: reduce` |
| --- | --- | --- | --- | --- | --- | --- |
| Botões, links e marca no cabeçalho | Feedback tátil sutil de hover/ativo/desabilitado acessível | Hover, foco, clique, `aria-disabled` | Cor de fundo, borda e texto padrão → estado interativo | `120ms` · `cubic-bezier(0.2, 0, 0, 1)` | Reverte imediatamente ao sair ou mudar estado | Troca imediata (`0ms`), feedback visual mantido |
| Seleção de solução na matriz (`ServiceMatrix`) | Confirmar visualmente o item ativo sem mover layout | Clique/teclado em `Selecionar solução` | Sem filete → `inset 3px 0` azul-violeta (`box-shadow`) | `180ms` · `cubic-bezier(0.2, 0, 0, 1)` | Troca imediata para outro item selecionado | Indicação estática imediata (`0ms`) |
| Realce do campo `Tipo de serviço` após pré-seleção | Indicar onde o valor foi preenchido ao saltar para `#orcamento` | Seleção via `ServiceMatrix` (`data-highlighted="true"`) | Destaque sutil de borda/fundo marca → borda padrão (`nexo-field-highlight`) | `360ms` (`2 × --ds-duration-normal`) · `cubic-bezier(0.2, 0, 0, 1)` | Limpo em `onAnimationEnd`, edição manual ou limpeza do formulário | `animation: none`; valor preenchido e anúncio `aria-live` preservados |
| Menu mobile (`MobileMenu`) | Continuidade visual na abertura sem atrasar foco | Clique/teclado em `Menu` (`hidden` removido) | `opacity: 0; translateY(-4px)` → `opacity: 1; translateY(0)` (`nexo-reveal`) | `180ms` · `cubic-bezier(0.2, 0, 0, 1)` | `Escape`, seleção ou resize ocultam instantaneamente e devolvem foco | `animation: none`; abre/fecha instantaneamente |
| FAQ (`FaqSection`) | Tornar perceptível a mudança `+` → `−` e a abertura da resposta | Clique/`Enter`/`Espaço` em `<summary>` | Barra vertical `scaleY(1); opacity: 1` → `scaleY(0); opacity: 0`; resposta `nexo-reveal` | `120ms` (ícone) e `180ms` (texto) · `cubic-bezier(0.2, 0, 0, 1)` | Reverte instantaneamente ao recolher | `0ms` e `animation: none`; estado nativo `<details>` preservado |
| Alternância de tema (`ThemeToggle`) | Reforçar mudança de polaridade sem piscar a página inteira | Clique/teclado em `Tema escuro` (`aria-pressed`) | Ícone `0deg` → `180deg` (sem transição global na página) | `180ms` · `cubic-bezier(0.2, 0, 0, 1)` | Inverte suavemente a cada acionamento | `0ms`; troca imediata das superfícies e `aria-pressed` |
| Campos, erros e banners de status | Suavizar transição entre erro inline/corrigido e surgimento de avisos | Validação, correção inline, cópia, falha e bloqueio | `border-color`/`box-shadow` nos campos; `opacity: 0 → 1` em `.nexo-status` (`nexo-fade`) | `120ms` · `cubic-bezier(0.2, 0, 0, 1)` | Sem deslocar controles sob o cursor nem atrasar foco | `0ms` e `animation: none`; alertas e foco imediatos |
| Resumo desatualizado (`data-outdated="true"`) | Diferenciar visualmente texto anterior sem reduzir contraste | Edição de campo após geração do resumo | `border: 1px solid transparent` → `1px dashed var(--ds-warning)` (CLS `0.00`) | `120ms` · `cubic-bezier(0.2, 0, 0, 1)` | Volta a `transparent` ao atualizar ou limpar | Troca imediata (`0ms`); em `forced-colors`, mantém borda tracejada |
| Navegação por âncoras e saltos programáticos | Continuidade na rolagem sem disputar com foco programático | Cliques em âncoras vs. saltos de foco (`#orcamento`, sumário, `#titulo-resumo`) | CSS `scroll-behavior: var(--nexo-scroll-behavior)`; saltos de foco usam `behavior: 'instant'` | Nativo do navegador / imediato | Foco programático nunca espera rolagem | `--nexo-scroll-behavior: auto` |
| Limpeza do formulário | Resposta imediata sem atraso decorativo | Clique/teclado em `Limpar formulário` | Campos, erros e resumo limpos imediatamente; foco em `#tipoServico` | Imediato (`0ms`) | Não há animação bloqueante | Comportamento idêntico |

## Evidências por critério

### T01

- Cenário, passos, dados de teste, ferramenta e ambiente: Carregamento inicial de `http://127.0.0.1:3404/` em produção (`8e9a3ea`) via Playwright MCP (`1280×900`) e `next build`.
- Esperado: Conteúdo institucional completo, 4 serviços, metodologia, 3 projetos fictícios, 6 perguntas no FAQ, formulário e skip link no HTML inicial com hierarquia semântica e âncoras válidas.
- Observado: Rota `/` pré-renderizada como página estática (`○ /`). `lang="pt-BR"`, `h1` visível com `opacity: 1`, 19 links com 100% dos destinos válidos no DOM, 4 serviços, 3 selos `"Projeto fictício"`, 6 `<details>` no FAQ, 3 imagens WebP decodificadas (`544×340`) com `alt`, zero erros de console.
- Evidência concreta e localização: [layout.tsx](../../src/app/layout.tsx), [page.tsx](../../src/app/page.tsx), capturas [desktop-claro.png](evidencias/f01-auditoria-final/desktop-claro.png) e [mobile-claro.png](evidencias/f01-auditoria-final/mobile-claro.png).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T02

- Cenário, passos, dados de teste, ferramenta e ambiente: Navegação por teclado (`Tab`, `Enter`, `Escape`) em `1280×900` e `390×844` via Playwright MCP + verificação de marcos e skip link no NVDA real (Chrome `159`).
- Esperado: Skip link alcançável no primeiro `Tab`, menu mobile alternando `aria-expanded`, devolvendo foco ao gatilho no `Escape` e fechando sem prender foco ao redimensionar para desktop (`CO05`).
- Observado: Primeiro `Tab` revelou `"Pular para o conteúdo principal"` (`rectTop: 16`) e `Enter` focou `#conteudo-principal`. No NVDA real: `"Pular para o conteúdo principal, mesma página, link"`, `"bâner marco, Nexo Studio, mesma página, link"`, `"Navegação principal, navegação marco, Soluções, mesma página, link"`. Em `390px`, menu abriu (`aria-expanded="true"`) focando `#servicos`; `Escape` fechou (`aria-expanded="false"`) e devolveu foco ao botão gatilho; redimensionar de `390px` para `1280px` com menu aberto ocultou o painel (`hidden: true`) e moveu o foco para `#navegacao-desktop`.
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

- Cenário, passos, dados de teste, ferramenta e ambiente: Inspeção do portfólio demonstrativo e acionamento do FAQ em Playwright MCP e **NVDA real** sobre Google Chrome `159` em produção (`8e9a3ea`).
- Esperado: 3 projetos identificados textualmente como fictícios (inclusive em leitor real), `alt` informativo e estado recolhido/expandido do FAQ anunciado corretamente.
- Observado: No NVDA real: `"Exemplos de projetos demonstrativos, região, Exemplos de projetos demonstrativos, título, nível 2"`, `"Projetos demonstrativos fictícios, — Os exemplos exibidos são ilustrativos e servem apenas para demonstrar como estruturamos soluções digitais."`, `"Mockup fictício da Clínica Aurora Saúde..."`, `"Projeto fictício Site institucional"`, `"Perguntas frequentes, região, Perguntas frequentes, título, nível 2"`, `"O formulário envia meu pedido de orçamento automaticamente?, botão, recolhido"` → `Enter` → `"expandido"` → `Enter` → `"recolhido"`.
- Evidência concreta e localização: [PortfolioShowcase.tsx](../../src/features/orcamento/components/PortfolioShowcase.tsx), [FaqSection.tsx](../../src/features/orcamento/components/FaqSection.tsx).
- Achado, impacto, correção e reteste: Pendência anterior de `ecf064a` eliminada mediante comprovação em NVDA real.
- Limite, pendência e responsável: Sem pendências.

### T05

- Cenário, passos, dados de teste, ferramenta e ambiente: Preenchimento prévio de objetivo, descrição e prazo seguido de clique em `Selecionar solução: UI/UX Design` via Playwright MCP.
- Esperado: Atualizar apenas `tipoServico`, preservar demais campos, mover foco para `#titulo-orcamento`, atualizar `#orcamento`, exibir realce breve no campo e anunciar a seleção.
- Observado: `tipoServico` atualizado para `"UI/UX Design"` mantendo os outros 3 campos intactos; `activeId: "titulo-orcamento"`, `hash: "#orcamento"`, `data-highlighted="true"` com animação `nexo-field-highlight`, e `status-orcamento` anunciou `"Solução selecionada. O campo Tipo de serviço foi preenchido com UI/UX Design. Os demais dados preenchidos foram mantidos."`.
- Evidência concreta e localização: [ServiceMatrix.tsx](../../src/features/orcamento/components/ServiceMatrix.tsx), [ServicesAndBudgetFlow.tsx](../../src/features/orcamento/components/ServicesAndBudgetFlow.tsx), [QuoteWorkbench.tsx](../../src/features/orcamento/components/QuoteWorkbench.tsx).
- Achado, impacto, correção e reteste: Retestado após a inclusão do realce breve na Etapa 10; comportamento aprovado.
- Limite, pendência e responsável: Sem pendências.

### T06

- Cenário, passos, dados de teste, ferramenta e ambiente: Submissão vazia, navegação pelos links do sumário de erros e correção de campos em Playwright MCP, testes unitários (`quote-domain.test.ts`) e **NVDA real**.
- Esperado: Bloquear geração incompleta, focar sumário de erros sem obstrução pelo header, associar `aria-invalid` e `aria-describedby` aos campos e remover erros conforme correção.
- Observado: Foco movido para `#sumario-erros-orcamento` (`summaryTop: 104 >= headerBottom: 65`, não encoberto; também validado em texto a 200% com `headerStickyAttr: false` e `notObscured: true`). No NVDA real: `"Revise os campos antes de continuar, região, Revise os campos antes de continuar, título, nível 3, Encontramos pendências no preenchimento..."`, link `"Selecione o tipo de serviço, mesma página, link"` moveu foco para `"Tipo de serviço, caixa de combinação, Selecione uma solução, recolhido, exigido, entrada inválida, ..."` e removeu `"entrada inválida"` imediatamente após a seleção. Testes unitários confirmaram limites de 5–140 e 20–1.000 caracteres após `trim`.
- Evidência concreta e localização: [QuoteWorkbench.tsx](../../src/features/orcamento/components/QuoteWorkbench.tsx), [quote-validation.ts](../../src/features/orcamento/domain/quote-validation.ts), [quote-domain.test.ts](../../src/features/orcamento/__tests__/quote-domain.test.ts).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T07

- Cenário, passos, dados de teste, ferramenta e ambiente: Geração com opções neutras (`Ainda não sei / Preciso definir`, `Sem prazo definido / A combinar`), quebra de linha e carga de teste HTML/XSS literal (`<img src=x onerror="window.__xss=1"> & "teste"`) via Playwright MCP, testes unitários e **NVDA real**.
- Esperado: Resumo gerado apenas no cliente com exatamente 4 campos e observação local, renderizado como texto puro seguro, foco em `#titulo-resumo` e anúncio único.
- Observado: `xssExecuted: false`, `preChildElements: 0`, texto literal e quebras preservados, `activeId: "titulo-resumo"`. No NVDA real: `"Resumo do pedido pronto. Confira os dados abaixo. Este resumo não foi enviado; copie o texto para usar no canal de sua escolha."`.
- Evidência concreta e localização: [quote-summary.ts](../../src/features/orcamento/domain/quote-summary.ts), [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T08

- Cenário, passos, dados de teste, ferramenta e ambiente: Edição de `#objetivoProjeto` após resumo gerado, tentativa de cópia bloqueada e atualização via `Atualizar resumo` em Playwright MCP e testes unitários.
- Esperado: Banner de desatualizado, borda tracejada em `[data-resumo]`, `aria-disabled="true"` no botão de cópia bloqueando escrita e liberação após `Atualizar resumo`.
- Observado: `#resumo-desatualizado` visível, `data-outdated="true"` (`border-style: dashed`), `copyAriaDisabled: "true"`, botão submit alterado para `"Atualizar resumo"`, anúncio `"Resumo desatualizado..."`. Após `Atualizar resumo`, banner removido, texto atualizado, foco em `#titulo-resumo` e anúncio `"Resumo atualizado..."`.
- Evidência concreta e localização: [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx), [orcamento.css](../../src/styles/orcamento.css).
- Achado, impacto, correção e reteste: Retestado após a inclusão do indicador de borda tracejada (`data-outdated`) na Etapa 10; aprovado sem CLS.
- Limite, pendência e responsável: Sem pendências.

### T09

- Cenário, passos, dados de teste, ferramenta e ambiente: Cópia automática com cliques repetidos em voo (Playwright MCP) + acionamento real de `Copiar resumo` pelo teclado no **NVDA real** sobre Chrome `159` (`8e9a3ea`).
- Esperado: Foco preservado no botão durante e após operação assíncrona, 1 única chamada à Clipboard API mesmo com clique repetido, 1 única fala de sucesso no NVDA informando permanência na área de transferência/histórico do dispositivo.
- Observado: No Playwright: `pendingState` (`label: "Copiando resumo…"`, `ariaBusy: "true"`, `ariaDisabled: "true"`, `focusPreserved: true`), `callsAfterRepeat: 1`, `afterResolve1` (`callsCount: 1`, `successBanner: true`, `focusPreserved: true`). No NVDA real: `"Copiar resumo, botão"` → `Enter` → `"Resumo copiado. O texto pode permanecer na área de transferência ou no histórico do dispositivo."` (1 única fala; foco mantido no botão, confirmado pelo `Shift+Tab` subsequente indo diretamente para `Limpar formulário`).
- Evidência concreta e localização: [clipboard-lock.ts](../../src/features/orcamento/domain/clipboard-lock.ts), [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx).
- Achado, impacto, correção e reteste: Pendência anterior de `ecf064a` eliminada mediante comprovação em NVDA real.
- Limite, pendência e responsável: Sem pendências.

### T10

- Cenário, passos, dados de teste, ferramenta e ambiente: Rejeição controlada de `navigator.clipboard.writeText` em Playwright MCP (`8e9a3ea`), complementando o ensaio em contexto de toque da revisão anterior.
- Esperado: Sem sucesso falso, anúncio claro de falha + instrução manual (desktop e celular), `<textarea readonly>` íntegro e botão `Selecionar texto` selecionando todo o resumo.
- Observado: Banner de erro exibido, `resumo-manual` visível e `readOnly: true`, botão primário alterado para `"Tentar novamente"`, clique em `Selecionar texto` moveu foco para `#resumo-manual` e selecionou `435` caracteres íntegros; região viva anunciou `"Falha na cópia automática. Selecione o texto abaixo e use Ctrl+C ou Cmd+C no computador, ou toque e segure no celular para escolher Copiar."`.
- Evidência concreta e localização: [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T11

- Cenário, passos, dados de teste, ferramenta e ambiente: Preenchimento de formulário, recarregamento da página e inspeção de `cookies`, `sessionStorage`, `localStorage` e rede via Playwright MCP (`8e9a3ea`).
- Esperado: Campos vazios após reload, ausência de dados do formulário em qualquer armazenamento do navegador e zero requisições externas.
- Observado: Após reload, `tipoServico: ""`, `objetivoProjeto: ""`, `cookies: ""`, `sessionStorageKeys: []`, `localStorageKeys: []` (ou apenas `nexo-theme` quando tema foi salvo) e `externalRequests: []`.
- Evidência concreta e localização: [ServicesAndBudgetFlow.tsx](../../src/features/orcamento/components/ServicesAndBudgetFlow.tsx) (incluindo listener `pageshow` para `bfcache`).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### T12

- Cenário, passos, dados de teste, ferramenta e ambiente: Verificação em `320×568`, `768×1024`, `1024×768`, `1279×768`, `1280×759`, `1280×900` e `1440×900`, texto a 200%, espaçamento WCAG 1.4.12 (`1280px` e `320px`), resumo extenso de 1.000 caracteres e `prefers-reduced-motion: reduce` via Playwright MCP; tentativa de zoom nativo via CDP (`Control++`) no Chrome DevTools MCP (`8e9a3ea`).
- Esperado: Zero rolagem horizontal, sem sobreposição ou corte, `sticky` seguro, alvos ≥ 44 CSS px, `prefers-reduced-motion: reduce` zerando transições/animações e zoom nativo 200%/400% aprovado.
- Observado: Zero `overflowX` em todas as 7 larguras (`320` a `1440px`), em texto a 200% e sob WCAG 1.4.12 (`1280px` e `320px`). Alvo mínimo `44px`. `StickySiteHeader` remove `data-sticky` em texto 200% (`position: relative`). `QuoteSummaryPanel` mantém `position: static` em `1024px`, `1279px`, `1280×759` e com resumo longo de 1.000 caracteres (`panelHeight: 1511 > 900`), ativando `sticky` apenas quando cabe com folga (`1280×900`/`1440×900`). Em `prefers-reduced-motion: reduce`: `--ds-duration-fast: 0s`, `--ds-duration-normal: 0s`, `scrollBehavior: auto`, `animationName: none` em `.nexo-faq details[open] p` e `.nexo-status`. No Chrome DevTools MCP, `press_key("Control++")` é entregue ao renderer e não altera o zoom nativo da interface do Chrome (`dpr` permaneceu `1` e `innerWidth` `1889`).
- Evidência concreta e localização: [StickySiteHeader.tsx](../../src/features/orcamento/components/StickySiteHeader.tsx), [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx), [nexo-tokens.css](../../src/styles/nexo-tokens.css).
- Achado, impacto, correção e reteste: Refluxo por viewport, texto 200%, WCAG 1.4.12 e movimento reduzido aprovados; zoom nativo do navegador permanece distinto e não comprovado por automação CDP.
- Limite, pendência e responsável: **Parcial.** Repetir a jornada com o controle nativo de zoom do navegador (`Ctrl++` / menu do Chrome) a 200% e 400% (verificação humana pendente).

### T13

- Cenário, passos, dados de teste, ferramenta e ambiente: 3 execuções móveis do `lighthouse_audit` (`device: "mobile"`, `mode: "navigation"`, Lighthouse `13.8.0`, `HeadlessChrome/159.0.0.0`) + 3 traços móveis separados do `performance_start_trace` (`412x823x2.625,mobile,touch`, CPU `4x`, `Slow 4G`, `ignoreCache: true`) sobre `http://127.0.0.1:3404/` (`8e9a3ea`).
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
- Evidência concreta e localização: [layout.tsx](../../src/app/layout.tsx), relatórios temporários gerados pelo `chrome-devtools` MCP durante a sessão em `8e9a3ea`.
- Achado, impacto, correção e reteste: `lighthouse_audit` do `chrome-devtools` MCP exclui explicitamente `performance` e `TBT`, e o CLI do Lighthouse não estava instalado localmente (instalação não autorizada).
- Limite, pendência e responsável: **Parcial.** Obter pontuação de Performance e TBT no Lighthouse completo (ex.: aba Lighthouse do Chrome DevTools manual ou CLI autorizado).

### T14

- Cenário, passos, dados de teste, ferramenta e ambiente: Acionamento de `Limpar formulário` após preenchimento e geração/cópia em Playwright MCP e **NVDA real** sobre Chrome `159` (`8e9a3ea`).
- Esperado: Os 4 campos zerados, erros/resumo removidos, foco devolvido a `#tipoServico` e anúncio único no leitor real.
- Observado: No Playwright: todos os 4 campos limpos (`""`), `activeId: "tipoServico"` e `status-orcamento` atualizado. No NVDA real: `"Monte seu pedido de orçamento, formulário, Limpar formulário, botão"` → `Enter` → `"Formulário limpo. Os campos, erros e resumo foram apagados. Você pode iniciar um novo pedido de orçamento quando quiser."` (1 única frase).
- Evidência concreta e localização: [ServicesAndBudgetFlow.tsx](../../src/features/orcamento/components/ServicesAndBudgetFlow.tsx).
- Achado, impacto, correção e reteste: Pendência anterior de `ecf064a` eliminada mediante comprovação em NVDA real.
- Limite, pendência e responsável: Sem pendências.

### T15

- Cenário, passos, dados de teste, ferramenta e ambiente: 12 testes unitários (`node --test src/features/orcamento/__tests__/quote-domain.test.ts`) + 4 cenários assíncronos de corrida em navegador real via Playwright MCP (`8e9a3ea`).
- Esperado: Nenhuma escrita concorrente na Clipboard API, clique repetido não invalida tentativa vigente, edição+atualização ou limpeza durante cópia mantêm trava até conclusão da Promise anterior e descartam resultado obsoleto sem sucesso falso nem perda de foco.
- Observado: 12/12 testes unitários aprovados. No Playwright: (1) clique repetido em voo manteve `callsCount: 1` e foco no botão; (2) falha liberou fallback e nova tentativa; (3) edição+atualização em voo exibiu `#copia-em-andamento`, manteve `noConcurrentWrite: true`, descartou `resolve` tardio (`noStaleSuccessBanner: true`) e destravou o botão após resolução (`unlockedAfterLateResolve: true`); (4) limpeza em voo descartou `resolve` tardio (`placeholderVisible: true`, `noStaleSuccessBanner: true`).
- Evidência concreta e localização: [clipboard-lock.ts](../../src/features/orcamento/domain/clipboard-lock.ts), [quote-flow.ts](../../src/features/orcamento/domain/quote-flow.ts), [quote-domain.test.ts](../../src/features/orcamento/__tests__/quote-domain.test.ts).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### A01

- Cenário, passos, dados de teste, ferramenta e ambiente: Navegação completa por teclado (`Tab`, `Shift+Tab`, `Enter`, `Espaço`, `Escape`), ordem lógica, foco visível e não obstruído em Playwright MCP e NVDA real (`8e9a3ea`).
- Esperado: Todas as ações acessíveis por teclado, sem armadilha de foco e sem obstrução por cabeçalho sticky ou painel de resumo.
- Observado: Skip link, menu mobile, alternador de tema, matriz de serviços, FAQ, sumário de erros, formulário, resumo, cópia, fallback manual e limpeza todos operáveis por teclado sem obstrução (`notObscured: true` em padrão e texto 200%).
- Evidência concreta e localização: [styles.css](../../src/styles.css), [StickySiteHeader.tsx](../../src/features/orcamento/components/StickySiteHeader.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### A02

- Cenário, passos, dados de teste, ferramenta e ambiente: Investigação do `nvda-auditor` MCP e execução de auditoria real com NVDA (`%LOCALAPPDATA%\guidepup\nvda`) sobre janela isolada do Google Chrome `159.0.8154.113` em `http://127.0.0.1:3404/` (`8e9a3ea`).
- Esperado: Fala real e foco coerentes em leitor de tela real para marcos, controles, erros, anúncios `aria-live` e estados interativos da jornada sem duplicação.
- Observado: Comprovados com fala real e foco real do NVDA: skip link (`T02`), marcos `banner`/`navigation`/`main`/`region`, `ThemeToggle` (`T03`), aviso de portfólio fictício, selo `Projeto fictício` e FAQ recolhido/expandido (`T04`), validação com sumário focado e associação `aria-invalid`/`aria-describedby` (`T06`), geração do resumo (`T07`), cópia com fala única (`T09`) e limpeza do formulário com fala única (`T14`).
- Evidência concreta e localização: Log literal capturado via `nvda_spoken_phrase_log` durante a auditoria na revisão `8e9a3ea` (registrado em `T02`, `T03`, `T04`, `T06`, `T07`, `T09` e `T14`).
- Achado, impacto, correção e reteste: Causa raiz da falha no Codex identificada: o binário do NVDA do Guidepup reside em `%LOCALAPPDATA%\guidepup\nvda` (não em `Program Files (x86)\NVDA\nvda.exe`) e exige acesso à sessão desktop interativa do Windows (restrita no sandbox do Codex, funcional no Antigravity).
- Limite, pendência e responsável: **Parcial.** Não foram ouvidos no NVDA real os estados secundários: menu mobile em viewport estreito (`E02`), pré-seleção via matriz (`E05`), resumo desatualizado (`E10`) e falha/fallback manual (`E12`). Roteiro manual enxuto incluído abaixo.

### A03

- Cenário, passos, dados de teste, ferramenta e ambiente: Verificador automático `npm run qa:base` (36 pares de contraste), Lighthouse Acessibilidade `100` (3x) e emulação `forcedColors: 'active'` + `contrast: 'more'` no Playwright MCP (`8e9a3ea`).
- Esperado: Contraste ≥ 4,5:1 (texto) e ≥ 3:1 (controles/foco) em claro, escuro, `prefers-contrast: more` e alto contraste real do Windows.
- Observado: `qa:base` passou (`36 pares de contraste`); em emulação `forced-colors` + `prefers-contrast: more`, `--nexo-comp-focus-width` subiu para `4px`, botões receberam borda `1px` (`ButtonBorder`) e `.nexo-summary-text` manteve borda explícita (tracejada em `data-outdated`).
- Evidência concreta e localização: [nexo-tokens.css](../../src/styles/nexo-tokens.css), [orcamento.css](../../src/styles/orcamento.css).
- Achado, impacto, correção e reteste: Emulação CSS `forced-colors` validada; modo de Alto Contraste real do sistema operacional Windows e revisão humana do contraste interno das 3 imagens de mockup continuam pendentes.
- Limite, pendência e responsável: **Parcial.** Validar no modo Alto Contraste real do Windows e inspecionar contraste visual interno dos mockups.

### A04

- Cenário, passos, dados de teste, ferramenta e ambiente: Refluxo em `320px`, `768px`, `1024px`, `1279px`, `1280px`, `1440px`, texto a 200% (`1280×900`) e espaçamento WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`, `margin-bottom: 2em` em `1280px` e `320px`) via Playwright MCP (`8e9a3ea`).
- Esperado: Zero rolagem horizontal, sem sobreposição ou corte sob refluxo, texto 200%, espaçamento WCAG 1.4.12 e zoom nativo 200%/400%.
- Observado: Zero `overflowX` em todas as 7 larguras, em texto a 200% e sob WCAG 1.4.12 em desktop (`1280px`) e mobile (`320px`).
- Evidência concreta e localização: [institucional.css](../../src/styles/institucional.css), [orcamento.css](../../src/styles/orcamento.css).
- Achado, impacto, correção e reteste: Pendência anterior de espaçamento aumentado (WCAG 1.4.12) eliminada; resta apenas zoom nativo do navegador.
- Limite, pendência e responsável: **Parcial.** Confirmar zoom nativo do navegador a 200% e 400%.

### A05

- Cenário, passos, dados de teste, ferramenta e ambiente: Medição de todos os controles interativos visíveis (`a`, `button`, `input`, `select`, `textarea`, `summary`) nas 7 larguras (`320px` a `1440px`) via Playwright MCP (`8e9a3ea`).
- Esperado: Alvos interativos acessíveis ≥ 44×44 CSS px.
- Observado: `minControlPx: 44` em todas as 7 larguras testadas (`320`, `768`, `1024`, `1279`, `1280×759`, `1280×900`, `1440`).
- Evidência concreta e localização: [nexo-tokens.css](../../src/styles/nexo-tokens.css) (`--nexo-target-min: 2.75rem`, `--nexo-target-faq: 3rem`).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### A06

- Cenário, passos, dados de teste, ferramenta e ambiente: Fluxo de erros de validação em Playwright MCP, testes unitários e NVDA real (`8e9a3ea`).
- Esperado: Sumário de erros focado, links para os campos inválidos, mensagens associadas (`aria-describedby` + `aria-invalid`), remoção inline ao corrigir e preservação dos dados preenchidos.
- Observado: Comportamento confirmado integralmente no DOM e ouvido no NVDA real sem anúncios duplicados.
- Evidência concreta e localização: [QuoteWorkbench.tsx](../../src/features/orcamento/components/QuoteWorkbench.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### C01

- Cenário, passos, dados de teste, ferramenta e ambiente: Validação do catálogo `node padrao-frontend/qa/verificar.mjs specs/01-pedido-orcamento-mensagens.pt-BR.json`, revisão editorial da copy e inspeção visual em produção (`8e9a3ea`).
- Esperado: Mensagens em pt-BR claras, honestas, sem promessa de envio/atendimento real, sem urgência falsa e com aviso explícito de projetos fictícios e permanência na área de transferência.
- Observado: Catálogo aprovado pelo verificador; todos os textos da interface correspondem às fontes aprovadas (`nexo-catalog.ts`, `nexo-messages.ts`, `nexo-quote-copy.ts`), sem alegações não comprovadas.
- Evidência concreta e localização: [nexo-messages.ts](../../src/content/nexo-messages.ts), [nexo-catalog.ts](../../src/content/nexo-catalog.ts), [nexo-quote-copy.ts](../../src/content/nexo-quote-copy.ts).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### D01

- Cenário, passos, dados de teste, ferramenta e ambiente: 3 execuções móveis do Lighthouse (`13.8.0`) + 3 traços móveis separados do Chrome DevTools (`412x823x2.625,mobile,touch`, CPU `4x`, `Slow 4G`, cache ignorado) sobre `8e9a3ea`.
- Esperado: Atingir todas as metas móveis do briefing (Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95, Best Practices ≥ 90, LCP ≤ 2,5 s, CLS ≤ 0,1, TBT ≤ 200 ms; INP ≤ 200 ms apenas quando houver campo).
- Observado: Medianas Lighthouse `13.8.0`: Acessibilidade `100`, SEO `100`, Boas práticas `100`. Medianas dos traços separados: LCP `2170 ms` (`2,17 s`), CLS `0.00`. Performance score e TBT do Lighthouse indisponíveis no `chrome-devtools` MCP; INP de campo `n/a`.
- Evidência concreta e localização: Detalhado em [T13](#t13).
- Achado, impacto, correção e reteste: Métricas de traço mantidas estritamente separadas das execuções do Lighthouse.
- Limite, pendência e responsável: **Parcial.** Medir Performance e TBT no Lighthouse completo; INP de campo apenas com dados reais.

### E01

- Cenário, passos, dados de teste, ferramenta e ambiente: Estados vazios, preenchidos, erro, desatualizado, cópia pendente, sucesso, falha manual, bloqueio por cópia pendente e limpeza validados via Playwright MCP e 12 testes unitários (`8e9a3ea`).
- Esperado: Todos os estados `E01`–`E16` distinguíveis sem depender apenas de cor, com recuperação previsível e sem sucesso falso.
- Observado: Todos os 16 estados mapeados e verificados com transição coerente, incluindo bloqueio em `E10`/`E16` e limpeza `E15`.
- Evidência concreta e localização: [quote-flow.ts](../../src/features/orcamento/domain/quote-flow.ts), [QuoteSummaryPanel.tsx](../../src/features/orcamento/components/QuoteSummaryPanel.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### F01

- Cenário, passos, dados de teste, ferramenta e ambiente: Reteste integrado ponta a ponta da jornada F01 (Playwright MCP + 12 testes unitários + NVDA real + `typecheck`/`lint`/`build`) sobre `8e9a3ea`.
- Esperado: Jornada íntegra do acesso inicial até a cópia e limpeza, com concorrência segura e fala real confirmada.
- Observado: Fluxo funcional, concorrência da área de transferência e fala real do fluxo principal no NVDA aprovados sem defeitos.
- Evidência concreta e localização: Consolidação de `T01`–`T15` nesta auditoria.
- Achado, impacto, correção e reteste: Avanço expressivo com comprovação de NVDA real no fluxo principal; estados secundários/degradados ainda não ouvidos no NVDA real mantêm o critério como parcial.
- Limite, pendência e responsável: **Parcial.** Confirmar fala real no NVDA dos estados secundários assíncronos e degradados (`E10`, `E12` e `E16`).

### S01

- Cenário, passos, dados de teste, ferramenta e ambiente: Inspeção de rede, armazenamento, renderização de entrada HTML/XSS, ausência de segredos e honestidade de avisos via Playwright MCP e inspeção estática (`8e9a3ea`).
- Esperado: Zero persistência do formulário, zero envio automático, zero endpoints fictícios, zero telemetria externa, zero XSS, zero segredos e aviso claro sobre área de transferência e dados sensíveis.
- Observado: `externalRequests: []`, `cookies: ""`, `sessionStorageKeys: []`, apenas `nexo-theme` em `localStorage`, payload `<img src=x onerror="window.__xss=1">` renderizado como texto puro (`xssExecuted: false`, `preChildElements: 0`), exceção controlada em `layout.tsx` restrita a string constante sem interpolação, orientação contra dados pessoais visível nos campos e no banner `NEXO_PRIVACIDADE_LOCAL`, e aviso explícito sobre permanência na área de transferência/histórico do dispositivo.
- Evidência concreta e localização: [layout.tsx](../../src/app/layout.tsx), [QuoteWorkbench.tsx](../../src/features/orcamento/components/QuoteWorkbench.tsx), [SiteFooter.tsx](../../src/features/orcamento/components/SiteFooter.tsx).
- Achado, impacto, correção e reteste: Nenhum defeito encontrado.
- Limite, pendência e responsável: Sem pendências.

### CV01

- Abertura legível no HTML inicial sem ocultar texto por animações (`h1Visible: true`, `opacity: 1`); imagens com `aspect-ratio` reservado e `CLS: 0.00` em 3 traços móveis (`LCP` mediano `2,17 s`). Aprovado em `8e9a3ea`.

### CV02

- Cabeçalho sticky nunca encobriu sumário de erros ou campos focados (`summaryTop: 104 >= headerBottom: 65` em padrão; `headerStickyAttr: false` em texto a 200%). Painel de resumo desativa `sticky` em `1024px`, `1279px`, `1280×759` e com resumo longo de 1.000 caracteres (`panelHeight: 1511`). Aprovado em `8e9a3ea`.

### CV03

- Contraste claro/escuro validado em `qa:base` (`36 pares`), Lighthouse Acessibilidade `100` (3x) e emulação `forced-colors`/`prefers-contrast: more`. **Parcial:** pendente confirmação no modo Alto Contraste real do Windows.

### CV04

- Selos `"Projeto fictício"`, erros inline com mensagem e ícone, resumo desatualizado (banner + borda tracejada + `aria-disabled`) e fallback manual compreensíveis sem depender apenas de cor. Aprovado em `8e9a3ea`.

### CV05

- Zero overflow horizontal em `320px`, `768px`, `1024px`, `1279px`, `1280px`, `1440px`, texto a 200% e WCAG 1.4.12 (`1280px` e `320px`); alvos ≥ `44px`; `prefers-reduced-motion: reduce` zera transições (`0s`), desativa animações (`none`) e define `scroll-behavior: auto`. **Parcial:** pendente repetição com zoom nativo do navegador a 200% e 400%.

## Capturas de produção (`8e9a3ea`)

- Desktop claro (`1440×900`): [desktop-claro.png](evidencias/f01-auditoria-final/desktop-claro.png)
- Desktop escuro (`1440×900`): [desktop-escuro.png](evidencias/f01-auditoria-final/desktop-escuro.png)
- Mobile claro (`390×844`): [mobile-claro.png](evidencias/f01-auditoria-final/mobile-claro.png)
- Mobile escuro (`390×844`): [mobile-escuro.png](evidencias/f01-auditoria-final/mobile-escuro.png)

## Roteiro manual complementar (NVDA real, Zoom nativo e Alto Contraste do Windows)

Para encerrar integralmente as pendências humanas restantes (`A02`, `F01`, `T12`, `A04`, `CV05`, `A03`, `CV03` e `T13`/`D01`):

1. **NVDA real — estados secundários (`A02`, `F01`):**
   - Abrir `http://127.0.0.1:3404/` no Chrome com NVDA ativo.
   - Em janela estreita (`≤ 768px`), abrir e fechar o botão `Menu` por `Enter` e `Escape`, confirmando anúncio de expandido/recolhido e retorno de foco.
   - Em `#servicos`, acionar `Selecionar solução: Sistemas web` e confirmar a leitura do anúncio de pré-seleção e foco em `Monte seu pedido de orçamento`.
   - Com resumo gerado, editar um campo e confirmar a leitura única de `Resumo desatualizado...` e o estado indisponível do botão `Copiar resumo`.
   - Em contexto sem permissão de área de transferência (ou via DevTools bloqueando permissão de clipboard), acionar `Copiar resumo` e confirmar a leitura de `Falha na cópia automática...` e acesso ao campo somente leitura `Texto do resumo para cópia manual`.
2. **Zoom nativo (`T12`, `A04`, `CV05`):**
   - Em janela de `1280×900`, aplicar zoom nativo do Chrome (`Ctrl++`) até **200%** e **400%**; percorrer do Hero até a cópia do resumo confirmando ausência de rolagem horizontal, corte ou foco encoberto.
3. **Alto Contraste do Windows (`A03`, `CV03`):**
   - Ativar um tema de Contraste nas Configurações do Windows (`Acessibilidade → Temas de contraste`) e verificar legibilidade de botões, alertas, bordas, foco, estado desatualizado e mockups.
4. **Lighthouse completo (`T13`, `D01`):**
   - Executar 3 medições móveis em modo navegação pela aba Lighthouse do Chrome DevTools (ou CLI autorizado) com todas as categorias habilitadas e registrar as medianas de **Performance** e **TBT**.

## Decisões e histórico

- **2026-12-28 · Revisão `4e6a80e`:** [Auditoria do Incremento 2](f01-incremento-2.md) — consolidação da entrega institucional.
- **2026-12-28 · Revisão `ecf064a`:** [Auditoria do Incremento 3](f01-incremento-3.md) — entrega completa do orçamento, concorrência da área de transferência e primeiro conjunto de medições.
- **2026-12-28 · Revisão `8e9a3ea`:** Etapa 10 (`feat(motion): refina microinteracoes e movimento reduzido`) — refinamentos pontuais baseados nos tokens existentes sem novas dependências.
- **2026-12-28 · Auditoria final (`8e9a3ea`):** Todos os critérios retestados após a alteração da Etapa 10. `T04`, `T09` e `T14` evoluíram de `parcial` para `passou` com comprovação de fala e foco reais no NVDA; `A04` eliminou a pendência de WCAG 1.4.12; zero falhas funcionais detectadas; critérios dependentes de zoom nativo, Alto Contraste real do Windows, estados secundários no NVDA e Performance/TBT do Lighthouse mantidos honestamente como `parcial`.

## Fechamento e passagem

- **Spec sincronizada:** [Especificação F01](../specs/01-pedido-orcamento.md) atualizada com os mesmos 26 registros de `## Resultados consolidados` e os 5 registros de `## Resultados visuais complementares`, apontando para a revisão `8e9a3ea`.
- **Verificação documental (`verificar-jornada.mjs`):** `OK · coerência documental · 26 registros · passou: 19 · falhou: 0 · parcial: 7 · não executado: 0 · não aplicável: 0` (não substitui aprovação funcional).
- **Verificação de contexto técnico (RepoCtx `v0.10.0`):** `npm run qa:contexto:repoctx` (`score 100/100; 8/8 comandos`) e suíte de regressão `node padrao-frontend/qa/testar-contexto-repoctx.mjs` (`8/8 cenários aprovados`) executadas separadamente do QA funcional (sem alterações em `package.json` ou `AGENTS.md`). Contextify `0.3.5` preservado como opcional sem inicialização no Windows nativo.
- **Status geral da jornada:** Sem falhas abertas (`0 falhou`), 19/26 registros de aceite e 3/5 visuais com resultado `passou`, e 7/26 registros de aceite (`T12`, `T13`, `A02`, `A03`, `A04`, `D01`, `F01`) + 2/5 visuais (`CV03`, `CV05`) mantidos como `parcial` pelas pendências humanas/de ferramenta listadas acima. Não declarada conformidade integral WCAG nem aprovação total enquanto essas verificações permanecerem pendentes.
- **Próxima ação recomendada:** Aguardar aprovação da pessoa para iniciar a **Etapa 05 — Documentação final** ou, opcionalmente, executar o roteiro manual complementar acima antes de encerrar as pendências residuais.
