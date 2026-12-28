# Direção visual e wireframes · Jornada F01 (Nexo Studio)

Etapa 13 (Aprovada em 2026-12-28 — DV01, DV02 e DV03 aprovadas com refinamentos; critérios visuais, acessibilidade e desempenho pendentes de verificação após implementação) · Origem [briefing-produto.md](../briefing-produto.md), [design-briefing-global.md](../design-briefing-global.md), [referencias.md](../design/referencias.md), [01-pedido-orcamento.md](01-pedido-orcamento.md), [01-pedido-orcamento-fluxos.md](01-pedido-orcamento-fluxos.md), [01-pedido-orcamento-ux-writing.md](01-pedido-orcamento-ux-writing.md) e [01-pedido-orcamento-copy.md](01-pedido-orcamento-copy.md) · Perfil site · Revisão 2026-12-28

> **Escopo desta etapa:** Definir personalidade visual, hierarquia tipográfica, ritmo entre seções, direção de mídia, comportamento de temas, estados visuais, microinterações e wireframes por largura crítica. Os valores hexadecimais definitivos e a matriz de contraste serão fechados na **Etapa 06 — Design System e Tokens**. Nenhum código de interface foi implementado nesta etapa.

---

## 1. Conceito visual e decisão distintiva da Nexo Studio

### Personalidade e posicionamento visual

- **Conceito central — "Precisão editorial com clareza operacional":** visual contemporâneo, tecnológico, sóbrio e sofisticado, que transmite rigor de engenharia e facilidade de leitura sem parecer um catálogo genérico de agência nem um formulário burocrático.
- **Decisão visual distintiva (assinatura da marca):**
  1. **Arquitetura de filetes e rótulos editoriais sóbrios:** divisores sutis de `1px` e sobrescritos tipográficos limpos (`Soluções`, `Diferenciais`, `Metodologia`, `Portfólio demonstrativo`, `Perguntas frequentes`, `Orçamento`) estruturam a página com ritmo de engenharia refinado. **Numeração é usada exclusivamente quando agrega compreensão de sequência real** — como nas 4 etapas da Metodologia (`01` a `04`), evitando números decorativos em seções ou serviços sem ordem obrigatória.
  2. **Uso cirúrgico do azul-violeta:** o destaque azul-violeta da marca (`DEC-01`) é reservado para **ações primárias**, **estado selecionado de solução**, **anel de foco acessível** e **sinais estruturais pontuais** — jamais em blocos extensos que prejudiquem contraste ou disputem atenção com alertas de erro/sucesso.
  3. **Ritmo alternado por função (anti-monotonia):** nenhuma seção repete o mesmo padrão de "grade de cards flutuantes" da seção anterior; cada bloco assume a geometria mais útil para a decisão da pessoa naquele ponto da jornada.

### O que aproveitar das referências (e o que rejeitar)

| Referência | O que incorporar à Nexo Studio | O que rejeitar explicitamente |
| --- | --- | --- |
| **Linear** (aprovada no briefing) | Espaço negativo generoso, contraste preciso de escala tipográfica, títulos curtos com `tracking` controlado, bordas sutis de `1px`, molduras de interface limpas e superfícies em camadas discretas. | Tema escuro exclusivo com textos secundários de baixo contraste, brilhos difusos (`glow`) decorativos sem função, transparências que prejudicam leitura e animações pesadas de rolagem. |
| **GOV.UK Design System** (aprovada no briefing) | Anatomia previsível do formulário: rótulo persistente acima do campo, texto auxiliar antes do controle, sumário de erros com filete lateral forte e links diretos, erro inline junto ao campo, largura de leitura controlada (`60–65ch`) e foco inconfundível. | Aparência estritamente governamental/rígida nas seções editoriais institucionais (Hero, Soluções, Metodologia e Portfólio). |
| **Referências locais (`design/referencias.md`)** | Atenção rigorosa ao contraste do azul-violeta em claro e escuro (estudo *Galaxy*), separação clara entre cor de marca e alertas semânticos (estudo *ORDEM*) e fluidez tipográfica em telas pequenas (estudo *GRAVYX*). | Copiar layout, scripts, fontes externas sem verificação ou blocos decorativos dos templates. |

---

## 2. Sistema tipográfico, densidade e espaço negativo

