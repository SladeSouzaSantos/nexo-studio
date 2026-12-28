# Design System e Tokens · Nexo Studio (Jornada F01)

Etapa 06 (Aprovada em 2026-12-28 com refinamentos de fonte única de tokens, forced-colors completo e cabeçalho seguro na prévia; testes visuais/navegador e critérios da aplicação pendentes da Etapa 11–12) · Origem [briefing-produto.md](../briefing-produto.md), [design-briefing-global.md](../design-briefing-global.md), [tokens.css](../design/tokens.css), [01-pedido-orcamento.md](01-pedido-orcamento.md), [01-pedido-orcamento-ux-writing.md](01-pedido-orcamento-ux-writing.md) e [01-pedido-orcamento-direcao-visual.md](01-pedido-orcamento-direcao-visual.md) · Folha de tokens [nexo-tokens.css](../design/nexo-tokens.css) · Prévia local [previa-nexo-studio.html](../design/previa-nexo-studio.html) · Revisão 2026-12-28

> **Preservação da base canônica e fonte única de verdade (`DEC-01`):** Os arquivos globais do padrão ([tokens.css](../design/tokens.css), [tailwind-v4.css](../design/tailwind-v4.css), [design-briefing-global.md](../design-briefing-global.md) e [guia.html](../design/guia.html)) permanecem intactos, mantendo `npm run qa:base` funcional. Para a **Nexo Studio**, deve existir **uma única fonte de verdade** dos tokens específicos da marca: nesta etapa documental ela vive em [nexo-tokens.css](../design/nexo-tokens.css) e, na Etapa 11, será promovida para arquivo único no código-fonte (`src/styles/nexo-tokens.css`, importado por `src/styles.css`), sem manter duas cópias concorrentes editadas em paralelo.

---

## 1. Arquitetura em três camadas de tokens

| Camada | Prefixo | Papel | Regra de manutenção |
| --- | --- | --- | --- |
| **Primitivos** | `--nexo-raw-*` | Valores brutos de cor (escalas Slate, Indigo Técnico e semânticos) | Nunca consumidos diretamente por componentes; servem apenas como fonte para tokens semânticos. |
| **Semânticos** | `--ds-*` (contrato padrão) e `--nexo-*` (extensões da marca) | Papéis funcionais de superfície, texto, bordas, foco, marca, feedback, tipografia, espaço e movimento | Alternados automaticamente entre `:root` (claro), `html[data-theme="dark"]` (escuro), `prefers-contrast: more` e `forced-colors: active`. |
| **Componentes** | `--nexo-comp-*` | Contratos visuais de cabeçalho, botões, campos, painéis, alertas (`4px`), resumo e selos | Referenciam exclusivamente tokens semânticos, evitando referências circulares e duplicação. |

---

## 2. Paleta de cores nos temas claro e escuro e identidade azul-violeta

### Papéis centrais (`--ds-*` especializados para a Nexo Studio)

| Papel semântico | Token | Claro (`:root`) | Escuro (`[data-theme="dark"]`) | Uso previsto |
| --- | --- | --- | --- | --- |
| Fundo de página | `--ds-background` | `#F8FAFC` | `#0B1120` | Base da página (ardósia profunda no escuro, sem preto puro). |
| Superfície principal | `--ds-surface` | `#FFFFFF` | `#131C31` | Cabeçalho, matriz de serviços, campos, painéis e menu mobile. |
| Texto principal | `--ds-foreground` | `#0F172A` | `#F8FAFC` | Títulos, rótulos, valores de campos e texto principal. |
| Texto secundário | `--ds-muted` | `#475569` | `#CBD5E1` | Textos de apoio, instruções auxiliares e metadados. |
| Divisória decorativa | `--ds-border` | `#CBD5E1` | `#2B3954` | Filetes `1px` entre seções, matriz de serviços e FAQ. |
| Contorno de controle | `--ds-control-border` | `#64748B` | `#8B9BB4` | Bordas funcionais de `input`, `select`, `textarea` e botões secundários. |
| **Ação primária (marca)** | `--ds-primary` | `#4338CA` | `#A5B4FC` | Botão primário (`Conheça nossas soluções`, `Gerar resumo`, `Copiar resumo`). |
| **Ação primária hover** | `--ds-primary-hover` | `#3730A3` | `#C7D2FE` | Hover de ação primária. |
| **Texto sobre primária** | `--ds-primary-foreground` | `#FFFFFF` | `#0B1120` | Rótulo e ícone sobre `--ds-primary` / `--ds-primary-hover` / `--nexo-primary-active`. |
| **Anel de foco** | `--ds-focus-ring` | `#4338CA` | `#A5B4FC` | Contorno `:focus-visible` de `3px` com `outline-offset: 3px`. |
| Sucesso | `--ds-success` | `#166534` | `#86EFAC` | Cópia confirmada (`E11`) — sempre com texto e ícone. |
| Erro | `--ds-error` | `#B91C1C` | `#FCA5A5` | Validação (`E07`) e falha na cópia (`E12`) — sempre com texto e ícone. |
| Atenção / Alerta | `--ds-warning` | `#92400E` | `#FCD34D` | Resumo desatualizado (`E10`) e interrupção/trava (`E16`). |
| Informação | `--ds-info` | `#1D4ED8` | `#93C5FD` | Notas informativas (`NEXO_PRIVACIDADE_LOCAL`, `NEXO_PORTFOLIO_FICTICIO`). |

