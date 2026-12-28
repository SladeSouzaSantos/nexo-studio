# F01 · Conhecer a Nexo Studio e montar resumo de pedido de orçamento

Status aprovado (especificação e critérios aprovados; testes ainda não executados) · Perfil site · Origem briefing-produto.md, design-briefing-global.md, perfis/site.md, Etapa 01 e aprovação de Pedro Henrique Santos · Revisão 2026-12-28

> **Convenção de identificadores (sem ambiguidade entre camadas):**
> - **Jornada:** `Jornada F01` (sub-fluxos `F01.A`–`F01.D`).
> - **Requisitos:** `RF01`–`RF12` (funcionais) e `RNF01`–`RNF10` (não funcionais).
> - **Decisões de produto/negócio:** `DEC-01`–`DEC-07`.
> - **Estados da interface:** `E01`–`E16` (referenciados no texto como `Estado E##`).
> - **Riscos e cenários ocultos:** `R01`–`R15` e `CO01`–`CO11`.
> - **Critérios de aceite:** `T01`–`T15`.
> - **Verificações do roteiro de QA (`qa/revisao.md`):** referenciadas no texto como `QA A01`–`QA A06`, `QA C01`, `QA D01`, `QA E01`, `QA F01` e `QA S01` (mantendo o código curto `A01`–`S01` na tabela `## Resultados de aceite` para compatibilidade com `verificar-jornada.mjs`).

## Recorte

- **Ator:** Empreendedores, pequenos empresários e profissionais autônomos (visitantes públicos anônimos), em computadores, tablets ou smartphones, com níveis variados de familiaridade tecnológica e possíveis limitações visuais, motoras ou cognitivas.
- **Permissão:** Acesso público irrestrito de leitura e interação estritamente local no navegador, sem autenticação, sem contas de usuário e sem escrita em servidor.
- **Pré-condição:** Acesso à página inicial institucional da Nexo Studio (`/`) em navegador moderno, considerando variações de viewport (a partir de 320 CSS px), zoom (200% e 400%), preferência de tema do sistema, preferência de movimento reduzido e disponibilidade (ou bloqueio) da API da área de transferência.
- **Ponto de entrada:** Abertura da página inicial institucional com proposta clara da agência, navegação responsiva e chamada principal para conhecer as soluções ou montar o pedido de orçamento.
- **Sequência principal:**
  1. Compreender a proposta da Nexo Studio na abertura e navegar pelas seções (Serviços, Metodologia, Portfólio demonstrativo, FAQ e Orçamento).
  2. Explorar os 4 serviços oferecidos, entender a metodologia de trabalho, consultar os 3 projetos do portfólio demonstrativo (identificados como fictícios) e esclarecer dúvidas nas 5 a 6 perguntas frequentes (FAQ).
  3. Selecionar uma solução na seção de serviços (pré-preenchendo o tipo de serviço no formulário) ou ir diretamente ao formulário de orçamento.
  4. Preencher os dados mínimos do projeto (tipo de serviço, objetivo do projeto, descrição e prazo desejado — com orientação explícita para não inserir dados pessoais ou sensíveis nos campos livres) e acionar a geração do resumo.
  5. Revisar o resumo estruturado gerado localmente e copiá-lo para a área de transferência (ou usar a alternativa manual em caso de falha da API).
- **Saída e condição de sucesso:** A pessoa compreende quais serviços a agência oferece e como trabalha, monta um pedido de orçamento válido apenas no cliente, revisa e copia um resumo fiel aos dados informados — inclusive usando exclusivamente teclado, toque ou leitor de tela — sem que a interface simule envio remoto nem retenha dados do formulário após recarregar a página.
- **Privacidade e área de transferência (esclarecimento explícito):** A aplicação **não persiste** dados do formulário em cookies, `localStorage`, `sessionStorage` ou servidor (os dados existem apenas na memória da página atual). Apenas a escolha manual de tema claro/escuro tenta gravar em `localStorage` técnico (`DEC-02`), degradando para memória da sessão caso o armazenamento não esteja disponível. Quando o visitante aciona explicitamente a cópia do resumo, **o texto copiado pode permanecer na área de transferência ou no histórico do dispositivo** sob controle do sistema operacional do próprio usuário.
- **Escopo excluído (confirmado):** Autenticação, pagamentos, CMS, banco de dados, envio real de e-mails, CRM, painel administrativo, rastreamento externo, cookies de rastreamento, chamadas a APIs inexistentes e simulação de envio bem-sucedido.

### Mapa de jornadas necessárias

Para evitar duplicação documental nesta primeira entrega (site institucional de página única com fluxo completo até a geração e cópia do resumo), todas as interações pertencem à **Jornada F01**, organizada em quatro sub-fluxos integrados:

| Sub-fluxo | Papel na jornada | Escopo coberto |
| --- | --- | --- |
| F01.A · Navegação e orientação | Deslocamento seguro entre seções | Link "Pular para o conteúdo", barra de navegação desktop, menu responsivo mobile com foco e `Escape` |
| F01.B · Preferência visual (tema) | Conforto de leitura | Alternância entre tema claro e escuro sem erro de hidratação, persistência exclusiva da preferência em `localStorage` técnico e contraste validado |
| F01.C · Exploração e confiança | Responder à principal dúvida antes de agir | 4 serviços selecionáveis, metodologia de trabalho, 3 projetos demonstrativos fictícios e 5 a 6 perguntas no FAQ |
| F01.D · Montagem, revisão e cópia do orçamento | Ação principal de conversão local | Formulário mínimo com aviso contra dados pessoais/sensíveis, validação acessível, geração do resumo, bloqueio de cópia de resumo desatualizado, limpeza segura e cópia com fallback manual e proteção contra corrida assíncrona |

*Critério de expansão futura:* se o projeto ganhar rotas independentes ou integração real com backend/e-mail em entregas futuras, cada nova tarefa deverá receber sua própria spec (`Jornada F02`, `Jornada F03`…).

*Diagramas de fluxo (Etapa 02):* os diagramas Mermaid (`flowchart TD`), descrições textuais acessíveis e rastreabilidade completa desta jornada estão registrados em [01-pedido-orcamento-fluxos.md](01-pedido-orcamento-fluxos.md).

*UX Writing e catálogo de mensagens (Etapa 03):* o catálogo JSON validável está em [01-pedido-orcamento-mensagens.pt-BR.json](01-pedido-orcamento-mensagens.pt-BR.json) e os rótulos, textos auxiliares, modelo do resumo e orientações assistivas estão em [01-pedido-orcamento-ux-writing.md](01-pedido-orcamento-ux-writing.md).

*Copywriting institucional e quadro de provas (Etapa 04 — aprovada em 2026-12-28):* o conteúdo publicável completo da Nexo Studio (Versão A refinada, com natureza demonstrativa explícita desde a abertura) e as notas internas de produto (incluindo a exigência de verificação prévia das alegações de desempenho, acessibilidade e comportamento funcional antes de qualquer publicação) estão em [01-pedido-orcamento-copy.md](01-pedido-orcamento-copy.md).

*Direção visual e wireframes (Etapa 13 — aprovada em 2026-12-28):* o conceito visual, ritmo editorial entre seções (numeração apenas em sequências reais), composição autoral do Hero, `sticky` condicional seguro, verificação nas larguras intermediárias `1024px` e `1279px`, wireframes anotados e critérios visuais testáveis (`CV01`–`CV05`, ainda não executados) estão em [01-pedido-orcamento-direcao-visual.md](01-pedido-orcamento-direcao-visual.md).

*Design System e Tokens (Etapa 06 — aprovada em 2026-12-28):* a especificação de tokens primitivos, semânticos e de componentes (fonte única de verdade dos tokens Nexo Studio, `forced-colors` completo com estado ativo e fundos semânticos, validação matemática de 78 pares de contraste e integração proposta com Tailwind CSS 4 e Next.js 16) está em [01-pedido-orcamento-design-system.md](01-pedido-orcamento-design-system.md), com folha de tokens em [nexo-tokens.css](../design/nexo-tokens.css) e prévia visual local em [previa-nexo-studio.html](../design/previa-nexo-studio.html).