- **Família tipográfica:** `Geist` (sans-serif principal para títulos e corpo) + `Geist Mono` (exclusivamente para etapas numeradas da metodologia `01`–`04`, rótulos técnicos discretos e contagem informativa de caracteres), sempre com fallback local de sistema (`system-ui`, `ui-monospace`) via `next/font` como critério para evitar CLS (`RNF07`, a verificar em build real).
- **Hierarquia de escala (em `rem`, compatível com ampliação a 200% e zoom 400%):**
  - `H1` (Hero): escala fluida `clamp(2rem, 4.2vw, 3.25rem)`, peso `700`, `line-height: 1.12`, `letter-spacing: -0.03em`, `max-width: 18ch`–`22ch` para leitura em 2 a 3 linhas.
  - `H2` (Títulos de seção): `clamp(1.5rem, 2.8vw, 2.25rem)`, peso `600`, `line-height: 1.2`, `letter-spacing: -0.02em`.
  - `H3` (Serviços, projetos, etapas e subtítulos): `1.125rem` a `1.25rem`, peso `600`, `line-height: 1.3`.
  - **Corpo e apoio:** `1rem` (`16px` base), `line-height: 1.6` (apoio do Hero em `1.125rem`), largura de leitura limitada a `58ch`–`65ch`.
  - **Metadados, textos auxiliares e selos (`Projeto fictício`, índice `01 / ...`):** `0.875rem` (evitando `0.75rem` em textos essenciais para preservar conforto visual).
- **Densidade e ritmo vertical (múltiplos de 4px):**
  - Container principal: largura máxima `75rem` (`1200px`) com margens laterais responsivas (`16px` em 320px → `24px` em mobile largo → `32px` em tablet → `48px` em desktop).
  - Respiro entre seções: `64px` a `96px` no mobile/tablet e `96px` a `128px` no desktop, criando pausas visuais claras entre leitura editorial e área de ação.
  - Regra de ouro: **zero alturas rígidas (`height` fixa)** em blocos com texto; todo elemento cresce verticalmente quando o texto é ampliado a 200% (`Estado E14`, `T12`).

---

## 3. Papel da cor e estratégia para temas claro e escuro (`DEC-01`, `DEC-02`)

| Papel visual | Tema claro (padrão sem preferência escura) | Tema escuro (`html[data-theme="dark"]`) | Regra de uso |
| --- | --- | --- | --- |
| **Fundo de página (`background`)** | Branco frio / gelo muito suave | Ardósia profunda (baixo cansaço visual; nunca preto puro `#000000`) | Base contínua com alternância sutil de faixas tonais para separar seções sem caixas excessivas. |
| **Superfície (`surface`)** | Branco puro com borda sutil `1px` | Ardósia elevada com borda sutil contrastante | Matriz de serviços, painéis de formulário/resumo, molduras de mídia e menu mobile. |
| **Texto principal e secundário** | Grafite profundo (principal) e ardósia médio-escuro (secundário) | Quase branco (principal) e cinza-azulado claro (secundário) | Contraste mínimo ≥ 4,5:1 em ambos os temas (`QA A03`). |
| **Destaque azul-violeta (marca)** | Índigo/azul-violeta profundo sobre fundo claro (botão primário com texto branco ≥ 4,5:1) | Azul-violeta luminoso calibrado para escuro (texto sobre botão ou fundo mantendo ≥ 4,5:1) | Exclusivo para CTA primário, serviço selecionado, foco e marcadores sutis. |
| **Contorno de foco (`focus-ring`)** | Anel espesso (`3px`) com `outline-offset: 2px–3px` contrastante | Anel claro/azul-violeta de alto contraste separado do preenchimento | Sempre visível em `:focus-visible`, nunca oculto por `overflow: hidden` nem pelo cabeçalho. |
| **Semânticos (erro, sucesso, alerta, info)** | Tons escuros em superfície neutra + filete lateral/ícone + texto explícito | Tons luminosos em superfície escura neutra + filete lateral/ícone + texto explícito | Nunca depender apenas de cor; `Estado E07` (erro), `E10` (desatualizado/alerta), `E11` (sucesso), `E12` (erro/fallback). |

---

## 4. Ritmo editorial entre seções (composição variada)

Para evitar a repetição indiscriminada de "cards iguais" em todas as seções, cada faixa usa uma composição própria alinhada à sua tarefa:

| Banda | Seção | Padrão de composição (Desktop) | Padrão em Tablet / Mobile | Justificativa de UX |
| --- | --- | --- | --- | --- |
| **0** | Cabeçalho (`<header>`) | Barra horizontal limpa (`sticky`, altura contida ~64px): Marca à esquerda, 5 links de âncora ao centro, botão `Tema escuro` (`aria-pressed`) à direita | Marca à esquerda + `Tema escuro` e `Menu` (`aria-expanded`) à direita; menu abre em painel recolhível abaixo do header | Acesso rápido a todas as seções e tema sem competir com o Hero; `scroll-margin-top` impede encobrir o foco (`CO06`). |
| **1** | Hero (Abertura) | Split assimétrico `7/5`: narrativa + CTAs à esquerda; **Vitrine de Precisão** (mockup estrutural da proposta) à direita | Coluna única: eyebrow demonstrativo → `H1` → apoio → CTAs empilhados/lado a lado → nota local → visual abaixo | Comunica proposta e natureza demonstrativa acima da dobra sem depender de imagem para leitura (`T01`). |
| **2** | Soluções (`#servicos`) | **Matriz arquitetônica 2×2** com divisores de `1px` compartilhados (sem sombras pesadas e sem numeração artificial), escopo objetivo e botão `Selecionar solução` | 2 colunas em tablet e `1024–1279px`; 1 coluna empilhada em mobile com divisores horizontais | Permite comparar os 4 serviços lado a lado sem impor hierarquia numérica inexistente e destaca qual solução está selecionada no formulário (`T05`). |
| **3** | Diferenciais da proposta | **Split editorial `4/8` aberto (sem caixas/cards)**: título ancorado à esquerda; 4 pilares em grade 2×2 aberta com filete superior fino e ícone linear mínimo | Coluna única com separadores sutis | Cria respiro visual imediato após a densidade estruturada da matriz de serviços. |
| **4** | Metodologia (`#metodologia`) | **Trilha sequencial horizontal em 4 colunas** ligada por linha-guia contínua numerada (`01` → `04`) | Eixo vertical contínuo à esquerda conectando os 4 passos | Reforça sensação de processo e previsibilidade sem repetir cartões fechados. |
| **5** | Portfólio demonstrativo (`#portfolio`) | **Faixas de estudo de caso (`6/6`)**: aviso `NEXO_PORTFOLIO_FICTICIO` no topo + 3 faixas horizontais amplas alternando mídia (`16:10`) e narrativa, cada uma com selo textual permanente `Projeto fictício` | Mídia no topo (`16:10`) + selo `Projeto fictício` + texto abaixo | Dá destaque visual real aos 3 projetos fictícios (fotografias/mockups) com leitura confortável e igualdade de peso. |
| **6** | Perguntas frequentes (`#faq`) | **Split `4/8`**: título e introdução à esquerda; lista acordeão de 6 itens à direita separada apenas por linhas de `1px` | Título no topo + lista acordeão em coluna única | Escaneamento rápido de objeções sem ruído visual de caixas individuais (`T04`). |
| **7** | Orçamento e Resumo (`#orcamento`) | **Bancada dupla `7/5`**: formulário padrão GOV.UK à esquerda (`max-width` confortável para campos) + painel de **Resumo do pedido** à direita (`position: sticky` condicionado apenas a viewports com largura `>= 1280px` e altura suficiente sem prejudicar leitura, foco, ampliação ou conteúdos extensos) | Em `1024–1279px`: bancada dupla sem `sticky` restritivo (ou empilhada se necessário sob zoom); em tablet/mobile: formulário no topo e painel de Resumo imediatamente abaixo | Mantém preenchimento focado e visibilidade direta do resultado local e da ação de cópia sem risco de cortar conteúdo extenso ou encobrir foco (`T06`–`T11`, `T14`–`T15`). |
| **8** | Rodapé (`<footer>`) | Grade enxuta em 2 zonas: marca + links de seção no topo; nota demonstrativa e de privacidade na base | Empilhamento vertical limpo com divisores sutis | Fecha a página reforçando transparência sem adicionar links inexistentes. |

---

## 5. Direção artística para fotografias, mockups, ilustrações e iconografia (`DEC-06`)

Conforme `DEC-06`, a direção visual **não se restringe a SVGs**: combina mockups de interface autorais, fotografias editoriais licenciadas/originais e ilustrações vetoriais leves, obedecendo a critérios de acessibilidade, identidade e desempenho (`LCP <= 2,5 s`, `CLS <= 0,1`):