### Extensões semânticas de superfície e estado (`--nexo-*`)

| Papel | Token | Claro | Escuro | Uso previsto |
| --- | --- | --- | --- | --- |
| Superfície sutil | `--nexo-surface-subtle` | `#F1F5F9` | `#1B2640` | Faixa alternada, bloco de resumo e preview estrutural. |
| Tinta de marca sutil | `--nexo-surface-brand-tint` | `#EEF2FF` | `#231F4D` | Estado selecionado de serviço (`E05`), hover leve e selo `Projeto fictício`. |
| Primária pressionada | `--nexo-primary-active` | `#312E81` | `#818CF8` | Estado `:active` do botão primário. |
| Texto/destaque da marca | `--nexo-brand-text` | `#4338CA` | `#A5B4FC` | Rótulo editorial de seção, links de destaque e selo técnico. |
| Borda selecionada | `--nexo-selected-border` | `#4338CA` | `#818CF8` | Contorno de serviço selecionado (`E05`) e destaque em foco. |
| Fundos semânticos | `--nexo-success-bg` / `-error-bg` / `-warning-bg` / `-info-bg` | `#F0FDF4` / `#FEF2F2` / `#FFFBEB` / `#EFF6FF` | `#0F291E` / `#33151A` / `#31230E` / `#122645` | Fundos neutros/suaves para banners e sumário de erros com filete lateral `4px`. |
| Indisponível (`aria-disabled`) | `--nexo-disabled-bg` / `-fg` / `-border` | `#E2E8F0` / `#475569` / `#64748B` | `#1E293B` / `#CBD5E1` / `#8B9BB4` | Botão `Copiar resumo` bloqueado em `E10` ou ocupado em `E11`/`E16`, mantendo legibilidade e foco preservado. |

---

## 3. Validação matemática de contraste (WCAG 2.2 AA — 78 pares verificados)

Verificação executada via script Node.js com fórmula oficial de luminância relativa WCAG 2.2 em **78 pares opacos** (39 no tema claro + 39 no tema escuro): **78 aprovados, 0 falhas**.

### Principais pares validados — Tema Claro

| Par (frente / fundo) | Hex | Razão calculada | Mínimo WCAG AA | Resultado |
| --- | --- | --- | --- | --- |
| `--ds-foreground` / `--ds-surface` | `#0F172A` / `#FFFFFF` | **17,85:1** | 4,5:1 | Aprovado |
| `--ds-foreground` / `--ds-background` | `#0F172A` / `#F8FAFC` | **17,06:1** | 4,5:1 | Aprovado |
| `--ds-muted` / `--ds-background` | `#475569` / `#F8FAFC` | **7,24:1** | 4,5:1 | Aprovado |
| `--ds-muted` / `--nexo-surface-brand-tint` | `#475569` / `#EEF2FF` | **6,78:1** | 4,5:1 | Aprovado |
| `--nexo-brand-text` / `--ds-surface` | `#4338CA` / `#FFFFFF` | **7,90:1** | 4,5:1 | Aprovado |
| `--nexo-brand-text` / `--nexo-surface-brand-tint` | `#4338CA` / `#EEF2FF` | **7,07:1** | 4,5:1 | Aprovado |
| `--ds-primary-foreground` / `--ds-primary` | `#FFFFFF` / `#4338CA` | **7,90:1** | 4,5:1 | Aprovado |
| `--ds-primary-foreground` / `--ds-primary-hover` | `#FFFFFF` / `#3730A3` | **9,93:1** | 4,5:1 | Aprovado |
| `--ds-primary-foreground` / `--nexo-primary-active` | `#FFFFFF` / `#312E81` | **11,42:1** | 4,5:1 | Aprovado |
| `--ds-control-border` / `--ds-background` | `#64748B` / `#F8FAFC` | **4,55:1** | 3,0:1 | Aprovado |
| `--ds-focus-ring` / `--nexo-surface-brand-tint` | `#4338CA` / `#EEF2FF` | **7,07:1** | 3,0:1 | Aprovado |
| `--ds-success` / `--nexo-success-bg` | `#166534` / `#F0FDF4` | **6,81:1** | 4,5:1 | Aprovado |
| `--ds-error` / `--nexo-error-bg` | `#B91C1C` / `#FEF2F2` | **5,91:1** | 4,5:1 | Aprovado |
| `--ds-warning` / `--nexo-warning-bg` | `#92400E` / `#FFFBEB` | **6,84:1** | 4,5:1 | Aprovado |
| `--ds-info` / `--nexo-info-bg` | `#1D4ED8` / `#EFF6FF` | **6,16:1** | 4,5:1 | Aprovado |
| `--nexo-disabled-fg` / `--nexo-disabled-bg` | `#475569` / `#E2E8F0` | **6,15:1** | 4,5:1 | Aprovado |