*Arquitetura e plano incremental (Etapa 11 — aprovada em 2026-12-28):* a estrutura de módulos/componentes, configuração de `typecheck` e `ESLint` (`DEC-07`), fonte única de tokens/mensagens e plano em 4 incrementos estão em [01-pedido-orcamento-arquitetura.md](01-pedido-orcamento-arquitetura.md).

### Classificação das informações (confirmado × hipótese × pendência)

- **Confirmado e aprovado (fontes locais + aprovações `DEC-01`–`DEC-07` em 2026-12-28):**
  - Marca (`Nexo Studio`), perfil (`site`), responsável (`Pedro Henrique Santos`), stack declarada em `package.json` (`React ^19.2.0`, `Next.js ^16.0.0`, `TypeScript ~5.9.3`, `Tailwind CSS ^4.1.0`).
  - Preservação dos tokens globais em `padrao-frontend/design/tokens.css` e personalização da identidade azul-violeta em `src/styles.css` (`DEC-01`).
  - Persistência exclusiva da preferência de tema em `localStorage` técnico; dados do formulário 100% em memória (`DEC-02`).
  - Regras dos 4 campos do formulário, incluindo opção de serviço ainda não definido (`DEC-03`) e orientação para não inserir dados pessoais ou sensíveis em campos livres.
  - Bloqueio da cópia de resumo desatualizado até nova atualização explícita (`DEC-04`).
  - Indexação liberada no ambiente local de testes sem inventar domínio ou URL canônica, com revisão obrigatória antes de publicação pública (`DEC-05`).
  - Escopo editorial de 4 serviços aprovados (`Sites institucionais`, `Landing pages`, `Sistemas web` e `UI/UX Design`), 3 projetos demonstrativos fictícios e 6 perguntas no FAQ, permitindo fotografias, mockups, ilustrações, SVGs e demais recursos originais ou licenciados (`DEC-06`).
  - Adoção de `typecheck` e `ESLint` na Etapa 11 com versões compatíveis à stack instalada (`DEC-07`).
  - Metas Lighthouse, meta WCAG 2.2 AA e exclusões de escopo do `briefing-produto.md`.
- **Hipóteses remanescentes para etapas seguintes (`[HIPÓTESE]`):**
  1. `[HIPÓTESE]` Composição visual final e seleção concreta de ativos (fotografias, mockups, ilustrações ou SVGs licenciados/originais) a validar nas Etapas 13 (Direção visual) e 06 (Tokens).