| Área | Tipo de ativo proposto | Direção estética e adaptação de tema | Requisito técnico e de acessibilidade |
| --- | --- | --- | --- |
| **Hero — Vitrine de Precisão** | Composição autoral e sofisticada em camadas representando exclusivamente as 4 frentes reais da Nexo Studio (estrutura de site institucional, bloco focal de landing page, anatomia de fluxo/formulário de sistema web e especificação de componentes de UI/UX Design) — **proibidos dashboards genéricos, gráficos ou métricas inventadas** | Moldura arquitetônica limpa de `1px`, planos neutros em camadas e destaque azul-violeta cirúrgico; adapta-se nativamente aos temas claro e escuro. | Dimensões explícitas (`aspect-ratio: 4/3` ou `16/11`), sem texto essencial ilegível; se puramente ilustrativo, `aria-hidden="true"`, ou legenda curta acessível; metas `LCP <= 2,5 s` e `CLS <= 0,1` a validar em build real. |
| **Portfólio 1 · Clínica Aurora Saúde** | Mockup de site institucional em moldura desktop/mobile combinando fotografia editorial limpa de ambiente clínico iluminado (original ou licença compatível) | Atmosfera serena, tipografia limpa e alto contraste; moldura neutra que funciona nos temas claro e escuro. | `next/image` otimizado (`AVIF`/`WebP`), `aspect-ratio: 16/10` fixo, `alt` descrevendo o conceito fictício da interface (ex.: *"Mockup demonstrativo fictício do site da Clínica Aurora Saúde exibindo especialidades e preparo para consultas"*). |
| **Portfólio 2 · Oficina Brasa & Grão** | Mockup de landing page combinando fotografia editorial de café artesanal com paleta quente controlada dentro de moldura neutra | Contraste entre fotografia tátil de produto e sobriedade da grade Nexo Studio; sem filtros agressivos nem texto ilegível sobre foto. | `next/image` com `sizes` responsivos, `aspect-ratio: 16/10`, `alt` informativo e licença registrada antes da implementação. |
| **Portfólio 3 · Painel Vereda Operações** | Mockup autoral de interface de sistema web (tabela limpa, filtros, estados e resumo operacional) em variante clara ou escura | Reforça a capacidade em **Sistemas web** e **UI/UX Design** com estética de precisão inspirada em ferramentas modernas. | Alta nitidez sem texto microscópico essencial, `aspect-ratio: 16/10`, `alt` informativo descrevendo a tela fictícia de acompanhamento operacional. |
| **Iconografia (Diferenciais, UI, controles)** | Ícones lineares minimalistas (`stroke-width: 1.5px–1.75px`, `20px` ou `24px`, cantos consistentes) | Herdam `currentColor` para respeitar claro, escuro e alto contraste. | Sempre `aria-hidden="true"` quando acompanhados de rótulo visível; nunca substituir rótulo em ação ambígua. |

---

## 6. Wireframes anotados por largura crítica

### 6.1 Desktop (`>= 1280 CSS px` — grade de 12 colunas, `max-width: 1200px`)

