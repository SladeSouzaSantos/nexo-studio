# Auditoria da jornada F01 · Incremento 3

[Especificação F01](../specs/01-pedido-orcamento.md) · Revisão testada `ecf064a` na branch `dev` · 28/12/2026.

Build local de produção em Windows 11, com `npm run preview -- --hostname 127.0.0.1 --port 3403` e Chromium 159. As amostras de formulário são fictícias. A [auditoria do Incremento 2](f01-incremento-2.md) preserva os resultados da entrega anterior.

## Resultados consolidados

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| T01 | passou | `ecf064a` | [T01](#t01) | — |
| T02 | passou | `ecf064a` | [T02](#t02) | — |
| T03 | passou | `ecf064a` | [T03](#t03) | — |
| T04 | parcial | `ecf064a` | [T04](#t04) | Confirmar o anúncio do estado do FAQ e a leitura dos selos em leitor de tela real. |
| T05 | passou | `ecf064a` | [T05](#t05) | — |
| T06 | passou | `ecf064a` | [T06](#t06) | — |
| T07 | passou | `ecf064a` | [T07](#t07) | — |
| T08 | passou | `ecf064a` | [T08](#t08) | — |
| T09 | parcial | `ecf064a` | [T09](#t09) | Confirmar uma única fala de sucesso por tentativa no NVDA. |
| T10 | passou | `ecf064a` | [T10](#t10) | — |
| T11 | passou | `ecf064a` | [T11](#t11) | — |
| T12 | parcial | `ecf064a` | [T12](#t12) | Repetir a jornada com o controle nativo de zoom a 200% e 400%. |
| T13 | parcial | `ecf064a` | [T13](#t13) | Obter pontuação de Performance e TBT no Lighthouse. |
| T14 | parcial | `ecf064a` | [T14](#t14) | Confirmar a fala de limpeza em leitor de tela real. |
| T15 | passou | `ecf064a` | [T15](#t15) | — |
| A01 | passou | `ecf064a` | [A01](#a01) | — |
| A02 | parcial | `ecf064a` | [A02](#a02) | Executar o fluxo com fala e foco reais no NVDA. |
| A03 | parcial | `ecf064a` | [A03](#a03) | Validar o alto contraste no Windows e a leitura do conteúdo dentro dos mockups. |
| A04 | parcial | `ecf064a` | [A04](#a04) | Confirmar zoom nativo a 200% e 400% e espaçamento aumentado. |
| A05 | passou | `ecf064a` | [A05](#a05) | — |
| A06 | passou | `ecf064a` | [A06](#a06) | — |
| C01 | passou | `ecf064a` | [C01](#c01) | — |
| D01 | parcial | `ecf064a` | [D01](#d01) | Medir Performance e TBT no Lighthouse no ambiente da auditoria final. |
| E01 | passou | `ecf064a` | [E01](#e01) | — |
| F01 | parcial | `ecf064a` | [F01](#f01) | Confirmar a fala real dos estados e efeitos assíncronos na auditoria integrada. |
| S01 | passou | `ecf064a` | [S01](#s01) | — |

## Resultados visuais complementares

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| CV01 | passou | `ecf064a` | [CV01](#cv01) | — |
| CV02 | passou | `ecf064a` | [CV02](#cv02) | — |
| CV03 | parcial | `ecf064a` | [CV03](#cv03) | Confirmar a apresentação no modo de alto contraste do Windows. |
| CV04 | passou | `ecf064a` | [CV04](#cv04) | — |
| CV05 | parcial | `ecf064a` | [CV05](#cv05) | Repetir refluxo com zoom nativo a 200% e 400%. |

## Evidências por critério

### T01

O HTML inicial de `/` trouxe a proposta, as seções institucionais, as seis perguntas e o formulário de orçamento. Os destinos de âncora existem no DOM, o primeiro Tab revelou o skip link e o segundo CTA da abertura levou o foco à seção `#orcamento`. O build gerou `/` como página estática.

### T02

Em 390 CSS px, Enter abriu o menu e focou “Soluções”. Escape retornou o foco ao gatilho. Selecionar “Orçamento” recolheu o painel, atualizou a âncora e levou o foco à seção. A navegação desktop e o rodapé também apontaram às âncoras existentes.

### T03

Os contextos claro e escuro carregaram as superfícies previstas. O alternador manteve nome e `aria-pressed`, a escolha escura persistiu após reload e o bloqueio simulado de leitura e escrita em `Storage` resultou em aviso sem persistência e recuperação do esquema escuro do sistema após reload. Sem erro de hidratação registrado.

### T04

O reteste confirmou três selos “Projeto fictício”, seis perguntas no HTML inicial e abertura por Enter e fechamento por Espaço. O conteúdo aprovado sobre como montar o pedido está disponível no FAQ. Os três mockups com textos alternativos foram decodificados pelo navegador. A fala permanece pendente.

**Pendente.** Confirmar o anúncio do estado do FAQ e a leitura dos selos em leitor de tela real.

### T05

Com objetivo, descrição e prazo preenchidos, Espaço em “Selecionar solução: Landing pages” alterou somente `tipoServico`. O destino ganhou foco em `titulo-orcamento` e o status incluiu o nome selecionado. Uma segunda seleção após a geração atualizou o serviço e manteve a cópia bloqueada até a atualização.

### T06

O envio vazio marcou quatro campos inválidos, associou cada erro e focou o sumário. O link do tipo de serviço focou o campo por Enter. Objetivo com apenas espaços e entradas de 141/1.001 caracteres acionaram as mensagens correspondentes. A correção removeu erros em tempo real sem limpar os demais valores. Os links e campos continuaram focáveis a 200%, com o cabeçalho fora do caminho.

### T07

O domínio aceitou os limites inclusivos de 5–140 e 20–1.000 caracteres após `trim` e as opções neutras. O Playwright confirmou a nota contra dados sensíveis, o foco em `titulo-resumo`, a apresentação de exatamente quatro campos e a observação de uso local no texto. A marcação de teste foi exibida como texto literal. Nova geração com dados idênticos manteve um único bloco e o mesmo anúncio.

### T08

Editar a descrição preservou o foco no campo e mostrou o aviso de desatualização uma vez. O botão expôs `aria-disabled` e a ação não chamou a área de transferência. A edição seguinte não repetiu o anúncio. “Atualizar resumo” marcou uma nova revisão, focou o título e habilitou a cópia com os valores atuais.

### T09

O Chromium com permissões de teste copiou pelo teclado e manteve foco em “Copiar resumo”. O texto da área de transferência correspondeu ao DOM após normalizar as quebras `CRLF` do Windows. O adaptador recebeu texto idêntico ao resumo, inclusive nas quebras `LF`. O estado foi anunciado na região viva com a nota sobre o dispositivo. A repetição concluída substituiu o nó do anúncio para que o novo resultado seja detectável. A fala real ainda precisa de teste.

**Pendente.** Confirmar uma única fala de sucesso por tentativa no NVDA.

### T10

Em contexto de toque de 390 CSS px, `navigator.clipboard` indefinido manteve o foco no controle de tentativa, exibiu texto de falha e expôs um `textarea` somente leitura. O toque em “Selecionar texto” selecionou os 341 caracteres da amostra. Em desktop, uma rejeição `NotAllowedError` levou ao mesmo fallback. Enter selecionou o texto, Ctrl+C gravou a cópia manual e a leitura confirmou o texto íntegro após normalizar `CRLF`.

### T11

Após preencher e gerar, o reload e uma nova sessão mostraram formulário vazio e sem resumo. O evento `pageshow` com `persisted: true` também foi exercitado por simulação. O único registro de `localStorage` foi `nexo-theme`; o `sessionStorage` e os cookies estavam vazios. As requisições observadas durante o ensaio foram GET para a origem local.

### T12

A jornada até a confirmação de cópia foi executada em 320, 768, 1024, 1279, 1280 e 1440 CSS px, com texto ampliado a 200% e descrição longa. O teste terminou sem excesso horizontal. As larguras de 640 × 475 e 320 × 238 CSS px com DPR 2 e 4 reproduziram o refluxo correspondente a 200% e 400%. A cópia desse ensaio usou um adaptador controlado. O movimento reduzido manteve rolagem `auto` e transições de `0s` nos componentes inspecionados.

**Pendente.** Repetir a jornada com o controle nativo de zoom a 200% e 400%.

### T13

O build de produção gerou `/`, `/_not-found` e `/icon.svg` estáticos. O ícone respondeu HTTP 200. A página foi conferida com título, descrição, `lang="pt-BR"`, um H1 e sem URL canônica até confirmação de domínio. Os testes e o Chrome DevTools registraram zero erros inesperados no console. O SEO Lighthouse foi 100 nas três execuções. A pontuação de Performance e o TBT permanecem sem medição no Lighthouse. [Medições](#d01)

**Pendente.** Obter pontuação de Performance e TBT no Lighthouse.

### T14

Com erros e resumo obsoleto, Espaço em “Limpar formulário” zerou os quatro campos, removeu o sumário, o resumo e os avisos, devolveu o foco a `tipoServico` e atualizou a região viva. Acionar a limpeza novamente substituiu o nó do anúncio. A limpeza durante uma cópia pendente preservou somente a trava da operação real, conforme T15.

**Pendente.** Confirmar a fala de limpeza em leitor de tela real.

### T15

O `node:test` e o Playwright controlaram a resolução e a rejeição das Promises. Enquanto a primeira escrita estava pendente, cliques repetidos, edição, atualização e limpeza seguida de nova geração mantiveram apenas uma chamada ao adaptador. O encerramento da tentativa anterior preservou o foco, liberou a trava e descartou o retorno obsoleto, sem publicar sucesso ou falha antigos. A nova tentativa aceitou somente a revisão vigente. [Contagem por cenário](#concorrência-da-área-de-transferência)

### A01

Foram percorridos skip link, menu, ação de serviço, sumário, links de erro, resultado, cópia, seleção manual e limpeza por teclado. O cabeçalho volta ao fluxo quando sua altura ultrapassa a folga de rolagem. A 200%, o sumário e o seletor ficaram abaixo da área do cabeçalho nos seis viewports ensaiados.

### A02

O NVDA Auditor reconheceu o ambiente Windows no `check_setup`, mas `nvda_start` retornou `NVDA cannot be started`. A verificação local não encontrou `nvda.exe` no PATH, nos três caminhos usuais de instalação ou nos registros de desinstalação consultados, nem encontrou processo NVDA ativo. O leitor virtual identificou o formulário e seu nome. A árvore do Chromium mostrou sumário focado, quatro rótulos e descrições de erro. A inspeção da região viva confirmou substituições no DOM.

**Pendente.** Executar o fluxo com fala e foco reais no NVDA.

### A03

Nos temas claro e escuro, os rótulos mediram 17,85:1 e 16,21:1; a ajuda, 7,58:1 e 11,42:1; e o texto do sumário de erros, 5,91:1 e 8,76:1. O anel de foco mediu 7,90:1 e 8,51:1. A emulação de `forced-colors: active` manteve filete do sumário de 4 px e borda de erro de 2 px com cor distinta da superfície. O resultado do navegador documenta a emulação.

**Pendente.** Validar o alto contraste no Windows e a leitura do conteúdo dentro dos mockups.

### A04

Geração e cópia concluídas no refluxo de 320 CSS px, texto a 200% e larguras equivalentes a zoom. Texto longo e linhas sem espaços preservaram a leitura, sem exceder a largura. O painel do resumo deixou de ficar aderente quando passou da altura disponível. [T12](#t12)

**Pendente.** Confirmar zoom nativo a 200% e 400% e espaçamento aumentado.

### A05

Nas cinco larguras previstas, campos e ações do orçamento atingiram altura mínima de 44 CSS px. A seleção de serviço e o fallback admitiram teclado e a seleção manual respondeu ao toque. As transições e a rolagem da jornada respeitaram `prefers-reduced-motion` nos testes computados.

### A06

Foram provocados quatro erros, seguidos seus links, corrigidos valores com espaços e entradas acima do limite e revisado o resumo. A validação manteve os demais valores; limpeza e reload voltaram a abrir o formulário vazio. A cópia manual selecionou texto integral.

### C01

A copy aprovada de Hero, soluções, orçamento, SEO e rodapé foi restaurada. As seis respostas definitivas e as ações de formulário correspondem ao comportamento entregue. Os avisos descrevem a montagem local sem envio, o cuidado com informações sensíveis e a retenção possível na área de transferência após cópia explícita. O portfólio conserva a indicação fictícia.

### D01

No Lighthouse móvel do Chrome DevTools, as três execuções registraram 100 em Acessibilidade, SEO e Boas práticas, com 57 verificações aprovadas e zero falhas por execução. Em três traços separados, com cache ignorado, 390 × 844 CSS px, Slow 4G e CPU 4× mais lenta, os LCPs foram 2.474, 1.993 e 2.172 ms (mediana de 2.172 ms) e o CLS foi 0,00 em cada coleta. A operação Lighthouse do MCP exclui Performance; pontuação e TBT ficaram pendentes, assim como INP de campo.

**Pendente.** Medir Performance e TBT no Lighthouse no ambiente da auditoria final.

### E01

Windows 11, Node.js 24.24.0, npm 11.21.3 e Next.js 16.5.3. Passaram `npm run typecheck`, `npm run lint`, `npm run build` e `npm run qa:base`. A suíte `node --test src/features/orcamento/__tests__/quote-domain.test.ts` passou 12/12. A validação do catálogo cobriu 25 mensagens e as regressões do RepoCtx passaram 8/8. O verificador RepoCtx confirmou 100/100 e completude 8/8. A suíte usa o comando nativo e o bloco de contexto permanece coerente.

### F01

O roteiro integrado passou pelos estados E01 a E16 em navegador e domínio. Testou vazio, recuperação, cliques repetidos, alterações em voo, resposta tardia e fallback. A aferição de fala real dos estados assíncronos segue pendente. [Rastreabilidade](#estados-e-requisitos-exercitados)

**Pendente.** Confirmar a fala real dos estados e efeitos assíncronos na auditoria integrada.

### S01

Os valores do orçamento ficaram em memória. Testes de reload, sessão nova e restauração simulada descartaram os dados. Nenhum cookie, chamada de envio ou origem externa apareceu no ensaio. Sem JavaScript, a página exibiu o conteúdo e manteve os controles desabilitados. A amostra de marcação foi renderizada e copiada como texto, sem criar elementos no DOM. A escrita de área de transferência ocorreu após ação explícita.

### CV01

A proposta é legível no HTML estático. As dimensões da Hero e do portfólio foram preservadas. A mediana de carregamento observada foi 2,172 s de LCP e 0,00 de CLS. [D01](#d01)

### CV02

O painel ficou estático em 1279 px e em 1280 × 759 CSS px. Ficou aderente com 1280 × 900 CSS px quando cabia e voltou ao fluxo com 1.407 px de conteúdo. Após a correção do cabeçalho, título, sumário e campos continuaram focáveis a 200%. [A01](#a01)

### CV03

As superfícies, estados semânticos, bordas e foco permaneceram discerníveis em claro, escuro e na emulação de cores forçadas. [A03](#a03)

**Pendente.** Confirmar a apresentação no modo de alto contraste do Windows.

### CV04

Os selos fictícios permanecem textuais. Erros, desatualização e falha de cópia foram reconhecíveis pelos rótulos, instruções, associações e ações que acompanham cada estado. O fallback expôs uma seleção explícita. [T06](#t06), [T08](#t08), [T10](#t10)

### CV05

O painel preservou leitura e alvos durante o refluxo, as interações com texto a 200%, os viewports equivalentes a zoom e o movimento reduzido. [T12](#t12)

**Pendente.** Repetir refluxo com zoom nativo a 200% e 400%.

## Concorrência da área de transferência

Os quatro cenários do Playwright chamaram o botão durante a trava também por disparo direto de evento, além de teclado e clique. A mutação do elemento filho da única região de status do orçamento foi observada para verificar as atualizações de texto. As Promises do adaptador de teste permaneceram pendentes até o comando explícito de resolução ou rejeição.

| Cenário | Escritas enquanto a primeira estava pendente | Retorno da primeira | Após liberar |
| --- | --- | --- | --- |
| Repetição sem edição | 1 | Resolveu para a revisão vigente | 1 confirmação e foco no botão |
| Edição durante cópia | 1 | Resolução descartada | Resumo continuou desatualizado até regerar. Nova escrita levou apenas o texto atualizado |
| Edição e atualização durante cópia | 1 | Rejeição descartada | A nova revisão ficou disponível sem ativar fallback obsoleto |
| Limpeza e nova geração | 1 | Resolução descartada | Estado limpo e foco no seletor antes da nova geração. A nova tentativa copiou somente o novo resumo |

As duas escritas nos cenários com nova tentativa correspondem a revisões diferentes. Cada tentativa nova bem-sucedida produziu uma única atualização de sucesso no DOM. A comparação direta do texto fornecido ao adaptador e a cópia real no navegador estão em [T09](#t09).

## Estados e requisitos exercitados

| Estados | Requisitos | Evidência |
| --- | --- | --- |
| E01, E02, E03, E04 | RF01, RF02, RF04–RF06, RF11, RNF06, RNF09 | HTML inicial, âncoras, menu, tema, identificação fictícia e FAQ em [T01](#t01)–[T04](#t04) |
| E05, E06, E07, E08 | RF03, RF07, RF08, RNF01, RNF04 | Pré-seleção, preenchimento, avisos, erro e recuperação em [T05](#t05)–[T07](#t07) |
| E09, E10 | RF09, RNF05, RNF08 | Resumo local em texto e invalidação após edição em [T07](#t07)–[T08](#t08) |
| E11, E12, E16 | RF10, RF12, RNF01, RNF04 | Área de transferência, fallback e concorrência em [T09](#t09), [T10](#t10) e [T15](#t15) |
| E13, E15 | RF09, RF12, RNF04, RNF05 | Descarte e limpeza em [T11](#t11), [T14](#t14) e [S01](#s01) |
| E14 | RNF01, RNF02, RNF03, RNF07 | Refluxo, foco, movimento reduzido e métricas em [T12](#t12), [T13](#t13) e [D01](#d01) |
| Verificabilidade | RNF10 | Comandos executados e ambiente em [E01](#e01) |

## Capturas de produção

A bancada foi capturada em 1440 CSS px com o mesmo pedido fictício preenchido, após gerar o resumo. [Tema claro](evidencias/f01-incremento-3/orcamento-claro.webp) · [Tema escuro](evidencias/f01-incremento-3/orcamento-escuro.webp)

## Decisões, correções e ferramentas

- Primeiro, a suíte foi escrita e executada sem os módulos de domínio. Após a implementação, passou 12/12 antes de o formulário ser integrado. A validação e o formato são testáveis em Node. A trava adquire a revisão de forma síncrona antes da escrita e libera em `finally`, preservando o estado da operação mesmo se a interface mudar.
- O primeiro ensaio de ampliação mostrou que o cabeçalho aderente podia ultrapassar a margem reservada e encobrir o sumário e os campos. O cabeçalho agora usa a altura real para condicionar a aderência, e os links de erro movem o foco e alinham o campo. O reteste com texto a 200% passou em 320, 768, 1024, 1279, 1280 e 1440 CSS px.
- O Chromium no Windows devolveu `CRLF` ao ler da área de transferência, embora o adaptador tenha recebido o texto com `LF`. A comparação de leitura foi ajustada para as quebras nativas. O formato do resumo e seu conteúdo foram preservados.
- Foram usados `padrao-frontend` e RepoCtx, Context7 para Node.js `node:test`, a documentação local instalada do Next.js, Playwright, Chrome DevTools, NVDA Auditor e Virtual Screen Reader Auditor.

## Fechamento e passagem

O verificador de jornada compara os 26 IDs de aceite. Os cinco critérios CV foram conferidos separadamente porque o verificador aceita um único caractere antes do número. Os resultados documentam a cobertura do incremento e preservam as pendências da auditoria integrada.