- **Pendências abertas:**
  - Aprovação final da identidade visual e ativos concretos (Etapas 06 e 13).
  - Decisão sobre estratégia futura de integração com serviços reais (fora da primeira entrega).
  - Implementação, instalação de dependências (com registro das versões reais) e execução efetiva de todos os critérios `T01`–`T15` e verificações de QA.
  - *Limitação de ferramenta opcional registrada:* Contextify 0.3.5 não será inicializado em Windows nativo devido à incompatibilidade upstream de separador `\` em `ctxlib.py` (`safe_path`); conferência manual das referências técnicas adotada sem bloquear o produto.

## Requisitos funcionais e não funcionais

### Requisitos funcionais

| ID | Status | Descrição |
| --- | --- | --- |
| RF01 | Confirmado | Exibir página inicial institucional da Nexo Studio com proposta clara e CTA alinhado à capacidade real ("Conheça nossas soluções" / "Monte seu pedido de orçamento"). |
| RF02 | Confirmado | Oferecer navegação responsiva entre as seções principais, com menu recolhível acessível em telas estreitas e link de salto para o conteúdo principal. |
| RF03 | Confirmado | Apresentar 4 serviços da agência a partir de dados estáticos tipados, permitindo selecionar uma solução para preencher ou atualizar `tipoServico` no formulário sem perder os demais campos. |
| RF04 | Confirmado | Apresentar a metodologia de trabalho em etapas claras e objetivas, explicando como o desenvolvimento acontece sem promessas não comprovadas. |
| RF05 | Confirmado | Exibir 3 projetos demonstrativos a partir de dados estáticos tipados, com indicação textual clara de que são fictícios. |
| RF06 | Confirmado | Disponibilizar seção de Perguntas Frequentes (FAQ) com 5 a 6 perguntas e abertura/fechamento acessíveis por clique, toque e teclado. |
| RF07 | Confirmado | Disponibilizar formulário local para montagem de pedido de orçamento solicitando exclusivamente: tipo de serviço (incluindo opção ainda não definida), objetivo do projeto, descrição e prazo desejado — com orientação visível para não inserir dados pessoais ou sensíveis nos campos de texto livre. |
| RF08 | Confirmado | Validar campos com mensagens acessíveis (sumário de erros focado + mensagem inline associada ao campo inválido), preservando valores já informados. |
| RF09 | Confirmado | Gerar localmente um resumo legível e estruturado do pedido de orçamento para revisão, impedir a cópia quando o resumo ficar desatualizado por edição posterior e oferecer limpeza segura do formulário. |
| RF10 | Confirmado | Permitir copiar o resumo atualizado para a área de transferência, exibindo confirmação apenas após sucesso real compatível com a versão vigente do resumo e oferecendo fallback manual seguro em caso de falha. |
| RF11 | Confirmado | Suportar alternância entre temas claro e escuro, respeitando a preferência do sistema, sem inconsistências de hidratação e tentando persistir exclusivamente a escolha manual em `localStorage` técnico (confirmando persistência apenas quando a escrita for bem-sucedida). |
| RF12 | Confirmado | Comunicar de forma transparente que não há envio automático nem persistência dos dados do formulário na aplicação, que o texto copiado pode permanecer na área de transferência ou no histórico do dispositivo e que dados pessoais ou sensíveis não devem ser informados nos campos livres. |

### Requisitos não funcionais

| ID | Dimensão | Status | Requisito verificável |
| --- | --- | --- | --- |
| RNF01 | Acessibilidade | Confirmado | Buscar conformidade WCAG 2.2 nível AA: navegação integral por teclado, ordem lógica, foco visível e não encoberto, nomes e estados semânticos corretos, alvos de 44×44 CSS px sempre que possível (mínimo AA 24×24 CSS px), contraste ≥ 4,5:1 (texto normal) e ≥ 3:1 (texto grande e limites/indicadores essenciais) nos temas claro e escuro. |
| RNF02 | Responsividade | Confirmado | Layout mobile-first funcional em desktop, tablet e smartphone, sem rolagem horizontal em 320 CSS px, legível com texto ampliado em 200% e zoom de 400% a partir de 1280 CSS px. |
| RNF03 | Movimento | Confirmado | Microinterações e transições moderadas (120–200 ms) com respeito integral a `prefers-reduced-motion: reduce` (incluindo rolagem de âncoras), mantendo avisos e conteúdo essencial mesmo sem animação. |
| RNF04 | Privacidade | Confirmado | Coleta mínima (nenhum dado pessoal, documento ou contato); orientação explícita contra inserção de dados pessoais ou sensíveis em campos livres; dados do formulário mantidos apenas em memória do cliente (descartados ao recarregar ou encerrar a sessão); `localStorage` usado exclusivamente para preferência técnica de tema (com confirmação condicionada ao sucesso real da escrita); zero cookies de rastreamento e zero telemetria externa; transparência de que uma cópia explícita pode permanecer na área de transferência ou no histórico do dispositivo. |
| RNF05 | Segurança | Confirmado | Escape nativo de todo texto exibido no resumo (proibido `dangerouslySetInnerHTML`), limites máximos de entrada para evitar abuso de layout/memória, ausência de segredos ou endpoints fictícios, `rel="noopener noreferrer"` em eventuais links externos. |
| RNF06 | SEO | Confirmado | Metadados semânticos em Next.js (`title`, `description`, `lang="pt-BR"`, um único `<h1>`, headings sequenciais, textos alternativos adequados), sem inventar domínio ou URL canônica, página indexável no ambiente local de testes (revisar política antes de publicação pública) e meta Lighthouse SEO ≥ 95. |
| RNF07 | Desempenho | Confirmado | No build de produção em condições móveis controladas (mediana de 3 execuções no Lighthouse): Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95, Best Practices ≥ 90, LCP ≤ 2,5 s, CLS ≤ 0,1, TBT ≤ 200 ms (e INP ≤ 200 ms quando houver dados reais de campo). Recursos visuais (fotografias, mockups, ilustrações ou SVGs) otimizados e com dimensões reservadas. |
| RNF08 | Arquitetura | Confirmado | React + Next.js App Router + TypeScript + Tailwind CSS 4; conteúdo essencial renderizado no servidor (Server Components) e interatividade isolada em Client Components; dados estáticos tipados; tokens CSS reutilizáveis em `src/styles.css` preservando a base global; `typecheck` e `ESLint` compatíveis na Etapa 11; zero erros inesperados no console. |
| RNF09 | Honestidade editorial | Confirmado | Toda prova demonstrativa marcada como fictícia; ausência de depoimentos, métricas, prazos garantidos ou urgência artificial; todos os recursos visuais (fotografias, mockups, ilustrações, SVGs etc.) originais ou com licença compatível verificada. |
| RNF10 | Verificabilidade | Confirmado | Registrar versões efetivamente instaladas e resultados reais dos comandos de desenvolvimento, build, `typecheck`, `lint` e QA, distinguindo critérios aprovados de testes executados e automação de validação com leitor de tela real. |

## Contrato e interface

- **Fonte real de dados:** Módulos TypeScript locais com dados estáticos tipados para `servicos` (4 itens), `etapasMetodologia`, `projetosDemonstrativos` (3 itens com sinalização explícita de natureza fictícia) e `perguntasFrequentes` (5 a 6 itens). Nenhuma chamada HTTP externa ou endpoint fictício.
- **Campos e validação do formulário (aprovados em `DEC-03`):**
  - `tipoServico` — obrigatório; seleção estruturada entre os 4 serviços aprovados (`Sites institucionais`, `Landing pages`, `Sistemas web` e `UI/UX Design`) + opção neutra **`Ainda não sei / Preciso definir`** (sem prometer atendimento ou orientação remota inexistente).
  - `objetivoProjeto` — obrigatório; campo de texto de linha única com rótulo persistente, exemplo de ajuda e orientação para não inserir dados pessoais ou sensíveis; mínimo 5 e máximo 140 caracteres (após `trim`).
  - `descricao` — obrigatório; `textarea` com rótulo persistente, texto auxiliar explicando o que descrever e orientação explícita para não inserir CPF, documentos, contatos privados ou dados sensíveis; mínimo 20 e máximo 1.000 caracteres (após `trim`).
  - `prazoDesejado` — obrigatório; faixas pré-definidas claras (`Até 30 dias`, `1 a 3 meses`, `Mais de 3 meses`) + opção neutra `Sem prazo definido / A combinar`.
- **Efeitos de escrita, duplicidade, cancelamento, limpeza e reconciliação:**
  - Nenhuma escrita em servidor; dados do formulário permanecem apenas em memória React.
  - `localStorage` técnico grava exclusivamente a preferência manual de tema (`DEC-02`), em `try/catch`, confirmando a persistência ao usuário apenas quando a escrita for bem-sucedida.
  - A única escrita externa ao DOM vinculada ao orçamento ocorre na área de transferência via `navigator.clipboard.writeText(resumoTexto)` sob acionamento explícito do usuário, ciente de que o conteúdo copiado pode permanecer na área de transferência ou no histórico do dispositivo.
  - **Duplicidade:** acionar "Gerar resumo" repetidas vezes recalcula o mesmo resumo de forma idempotente; acionar "Copiar resumo" repetidas vezes enquanto uma cópia válida já estiver em andamento (sem alteração de conteúdo) é ignorado pela trava `copiaEmAndamento` **sem invalidar a tentativa válida em curso** e sem perder o foco do botão (`aria-disabled="true"` + `aria-busy="true"` em vez de `disabled` nativo).
  - **Edição após geração (`DEC-04`):** ao alterar qualquer campo depois de gerar o resumo, o resumo passa ao `Estado E10` ("Resumo desatualizado"), **a cópia é impedida** (com `aria-disabled="true"` e `aria-describedby` mantendo acessibilidade de foco e bloqueio efetivo no manipulador) até que o visitante acione "Atualizar resumo" e gere a versão atualizada (`Estado E09`).
  - **Corrida assíncrona e trava única de cópia (`Estado E16`):** cada versão gerada do resumo recebe um identificador de revisão local (`resumoVersion` / contador monotônico), combinado a uma trava exclusiva de execução (`copiaEmAndamento`) liberada apenas no encerramento (`finally`) da Promise ativa de `navigator.clipboard.writeText`. Enquanto `copiaEmAndamento` estiver ativo, **nenhuma outra escrita concorrente na área de transferência é iniciada** — mesmo em cliques repetidos ou após edição, limpeza e nova geração/atualização do resumo. Cliques repetidos com o mesmo conteúdo não invalidam a tentativa pendente; somente edição de campo ou limpeza invalidam a tentativa obsoleta (nunca anunciando sucesso para o novo conteúdo), transitando imediatamente para `Estado E10` ou `Estado E15` e mantendo o disparo de nova cópia bloqueado até a finalização da Promise pendente.
  - **Limpeza (`Estado E15`):** ação secundária "Limpar formulário" reseta os 4 campos ao estado inicial vazio, limpa erros, remove o resumo gerado (e eventuais avisos de cópia), retorna o foco ao primeiro campo (`tipoServico`) e anuncia a limpeza em `aria-live="polite"`.
- **Componentes reutilizáveis, recursos visuais e escopo de marca:**
  - Cabeçalho com marca, navegação desktop, menu mobile (`button[aria-expanded]` + painel acessível) e seletor de tema; Hero; grade de serviços com botão de seleção; etapas da metodologia; grade de portfólio demonstrativo com aviso de conteúdo fictício e recursos visuais otimizados (fotografias, mockups, ilustrações ou SVGs originais/licenciados com `alt` adequado e dimensões reservadas); acordeão/disclosure de FAQ; formulário no padrão GOV.UK (sumário de erros + campos com `label`, texto de ajuda e erro inline); painel de resumo com controle de cópia bloqueável quando desatualizado, status em `aria-live` e área copiável de fallback.
  - Escopo de marca: **Nexo Studio** usando tokens semânticos personalizados em `src/styles.css` (destaque azul-violeta validado em contraste AA nos dois temas na Etapa 06), preservando `padrao-frontend/design/tokens.css` intacto (`DEC-01`).
- **Ordem de leitura e modo estreito:**
  - Ordem lógica no DOM: Link "Pular para o conteúdo" → `<header>` (Marca, Navegação / Menu mobile, Seletor de tema) → `<main>` (`<h1>` Abertura → Serviços → Metodologia → Portfólio demonstrativo → FAQ → Formulário de orçamento e Resumo) → `<footer>` (identificação institucional e nota de projeto demonstrativo).
  - Em 320 CSS px: empilhamento vertical em coluna única, botões com altura mínima de 44 CSS px, quebra segura de texto (`overflow-wrap`) e ausência de alturas rígidas.

### mapeamento_de_estados

| ID | Origem | Gatilho e estado | Conteúdo ou chave | Ação e destino | Foco ou anúncio | Saída | Teste |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E01 | Sistema (SSR/SSG) | Carregamento inicial da página concluído (repouso) | Conteúdo institucional completo, proposta, 4 serviços, metodologia, 3 projetos fictícios, 5–6 perguntas no FAQ e formulário | Explorar seções, selecionar serviço ou ir ao formulário (`#servicos`, `#orcamento`) | Foco inicial natural no topo; primeiro `Tab` revela link "Pular para o conteúdo"; nenhum anúncio intrusivo | Navegação para seção, abertura de menu, troca de tema ou interação com FAQ/formulário | T01, T13 |
| E02 | Usuário (mobile) | Menu responsivo aberto via clique, toque ou teclado no botão de menu | Lista de links das seções principais e controle de fechar | Navegar para âncora ou fechar menu (`Escape`, botão fechar ou seleção de item) | Botão alterna `aria-expanded="true"`; foco vai para o menu/primeiro item; `Escape` fecha e devolve foco ao botão gatilho | Retorno ao repouso (`Estado E01`) ou salto para seção escolhida | T02 |
| E03 | Usuário / Sistema | Alternância de tema claro/escuro (inicial pelo `localStorage` técnico ou `prefers-color-scheme`, depois manual) | Botão de alternância com nome acessível estável (`Tema escuro`) e `aria-pressed` coerente; feedback informa salvamento somente se `localStorage.setItem` tiver sucesso | Alternar novamente entre claro e escuro | Foco permanece no controle de tema; estado pressionado/não pressionado exposto sem ambiguidade e sem recarregar a página | Tema aplicado via `html[data-theme]` (salvo em `localStorage` técnico quando disponível ou mantido apenas na visita) preservando o formulário em memória | T03 |
| E04 | Usuário | Leitura do portfólio demonstrativo e expansão/recolhimento de pergunta no FAQ | Aviso textual de projeto fictício nos 3 itens do portfólio; resposta da pergunta do FAQ | Expandir/recolher pergunta por clique, toque, `Enter` ou `Espaço` | Botão/summary mantém foco e expõe estado expandido/recolhido; selo fictício legível para leitor de tela | Retorno ao repouso ou avanço ao formulário | T04 |
| E05 | Usuário | Clique ou acionamento por teclado em "Selecionar solução" em um card de serviço | Campo `tipoServico` atualizado com o serviço escolhido; demais campos preservados | Rolar até `#orcamento` e continuar preenchimento | Foco movido de forma previsível para o cabeçalho/próximo campo pendente do formulário (sem ficar encoberto pelo header) + anúncio discreto em `aria-live="polite"` | Formulário em preenchimento (`Estado E06`) ou resumo desatualizado (`Estado E10`) se já havia resumo gerado | T05 |
| E06 | Usuário | Formulário em preenchimento (edição local em memória) | Rótulos persistentes, texto de ajuda, indicação de obrigatórios, aviso contra dados pessoais/sensíveis e aviso de uso local sem envio | Preencher campos, acionar "Gerar resumo" ou "Limpar formulário" | Foco segue ordem linear dos controles; sem validações bloqueantes antes da tentativa | Validação com erro (`Estado E07`), resumo gerado (`Estado E09`) ou limpeza (`Estado E15`) | T06, T14 |
| E07 | Validação local | Acionamento de "Gerar resumo" / "Atualizar resumo" com um ou mais campos obrigatórios vazios, só espaços ou fora dos limites | Sumário de erros no topo do formulário + mensagem específica abaixo de cada campo inválido | Corrigir cada campo usando links do sumário ou navegação direta, ou limpar formulário | Foco movido ao sumário de erros (`tabindex="-1"`, região acessível); cada campo inválido recebe `aria-invalid="true"` e `aria-describedby` apontando para o erro; valores válidos preservados | Correção do usuário (`Estado E08`) ou limpeza (`Estado E15`) | T06 |
| E08 | Usuário / Validação | Correção dos campos inválidos e nova tentativa de gerar resumo | Erros dos campos corrigidos removidos; sumário removido quando não restam erros | Acionar "Gerar resumo" novamente | Campos corrigidos voltam a `aria-invalid="false"`; ao concluir sem erros, transita sem resíduos de erro | Resumo gerado (`Estado E09`) | T06 |
| E09 | Usuário / Sistema | Todos os campos válidos após acionar "Gerar resumo" / "Atualizar resumo" | Bloco de resumo estruturado em texto puro com os 4 campos informados + aviso de uso local (sem envio automático) e nota de área de transferência | Revisar texto, acionar "Copiar resumo", editar campos ou limpar formulário | Foco movido ao cabeçalho da seção de resumo (`tabindex="-1"`) e anúncio único em `aria-live="polite"` informando que o resumo está pronto | Cópia (`Estado E11`/`Estado E12`), edição (`Estado E10`) ou limpeza (`Estado E15`) | T07 |
| E10 | Usuário | Edição de qualquer campo do formulário (inclusive via pré-seleção de outro serviço) após `Estado E09` | Aviso claro de que os campos foram alterados e o resumo exibido está desatualizado; ação de cópia bloqueada até atualizar (`DEC-04`) | Acionar "Atualizar resumo" para regerar com os novos dados ou "Limpar formulário" | Anúncio discreto em `aria-live="polite"` na primeira transição para desatualizado; foco permanece no campo em edição | Novo resumo atualizado (`Estado E09`), erro (`Estado E07`) ou limpeza (`Estado E15`) | T08 |
| E11 | Usuário / Navegador | Acionamento de "Copiar resumo" com `navigator.clipboard.writeText` em andamento e resolvido com sucesso para a revisão atual do resumo | Estado ocupado (`aria-disabled="true"` e `aria-busy="true"`, preservando o foco; cliques repetidos com o mesmo conteúdo são ignorados sem invalidar a tentativa) seguido de confirmação de sucesso e nota sobre área de transferência ou histórico do dispositivo | Colar o resumo no canal desejado, continuar editando ou limpar formulário | Foco permanece no botão "Copiar resumo" durante e após a operação assíncrona; anúncio único em `aria-live="polite"` por tentativa concluída para a versão vigente | Nova cópia, edição (`Estado E10`) ou limpeza (`Estado E15`) | T09 |
| E12 | Navegador / Ambiente | Falha ou indisponibilidade da Clipboard API ao acionar "Copiar resumo" (sem atribuir todas as falhas apenas a bloqueio do navegador) | Mensagem clara explicando que não foi possível concluir a cópia automática + instrução de cópia manual (computador e celular) | Selecionar texto no bloco/textarea somente leitura (ou botão "Selecionar texto") e copiar manualmente | Anúncio claro da falha em `aria-live` (sem declarar sucesso); foco preservado; texto íntegro alcançável por teclado, toque e leitor de tela | Cópia manual pelo usuário, nova tentativa, edição (`Estado E10`) ou limpeza (`Estado E15`) | T10 |
| E13 | Navegador / Sessão | Recarregamento da página ou reabertura em nova sessão | Formulário vazio em estado inicial, sem resumo prévio e sem dados do orçamento retidos (apenas preferência técnica de tema preservada em `localStorage`) | Iniciar nova montagem de orçamento se desejar | Foco natural no topo da página (`Estado E01`) | Estado inicial (`Estado E01`) | T11 |
| E14 | Ambiente / Assistiva | Viewport 320 CSS px, texto a 200%, zoom 400% ou `prefers-reduced-motion: reduce` | Mesmo conteúdo e mesmas ações sem corte, sobreposição ou animação obrigatória | Concluir toda a jornada normalmente | Foco visível em toda rolagem; transições zeradas/instantâneas e rolagem de âncoras sem smooth scroll | Jornada concluída em condições adaptadas | T12, T13 |
| E15 | Usuário | Acionamento da ação "Limpar formulário" (a partir de preenchimento, erro ou resumo gerado/desatualizado) | Todos os 4 campos redefinidos ao valor inicial vazio; erros, resumo e avisos de cópia removidos | Iniciar novo preenchimento a partir do zero | Foco devolvido ao primeiro campo (`tipoServico`) e anúncio único em `aria-live="polite"` informando que o formulário foi limpo | Formulário em preenchimento limpo (`Estado E06`) | T14 |
| E16 | Usuário / Assíncrono | Alteração de qualquer campo, acionamento de "Limpar formulário" ou nova geração/atualização do resumo enquanto a Promise de `navigator.clipboard.writeText` ainda está pendente | Tentativa anterior invalidada para a nova revisão e trava `copiaEmAndamento` mantida até a Promise anterior concluir, impedindo qualquer escrita concorrente na área de transferência e evitando confirmação falsa de cópia do novo conteúdo | Aguardar conclusão da operação pendente antes de iniciar nova cópia (com indicação clara de operação em andamento) ou continuar editando | Foco permanece no controle em interação; nenhum anúncio falso de "Resumo copiado" para a versão alterada; quando a Promise anterior encerrar, liberar nova cópia se houver resumo atualizado (`Estado E09`) | Resumo desatualizado (`Estado E10`), formulário limpo (`Estado E15`) ou resumo atualizado pronto para nova cópia (`Estado E09`) após liberação da trava | T15 |