### Principais pares validados — Tema Escuro

| Par (frente / fundo) | Hex | Razão calculada | Mínimo WCAG AA | Resultado |
| --- | --- | --- | --- | --- |
| `--ds-foreground` / `--ds-background` | `#F8FAFC` / `#0B1120` | **18,00:1** | 4,5:1 | Aprovado |
| `--ds-foreground` / `--ds-surface` | `#F8FAFC` / `#131C31` | **16,21:1** | 4,5:1 | Aprovado |
| `--ds-muted` / `--ds-surface` | `#CBD5E1` / `#131C31` | **11,42:1** | 4,5:1 | Aprovado |
| `--ds-muted` / `--nexo-surface-brand-tint` | `#CBD5E1` / `#231F4D` | **10,29:1** | 4,5:1 | Aprovado |
| `--nexo-brand-text` / `--ds-surface` | `#A5B4FC` / `#131C31` | **8,51:1** | 4,5:1 | Aprovado |
| `--nexo-brand-text` / `--nexo-surface-brand-tint` | `#A5B4FC` / `#231F4D` | **7,66:1** | 4,5:1 | Aprovado |
| `--ds-primary-foreground` / `--ds-primary` | `#0B1120` / `#A5B4FC` | **9,45:1** | 4,5:1 | Aprovado |
| `--ds-primary-foreground` / `--ds-primary-hover` | `#0B1120` / `#C7D2FE` | **12,62:1** | 4,5:1 | Aprovado |
| `--ds-primary-foreground` / `--nexo-primary-active` | `#0B1120` / `#818CF8` | **6,31:1** | 4,5:1 | Aprovado |
| `--ds-control-border` / `--ds-surface` | `#8B9BB4` / `#131C31` | **6,01:1** | 3,0:1 | Aprovado |
| `--ds-focus-ring` / `--nexo-surface-brand-tint` | `#A5B4FC` / `#231F4D` | **7,66:1** | 3,0:1 | Aprovado |
| `--nexo-selected-border` / `--nexo-surface-brand-tint` | `#818CF8` / `#231F4D` | **5,12:1** | 3,0:1 | Aprovado |
| `--ds-success` / `--nexo-success-bg` | `#86EFAC` / `#0F291E` | **11,03:1** | 4,5:1 | Aprovado |
| `--ds-error` / `--nexo-error-bg` | `#FCA5A5` / `#33151A` | **8,76:1** | 4,5:1 | Aprovado |
| `--ds-warning` / `--nexo-warning-bg` | `#FCD34D` / `#31230E` | **10,57:1** | 4,5:1 | Aprovado |
| `--ds-info` / `--nexo-info-bg` | `#93C5FD` / `#122645` | **8,38:1** | 4,5:1 | Aprovado |
| `--nexo-disabled-fg` / `--nexo-disabled-bg` | `#CBD5E1` / `#1E293B` | **9,85:1** | 4,5:1 | Aprovado |

> **Limitação explícita:** a validação matemática cobre pares opacos de cor em folha de tokens. Contraste real sobre fotografias/mockups do portfólio, alto contraste do sistema operacional e renderização em navegador seguem como critérios a validar na Etapa 12 (`QA A03`).

---

## 4. Tipografia, escala e hierarquia visual

