# Nexo Studio

> **Projeto experimental e demonstrativo de portfólio.** A marca **Nexo Studio**, os três exemplos de portfólio exibidos na página e os dados usados nos ensaios são **fictícios**. A aplicação não possui backend, não coleta nem envia formulários para servidores e não utiliza cookies de rastreamento.

Site institucional e montador local de pedido de orçamento da **Nexo Studio** — um estúdio fictício de design e desenvolvimento web voltado a **Sites institucionais**, **Landing pages**, **Sistemas web** e **UI/UX Design**.

O projeto demonstra o ciclo completo de engenharia de front-end orientada por especificações: refinamento de requisitos e riscos, fluxos Mermaid, UX Writing, Copywriting honesto, direção visual, Design System com tokens em tema claro e escuro, arquitetura incremental em Next.js App Router, microinterações com movimento reduzido e auditoria integrada de acessibilidade e desempenho.

---

## Capturas em produção

Capturas geradas sobre o build local de produção (`next build` + `next start`):

| Desktop claro (`1440×900`) | Desktop escuro (`1440×900`) |
| --- | --- |
| ![Nexo Studio — Desktop tema claro](padrao-frontend/qa/evidencias/f01-auditoria-final/desktop-claro.png) | ![Nexo Studio — Desktop tema escuro](padrao-frontend/qa/evidencias/f01-auditoria-final/desktop-escuro.png) |

| Mobile claro (`390×844`) | Mobile escuro (`390×844`) |
| --- | --- |
| ![Nexo Studio — Mobile tema claro](padrao-frontend/qa/evidencias/f01-auditoria-final/mobile-claro.png) | ![Nexo Studio — Mobile tema escuro](padrao-frontend/qa/evidencias/f01-auditoria-final/mobile-escuro.png) |

---

## Objetivo do projeto

Construir uma experiência web responsiva, acessível e editorialmente honesta em que qualquer visitante possa:

1. Compreender a proposta da Nexo Studio e comparar suas quatro soluções digitais.
2. Pré-selecionar uma solução diretamente da matriz de serviços sem perder dados já digitados no formulário.
3. Montar localmente um resumo estruturado de pedido de orçamento com validação clara e recuperação acessível de erros.
4. Copiar o resumo para a área de transferência com proteção contra corridas assíncronas e alternativa manual selecionável quando a Clipboard API falhar ou estiver indisponível.

---

## Funcionalidades implementadas

- **Navegação institucional acessível:** link *Pular para o conteúdo principal*, cabeçalho com `position: sticky` condicionado à altura real (sem encobrir foco), menu mobile recolhível com `Escape` devolvendo foco ao gatilho e fechamento automático ao redimensionar para desktop.
- **Tema claro e escuro (`DEC-01`, `DEC-02`):** inicialização antes da pintura sem erro de hidratação, botão de alternância com nome estável e `aria-pressed`, persistência exclusiva da preferência técnica `nexo-theme` em `localStorage` e degradação transparente quando o armazenamento é bloqueado.
- **Conteúdo institucional estruturado:** abertura com composição autoral representando os 4 serviços reais, matriz 2×2 de soluções com pré-seleção sincronizada, 4 diferenciais da proposta, metodologia sequencial (`01`–`04`), 3 projetos demonstrativos com selo permanente `Projeto fictício` e 6 perguntas frequentes em `<details>`/`<summary>` nativos.
- **Montador local de pedido de orçamento (`F01`):**
  - Quatro campos obrigatórios com limites explícitos (`Tipo de serviço`, `Objetivo do projeto` de 5–140 caracteres, `Descrição do projeto` de 20–1.000 caracteres com contador e `Prazo desejado`), incluindo opções neutras (`Ainda não sei / Preciso definir` e `Sem prazo definido / A combinar`).
  - Validação no padrão GOV.UK: sumário de erros focado com links diretos aos campos inválidos, `aria-invalid`, `aria-describedby` e remoção inline de erros sem apagar os dados válidos.
  - Controle de revisão do resumo (`DEC-04`): editar qualquer campo após gerar o resumo sinaliza estado desatualizado (alerta + borda tracejada) e bloqueia a cópia (`aria-disabled="true"`) até acionar **Atualizar resumo**.
  - Trava exclusiva de cópia assíncrona (`clipboard-lock.ts`): impede escritas concorrentes na área de transferência, preserva foco durante operações pendentes, descarta confirmações tardias de revisões obsoletas e exibe alternativa manual (`<textarea readonly>` + botão **Selecionar texto**) em caso de falha.
  - Limpeza integral (**Limpar formulário**) e descarte automático dos dados ao recarregar a página ou retornar via `bfcache` (`pageshow`).