## Análise de riscos e exceções (`analise_de_risco`)

| ID | Risco | Origem | Gravidade | Prevenção e mitigação | Estado / Teste |
| --- | --- | --- | --- | --- | --- |
| R01 | Falha ou bloqueio da Clipboard API (HTTP sem contexto seguro, permissão negada ou navegador restrito) | Navegador / ambiente | Alta | Tratar `navigator.clipboard?.writeText` em `try/catch`; só anunciar sucesso após resolução da Promise; fornecer fallback manual com bloco de texto selecionável e instrução acessível | Estado E12 / T10 |
| R02 | Visitante acreditar que o orçamento foi enviado à agência | Copy / UX | Alta | Explicitar no início do formulário, nos rótulos de ação ("Gerar resumo" / "Copiar resumo") e no bloco do resumo que não há envio automático nem backend | Estados E06, E09 / T07, QA C01 |
| R03 | Erro de hidratação (React/Next.js) ou flash de tema incorreto (FOUC) ao conciliar `localStorage` técnico e `prefers-color-scheme` | Stack Next.js 16 + React 19 | Alta | Aplicar `html[data-theme]` antes da pintura com estratégia determinística compatível com App Router, sem divergir do HTML inicial e sem erros no console | Estado E03 / T03, T13 |
| R04 | Contraste insuficiente ao aplicar destaque azul-violeta sobre claro e escuro (incluindo hover, bordas, foco e sobreposição com mídia) | Alteração à base visual (`DEC-01`, `DEC-06`) | Alta | Definir tokens específicos nos dois temas em `src/styles.css` na Etapa 06, validar contraste ≥ 4,5:1 (texto) e ≥ 3:1 (controles/foco) e manter `qa:base` íntegro | Estados E01, E03 / T03, QA A03 |
| R05 | Armadilha de foco, perda de foco ou foco encoberto por cabeçalho fixo ao navegar por âncoras, menu mobile ou sumário de erros | Acessibilidade / CSS | Alta | Usar `scroll-margin-top`, controles nativos, retorno de foco ao gatilho no `Escape` do menu mobile, zero `tabindex > 0` | Estados E02, E05, E07 / T02, T05, T06, QA A01 |
| R06 | Anúncios duplicados, silêncio ou disputa entre regiões `aria-live` em leitor de tela | Tecnologia assistiva | Alta | Manter região `aria-live="polite"` estável e dedicada; evitar alertas simultâneos; validar fala e foco em leitor real (NVDA) na auditoria QA A02 | Estados E07, E09, E11, E12, E15 / T06, T07, T09, T10, T14, QA A02 |
| R07 | Cópia de resumo desatualizado após edição de campos do formulário | Estado da UI (`DEC-04`) | Alta | Rastrear revisão do resumo (`Estado E10`), alertar explicitamente e bloquear a ação de cópia até o visitante clicar em "Atualizar resumo" | Estado E10 / T08 |
| R08 | Perda acidental do texto digitado ao clicar em outro serviço ou confusão quanto ao descarte ao recarregar / permanência na área de transferência | Interação / privacidade (`DEC-02`) | Média | Pré-seleção de serviço só altera `tipoServico` (preserva objetivo, descrição e prazo); avisar no formulário que os dados existem apenas nesta sessão da página e que uma cópia explícita pode permanecer na área de transferência do dispositivo | Estados E05, E11, E13 / T05, T11 |
| R09 | Quebra de layout, corte de rótulos ou rolagem horizontal em 320 CSS px, texto a 200% ou zoom a 400% | Responsividade | Média | Mobile-first, sem alturas fixas em texto, tipografia em `rem`, `overflow-wrap`, alvos ≥ 44×44 CSS px | Estado E14 / T12, QA A04 |
| R10 | Interpretação do portfólio demonstrativo como prova comercial real ou promessa não verificada | Conteúdo / confiança | Média | Rotular claramente os 3 projetos como demonstrativos/fictícios no texto principal e no rodapé; evitar métricas, depoimentos ou prazos comerciais garantidos | Estado E04 / T04, QA C01 |
| R11 | Degradação de LCP, CLS ou TBT por fontes externas, fotografias/mockups pesados ou sem dimensões reservadas, ou excesso de Client Components | Desempenho (`DEC-06`) | Média | Renderizar conteúdo estático em Server Components, usar `next/font` com fallback local, otimizar fotografias/mockups/ilustrações com `next/image` e dimensões explícitas, e evitar bibliotecas desnecessárias | Estados E01, E14 / T13, QA D01 |
| R12 | Penalização no Lighthouse SEO por `noindex` acidental ou URL canônica fictícia quebrada sem domínio confirmado | SEO / metadados (`DEC-05`) | Média | Manter página indexável no build local de verificação, omitir `canonical` até existir domínio confirmado e revisar `robots` antes de publicação pública | Estado E01 / T13 |
| R13 | Injeção de marcação ou entradas excessivamente longas quebrando a leitura do resumo | Segurança / validação | Baixa | Renderizar resumo como texto puro (escape nativo do React), aplicar limites máximos de caracteres (`DEC-03`) e normalizar espaços excedentes | Estados E06, E09 / T07, QA S01 |
| R14 | Inserção voluntária de dados pessoais ou sensíveis pelo visitante nos campos de texto livre (`objetivoProjeto` / `descricao`) | Privacidade / comportamento do usuário | Média | Incluir orientação direta no texto de ajuda dos campos livres pedindo para não informar CPF, documentos, senhas, dados bancários ou dados pessoais sensíveis; reforçar que o resumo copiado fica na área de transferência do dispositivo | Estados E06, E09, E11 / T07, QA C01, QA S01 |
| R15 | Condição de corrida ou escrita concorrente na área de transferência entre edição/limpeza/atualização e uma cópia assíncrona pendente (`navigator.clipboard.writeText`) | Assincronismo local | Média | Combinar identificador de revisão local (`resumoVersion`) com trava exclusiva `copiaEmAndamento` liberada apenas no `finally` da Promise ativa: descartar feedback obsoleto e impedir qualquer segunda chamada concorrente a `writeText` até o término da operação anterior, mesmo após edição, limpeza ou atualização do resumo | Estado E16 / T15, QA F01 |