```text
[Tab 1: Pular para o conteúdo principal (visível no foco)]
+----------------------------------------------------------------------------------+
| HEADER (sticky ~64px, scroll-margin-top nas âncoras)                             |
| [Nexo Studio]      Soluções  Como trabalhamos  Portfólio  FAQ  Orçamento  [Tema] |
+----------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------+
| HERO (Split 7 cols / 5 cols — espaço negativo amplo)                             |
| +---------------------------------------+  +-----------------------------------+ |
| | Nexo Studio · Projeto demonstrativo   |  |  [VITRINE DE PRECISÃO — 4:3]      | |
| |                                       |  |  Mockup estrutural limpo da       | |
| | Sites e sistemas web para apresentar  |  |  proposta Nexo Studio             | |
| | seu negócio e organizar sua operação. |  |  (adapta-se ao tema claro/escuro) | |
| |                                       |  |                                   | |
| | Apoio destacando landing pages e      |  +-----------------------------------+ |
| | UI/UX Design + natureza experimental. |                                        |
| |                                       |                                        |
| | [Conheça nossas soluções] [Monte...]  |                                        |
| | Nota: sem cadastro nem envio remoto.  |                                        |
| +---------------------------------------+                                        |
+----------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------+
| SOLUÇÕES · Encontre a solução para seu projeto (#servicos)                         |
| Matriz 2x2 com divisores 1px (sem sombras pesadas nem numeração artificial)      |
| +---------------------------------------+--------------------------------------+ |
| | Sites institucionais                  | Landing pages                        | |
| | Resumo + Indicado para + Entrega      | Resumo + Indicado para + Entrega     | |
| | [Selecionar solução]  (estado ativo)  | [Selecionar solução]                 | |
| +---------------------------------------+--------------------------------------+ |
| | Sistemas web                          | UI/UX Design                         | |
| | Resumo + Indicado para + Entrega      | Resumo + Indicado para + Entrega     | |
| | [Selecionar solução]                  | [Selecionar solução]                 | |
| +---------------------------------------+--------------------------------------+ |
+----------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------+
| DIFERENCIAIS · Split aberto 4 cols / 8 cols (sem caixas/cards)                   |
| +-----------------------+  +-------------------------+-------------------------+ |
| | Como cuidamos de      |  | — Escopo visível        | — Acessibilidade inicial| |
| | cada entrega          |  | Texto objetivo          | Texto objetivo          | |
| | Introdução curta      |  +-------------------------+-------------------------+ |
| |                       |  | — Leitura em telas      | — Base técnica limpa    | |
| |                       |  | Texto objetivo          | Texto objetivo          | |
| +-----------------------+  +-------------------------+-------------------------+ |
+----------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------+
| METODOLOGIA · Como funciona o desenvolvimento (#metodologia)                     |
| Trilha sequencial numerada (numeração funcional pela ordem real das etapas):     |
| (01)----------------- (02)----------------- (03)----------------- (04)           |
| Entendimento          Fluxos e visual       Desenvolvimento       Revisão        |
| e recorte             estruturado           acessível             e entrega      |
+----------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------+
| PORTFÓLIO DEMONSTRATIVO · Exemplos de projetos demonstrativos (#portfolio)       |
| [Aviso NEXO_PORTFOLIO_FICTICIO: Projetos demonstrativos fictícios...]            |
|                                                                                  |
| Faixa 1 (6/6): [Mockup/Foto 16:10]     | [Projeto fictício] · Site institucional |
|                                        | Clínica Aurora Saúde + foco             |
| Faixa 2 (6/6): [Projeto fictício] · LP | [Mockup/Foto 16:10]                     |
|                Oficina Brasa & Grão    |                                         |
| Faixa 3 (6/6): [Mockup UI 16:10]       | [Projeto fictício] · Sistemas · UI/UX   |
|                                        | Painel Vereda Operações + foco          |
+----------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------+
| PERGUNTAS FREQUENTES · Split 4 cols / 8 cols (#faq)                              |
| +-----------------------+  +---------------------------------------------------+ |
| | Perguntas frequentes  |  | O formulário envia automaticamente?           [+] | |
| | Respostas diretas     |  | ------------------------------------------------- | |
| | sobre o site e        |  | Posso montar sem saber qual serviço?          [+] | |
| | orçamento local.      |  | ------------------------------------------------- | |
| |                       |  | Demais 4 perguntas (divisores 1px, >= 48px)   [+] | |
| +-----------------------+  +---------------------------------------------------+ |
+----------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------+
| ORÇAMENTO · Monte seu pedido de orçamento (#orcamento)                           |
| Bancada dupla 7 cols (Formulário GOV.UK) / 5 cols (Resumo; sticky só se seguro)  |
| +---------------------------------------+  +-----------------------------------+ |
| | [Aviso NEXO_PRIVACIDADE_LOCAL]        |  | Copie o resumo do seu projeto     | |
| | Todos os campos são obrigatórios.     |  |                                   | |
| |                                       |  | [Estado E06: Resumo ainda não     | |
| | (Quando E07: SUMÁRIO DE ERROS focado  |  |  gerado / ou E09: Texto puro /    | |
| |  com filete 4px e links aos campos)   |  |  ou E10: Faixa desatualizado com  | |
| |                                       |  |  cópia bloqueada / ou E12: falha  | |
| | Tipo de serviço (select + ajuda)      |  |  + textarea readonly selecionável]| |
| | Objetivo do projeto (input + ajuda)   |  |                                   | |
| | Descrição (textarea + ajuda + cont.)  |  | [Copiar resumo / Copiando...]     | |
| | Prazo desejado (select + ajuda)       |  | (Região aria-live="polite" única) | |
| |                                       |  +-----------------------------------+ |
| | [Gerar / Atualizar resumo] [Limpar]   |                                        |
| +---------------------------------------+                                        |
+----------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------+
| FOOTER: [Nexo Studio + descrição]   |   Links reais (#servicos..#orcamento)      |
| Nota: Projeto experimental e demonstrativo. Portfólio fictício. Sem rastreamento.|
+----------------------------------------------------------------------------------+
```

### 6.2 Larguras intermediárias (`1024–1279 CSS px`, verificação explícita em `1024px` e `1279px`)

- **Cabeçalho:** navegação horizontal completa visível sem quebra em duas linhas nem colisão com o botão `Tema escuro`; espaçamento fluido entre links.
- **Hero:** mantém split assimétrico (`7/5` ou `6/6`) com padding lateral reduzido (`24px`–`32px`) para que o `H1` não quebre em excesso de linhas e a **Vitrine de Precisão** permaneça equilibrada.
- **Soluções e Diferenciais:** matriz `2×2` em Soluções; Diferenciais em split `4/8` ou título acima + grade `2×2` caso a coluna lateral fique estreita em `1024px`.
- **Metodologia e Portfólio:** trilha horizontal `4 colunas` em Metodologia (verificando ausência de truncamento em `1024px`, caindo para `2×2` se necessário) e faixas `6/6` em Portfólio.
- **Orçamento (`#orcamento`):** bancada `7/5` **sem `position: sticky` restritivo** (posicionamento estático por padrão nessa faixa, evitando cortar resumos longos ou o fallback manual em telas de notebooks compactos `1024×768` / `1279×720`).

### 6.3 Tablet (`768–1023 CSS px`)