- **Motion e microinterações (`Etapa 10`):** transições CSS nativas dentro do intervalo `120–180 ms` (`cubic-bezier(0.2, 0, 0, 1)`) com `prefers-reduced-motion: reduce` zerando durações (`0ms`), desativando animações (`none`) e alternando rolagem para `auto`.

---

## Stack e versões verificadas

Versões efetivamente instaladas e verificadas em `package-lock.json` / ambiente local:

| Tecnologia | Versão verificada | Papel no projeto |
| --- | --- | --- |
| **Next.js** | `16.5.3` | App Router, pré-renderização estática (`○ /`), `next/font` e `next/image` |
| **React / React DOM** | `19.3.1` | Server Components por padrão e fronteiras Client estritamente delimitadas |
| **TypeScript** | `5.9.3` | Tipagem estrita do domínio, catálogo tipado e checagem `tsc --noEmit` |
| **Tailwind CSS** | `4.3.5` (`@tailwindcss/postcss@4.3.5`, `postcss@8.5.35`) | Utilitários conectados à fonte única de tokens via `@theme inline` |
| **ESLint** | `9.39.5` (`eslint-config-next@16.5.3`) | Análise estática da aplicação e das convenções Next.js |
| **Node.js / npm** | `v24.24.0` / `11.21.3` (requisito `engines`: `>=22.12.0`) | Runtime local, scripts de QA e suíte de testes unitários com `node --test` |

---

## Arquitetura e estrutura de diretórios

A interface mantém **Server Components por padrão** e isola estado/interação de navegador apenas nos componentes Client necessários (`ThemeToggle`, `StickySiteHeader`, `MobileMenu` e `ServicesAndBudgetFlow`). As regras de negócio do orçamento vivem em módulos TypeScript puros desacoplados do React.

```text
.
├── AGENTS.md                                  # Instruções para agentes, regras Next.js e bloco RepoCtx
├── package.json                               # Scripts oficiais e dependências
├── phasscode.json                             # Metadados do gerador de projetos
├── .agents/
│   └── skills/
│       ├── padrao-frontend/                   # Skill local padrao-frontend 2.3
│       ├── repoctx/                           # Skill local RepoCtx v0.10.0 (pt-BR)
│       └── contextify/                        # Skill opcional Contextify 0.3.5
├── padrao-frontend/                           # Documentação de design, specs, QA e verificadores
│   ├── README.md                              # Visão geral do padrão local
│   ├── design-briefing-global.md              # Diretrizes globais de design e qualidade
│   ├── briefing-produto.md                    # Recorte aprovado do produto Nexo Studio
│   ├── contexto/ferramentas.md                # Guia de seleção de ferramentas e MCPs opcionais
│   ├── design/                                # Tokens globais de referência preservados intactos
│   ├── specs/                                 # Spec F01, fluxos, UX writing, copy, direção, DS e arquitetura
│   └── qa/                                    # Roteiro, auditorias, capturas e verificadores Node
└── src/
    ├── styles.css                             # Ponte Tailwind CSS 4 (@theme inline) + base global
    ├── styles/
    │   ├── nexo-tokens.css                    # Fonte única de verdade dos tokens Nexo Studio
    │   ├── institucional.css                  # Layout e ritmo das seções institucionais
    │   └── orcamento.css                      # Bancada GOV.UK, painel de resumo e estados
    ├── app/
    │   ├── layout.tsx                         # Metadados SEO, Geist/Geist Mono e script inicial de tema
    │   ├── page.tsx                           # Composição da página inicial (Server Component)
    │   └── icon.svg                           # Ícone da aplicação
    ├── content/                               # Catálogo tipado e adaptador do JSON de mensagens
    ├── shared/ui/                             # SectionHeader, StatusBanner e ThemeToggle
    └── features/orcamento/
        ├── components/                        # Seções institucionais, navegação, formulário e resumo
        ├── domain/                            # Validação, formatação, máquina de estados e clipboard-lock
        ├── media/                             # Mockups otimizados em WebP (aurora, brasa, vereda)
        └── __tests__/quote-domain.test.ts     # 12 testes unitários de domínio e concorrência
```