### Situações examinadas e justificadamente excluídas

- **Sessão autenticada, expiração de login e autorização por perfil (RBAC):** não aplicável; site público sem contas nem dados privados em servidor.
- **Concorrência multiusuário, conflito de escrita remota e timeout pós-envio em API:** não aplicável; não há chamadas de escrita nem backend (a corrida assíncrona local da área de transferência está coberta em `R15` / `Estado E16` / `T15`).
- **Interrupção de rede durante envio de formulário:** não aplicável ao envio (operação 100% local); rede lenta aplica-se apenas ao carregamento inicial da página e ativos estáticos (`R11` / `T13`).
- **Pagamentos, envio real de e-mail, CMS e CRM:** explicitamente excluídos no `briefing-produto.md`.

## Cenários ocultos (`cenarios_ocultos`)

- **CO01 · Clipboard API indisponível em rede local HTTP ou bloqueada por permissão:** ao testar em dispositivo móvel via IP local (`http://192.168.x.x`) ou navegador restrito, `navigator.clipboard` pode estar `undefined` ou lançar `NotAllowedError`. O fluxo precisa degradar com elegância para `Estado E12`, oferecendo seleção e cópia manual sem mentir sucesso.
- **CO02 · Seleção de serviço com formulário já parcialmente preenchido (ou resumo já gerado):** clicar em "Selecionar solução" em outro card só atualiza `tipoServico` sem apagar objetivo, descrição ou prazo já digitados; se já havia um resumo gerado (`Estado E09`), o resumo deve passar a `Estado E10` (desatualizado, cópia bloqueada).
- **CO03 · Alteração do formulário após gerar o resumo:** a pessoa gera o resumo, percebe um ajuste na descrição e edita o campo. O estado `Estado E10` bloqueia a cópia do resumo antigo e orienta a acionar "Atualizar resumo".
- **CO04 · Cliques repetidos ou acionamento acelerado por teclado:** acionar "Gerar resumo", "Copiar resumo" ou "Limpar formulário" várias vezes seguidas não pode duplicar blocos, empilhar avisos nem gerar silêncio em `aria-live` quando a mensagem repetida precisa ser anunciada novamente.
- **CO05 · Menu mobile aberto durante redimensionamento de viewport:** abrir o menu em 360 CSS px e girar o tablet ou ampliar a janela para desktop não pode deixar bloqueio de scroll ativo, foco preso ou estado `aria-expanded` incoerente.
- **CO06 · Foco encoberto por cabeçalho fixo (WCAG 2.2 · Focus Not Obscured):** se o cabeçalho for `sticky`/`fixed`, navegar por `Tab`/`Shift+Tab`, clicar em links de âncora ou focar o sumário de erros pode ocultar o elemento atrás da barra. Exigirá `scroll-margin-top` consistente ou cabeçalho não obstrutivo.
- **CO07 · Espaços em branco puros, colagem com múltiplas quebras de linha e palavras sem espaço:** colar `"   "` não pode satisfazer obrigatoriedade; colar URLs longas ou textos extensos na descrição não pode gerar rolagem horizontal em 320 CSS px nem desconfigurar o resumo copiado.
- **CO08 · Preferência do sistema (`prefers-color-scheme`) versus `localStorage` técnico e hidratação no Next.js App Router:** ler `localStorage` somente após a hidratação pode causar flash visual (CLS perceptivo) ou warning de hidratação no console (`R03`).
- **CO09 · Restauração automática de formulário pelo navegador (bfcache / autofill) e persistência na área de transferência:** navegadores podem tentar restaurar valores de `<input>`/`<textarea>` ao recarregar (`F5`), o que precisa ser neutralizado para cumprir `Estado E13`; ao mesmo tempo, o texto copiado explicitamente continua sujeito à área de transferência do dispositivo.
- **CO10 · Rolagem suave em `prefers-reduced-motion: reduce`:** rolagem suave via CSS (`scroll-behavior: smooth`) ou JS (`behavior: 'smooth'`) acionada por âncoras ou seleção de serviço deve respeitar `prefers-reduced-motion: reduce`, mudando para rolagem imediata (`auto`).
- **CO11 · Edição, limpeza ou atualização do resumo durante cópia assíncrona pendente (`Estado E16`):** se `navigator.clipboard.writeText` demorar (ex.: prompt de permissão do navegador) e o visitante alterar um campo, limpar o formulário ou até atualizar/regerar o resumo antes da resolução, a aplicação deve impedir qualquer segunda escrita concorrente na área de transferência até a Promise anterior concluir e descartar o resultado obsoleto sem anunciar sucesso enganoso para o conteúdo novo.