- **Famílias:** `--ds-font-sans` (`Geist` via `next/font/google`, fallback `system-ui, -apple-system, "Segoe UI", sans-serif`) e `--ds-font-mono` (`Geist Mono` via `next/font/google`, fallback `ui-monospace, SFMono-Regular, Consolas, monospace`).
- **Regra de uso de `Geist Mono`:** restrita a numeração sequencial real da Metodologia (`01`–`04`), rótulos técnicos curtos e contagem informativa de caracteres — nunca em parágrafos corridos nem em numeração decorativa.
- **Escala tipográfica (toda em `rem`, acompanhando ampliação a 200%):**

| Papel | Token | Valor | Peso | Entrelinha | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (`H1` Hero) | `--nexo-text-display` | `clamp(2rem, 4.2vw, 3.25rem)` | `700` | `1.12` | `-0.03em` |
| Seção (`H2`) | `--nexo-text-section` | `clamp(1.5rem, 2.8vw, 2.25rem)` | `600` | `1.2` | `-0.02em` |
| Subtítulo (`H3`) | `--ds-text-20` | `1.25rem` (`20px`) | `600` | `1.3` | `-0.01em` |
| Apoio do Hero | `--ds-text-18` | `1.125rem` (`18px`) | `400` | `1.6` | `0` |
| Corpo / Campos / Botões | `--ds-text-16` | `1rem` (`16px`) | `400` / `600` | `1.6` | `0` |
| Rótulos auxiliares / Selos | `--ds-text-14` | `0.875rem` (`14px`) | `500` / `600` | `1.5` | `0` / `0.08em` (eyebrow) |
| Metadado secundário | `--ds-text-12` | `0.75rem` (`12px`) | `500` | `1.4` | `0` (evitar em textos essenciais) |

---

## 5. Espaçamentos, dimensões, grid e breakpoints

- **Escala de espaço (múltiplos de 4px):** `4` (`0.25rem`), `8` (`0.5rem`), `12` (`0.75rem`), `16` (`1rem`), `24` (`1.5rem`), `32` (`2rem`), `48` (`3rem`), `64` (`4rem`), `96` (`6rem`), `128` (`8rem`).
- **Dimensões estruturais:**
  - Container: `--nexo-container-max: 75rem` (`1200px`).
  - Largura máxima de leitura: `--nexo-prose-max: 62ch`.
  - Altura de referência do cabeçalho: `--nexo-header-height: 4rem` (`64px`).
  - Compensação de âncoras e foco (`CO06`): `--nexo-scroll-offset: 5.5rem` (`88px` via `scroll-margin-top`).
  - Alvo tátil mínimo: `--nexo-target-min: 2.75rem` (`44px`); itens de FAQ `--nexo-target-faq: 3rem` (`48px`).
- **Grid e breakpoints (incluindo faixa intermediária `1024px`–`1279px` aprovada na Etapa 13):**

| Faixa | Breakpoint CSS | Colunas | Comportamento chave |
| --- | --- | --- | --- |
| Mobile estreito / padrão | `320px – 767px` (base mobile-first) | `1` coluna | Botões largura total, menu recolhível, zero rolagem horizontal. |
| Tablet | `>= 768px` (`md`) | `2` / `8` cols | Soluções em matriz `2×2`; Hero, Portfólio, FAQ e Orçamento em 1 coluna confortável. |
| Intermediário (notebooks compactos) | `1024px – 1279px` (`lg`, checagem explícita em `1024px` e `1279px`) | `12` cols | Navegação desktop completa sem quebra, Hero e Portfólio em split, bancada de Orçamento `7/5` **sem `sticky` restritivo**. |
| Desktop amplo | `>= 1280px` (`xl`) | `12` cols (`max 1200px`) | Ritmo completo; `sticky` no painel de Resumo ativado apenas sob `@media (min-width: 1280px) and (min-height: 760px)` e sem cortar conteúdo extenso. |

---

## 6. Bordas, raios, elevações e superfícies

- **Bordas:** separação estrita entre `--ds-border` (`1px` decorativo para seções, divisores da matriz e FAQ) e `--ds-control-border` (`1px` funcional de alto contraste para campos e botões secundários).
- **Raios:** `--ds-radius-4` (`4px`, tags/code), `--ds-radius-8` (`8px`, botões e inputs), `--ds-radius-12` (`12px`, blocos internos/alertas), `--ds-radius-16` (`16px`, painéis e molduras de mídia), `--ds-radius-pill` (`9999px`, selo `Projeto fictício`).
- **Elevações:** minimalistas (`--nexo-shadow-subtle` quase imperceptível e `--ds-shadow-overlay` reservada exclusivamente ao menu mobile/sobreposições); no tema escuro e em `forced-colors`, a separação vem principalmente de contraste de superfície e borda `1px`, nunca de sombras pesadas.

