# Auditoria da jornada F01 · Incremento 2

[Especificação F01](../specs/01-pedido-orcamento.md) · Revisão testada `4e6a80e` na branch `dev` · 28/12/2026 · Execução técnica pelo Codex.

Site institucional da Nexo Studio no build de produção local, servido por `npm run preview -- --hostname 127.0.0.1 --port 3402`. Windows 11, Chromium `159.0.8154.113` no Playwright e Chrome 159 headless no Chrome DevTools. Os cenários abrangem o perfil site e preservam os critérios completos da jornada para a auditoria integrada.

## Resultados consolidados

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| T01 | parcial | `4e6a80e` | [T01](#t01) | Revalidar o HTML inicial e o acesso ao orçamento após integrar o formulário. |
| T02 | passou | `4e6a80e` | [T02](#t02) | — |
| T03 | passou | `4e6a80e` | [T03](#t03) | — |
| T04 | parcial | `4e6a80e` | [T04](#t04) | Confirmar fala do estado do FAQ e dos selos em leitor de tela real. |
| T05 | não executado | — | [T05](#t05) | Implementar e executar critério T05 (seleção de serviço preservando demais campos) |
| T06 | não executado | — | [T06](#t06) | Implementar e executar critério T06 (validação acessível e recuperação) |
| T07 | não executado | — | [T07](#t07) | Implementar e executar critério T07 (geração local do resumo e aviso contra dados sensíveis) |
| T08 | não executado | — | [T08](#t08) | Implementar e executar critério T08 (bloqueio de cópia de resumo desatualizado) |
| T09 | não executado | — | [T09](#t09) | Implementar e executar critério T09 (cópia bem-sucedida e transparência da área de transferência) |
| T10 | não executado | — | [T10](#t10) | Implementar e executar critério T10 (falha da Clipboard API e fallback manual) |
| T11 | não executado | — | [T11](#t11) | Implementar e executar critério T11 (ausência de persistência do formulário ao recarregar) |
| T12 | parcial | `4e6a80e` | [T12](#t12) | Testar zoom nativo a 200% e 400% e repetir o cenário até a cópia do resumo. |
| T13 | parcial | `4e6a80e` | [T13](#t13) | Obter pontuação de Performance e TBT no Lighthouse com a jornada completa. |
| T14 | não executado | — | [T14](#t14) | Implementar e executar critério T14 (ação limpar formulário, foco e anúncio) |
| T15 | não executado | — | [T15](#t15) | Implementar e executar critério T15 (alteração/limpeza durante cópia assíncrona em andamento) |
| A01 | parcial | `4e6a80e` | [A01](#a01) | Testar ordem e foco nas ações de seleção, validação, resumo, cópia e limpeza. |
| A02 | parcial | `4e6a80e` | [A02](#a02) | Executar a auditoria com fala e foco reais no NVDA. |
| A03 | parcial | `4e6a80e` | [A03](#a03) | Validar alto contraste do Windows real, contraste textual dentro das mídias e componentes do orçamento. |
| A04 | parcial | `4e6a80e` | [A04](#a04) | Confirmar zoom nativo e refluxo do formulário e do painel de resumo. |
| A05 | parcial | `4e6a80e` | [A05](#a05) | Estender os testes de alvos e movimento às ações do orçamento. |
| A06 | não executado | — | [A06](#a06) | Executar verificação QA A06 (erros associados, correção, limpeza e revisão do resumo) |
| C01 | parcial | `4e6a80e` | [C01](#c01) | Revalidar textos, ações e avisos de privacidade quando o orçamento estiver disponível. |
| D01 | parcial | `4e6a80e` | [D01](#d01) | Medir Performance e TBT pelo Lighthouse e repetir as três execuções na jornada completa. |
| E01 | passou | `4e6a80e` | [E01](#e01) | — |
| F01 | parcial | `4e6a80e` | [F01](#f01) | Executar estados de F01.D e regressão integrada de E01 a E16. |
| S01 | parcial | `4e6a80e` | [S01](#s01) | Verificar descarte e escape de dados do orçamento, área de transferência e ausência de envio. |

## Resultados visuais complementares

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| CV01 | passou | `4e6a80e` | [CV01](#cv01) | — |
| CV02 | parcial | `4e6a80e` | [CV02](#cv02) | Verificar foco de campos, sumário e painel sticky do resumo no Incremento 3. |
| CV03 | parcial | `4e6a80e` | [CV03](#cv03) | Rever alto contraste no Windows real e contraste dos componentes de orçamento. |
| CV04 | parcial | `4e6a80e` | [CV04](#cv04) | Validar estados de erro, resumo desatualizado e fallback manual no Incremento 3. |
| CV05 | parcial | `4e6a80e` | [CV05](#cv05) | Revalidar zoom nativo e refluxo após a implementação do orçamento. |

## Evidências por critério

### T01

Inspeção do HTML de `/`, com um H1, cinco H2, quatro serviços, quatro etapas, três projetos e seis perguntas. O primeiro Tab revelou “Pular para o conteúdo principal” em 320 e 1280 CSS px. Enter deslocou o foco para `main`. O próximo Tab alcançou a ação “Conheça nossas soluções”, que focou `#servicos`.

Pendente — Revalidar o HTML inicial e o acesso ao orçamento após integrar o formulário.

### T02

Em 320 e 768 CSS px, o menu abriu por Enter, focou “Soluções” e avançou para “Como trabalhamos” por Tab. Escape e o botão “Fechar menu” retornaram foco ao gatilho. Escolher “Portfólio” atualizou a âncora e focou a seção. Em contexto com toque, o menu levou ao foco em “Soluções”. No redimensionamento 360 → 1024 → 360 CSS px, o foco por teclado passou ao link desktop equivalente com contorno visível, e o menu voltou recolhido.

### T03

O controle “Tema escuro” manteve o nome e o foco ao alternar por teclado. `aria-pressed` acompanhou `data-theme`. As duas escolhas permaneceram após reload. Um valor inválido e o bloqueio injetado de leitura/escrita de `Storage` recuperaram a preferência do sistema. Com bloqueio, a mensagem indicou aplicação apenas durante a visita e a navegação continuou funcional. Console sem erros de hidratação. Nas amostras computadas claro/escuro, o CTA teve 7,90:1 e 9,45:1, a borda do controle 4,76:1 e 5,69:1 e o foco 7,90:1 e 8,51:1.

### T04

Os três itens exibiram selo textual “Projeto fictício”, aviso da seção e alternativas informativas. As três imagens foram decodificadas via otimizador do Next.js. As seis perguntas abriram e fecharam por clique, Enter e Espaço com foco no resumo. Um contexto de toque abriu e fechou a primeira pergunta. A árvore do Chromium expôs seis controles nativos de divulgação e mudou `expanded` de falso para verdadeiro na primeira pergunta.

Pendente — Confirmar fala do estado do FAQ e dos selos em leitor de tela real.

### T05

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### T06

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### T07

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### T08

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### T09

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### T10

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### T11

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### T12

Sem extravasamento horizontal ou corte dos elementos inspecionados em 320, 768, 1024, 1279 e 1280 CSS px, inclusive com fonte raiz definida em 200%. O refluxo equivalente ao zoom foi exercitado reduzindo 1280 × 900 para 640 × 450 e 320 × 225 CSS px, com DPR 2 e 4. Em ambos, a pergunta permaneceu focada, visível e operável por teclado. O ajuste nativo de zoom do navegador headless ficou pendente. Sob movimento reduzido, a rolagem computada foi `auto` e as transições do alternador ficaram em `0s`.

Pendente — Testar zoom nativo a 200% e 400% e repetir o cenário até a cópia do resumo.

### T13

O build pré-renderizou `/` e `/icon.svg`. O HTML trouxe `lang="pt-BR"`, título, descrição e hierarquia esperados. A URL do ícone respondeu com sucesso e a página usou âncoras existentes. A coleta de Playwright na página de produção registrou zero erros de página, avisos de console ou requisições com falha. Resultados de auditoria e traços em [D01](#d01).

Pendente — Obter pontuação de Performance e TBT no Lighthouse com a jornada completa.

### T14

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### T15

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### A01

O roteiro de Playwright percorreu skip link, cabeçalho, CTA, destino de âncora e FAQ por teclado. Validou foco visível, retorno por Escape e pelo botão de fechar, permanência no `summary` e transferência para o link de navegação desktop após ampliar a janela. O cabeçalho fixo foi habilitado somente em larguras a partir de 1024 CSS px com altura suficiente.

Pendente — Testar ordem e foco nas ações de seleção, validação, resumo, cópia e limpeza.

### A02

O NVDA Auditor informou ambiente Windows detectado, mas `nvda_start` retornou `NVDA cannot be started`. O leitor virtual confirmou a região principal, o H1, o H2 de soluções e as regiões de metodologia, portfólio e FAQ. Na região de FAQ, a descrição informou que o orçamento é futuro. O estado nativo do FAQ foi confirmado separadamente na árvore do Chromium, conforme [T04](#t04).

Pendente — Executar a auditoria com fala e foco reais no NVDA.

### A03

O recálculo com os tokens centralizados cobriu 74 pares opacos conforme a [arquitetura](../specs/01-pedido-orcamento-arquitetura.md#6-consolidação-do-incremento-1). Os pares renderizados amostrados incluem texto do Hero, apoio, CTA, rótulo/contorno do tema, anel de foco e selo. Na emulação de `prefers-contrast: more`, o foco mediu 4 px. Com `forced-colors: active`, o link de salto, a borda do alternador e o ícone do FAQ permaneceram discerníveis e o selo manteve identificação por texto.

Pendente — Validar alto contraste do Windows real, contraste textual dentro das mídias e componentes do orçamento.

### A04

Os cinco viewports foram exercitados com fonte normal e a 200% e comparados à largura de `documentElement` e `body`. O caminho por teclado permaneceu utilizável nas ampliações equivalentes detalhadas em [T12](#t12).

Pendente — Confirmar zoom nativo e refluxo do formulário e do painel de resumo.

### A05

A CTA principal, os botões visíveis do cabeçalho e os seis resumos do FAQ mediram pelo menos 44 × 44 CSS px nas larguras previstas. O menu e o FAQ responderam em contexto com toque. Em redução de movimento, o alternador teve transições zeradas e as âncoras usaram rolagem imediata.

Pendente — Estender os testes de alvos e movimento às ações do orçamento.

### A06

Cenário do formulário, resumo ou cópia reservado ao Incremento 3. A execução fica pendente até a implementação do comportamento correspondente.

### C01

Portfólio com aviso e três selos fictícios, com ativos originais descritos abaixo. A chamada para soluções, menu e rodapé apontam às seções reais. A copy aprovada para uso do montador foi reservada a partir da Hero, da matriz, do SEO e do rodapé. As seis perguntas e respostas aprovadas foram mantidas, com uma nota antes do acordeão esclarecendo a disponibilidade futura.

Pendente — Revalidar textos, ações e avisos de privacidade quando o orçamento estiver disponível.

### D01

O Lighthouse 13.8.0 em modo de navegação móvel com limitação simulada registrou 100 em Acessibilidade, SEO e Boas práticas nas três execuções, com 55 auditorias aprovadas e zero falhas reportadas por execução. Esse modo do MCP excluiu a categoria Performance. Em três traços separados do Chrome DevTools, cache ignorado, viewport 390 × 844, Slow 4G e CPU 4× mais lenta, os LCPs foram 2.151, 2.264 e 2.160 ms (mediana 2.160 ms) e os CLSs foram 0,00 nos três. TBT e pontuação de Performance ficaram pendentes. INP de campo ainda depende de dados reais de uso.

Pendente — Medir Performance e TBT pelo Lighthouse e repetir as três execuções na jornada completa.

### E01

Node.js 24.24.0 e npm 11.21.3 em Windows 11 build 26300. `npm ls --depth=0` confirmou Next.js 16.5.3, React e React DOM 19.3.1, TypeScript 5.9.3, Tailwind e seu plugin PostCSS 4.3.5, PostCSS 8.5.35, ESLint 9.39.5 e eslint-config-next 16.5.3. Passaram `npm run build`, `npm run typecheck`, `npm run lint` e `npm run qa:base`. A verificação adicional `node padrao-frontend/qa/verificar.mjs specs/01-pedido-orcamento-mensagens.pt-BR.json` cobriu 25 mensagens, 13 pares de prompts e 36 pares de contraste da base.

### F01

Exercitados os estados institucionais E01 a E04 no recorte atual, além das condições de adaptação de E14. A abertura com conteúdo estático, a navegação, os temas e o FAQ são os cenários registrados em T01 a T04 e T12.

Pendente — Executar estados de F01.D e regressão integrada de E01 a E16.

### S01

Em contexto de navegador limpo, após alternar tema e carregar as mídias, a única origem requisitada foi o servidor local. Foram observados zero cookies, `sessionStorage` vazio, apenas `nexo-theme` no `localStorage` e zero campos de coleta.

Pendente — Verificar descarte e escape de dados do orçamento, área de transferência e ausência de envio.

### CV01

A abertura foi inspecionada no HTML inicial e nas capturas em claro e escuro. O Hero reservou 4:3 para a composição, e as mídias do portfólio reservaram 16:10. Os traços de D01 mediram LCP mediano de 2,160 s e CLS mediano de 0,00 no recorte atual.

### CV02

O foco da CTA e os destinos de navegação ficaram acessíveis nas larguras ensaiadas. O cabeçalho aderente usa folga de rolagem em desktop e volta ao fluxo em alturas reduzidas.

Pendente — Verificar foco de campos, sumário e painel sticky do resumo no Incremento 3.

### CV03

O destaque azul-violeta permanece nos controles, foco e sinais estruturais. O aviso do portfólio usa o token de informação. Valores de contraste medidos e limites da emulação em [A03](#a03).

Pendente — Rever alto contraste no Windows real e contraste dos componentes de orçamento.

### CV04

Aviso e os três selos fictícios legíveis pelo texto. A identificação persistiu no tema escuro e no modo de cores forçadas.

Pendente — Validar estados de erro, resumo desatualizado e fallback manual no Incremento 3.

### CV05

Sem rolagem lateral indevida nas cinco larguras e com texto ampliado. Alvos medidos, equivalentes de zoom e movimento reduzido em [T12](#t12) e [A05](#a05).

Pendente — Revalidar zoom nativo e refluxo após a implementação do orçamento.

## Capturas de produção

| Ambiente | Claro | Escuro |
| --- | --- | --- |
| Desktop · 1440 × 1000 CSS px | [Captura completa](evidencias/f01-incremento-2/desktop-claro.webp) | [Captura completa](evidencias/f01-incremento-2/desktop-escuro.webp) |
| Mobile · 390 × 844 CSS px | [Captura completa](evidencias/f01-incremento-2/mobile-claro.webp) | [Captura completa](evidencias/f01-incremento-2/mobile-escuro.webp) |

As capturas de página inteira foram feitas após carregamento das fontes e das três imagens, com o FAQ recolhido e a preferência de tema emulada em contextos separados.

## Proveniência dos ativos

- A composição do Hero é um desenho vetorial autoral, temático e decorativo, embutido no Server Component. Representa as quatro soluções apresentadas no texto.
- O portfólio usa três mockups autorais construídos com HTML e CSS e renderizados com Chromium. Estão em `src/features/orcamento/media/` como `aurora.webp` (32.094 bytes), `brasa.webp` (39.864 bytes) e `vereda.webp` (23.018 bytes), todos com 960 × 600 pixels. As fotografias de cenário foram geradas pelo ImageGen integrado e incorporadas às composições de Aurora e Brasa. Vereda usa apenas elementos de interface desenhados para o projeto. As imagens passam pelo `next/image` na página.

### Prompts do ImageGen

> Uso: fotografia editorial para integrar um mockup web fictício. Gere uma fotografia original horizontal de uma recepção de clínica contemporânea pequena, sem pessoas, com luz natural, paredes em branco quente, vidro fosco, madeira clara e discreto verde sálvia. Perspectiva na altura dos olhos, composição arquitetônica editorial, detalhes convincentes, ambiente acolhedor e calmo. Imagem limpa, sem texto, sem marcas, sem moldura, sem grafismos.

> Uso: fotografia editorial para integrar um mockup web fictício. Gere uma fotografia original horizontal de café artesanal, com uma xícara de cerâmica creme, filtro manual e poucos grãos de café em uma bancada de madeira escura. Luz lateral quente e suave, textura tátil, fundo marrom profundo, composição de produto sóbria e bem definida. Imagem limpa, sem texto, sem marcas, sem moldura, sem grafismos.

## Decisões e histórico

- A base aprovada foi consolidada em `e7e4f8b` e `aaebb10`. O RepoCtx detectou dois comandos ausentes mesmo com pontuação 100. As tabelas foram regeneradas com o binário validado e o diff de contexto autorizado. O verificador passou com pontuação 100/100 e completude 8/8. A regressão `node padrao-frontend/qa/testar-contexto-repoctx.mjs` passou 8/8. A limitação dos marcadores mencionados em prosa foi reproduzida em cópia isolada e documentada na skill RepoCtx.
- No menu, o painel passou a ocupar espaço no fluxo da página, mantém o destino de `aria-controls` e devolve ou transfere foco conforme o motivo do fechamento. As transições dos controles passaram a usar os tokens de duração, que zeram sob redução de movimento.
- O FAQ usa `details` e `summary` nativos. O catálogo aprovado de mensagens continua sendo importado diretamente. A copy institucional foi ajustada somente onde anunciava operações de orçamento que exigem o Incremento 3. A próxima integração deve recuperar esses textos conforme as ações ficarem operacionais.
- A CLI de QA documental resolve o catálogo a partir de `padrao-frontend/`. O primeiro comando com o prefixo repetido retornou `ENOENT`; a execução com o caminho relativo correto passou com 25 mensagens.

## Ferramentas

As skills `padrao-frontend`, `repoctx` e `imagegen` orientaram o trabalho. O Context7 MCP complementou a consulta à documentação local do Next.js. Playwright e Chrome DevTools testaram o build, e os MCPs NVDA Auditor e Virtual Screen Reader Auditor foram usados nos termos de [A02](#a02). ESLint, Next DevTools e Figma estavam disponíveis. Os comandos locais cobriram lint e hidratação sem diagnóstico adicional, e o projeto seguiu os artefatos locais de design.

## Arquivos da entrega

| Área | Criados | Modificados |
| --- | --- | --- |
| Configuração e contexto | `eslint.config.mjs` | `package.json`, `package-lock.json`, `postcss.config.mjs`, `tsconfig.json`, `AGENTS.md`, `.agents/skills/repoctx/SKILL.md`, `.agents/skills/repoctx/ORIGEM.md` |
| App e conteúdo | `src/app/icon.svg`, `src/content/nexo-catalog.ts`, `src/content/nexo-messages.ts` | `src/app/layout.tsx`, `src/app/page.tsx` |
| Seções e navegação | `FaqSection.tsx`, `HeroSection.tsx`, `MethodologyTrack.tsx`, `MobileMenu.tsx`, `PortfolioShowcase.tsx`, `ServiceMatrix.tsx`, `SiteFooter.tsx`, `SiteHeader.tsx`, `ValuePillars.tsx` em `src/features/orcamento/components/`. `SectionHeader.tsx` e `ThemeToggle.tsx` em `src/shared/ui/` | — |
| Estilos e mídia | `src/styles/nexo-tokens.css`, `src/styles/institucional.css`, `aurora.webp`, `brasa.webp` e `vereda.webp` em `src/features/orcamento/media/` | `src/styles.css`, `padrao-frontend/design/nexo-tokens.css`, `padrao-frontend/design/previa-nexo-studio.html` |
| Documentação de QA | `padrao-frontend/qa/f01-incremento-2.md` e as quatro [capturas de produção](#capturas-de-produção) | `README.md`, `padrao-frontend/specs/01-pedido-orcamento.md`, `padrao-frontend/specs/01-pedido-orcamento-arquitetura.md` |

## Fechamento e passagem

Spec e auditoria compartilham as revisões e pendências desta execução. `node padrao-frontend/qa/verificar-jornada.mjs padrao-frontend/specs/01-pedido-orcamento.md padrao-frontend/qa/f01-incremento-2.md` confirmou a coerência dos 26 registros de aceite. Os cinco registros visuais também foram comparados diretamente, pois o verificador aceita apenas uma letra antes dos números do ID. A aprovação integral da jornada continua condicionada à execução dos critérios pendentes.

**(recomendado)** Quando o Incremento 3 for autorizado, começar pelas regras puras de validação e resumo e seus testes de corrida da área de transferência. Isso permite conferir o contrato dos quatro campos e da cópia antes de conectar seleção, formulário e feedback à interface. Na auditoria integrada, repetir o foco e o refluxo com zoom nativo, verificar Windows em alto contraste e fala real com NVDA e medir Performance e TBT no Lighthouse.