- **Cabeçalho:** marca à esquerda; links ou menu compacto conforme espaço disponível + botão `Tema escuro` sempre visível e com alvo ≥ 44×44 CSS px.
- **Hero:** empilha em 1 coluna (`eyebrow → H1 → apoio → CTAs lado a lado → nota → Vitrine de Precisão 16:10` centralizada) para evitar esmagamento de texto.
- **Soluções:** mantém matriz `2×2` limpa.
- **Diferenciais:** título acima + grade `2×2` aberta abaixo.
- **Metodologia:** trilha `2×2` ou eixo vertical limpo (preferível eixo vertical ou `2×2` com conectores claros sem colidir texto).
- **Portfólio:** 3 faixas empilhadas (`mídia 16:10` acima + selo `Projeto fictício` e texto abaixo, largura máxima confortável).
- **FAQ e Orçamento:** passam a 1 coluna sequencial (`Formulário` → `Painel de Resumo` logo abaixo do botão primário), preservando foco e largura ideal de leitura dos campos (`max-width: 42rem`).

### 6.4 Mobile e largura crítica (`320–767 CSS px`, validado a `320 CSS px`)

```text
+-----------------------------------+
| [Nexo Studio]    [Tema]  [Menu]   |  <-- Alvos >= 44x44px; Menu abre painel
+-----------------------------------+      com Escape devolvendo foco ao gatilho
| (Quando E02 aberto:               |
|  Soluções / Como trabalhamos /    |
|  Portfólio / FAQ / Orçamento      |
|  [Fechar] )                       |
+-----------------------------------+
| Nexo Studio · Projeto demonstr.   |
| Sites e sistemas web para         |
| apresentar seu negócio e          |
| organizar sua operação.           |
|                                   |
| Apoio (inclui landing pages e     |
| UI/UX Design + aviso experimental)|
|                                   |
| [   Conheça nossas soluções    ]  |  <-- Largura total, altura >= 44px
| [ Monte seu pedido de orçamento]  |
| Nota local sem cadastro/envio.    |
|                                   |
| [ Vitrine de Precisão — 16:10  ]  |
+-----------------------------------+
| SOLUÇÕES (1 coluna, sem números)    |
| Cada item com botão largura total |
+-----------------------------------+
| DIFERENCIAIS (1 coluna)           |
+-----------------------------------+
| METODOLOGIA (eixo vertical 01-04) |
| 01 | Entendimento                 |
| 02 | Fluxos e visual              |
| 03 | Desenvolvimento              |
| 04 | Revisão e entrega            |
+-----------------------------------+
| PORTFÓLIO (aviso + 3 blocos)      |
| [Mídia 16:10]                     |
| [Projeto fictício] · Categoria    |
| Título + Resumo + Foco            |
+-----------------------------------+
| FAQ (6 itens acordeão >=48px)     |
+-----------------------------------+
| ORÇAMENTO                         |
| [Aviso NEXO_PRIVACIDADE_LOCAL]    |
| [Sumário de erros (quando E07)]   |
| Campo 1..4 (rótulo acima, ajuda   |
| abaixo, erro com barra 4px)       |
| [       Gerar resumo           ]  |
| [      Limpar formulário       ]  |
|                                   |
| --- PAINEL DE RESUMO ------------ |
| Copie o resumo do seu projeto     |
| [Bloco de resumo ou estados       |
|  E06 / E09 / E10 / E11 / E12]     |
| (Em E12: textarea readonly +      |
|  [Selecionar texto] + instrução   |
|  toque e segure no celular)       |
| [       Copiar resumo          ]  |
+-----------------------------------+
| FOOTER (1 coluna + nota legal)    |
+-----------------------------------+
```

---

## 7. Comportamento sob estresse visual, estados críticos e recuperação

| Condição crítica | Reorganização visual obrigatória | Critério relacionado |
| --- | --- | --- |
| **Largura 320 CSS px** | Empilhamento em 1 coluna, botões em largura total (`min-height: 44px`), `overflow-wrap: anywhere` em palavras longas/URLs coladas no resumo, zero rolagem horizontal. | `E14`, `T12`, `QA A04` |
| **Texto a 200% e zoom 400% (de 1280px)** | Breakpoints fluem para layout de coluna única naturalmente (320 CSS px efetivos a 400%), cabeçalho mantém links acessíveis no menu recolhível sem sobrepor conteúdo, nenhuma caixa corta texto. | `E14`, `T12`, `QA A04` |
| **Erro de validação (`Estado E07`)** | Sumário de erros aparece no topo do formulário com filete lateral vermelho de `4px`, recebe foco (`tabindex="-1"`) sem ser encoberto pelo header (`scroll-margin-top`), lista links para cada campo inválido; cada campo com erro ganha borda semântica de erro + mensagem abaixo associada via `aria-describedby`. | `E07`, `E08`, `T06`, `QA A06` |
| **Resumo desatualizado (`Estado E10`)** | Faixa de alerta (`warning` + ícone + texto `NEXO_RESUMO_DESATUALIZADO`) acima do texto do resumo (que recebe aparência atenuada indicando versão anterior), botão primário do formulário muda para `Atualizar resumo` e botão `Copiar resumo` exibe `aria-disabled="true"` (mantendo foco alcançável e bloqueando a cópia). | `E10`, `DEC-04`, `T08` |
| **Cópia pendente / corrida (`E11`, `E16`)** | Botão `Copiar resumo` troca texto para `Copiando resumo…` com `aria-busy="true"` e `aria-disabled="true"` (sem `disabled` nativo), preservando o foco; se houver alteração enquanto pendente, exibe `NEXO_COPIA_BLOQUEADA_PENDENTE` ou `NEXO_RESUMO_DESATUALIZADO` sem anunciar sucesso falso. | `E11`, `E16`, `T09`, `T15` |
| **Falha na cópia (`Estado E12`)** | Alerta de erro claro (`NEXO_COPIA_FALHA`) + abertura do fallback manual (`<textarea readonly>` com altura confortável, contraste total e botão `Selecionar texto` + instrução `NEXO_COPIA_MANUAL` cobrindo desktop e celular). | `E12`, `T10` |
| **Redimensionamento com menu aberto (`CO05`)** | Ao cruzar o breakpoint de desktop (`>= 1024px`), o painel mobile fecha automaticamente e sincroniza `aria-expanded="false"`, sem travar rolagem nem deixar foco perdido. | `E02`, `CO05`, `T02` |