---

## 7. Estados interativos e acessibilidade visual

| Estado | Tratamento visual no Design System | Regra de acessibilidade |
| --- | --- | --- |
| **Repouso** | Superfície neutra + borda funcional `--ds-control-border` | Contraste ≥ 3:1 em controles e ≥ 4,5:1 em rótulos. |
| **Hover** | Primário → `--ds-primary-hover`; secundário/link → `--nexo-surface-brand-tint` + texto `--nexo-brand-text` | Sem deslocamento de layout (`layout shift`). |
| **Foco (`:focus-visible`)** | `outline: var(--nexo-comp-focus-width) solid var(--ds-focus-ring); outline-offset: var(--nexo-comp-focus-offset);` | Separado do preenchimento; nunca encoberto pelo cabeçalho (`scroll-margin-top`). |
| **Selecionado (`E05`)** | Fundo `--nexo-surface-brand-tint` + borda `2px solid var(--nexo-selected-border)` + indicador textual `"Selecionado"` | Nunca depender apenas de cor (`CV04`). |
| **Erro (`E07`, `E12`)** | Fundo `--nexo-error-bg`, texto `--ds-error`, filete lateral `4px solid var(--ds-error)` no sumário e borda `2px` no campo | `aria-invalid="true"` + `aria-describedby` + texto explicativo. |
| **Sucesso (`E11`)** | Fundo `--nexo-success-bg`, texto `--ds-success`, filete `4px` + ícone | Confirmado apenas após Promise vigente resolver. |
| **Alerta / Desatualizado (`E10`, `E16`)** | Fundo `--nexo-warning-bg`, texto `--ds-warning`, filete `4px` + ícone | Acompanhado de instrução clara (`Atualizar resumo` ou aguardar liberação). |
| **Indisponível / Ocupado (`E10`, `E11`, `E16`)** | Fundo `--nexo-disabled-bg`, texto `--nexo-disabled-fg` (≥ 6,15:1), borda `--nexo-disabled-border` | Usar `aria-disabled="true"` + `aria-busy="true"` (evitando `disabled` nativo em botão focado durante operação assíncrona). |

---

## 8. Movimento, alto contraste e `forced-colors`

- **Movimento:** `--ds-duration-fast: 120ms`, `--ds-duration-normal: 180ms`, `--ds-ease: cubic-bezier(0.2, 0, 0, 1)`, `--nexo-scroll-behavior: smooth`.
- **`@media (prefers-reduced-motion: reduce)`:** zera durações para `0ms` e altera `--nexo-scroll-behavior: auto`, exibindo o estado final imediatamente e preservando anúncios e foco.
- **`@media (prefers-contrast: more)`:** endurece `--ds-border`, `--ds-control-border` e `--ds-muted` e amplia o contorno de foco para `4px`.
- **`@media (forced-colors: active)`:** mapeia todos os papéis semânticos — **incluindo estado ativo (`--nexo-primary-active: Highlight`) e todos os fundos semânticos (`--nexo-success-bg`, `--nexo-error-bg`, `--nexo-warning-bg`, `--nexo-info-bg: Canvas`)** — para cores de sistema (`Canvas`, `CanvasText`, `ButtonBorder`, `Highlight`, `HighlightText`, `LinkText`, `GrayText`), zera sombras e exige bordas explícitas em botões primários, estados selecionados e alertas (compatível com Windows High Contrast).

---

## 9. Integração proposta com Tailwind CSS 4 e Next.js 16 (validada via Context7)

Documentação consultada via **Context7 MCP** (`/tailwindlabs/tailwindcss.com` e `/vercel/next.js` v16.0.3) para confirmar as APIs sem adivinhação:

1. **Carregamento de fontes no `src/app/layout.tsx` (Etapa 11):**
   - Importar `Geist` e `Geist_Mono` de `next/font/google` com `subsets: ['latin']`, `display: 'swap'` e `variable: '--font-geist'` / `'--font-geist-mono'`, aplicando `${geist.variable} ${geistMono.variable}` no elemento `<html lang="pt-BR">`.
   - Inicializar o atributo `data-theme` antes da pintura (conforme `DEC-02`, lendo `localStorage` em `try/catch` e caindo para `prefers-color-scheme`) sem erro de hidratação.