## Regras de negócio conflitantes e decisões registradas (`regras_de_negocio_conflitantes`)

| ID | Conflito ou lacuna analisada | Fontes envolvidas | Decisão adotada | Status e responsável |
| --- | --- | --- | --- | --- |
| DEC-01 | Paleta azul-violeta da marca vs. paleta neutra validada pelo `qa:base` | `briefing-produto.md`, `design-briefing-global.md`, `src/styles.css`, `qa/verificar.mjs` | Preservar `padrao-frontend/design/tokens.css` e `design-briefing-global.md` intactos e personalizar os tokens da aplicação Nexo Studio (azul-violeta claro e escuro validados em contraste AA) em `src/styles.css` na Etapa 06. | Aprovado em 2026-12-28 (Pedro Henrique Santos) |
| DEC-02 | Persistência da preferência de tema vs. regra de não persistir dados | `briefing-produto.md`, `design-briefing-global.md` | Persistir exclusivamente a preferência manual de tema em `localStorage` técnico (sem dados pessoais e sem cookies); manter todos os dados do formulário estritamente em memória. | Aprovado em 2026-12-28 (Pedro Henrique Santos) |
| DEC-03 | Regras dos 4 campos do formulário | `briefing-produto.md` | `tipoServico` obrigatório (4 serviços + opção de serviço ainda não definido); `objetivoProjeto` obrigatório (5–140 chars); `descricao` obrigatória (20–1.000 chars); `prazoDesejado` obrigatório com faixas pré-definidas incluindo `"Sem prazo definido / A combinar"`. Orientar explicitamente contra dados pessoais/sensíveis nos campos livres. | Aprovado em 2026-12-28 (Pedro Henrique Santos) |
| DEC-04 | Comportamento do resumo após edição de campo | `briefing-produto.md`, `design-briefing-global.md` | Sinalizar estado de resumo desatualizado (`Estado E10`) e **impedir a cópia** até que o visitante acione "Atualizar resumo". | Aprovado em 2026-12-28 (Pedro Henrique Santos) |
| DEC-05 | Indexação SEO e URL canônica sem domínio confirmado | `briefing-produto.md`, `perfis/site.md` | Manter página indexável no ambiente local de testes (para cumprir `SEO Lighthouse >= 95`), sem inventar domínio nem URL canônica. Caso haja publicação pública de demonstração, revisar previamente a política de indexação (`robots`). | Aprovado em 2026-12-28 (Pedro Henrique Santos) |
| DEC-06 | Escopo quantitativo de conteúdo e direção de ativos visuais | `briefing-produto.md` | Adotar 4 serviços, 3 projetos demonstrativos fictícios e 5 a 6 perguntas no FAQ. Não restringir a direção visual exclusivamente a SVGs: permitir fotografias, mockups, ilustrações e demais recursos originais ou licenciados, respeitando acessibilidade, identidade visual e metas de desempenho. | Aprovado em 2026-12-28 (Pedro Henrique Santos) |
| DEC-07 | Scripts de verificação técnica (`typecheck` e `lint`) | `briefing-produto.md`, `package.json` | Adotar `typecheck` e `ESLint` na etapa de arquitetura (Etapa 11), utilizando versões compatíveis com a stack instalada (sem instalar dependências nesta etapa). | Aprovado em 2026-12-28 (Pedro Henrique Santos) |

## Critérios de aceite