---

## 8. Proposta de animações e microinterações (`prefers-reduced-motion`)

| Interação | Movimento proposto (modo padrão) | Duração e curva | Comportamento em `prefers-reduced-motion: reduce` |
| --- | --- | --- | --- |
| Hover e foco em links, botões e quadrantes de serviço | Transição sutil de cor de borda e fundo; zero deslocamento vertical brusco que cause tremor. | `120ms` · `cubic-bezier(.2, 0, 0, 1)` | Troca imediata (`0ms`), foco preservado. |
| Abertura/fechamento do menu mobile e FAQ | Expansão suave de opacidade/altura curta com rotação do indicador `+`/`−` ou chevron. | `160ms` · `cubic-bezier(.2, 0, 0, 1)` | Abre/fecha instantaneamente (`0ms`), estado final imediato. |
| Seleção de solução (`#servicos` → `#orcamento`) | Rolagem até o formulário + breve realce de borda azul-violeta no campo `Tipo de serviço` confirmando a atualização. | `180ms` + realce sutil | Rolagem imediata (`scroll-behavior: auto`), indicação estática sem pulso/transição. |
| Transições do painel de resumo (`E06` → `E09` → `E10` → `E11`/`E12`) | Entrada discreta de opacidade no bloco de status sem mover controles clicáveis sob o cursor. | `150ms` · `cubic-bezier(.2, 0, 0, 1)` | Estado final imediato (`0ms`), mantendo todos os avisos e anúncios `aria-live`. |

*Exclusões intencionais:* sem animações de entrada que escondam texto inicialmente (`opacity: 0` bloqueando LCP), sem parallax, sem gradientes animados em loop contínuo.

---

## 9. Decisões visuais aprovadas (`DV01`–`DV03` — aprovadas em 2026-12-28)

1. **DV01 · Layout do Portfólio demonstrativo (`#portfolio`) — Aprovada:**
   - **Adotado:** faixas horizontais amplas `6/6` alternadas (3 projetos com peso igual), proporção `16:10` uniforme para mockups/fotografias e transição previsível para `1024px`, `768px` e `320 CSS px`.
2. **DV02 · Disposição do painel de Resumo (`#orcamento`) — Aprovada com refinamento de `sticky`:**
   - **Adotado:** bancada dupla `7/5` no desktop (empilhada em tablet/mobile). `position: sticky` no painel de resumo é **condicionado** exclusivamente a viewports largas e altas (`>= 1280px` e altura suficiente) e **somente quando não comprometer leitura, foco, ampliação de texto a 200% ou acesso a conteúdos extensos** (como descrição de 1.000 caracteres + fallback manual); caso contrário, permanece em fluxo estático seguro.
3. **DV03 · Recurso visual do Hero (Vitrine de Precisão) — Aprovada com refinamento autoral:**
   - **Adotado:** composição autoral e visualmente sofisticada representando diretamente os 4 serviços reais da Nexo Studio (`Sites institucionais`, `Landing pages`, `Sistemas web` e `UI/UX Design`) com suporte nativo aos temas claro e escuro — **sem mockups genéricos de dashboards, métricas inventadas ou interfaces desvinculadas dos serviços**.
4. **Refinamentos complementares aprovados:**
   - Numeração restrita a sequências reais (etapas `01`–`04` da Metodologia).
   - Verificação explícita nas larguras intermediárias **`1024px` e `1279px`**.
   - Requisitos de acessibilidade e desempenho tratados estritamente como **critérios verificáveis a comprovar na auditoria**, nunca como resultados já comprovados.