2. **Ponte Tailwind CSS 4 em `src/styles.css` (Etapa 11 — fonte única de verdade):**
   - Promover os tokens específicos da Nexo Studio para um único arquivo no código-fonte (`src/styles/nexo-tokens.css`), evitando duplicação entre `padrao-frontend/design/` e `src/`.
   - Importar Tailwind (`@import "tailwindcss" source("./");`), importar a fonte única `./styles/nexo-tokens.css`, declarar `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` e expor os tokens via **`@theme inline`** (obrigatório no Tailwind v4 quando tokens referenciam variáveis CSS dinâmicas de `:root`, `[data-theme="dark"]` e `next/font`, garantindo que as utilitárias emitam `var(--ds-...)` em vez de resolver estaticamente em build time):

```css
@import "tailwindcss" source("./");
@import "./styles/nexo-tokens.css";

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

@theme inline {
  --color-background: var(--ds-background);
  --color-surface: var(--ds-surface);
  --color-surface-subtle: var(--nexo-surface-subtle);
  --color-brand-tint: var(--nexo-surface-brand-tint);
  --color-foreground: var(--ds-foreground);
  --color-muted: var(--ds-muted);
  --color-border: var(--ds-border);
  --color-control-border: var(--ds-control-border);
  --color-primary: var(--ds-primary);
  --color-primary-hover: var(--ds-primary-hover);
  --color-primary-active: var(--nexo-primary-active);
  --color-primary-foreground: var(--ds-primary-foreground);
  --color-brand-text: var(--nexo-brand-text);
  --color-selected-border: var(--nexo-selected-border);
  --color-focus-ring: var(--ds-focus-ring);
  --color-success: var(--ds-success);
  --color-success-bg: var(--nexo-success-bg);
  --color-error: var(--ds-error);
  --color-error-bg: var(--nexo-error-bg);
  --color-warning: var(--ds-warning);
  --color-warning-bg: var(--nexo-warning-bg);
  --color-info: var(--ds-info);
  --color-info-bg: var(--nexo-info-bg);
  --font-sans: var(--ds-font-sans);
  --font-mono: var(--ds-font-mono);
  --radius-control: var(--nexo-comp-input-radius);
  --radius-panel: var(--nexo-comp-panel-radius);
  --shadow-overlay: var(--ds-shadow-overlay);
}
```

---

## 10. Prévia visual local e verificações registradas

- **Prévia visual navegável (não funcional):** [previa-nexo-studio.html](../design/previa-nexo-studio.html) — arquivo HTML autônomo baseado na arquitetura de [guia.html](../design/guia.html), injetando os tokens reais de [nexo-tokens.css](../design/nexo-tokens.css) para inspeção visual de cores, tipografia, espaçamentos, botões, campos, mensagens `NEXO_`, superfícies e amostras de componentes nos temas claro e escuro.
- **Proteção contra obstrução de conteúdo pelo cabeçalho na prévia:** o cabeçalho da prévia permanece em **`position: static`** por padrão em larguras estreitas (`< 1080px`), texto ampliado e viewports de altura reduzida (`< 680px`), ativando `position: sticky` apenas em `@media (min-width: 1080px) and (min-height: 680px)` onde cabe em linha única abaixo da folga de `scroll-margin-top` (`5.5rem`), evitando encobrir títulos ou foco.
- **Aviso obrigatório:** a prévia é um catálogo visual estático de apoio à decisão e **não deve ser confundida com a implementação funcional da aplicação** (a ser construída na Etapa 11).
- **Verificações executadas (resultados reais em 2026-12-28):**
  - Validação matemática direta sobre `nexo-tokens.css`: **78 de 78 pares aprovados, 0 falhas, 0 referências circulares** (incluindo verificação do bloco `@media (forced-colors: active)` cobrindo `--nexo-primary-active` e os 4 fundos semânticos).
  - `node padrao-frontend/qa/verificar.mjs`: `OK · 13 pares de prompts · 6 mensagens · 36 pares de contraste. Revisão manual pendente para o produto.`
  - `node padrao-frontend/qa/verificar.mjs ".../01-pedido-orcamento-mensagens.pt-BR.json"`: `OK · 13 pares de prompts · 25 mensagens · 36 pares de contraste. Revisão manual pendente para o produto.`
  - Todos os critérios funcionais e de auditoria da aplicação (`T01`–`T15`, `CV01`–`CV05`, `QA A01`–`QA S01`) permanecem `não executado`.