- T01 · Dado um visitante acessando a página inicial em desktop ou mobile, quando o carregamento inicial conclui, então a proposta da Nexo Studio, os 4 serviços, a metodologia, os 3 projetos fictícios, o FAQ (5–6 perguntas) e o acesso ao orçamento estão legíveis no HTML inicial com hierarquia semântica de títulos e link "Pular para o conteúdo" alcançável pelo teclado (`Estado E01`).
- T02 · Dado um visitante em largura estreita (≤ 768 CSS px) usando teclado ou toque, quando abre o menu responsivo, navega pelas opções e pressiona `Escape` ou escolhe uma seção, então o controle alterna `aria-expanded`, mantém ordem lógica de foco sem armadilha e devolve o foco ao botão gatilho ao fechar por `Escape` ou leva ao destino escolhido (`Estado E02`).
- T03 · Dado um visitante em qualquer viewport, quando alterna entre os temas claro e escuro por teclado ou clique e recarrega a página, então `html[data-theme]` e as superfícies atualizam imediatamente sem erro de hidratação no console, o botão usa nome acessível estável com `aria-pressed` coerente, a persistência em `localStorage` técnico só é confirmada quando a escrita tiver sucesso (degradando sem erro quando bloqueado) e o contraste WCAG AA é preservado em texto, controles e anel de foco nos dois temas (`Estado E03`).
- T04 · Dado um visitante explorando a página, quando consulta o portfólio demonstrativo e expande ou recolhe itens do FAQ por clique, toque, `Enter` ou `Espaço`, então os 3 projetos são identificados textualmente como fictícios (inclusive para leitor de tela), os recursos visuais possuem alternativa textual adequada e o estado expandido/recolhido do FAQ é anunciado corretamente (`Estado E04`).
- T05 · Dado um visitante na seção de serviços, quando seleciona uma solução específica (inclusive com outros campos do formulário já preenchidos), então o campo "Tipo de serviço" é atualizado sem apagar os demais campos informados, a navegação leva ao formulário sem encobrir o alvo e o foco/anúncio orientam a continuação; se já havia resumo gerado, ele passa a desatualizado (`Estados E05`, `E10`).
- T06 · Dado um visitante no formulário com campos obrigatórios vazios, apenas espaços em branco ou fora dos limites definidos em `DEC-03`, quando aciona "Gerar resumo" ou "Atualizar resumo", então nenhum resumo incompleto é gerado, um sumário de erros recebe o foco com links para os campos inválidos, cada campo exibe mensagem associada via `aria-describedby` e `aria-invalid="true"`, e os dados já preenchidos são preservados até a correção (`Estados E06`, `E07`, `E08`).
- T07 · Dado um visitante com todos os campos válidos preenchidos (incluindo a opção de serviço ainda não definido e a orientação visível contra dados pessoais ou sensíveis nos campos livres), quando aciona "Gerar resumo", então o resumo estruturado é gerado apenas no cliente com exatamente os 4 campos informados (sem coletar dados pessoais extras e sem simular envio remoto), o foco/anúncio indica que o resumo está pronto e cliques repetidos não duplicam o bloco (`Estado E09`).
- T08 · Dado um resumo já gerado na tela, quando o visitante edita qualquer campo do formulário, então a interface sinaliza claramente que o resumo está desatualizado e impede a cópia até que o visitante acione "Atualizar resumo" (`Estado E10`).
- T09 · Dado um resumo atualizado em ambiente com suporte à Clipboard API, quando o visitante aciona "Copiar resumo" por clique, toque ou teclado (inclusive clicando repetidas vezes enquanto a cópia válida ainda está pendente, sem alterar o conteúdo), então o foco permanece no botão durante a operação assíncrona, a tentativa válida em curso não é invalidada, o texto exato do resumo é gravado uma única vez na área de transferência, a confirmação de sucesso é exibida e anunciada uma única vez em leitor de tela e fica transparente que o conteúdo pode permanecer na área de transferência ou no histórico do dispositivo (`Estado E11`).
- T10 · Dada falha ou indisponibilidade da API da área de transferência (`navigator.clipboard.writeText` rejeitada ou ausente), quando o visitante aciona "Copiar resumo", então a interface não exibe sucesso falso, anuncia o erro em linguagem clara e disponibiliza alternativa manual com o texto íntegro selecionável por teclado e toque (`Estado E12`).
- T11 · Dado um formulário preenchido ou resumo gerado na sessão atual, quando a página é recarregada ou reaberta em nova sessão, então nenhum dado do pedido de orçamento persiste em cookies, `localStorage`, `sessionStorage` ou servidor (permanecendo no `localStorage` apenas a preferência técnica de tema), e nenhuma requisição externa de rastreamento ou envio é disparada (`Estado E13`).
- T12 · Dado o site exibido em largura de 320 CSS px, texto ampliado a 200%, zoom de 400% a partir de 1280 CSS px e `prefers-reduced-motion: reduce` ativo, quando o visitante executa toda a jornada até a cópia do resumo, então não há corte de texto, sobreposição de controles ou rolagem horizontal indevida, os alvos mantêm tamanho acessível e animações/rolagem respeitam o movimento reduzido (`Estado E14`).
- T13 · Dado o build de produção avaliado em condições móveis controladas (mediana de 3 execuções no Lighthouse), quando a página inicial é medida, então não há erros inesperados no console, os metadados SEO essenciais estão presentes sem domínio/URL canônica inventados e as metas do briefing são atendidas (Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95, Best Practices ≥ 90, LCP ≤ 2,5 s, CLS ≤ 0,1, TBT ≤ 200 ms) (`Estados E01`, `E14`).
- T14 · Dado um formulário com campos preenchidos, erros ativos ou resumo gerado/desatualizado, quando o visitante aciona "Limpar formulário" por clique, toque ou teclado, então os 4 campos voltam ao estado vazio inicial, erros e resumo (e avisos de cópia) são removidos, o foco retorna ao primeiro campo (`tipoServico`) e a limpeza é anunciada uma vez em leitor de tela (`Estado E15`).
- T15 · Dada uma operação assíncrona de cópia (`navigator.clipboard.writeText`) ainda pendente, quando o visitante clica novamente em copiar sem alterar o conteúdo, então o clique extra é ignorado sem invalidar a tentativa válida em andamento e preservando o foco; e quando altera qualquer campo, limpa o formulário ou gera/atualiza um novo resumo antes de a promessa concluir, então nenhuma outra escrita concorrente na área de transferência é iniciada enquanto a promessa anterior permanecer pendente, a interface transita corretamente para `Estado E10`/`E15`/`E09` (mantendo o foco estável e a nova cópia aguardando liberação) e, ao concluir a promessa anterior, descarta o feedback obsoleto sem anunciar sucesso enganoso para o conteúdo alterado (`Estado E16`).

## Decisões e verificação

### Linha de base verificada (somente leitura)

- **Revisão Git consolidada antes do Incremento 1 (branch `dev`):**
  - `b691ae0` — `chore(deps): versiona lockfile, regras de gitignore e ajustes locais pos-instalacao`
  - `baa64b2` — `chore(contexto): integra repoctx v0.10.0 como verificador complementar opcional`
  - `69acd54` — `docs(specs): registra versoes instaladas e evidencias do experimento repoctx na f01`
  - `ee3c3de` — `fix(qa): endurece validacao json, confinamento de caminho e completude no verificador repoctx`
  - `8d07121` — `docs(contexto): define repoctx como provedor preferencial no windows e atualiza skill local`
- **Ambiente local verificado:** Windows AMD64, Node.js `v24.24.0`, npm `11.21.3`, Python `3.13.17`.
- **Dependências efetivamente instaladas antes do Incremento 1 (`node_modules/` + `package-lock.json` em 2026-12-28):**
  - `next@16.5.3`, `react@19.3.1`, `react-dom@19.3.1`, `typescript@5.9.3`
  - `tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`, `postcss@8.5.35`
  - `@types/react@19.3.4`, `@types/react-dom@19.3.0`, `@types/node@24.19.5`
- **`node padrao-frontend/qa/verificar.mjs`:** passou na linha de base documental (`OK · 13 pares de prompts · 6 mensagens · 36 pares de contraste. Revisão manual pendente para o produto.`).
- **Integração efetiva do RepoCtx `v0.10.0` (Windows AMD64, 2026-12-28):**
  - Provedor preferencial de verificação de contexto técnico no Windows via `npm run qa:contexto:repoctx` (`padrao-frontend/qa/verificar-contexto-repoctx.mjs`), executável isolado não versionado em `.tools/repoctx.exe` (ou `REPOCTX_BIN`) com validação SHA-256 (`0653250d980696a4e97357737a1049d8383aecdc5e78275ae77aaff85387dd28`) e Skill adaptada em `.agents/skills/repoctx/`.
  - **Auditoria do projeto principal (`8d07121`):** `auditoria aprovada · AGENTS.md íntegro e completo (score 100/100; 6 commands claimed; all referenced paths exist; completude 6/6 comando(s) do manifest; binário repoctx_windows_amd64.exe verificado via SHA-256)`.
  - **Suíte de regressão versionada (`node padrao-frontend/qa/testar-contexto-repoctx.mjs`):** **8/8 cenários aprovados** (binário indisponível, hash SHA-256 inválido, JSON inesperado/incompleto, ausência de marcadores → auditoria parcial, caminhos fora do repositório incluindo relativo/absoluto/junction, comando fantasma, comando novo não documentado e repositório íntegro).