---

## 10. Componentes reutilizáveis previstos e critérios visuais testáveis

### Inventário de componentes reutilizáveis (para Etapas 06, 07 e 11)

1. `SiteHeader` (skip link, marca, navegação desktop, menu mobile acessível `E02` e `ThemeToggle` com nome estável + `aria-pressed` `E03`).
2. `SectionHeader` (rótulo editorial discreto sem numeração decorativa, `H2` e texto introdutório com largura controlada).
3. `HeroSection` + `HeroVisualPreview` (composição autoral dos 4 serviços reais responsiva a tema, sem dashboards/métricas inventadas).
4. `ServiceMatrix` (matriz arquitetônica 2×2 sem numeração artificial e com estado selecionado `E05`).
5. `ValuePillars` (grade aberta sem cards para os 4 diferenciais).
6. `MethodologyTrack` (trilha sequencial numerada `01`–`04` horizontal/vertical).
7. `PortfolioCaseRow` (faixa 6/6 com mídia `16:10`, selo textual `Projeto fictício` e foco da demonstração `E04`).
8. `FaqAccordion` (6 perguntas com divisores `1px`, alvo ≥ 48px e estado acessível `E04`).
9. `QuoteWorkbench` (`ErrorSummary` estilo GOV.UK `E07`, `FormField` com rótulo/ajuda/erro inline `E06`–`E08`, `QuoteSummaryPanel` com `sticky` condicional seguro cobrindo `E06`/`E09`–`E12`/`E15`/`E16` e região `aria-live="polite"` única).
10. `SiteFooter` (links reais + nota institucional demonstrativa).

### Critérios visuais testáveis (metas a verificar após implementação — ainda não executados)

- **CV01 (`T01`, `T13`, `QA D01` — a verificar):** Abertura legível no HTML inicial sem ocultar texto por animações; mídia com `aspect-ratio` reservado visando `CLS <= 0,1` e `LCP <= 2,5 s` a comprovar no build de produção.
- **CV02 (`T02`, `T05`, `T06`, `QA A01` — a verificar):** Cabeçalho sticky nunca encobre foco de âncoras, campos ou sumário de erros (`scroll-margin-top` validado) e `sticky` condicional do resumo não corta conteúdo extenso nem atrapalha foco/zoom.
- **CV03 (`T03`, `QA A03` — a verificar):** Contraste ≥ 4,5:1 (texto normal) e ≥ 3:1 (texto grande, bordas de controle e foco) nos temas claro, escuro e alto contraste/forced-colors, com separação inequívoca entre azul-violeta de marca e cores semânticas.
- **CV04 (`T04`, `T08`, `T10`, `QA C01` — a verificar):** Selo `Projeto fictício`, erro de campo, estado `Resumo desatualizado` e fallback manual permanecem compreensíveis sem depender de cor.
- **CV05 (`T12`, `QA A04`, `QA A05` — a verificar):** Zero corte ou rolagem horizontal em `320 CSS px`, `768px`, **`1024px`**, **`1279px`**, `>= 1280px`, texto a `200%` e zoom `400%`; alvos interativos ≥ 44×44 CSS px sempre que possível; `prefers-reduced-motion: reduce` zera transições e desativa smooth scroll.

---

## 11. Avaliação do Figma MCP e ferramentas complementares

| Ferramenta | Indicação nesta etapa (13) | Indicação nas próximas etapas | Motivo técnico |
| --- | --- | --- | --- |
| **Figma MCP** | **Não obrigatório / dispensável agora** | Opcional apenas se você decidir criar ou aprovar frames no Figma antes da implementação | O briefing não referencia arquivo Figma existente; os wireframes anotados e a direção visual local atendem completamente à etapa sem criar dependência externa. |
| **`node padrao-frontend/qa/gerar-previa.mjs`** | Dispensável agora | **Recomendado na Etapa 06 (Tokens)** | Permite inspecionar visualmente tokens e contrastes localmente sem sobrescrever o guia base. |
| **Context7 MCP** | Dispensável agora | **Recomendado nas Etapas 06 e 11** | Consultar documentação oficial do Tailwind CSS 4 (`@theme inline`, `@custom-variant dark`) e Next.js 16 (`next/font`, `next/image`, Metadata API). |
| **Playwright / Chrome DevTools / NVDA Auditor MCPs** | Dispensáveis agora | **Recomendados nas Etapas 07, 11 e 12** | Validar responsividade (`320px`), zoom, foco, contraste, Lighthouse mobile e fala real no NVDA (`QA A02`). |
| **Contextify local (0.3.5)** | Não inicializado (decisão mantida) | Conferência manual de referências | Limitação upstream no Windows nativo já registrada na Spec F01. |