Para detalhes das decisões arquiteturais e divisões de fronteira Client/Server, consulte [01-pedido-orcamento-arquitetura.md](padrao-frontend/specs/01-pedido-orcamento-arquitetura.md).

---

## Requisitos de ambiente

- **Node.js `>= 22.12.0`** (validado em `Node.js v24.24.0` e `npm 11.21.3` no Windows 11 AMD64).
- Acesso à rede apenas na primeira execução de `npm install` e no `next build` caso o Next.js precise baixar as fontes `Geist` e `Geist Mono` pelo `next/font/google` (uma vez compiladas, são servidas localmente pelo próprio build).
- Nenhuma variável de ambiente obrigatória nem chave de API é exigida pela aplicação.

---

## Instalação e execução local

Execute na raiz do repositório:

```powershell
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

### Build e prévia de produção local

```powershell
npm run build
npm run preview
```

Para servir em endereço e porta específicos (como nos ensaios de auditoria):

```powershell
npm run preview -- --hostname 127.0.0.1 --port 3404
```

---

## Comandos, testes e verificadores

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento Next.js (`next dev`). |
| `npm run build` | Compila a versão otimizada de produção (`next build`). |
| `npm run preview` | Serve localmente o build de produção (`next start`). |
| `npm run typecheck` | Executa checagem estrita de tipos (`tsc --noEmit`). |
| `npm run lint` | Executa análise estática com ESLint (`eslint .`). |
| `node --test src/features/orcamento/__tests__/quote-domain.test.ts` | Executa os 12 testes unitários de validação, resumo e trava de concorrência da cópia. |
| `npm run qa:base` | Verifica pares de prompts, mensagens base e 36 pares de contraste do padrão. |
| `node padrao-frontend/qa/verificar.mjs specs/01-pedido-orcamento-mensagens.pt-BR.json` | Valida o catálogo completo de 25 mensagens `NEXO_*` da jornada F01. |
| `node padrao-frontend/qa/verificar-jornada.mjs padrao-frontend/specs/01-pedido-orcamento.md padrao-frontend/qa/f01-auditoria-final.md` | Confere coerência documental entre a spec F01 e a auditoria final. |
| `npm run qa:contexto:repoctx` | Auditoria somente leitura de integridade e completude de `AGENTS.md` via RepoCtx `v0.10.0` (com validação SHA-256). |
| `node padrao-frontend/qa/testar-contexto-repoctx.mjs` | Executa a suíte de 8 testes de regressão do verificador RepoCtx. |
| `npm run qa:contexto` | Verificador opcional Contextify `0.3.5` (mantido sem inicialização no Windows nativo por limitação upstream). |

---

## Resultados técnicos comprovados

Resultados registrados na [auditoria final da jornada F01](padrao-frontend/qa/f01-auditoria-final.md) sobre a revisão de código `8c64428` (com equivalência de árvore validada em relação a `8e9a3ea`/`c319f04`):

- **Qualidade estática e testes unitários:** `typecheck`, `lint`, `build`, `qa:base` (`36 pares de contraste`), catálogo `NEXO_*` (`25 mensagens`) e `12/12` testes unitários aprovados.
- **Coerência documental (`spec ↔ auditoria`):** `26` registros sincronizados — **`23 passou`**, **`0 falhou`**, **`3 parcial`** (`T13`, `A03`, `D01`). Nos 5 critérios visuais complementares (`CV01`–`CV05`, avaliados separadamente): **`4 passou`** e **`1 parcial`** (`CV03`).
- **Acessibilidade e leitor de tela real (`NVDA` + Google Chrome `159`):**
  - Navegação completa por teclado, skip link, marcos semânticos, foco visível não obstruído e alvos mínimos de `44 CSS px`.
  - Fala real e foco real comprovados no **NVDA** para todo o fluxo principal (`T02`, `T03`, `T04`, `T06`, `T07`, `T09`, `T14`) e para todos os 5 estados secundários (`E02` menu mobile em `420×844`, `E05` pré-seleção, `E10` resumo desatualizado com botão `indisponível`, `E12` falha com `<textarea readonly>` e `E16` bloqueio `ocupado` com silêncio após resolução tardia).
  - Refluxo sem rolagem horizontal em `320px`–`1440px`, texto a `200%`, espaçamento WCAG 1.4.12 (`1280px` e `320px`), `prefers-reduced-motion: reduce` e **zoom nativo real do Google Chrome a `200%` (`dpr: 2`, `innerWidth: 632`) e `400%` (`dpr: 4`, `innerWidth: 316`)** com execução completa da jornada até a cópia.
- **Desempenho e boas práticas (fontes mantidas separadas):**
  - **Lighthouse móvel (`13.8.0`, 3 execuções via `chrome-devtools` MCP — exclui Performance/TBT):** medianas de **100** em Acessibilidade, **100** em SEO e **100** em Boas práticas (`57 passed`, `0 failed`).
  - **Traços móveis separados (`performance_start_trace`, 3 execuções sob `412×823`, DPR `2.625`, CPU `4x`, `Slow 4G`, cache ignorado):** mediana de **LCP `2,17 s`** (`2170 ms`, meta ≤ `2,5 s`) e **CLS `0,00`** (meta ≤ `0,1`).
  - **INP de campo:** `n/a` (não existem dados reais de campo sem publicação com usuários reais).
- **Contexto técnico (`RepoCtx v0.10.0`):** `score 100/100`, completude `8/8` comandos de `package.json`, `8/8` testes de regressão aprovados.

---

## Acessibilidade, privacidade e limitações conhecidas

### Privacidade e tratamento de dados
- Os dados preenchidos no formulário ficam **exclusivamente em memória** durante a visita atual e são descartados ao recarregar a página ou restaurar via `bfcache`.
- Não há cookies, `sessionStorage`, telemetria externa, analytics nem endpoints de envio.
- O único registro persistido em `localStorage` é a preferência técnica opcional `nexo-theme` (`light` ou `dark`).
- A interface orienta explicitamente a não inserir dados pessoais ou sensíveis nos campos de texto livre e informa que o texto copiado explicitamente pode permanecer na área de transferência ou no histórico do dispositivo.
- Entradas com marcação HTML são renderizadas estritamente como texto puro no resumo (`<pre>` / `<textarea readonly>`).

### Pendências remanescentes (sem declaração de aprovação integral)
A jornada possui **zero falhas funcionais abertas**, mas **não é declarada conformidade integral WCAG nem aprovação total** enquanto permanecerem estas 2 verificações externas:

1. **Alto Contraste real do sistema operacional Windows (`A03`, `CV03`):** a emulação CSS `forced-colors: active` + `prefers-contrast: more` e a inspeção em alta resolução do contraste interno dos 3 mockups foram concluídas; a validação visual com um tema de Contraste ativo no próprio Windows permanece como verificação manual (as configurações pessoais do sistema não foram alteradas).
2. **Lighthouse completo — pontuação de Performance e TBT (`T13`, `D01`):** o `lighthouse_audit` do `chrome-devtools` MCP exclui a categoria `performance` e o CLI `lighthouse` não está instalado localmente. Falta executar 3 medições móveis completas pela aba Lighthouse do Chrome DevTools (ou CLI autorizado) para registrar Performance (meta ≥ `90`) e TBT (meta ≤ `200 ms`).

O roteiro manual passo a passo para encerrar essas 2 pendências está em [f01-auditoria-final.md](padrao-frontend/qa/f01-auditoria-final.md#roteiro-manual-para-as-2-pendências-remanescentes).

---

## Metodologia, Skills, MCPs e engenharia de contexto

O desenvolvimento seguiu o padrão local documentado em [padrao-frontend/README.md](padrao-frontend/README.md), conduzido por especificações verificáveis e continuidade documentada entre agentes (**Antigravity** e **Codex**):

- **Skills locais versionadas (sem exigir instalação global):**
  - [padrao-frontend 2.3](.agents/skills/padrao-frontend/SKILL.md): governa o encadeamento entre requisitos, fluxos, UX Writing, Copywriting, direção visual, Design System, implementação incremental, motion, auditoria e documentação final.
  - [repoctx v0.10.0](.agents/skills/repoctx/SKILL.md): auditoria somente leitura de `AGENTS.md` usando o binário local não versionado em `.tools/repoctx.exe` (ou `REPOCTX_BIN`) com validação obrigatória de hash SHA-256.
  - `contextify 0.3.5` (opcional em `.agents/skills/contextify/`): preservado integralmente com `qa:contexto`, sem inicialização no Windows nativo devido à incompatibilidade upstream conhecida em `ctxlib.py`.
- **MCPs opcionais utilizados nas auditorias:** `playwright` (regressão funcional, concorrência, responsividade e capturas), `chrome-devtools` (Lighthouse móvel e traços de desempenho) e `nvda-auditor` (auditoria real com NVDA no Windows). Nenhum MCP é dependência da aplicação em runtime.

---

## Documentação de referência

| Artefato | Finalidade |
| --- | --- |
| [Briefing global](padrao-frontend/design-briefing-global.md) e [Briefing do produto](padrao-frontend/briefing-produto.md) | Diretrizes gerais de qualidade e escopo aprovado da Nexo Studio |
| [Especificação F01](padrao-frontend/specs/01-pedido-orcamento.md) | Requisitos (`RF`/`RNF`), riscos, decisões `DEC-01`–`DEC-07`, critérios `T01`–`T15` e tabela sincronizada |
| [Fluxos Mermaid](padrao-frontend/specs/01-pedido-orcamento-fluxos.md) | Caminhos principais, erros, concorrência da área de transferência e acessibilidade |
| [UX Writing](padrao-frontend/specs/01-pedido-orcamento-ux-writing.md) e [Catálogo JSON](padrao-frontend/specs/01-pedido-orcamento-mensagens.pt-BR.json) | Mensagens `NEXO_*`, rótulos, instruções e avisos para tecnologias assistivas |
| [Copy institucional](padrao-frontend/specs/01-pedido-orcamento-copy.md) | Conteúdo aprovado da página e quadro interno de honestidade editorial |
| [Direção visual e wireframes](padrao-frontend/specs/01-pedido-orcamento-direcao-visual.md) | Personalidade visual, ritmo entre seções e critérios visuais `CV01`–`CV05` |
| [Design System e tokens](padrao-frontend/specs/01-pedido-orcamento-design-system.md) | Paleta azul-violeta claro/escuro, contraste AA, tipografia, movimento e `forced-colors` |
| [Arquitetura da implementação](padrao-frontend/specs/01-pedido-orcamento-arquitetura.md) | Fronteiras Server/Client, módulos de domínio e plano incremental |
| [Auditoria final da F01](padrao-frontend/qa/f01-auditoria-final.md) | Evidências consolidadas (incluindo NVDA real, zoom nativo 200%/400% e métricas) |
| [Auditorias históricas](padrao-frontend/qa/f01-incremento-3.md) | Histórico preservado do [Incremento 2](padrao-frontend/qa/f01-incremento-2.md) e do [Incremento 3](padrao-frontend/qa/f01-incremento-3.md) |
| [Roteiro de QA](padrao-frontend/qa/revisao.md) e [Ferramentas](padrao-frontend/contexto/ferramentas.md) | Protocolo de fechamento `spec ↔ auditoria` e critérios de escolha de ferramentas |

---

## Continuidade por outros desenvolvedores e agentes

1. Leia [AGENTS.md](AGENTS.md), a [Especificação F01](padrao-frontend/specs/01-pedido-orcamento.md) e a [Auditoria final](padrao-frontend/qa/f01-auditoria-final.md) antes de propor alterações.
2. Execute `npm install` e valide a linha de base com `npm run typecheck`, `npm run lint`, `npm run build`, `node --test src/features/orcamento/__tests__/quote-domain.test.ts` e `npm run qa:contexto:repoctx`.
3. Toda mudança funcional ou de interface que afete critérios já aprovados exige reteste, atualização sincronizada entre spec e auditoria e conferência via `verificar-jornada.mjs`.
4. Ao alterar scripts ou dependências em `package.json`, apresente previamente o diff proposto para o bloco gerenciado pelo RepoCtx em `AGENTS.md` antes de gravar, preservando as instruções humanas e os blocos mantidos pelo Next.js.

---

## Licença

Nenhuma licença de código aberto foi definida até o momento neste repositório (`"private": true` em `package.json`).