- **Histórico preservado (Contextify 0.3.5 e experimento inicial — registros anteriores):**
  - *[Histórico · pré-integração `d9cf7d5`]* `node padrao-frontend/qa/verificar-contexto.mjs` reportou `Contexto técnico: pendente · Contextify init (recomendado) após revisar o projeto e aprovar o diff. Nenhum arquivo foi modificado.` Contextify 0.3.5 foi mantido como ferramenta opcional preservando scripts, hashes e `qa:contexto`, sem inicializar no Windows nativo devido à incompatibilidade upstream em `ctxlib.py` (`os.path.join` gerando `\` recusado por `safe_path`).
  - *[Histórico · experimento inicial em `d9cf7d5`]* Bateria `T-R01`–`T-R08` em clone temporário validou execução nativa no Windows sem WSL, preservação byte a byte das 43 linhas iniciais de `AGENTS.md` e auditoria somente leitura com `score 100/100` (`commands check skipped` antes da inclusão dos marcadores).

### Avaliação de Contextify e MCPs disponíveis

| Ferramenta | Indicação nas Etapas 01–03 | Indicação nas próximas etapas | Motivo técnico | Exige aprovação? |
| --- | --- | --- | --- | --- |
| Contextify (local 0.3.5) | **Não inicializado (decisão aprovada)** devido à limitação upstream no Windows nativo (`ctxlib.py`) | Conferência manual de referências técnicas (e `verify_claims.py` sob demanda); nunca declarar validação automática | Incompatibilidade verificada em `ctxlib.py` com separador `\` no Windows; preservar scripts/hashes originais e não instalar hooks. | Sim, caso no futuro se decida operar em ambiente POSIX |
| Context7 MCP | Dispensável nas Etapas 01–02 | **Recomendado** nas etapas 06, 07 e 11 | Consultar documentação oficial compatível com Next.js 16, React 19 e Tailwind CSS 4 ao definir tema, hidratação, `next/image` e metadados SEO. | Não (consulta somente leitura) |
| Playwright MCP | Dispensável nas Etapas 01–02 | **Recomendado** nas etapas 07, 11 e 12 | Validar jornadas web, teclado, foco, 320 px, zoom 200%/400%, `prefers-reduced-motion`, falha e corrida assíncrona da Clipboard API, limpeza do formulário e recarregamento sem persistência. | Não (quando houver app rodando para teste) |
| NVDA Auditor MCP | Dispensável nas Etapas 01–02 | **Recomendado** na etapa 12 (`QA A02`) | Comprovar fala efetiva e foco em leitor de tela real no Windows (menu mobile, FAQ, validação, limpeza, `aria-live` e cópia). | Não (no momento da auditoria) |
| Virtual Screen Reader Auditor MCP | Dispensável nas Etapas 01–02 | Complementar nas etapas 07 e 12 | Triagem rápida de semântica e papéis ARIA durante desenvolvimento; não substitui NVDA real em `QA A02`. | Não |
| Chrome DevTools MCP | Dispensável nas Etapas 01–02 | **Recomendado** nas etapas 11 e 12 | Conferir zero erros no console, layout/CLS, rede e auditoria Lighthouse no build de produção. | Não |
| Next DevTools MCP | Dispensável nas Etapas 01–02 | **Recomendado** sob demanda nas etapas 11 e 12 | Diagnóstico específico da stack Next.js (ex.: mismatch de hidratação no tema ou metadados). | Não |
| ESLint MCP | Dispensável nas Etapas 01–02 | **Recomendado** nas etapas 11 e 12 (após `DEC-07`) | Consultar e diagnosticar regras de lint compatíveis com a stack quando ESLint for configurado na Etapa 11. | Não (após aprovação já registrada em `DEC-07`) |
| Figma MCP | Não aplicável | Somente se houver frame/DS autorizado no Figma | Não há arquivo Figma referenciado no briefing atual. | Sim, se passar a ser usado |
| Headroom MCP | Dispensável agora | Sob demanda em sessões longas | Otimizar contexto em sessões extensas sem descartar IDs, decisões ou evidências. | Não |

## Resultados de aceite

A definição e os critérios aprovados em 2026-12-28 permanecem como referência da F01. Os resultados abaixo correspondem à [auditoria final da jornada F01](../qa/f01-auditoria-final.md) sobre a revisão `8e9a3ea` (após os refinamentos da Etapa 10). As auditorias anteriores ([Incremento 2](../qa/f01-incremento-2.md) em `4e6a80e` e [Incremento 3](../qa/f01-incremento-3.md) em `ecf064a`) conservam integralmente o histórico das etapas precedentes.

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| T01 | passou | `8e9a3ea` | [T01](../qa/f01-auditoria-final.md#t01) | — |
| T02 | passou | `8e9a3ea` | [T02](../qa/f01-auditoria-final.md#t02) | — |
| T03 | passou | `8e9a3ea` | [T03](../qa/f01-auditoria-final.md#t03) | — |
| T04 | passou | `8e9a3ea` | [T04](../qa/f01-auditoria-final.md#t04) | — |
| T05 | passou | `8e9a3ea` | [T05](../qa/f01-auditoria-final.md#t05) | — |
| T06 | passou | `8e9a3ea` | [T06](../qa/f01-auditoria-final.md#t06) | — |
| T07 | passou | `8e9a3ea` | [T07](../qa/f01-auditoria-final.md#t07) | — |
| T08 | passou | `8e9a3ea` | [T08](../qa/f01-auditoria-final.md#t08) | — |
| T09 | passou | `8e9a3ea` | [T09](../qa/f01-auditoria-final.md#t09) | — |
| T10 | passou | `8e9a3ea` | [T10](../qa/f01-auditoria-final.md#t10) | — |
| T11 | passou | `8e9a3ea` | [T11](../qa/f01-auditoria-final.md#t11) | — |
| T12 | parcial | `8e9a3ea` | [T12](../qa/f01-auditoria-final.md#t12) | Repetir a jornada com o controle nativo de zoom do navegador a 200% e 400%. |
| T13 | parcial | `8e9a3ea` | [T13](../qa/f01-auditoria-final.md#t13) | Obter pontuação de Performance e TBT no Lighthouse completo. |
| T14 | passou | `8e9a3ea` | [T14](../qa/f01-auditoria-final.md#t14) | — |
| T15 | passou | `8e9a3ea` | [T15](../qa/f01-auditoria-final.md#t15) | — |
| A01 | passou | `8e9a3ea` | [A01](../qa/f01-auditoria-final.md#a01) | — |
| A02 | parcial | `8e9a3ea` | [A02](../qa/f01-auditoria-final.md#a02) | Confirmar fala real no NVDA para estados secundários (menu mobile, resumo desatualizado, falha manual e pré-seleção). |
| A03 | parcial | `8e9a3ea` | [A03](../qa/f01-auditoria-final.md#a03) | Validar no modo Alto Contraste real do Windows e inspecionar contraste visual interno dos mockups. |
| A04 | parcial | `8e9a3ea` | [A04](../qa/f01-auditoria-final.md#a04) | Confirmar zoom nativo do navegador a 200% e 400%. |
| A05 | passou | `8e9a3ea` | [A05](../qa/f01-auditoria-final.md#a05) | — |
| A06 | passou | `8e9a3ea` | [A06](../qa/f01-auditoria-final.md#a06) | — |
| C01 | passou | `8e9a3ea` | [C01](../qa/f01-auditoria-final.md#c01) | — |
| D01 | parcial | `8e9a3ea` | [D01](../qa/f01-auditoria-final.md#d01) | Medir Performance e TBT no Lighthouse completo; INP de campo apenas com dados reais. |
| E01 | passou | `8e9a3ea` | [E01](../qa/f01-auditoria-final.md#e01) | — |
| F01 | parcial | `8e9a3ea` | [F01](../qa/f01-auditoria-final.md#f01) | Confirmar fala real no NVDA dos estados secundários assíncronos e degradados (E10, E12 e E16). |
| S01 | passou | `8e9a3ea` | [S01](../qa/f01-auditoria-final.md#s01) | — |

## Resultados visuais complementares

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| CV01 | passou | `8e9a3ea` | [CV01](../qa/f01-auditoria-final.md#cv01) | — |
| CV02 | passou | `8e9a3ea` | [CV02](../qa/f01-auditoria-final.md#cv02) | — |
| CV03 | parcial | `8e9a3ea` | [CV03](../qa/f01-auditoria-final.md#cv03) | Confirmar a apresentação no modo de alto contraste real do Windows. |
| CV04 | passou | `8e9a3ea` | [CV04](../qa/f01-auditoria-final.md#cv04) | — |
| CV05 | parcial | `8e9a3ea` | [CV05](../qa/f01-auditoria-final.md#cv05) | Repetir refluxo com zoom nativo do navegador a 200% e 400%. |

Fechamento documental da Etapa 12 sincronizado conforme o [roteiro de QA](../qa/revisao.md#fechamento-da-jornada-spec--auditoria), mantendo registradas as pendências humanas e de ferramenta acima.
