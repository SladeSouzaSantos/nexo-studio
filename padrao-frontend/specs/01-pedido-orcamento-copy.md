# Copy institucional e quadro de provas · Jornada F01 (Nexo Studio)

Etapa 04 (Aprovada em 2026-12-28 — Versão A refinada; verificação funcional/acessibilidade/desempenho pendente antes de qualquer publicação) · Origem [briefing-produto.md](../briefing-produto.md), [01-pedido-orcamento.md](01-pedido-orcamento.md), [01-pedido-orcamento-ux-writing.md](01-pedido-orcamento-ux-writing.md) e [01-pedido-orcamento-mensagens.pt-BR.json](01-pedido-orcamento-mensagens.pt-BR.json) · Perfil site · Revisão 2026-12-28

> **Separação editorial:** A **Parte 1** contém exclusivamente o conteúdo destinado ao visitante (publicável na página). A **Parte 2** contém notas internas de produto, hipótese alternativa de título e o quadro de alegações, provas e limitações — **não deve ser publicada na interface**.

---

## Parte 1 · Conteúdo publicável (destinado ao visitante)

### 1. Metadados de SEO (proposta para Next.js Metadata API)

- **`title` (59 caracteres):** `Nexo Studio | Sites, sistemas web e UI/UX Design sob medida`
- **`description` (155 caracteres):** `Conheça as soluções da Nexo Studio em sites institucionais, landing pages, sistemas web e UI/UX Design. Organize seu projeto e copie o resumo do orçamento.`
- **Política de indexação e URL canônica (`DEC-05`):** manter indexável no ambiente local de verificação; não publicar `canonical` nem domínio fictício até existir endereço confirmado.

---

### 2. Abertura (Hero — Versão A aprovada e refinada)

- **Sobretítulo (eyebrow):** `Nexo Studio · Projeto demonstrativo de design e desenvolvimento web`
- **Título principal (`<h1>` — Versão A aprovada):** `Sites e sistemas web para apresentar seu negócio e organizar sua operação.`
- **Texto de apoio:** `Projetamos sites institucionais, landing pages, sistemas web e interfaces de UI/UX Design com foco em leitura confortável, acesso por qualquer dispositivo e manutenção simples. Este site é uma demonstração experimental da Nexo Studio: explore a proposta e monte o resumo do seu pedido de orçamento em poucos passos.`
- **CTA principal:** `Conheça nossas soluções` → destino `#servicos`
- **CTA secundário:** `Monte seu pedido de orçamento` → destino `#orcamento`
- **Nota discreta abaixo dos botões:** `Demonstração experimental sem cadastro nem envio automático: você organiza o escopo nesta página e copia o resumo pronto para compartilhar onde preferir.`

---

### 3. Seção Soluções (`#servicos`)

- **Título da seção (`<h2>`):** `Encontre a solução para seu projeto`
- **Texto introdutório:** `Cada frente resolve uma necessidade específica — da primeira presença profissional na web à criação de fluxos internos mais organizados. Selecione uma opção para preencher automaticamente o tipo de serviço no formulário de orçamento.`

#### Serviço 1 · `Sites institucionais`
- **Resumo:** `Apresente sua marca, seus serviços e a forma como você trabalha com uma estrutura clara, rápida e fácil de navegar.`
- **Indicado para:** `Empresas, escritórios e profissionais autônomos que precisam de uma base confiável para apresentar sua oferta em computadores, tablets e celulares.`
- **O que costuma compor a entrega:** `Arquitetura de informações objetiva, páginas responsivas, metadados estruturados para buscadores e navegação acessível por teclado e leitor de tela.`
- **Ação real:** `Selecionar solução` → preenche `tipoServico = "Sites institucionais"` e leva para `#orcamento`.

#### Serviço 2 · `Landing pages`
- **Resumo:** `Concentre a atenção em uma oferta, serviço ou lançamento específico com leitura direta e próximo passo bem definido.`
- **Indicado para:** `Campanhas, validação de novos serviços ou apresentação focada de uma proposta única sem distrações desnecessárias.`
- **O que costuma compor a entrega:** `Hierarquia visual orientada à decisão, seções objetivas para responder dúvidas frequentes, carregamento enxuto e foco na ação principal.`
- **Ação real:** `Selecionar solução` → preenche `tipoServico = "Landing pages"` e leva para `#orcamento`.

#### Serviço 3 · `Sistemas web`
- **Resumo:** `Organize rotinas, cadastros, consultas e fluxos de trabalho em interfaces web previsíveis e fáceis de operar no dia a dia.`
- **Indicado para:** `Negócios que precisam sair de planilhas dispersas ou modernizar painéis e ferramentas internas acessadas pelo navegador.`
- **O que costuma compor a entrega:** `Mapeamento de fluxos e estados de erro, telas desenhadas para reduzir retrabalho, componentes reutilizáveis e validações claras.`
- **Ação real:** `Selecionar solução` → preenche `tipoServico = "Sistemas web"` e leva para `#orcamento`.

#### Serviço 4 · `UI/UX Design`
- **Resumo:** `Estruture jornadas, wireframes e sistemas visuais antes do código para reduzir retrabalho e deixar a experiência mais intuitiva.`
- **Indicado para:** `Projetos em início de definição ou produtos já existentes que precisam melhorar usabilidade, consistência visual e acessibilidade.`
- **O que costuma compor a entrega:** `Refinamento de fluxos, organização de hierarquia, definição de componentes reutilizáveis e revisão de clareza das interfaces.`
- **Ação real:** `Selecionar solução` → preenche `tipoServico = "UI/UX Design"` e leva para `#orcamento`.

---

### 4. Seção Diferenciais da proposta (características de trabalho, sem provas comerciais inventadas)

- **Título da seção (`<h2>`):** `Como cuidamos de cada entrega`
- **Texto introdutório:** `Em vez de promessas genéricas, nossa proposta se apoia em critérios práticos de clareza, acessibilidade e organização técnica.`

1. **Comunicação direta e escopo visível**
   `Organizamos objetivos, telas e limites do projeto antes da implementação para que cada decisão fique compreensível para quem contrata.`
2. **Acessibilidade considerada desde o início**
   `Estruturamos contraste nos temas claro e escuro, navegação por teclado, rótulos claros e compatibilidade com leitores de tela como parte da interface — não como ajuste posterior.`
3. **Leitura confortável em qualquer tela**
   `Desenhamos primeiro para telas estreitas e ajustamos a hierarquia para tablets e desktops, preservando legibilidade mesmo com texto ampliado.`
4. **Base técnica limpa e sustentável**
   `Priorizamos semântica da web, componentes reutilizáveis e carregamento enxuto para facilitar evoluções futuras sem depender de soluções improvisadas.`

---

### 5. Seção Metodologia de trabalho (`#metodologia`)

- **Título da seção (`<h2>`):** `Como funciona o desenvolvimento`
- **Texto introdutório:** `Um processo em quatro etapas para reduzir incertezas, alinhar expectativas e dar visibilidade sobre o que entra em cada fase.`

1. **01 · Entendimento e recorte**
   `Mapeamos o público, o objetivo central, o que faz parte da primeira entrega e o que fica para depois, evitando escopos confusos.`
2. **02 · Fluxos, conteúdo e estrutura visual**
   `Definimos os caminhos de navegação, a organização das informações e o visual da interface com foco em leitura rápida e previsibilidade.`
3. **03 · Desenvolvimento responsivo e acessível**
   `Construímos as páginas e componentes com código semântico, atenção ao desempenho, tratamento de erros e adaptação a diferentes dispositivos.`
4. **04 · Revisão prática e entrega**
   `Conferimos navegação por teclado, contraste, comportamento em telas pequenas e clareza dos textos antes de concluir a entrega.`

---

### 6. Seção Portfólio demonstrativo (`#portfolio`)

- **Título da seção (`<h2>`):** `Exemplos de projetos demonstrativos`
- **Aviso explícito da seção (alinhado a `NEXO_PORTFOLIO_FICTICIO`):** `Projetos demonstrativos fictícios — os exemplos exibidos são ilustrativos e servem apenas para demonstrar como estruturamos soluções digitais.`

#### Projeto demonstrativo 1 · `Clínica Aurora Saúde`
- **Selo textual obrigatório:** `Projeto fictício`
- **Categoria:** `Site institucional`
- **Resumo do conceito:** `Conceito de site institucional voltado a pacientes em busca de especialidades, preparo para consultas e informações de localização com leitura simples no celular.`
- **Foco da demonstração:** `Hierarquia clara de especialidades, alto contraste para leitura confortável, navegação direta e seção de dúvidas frequentes fácil de percorrer pelo teclado.`

#### Projeto demonstrativo 2 · `Oficina Brasa & Grão`
- **Selo textual obrigatório:** `Projeto fictício`
- **Categoria:** `Landing page`
- **Resumo do conceito:** `Conceito de página focada na apresentação de uma assinatura mensal de cafés artesanais, destacando etapas de escolha, tipos de moagem e perguntas frequentes sem excesso visual.`
- **Foco da demonstração:** `Narrativa enxuta em uma página, comparação simples entre modalidades de assinatura e chamada principal clara sem gatilhos de falsa urgência.`

#### Projeto demonstrativo 3 · `Painel Vereda Operações`
- **Selo textual obrigatório:** `Projeto fictício`
- **Categoria:** `Sistemas web · UI/UX Design`
- **Resumo do conceito:** `Conceito de interface web para acompanhamento de pedidos internos e manutenção de equipamentos em uma pequena distribuidora, substituindo controles manuais dispersos.`
- **Foco da demonstração:** `Filtros previsíveis, estados claros para lista vazia ou erro de preenchimento, formulários organizados em blocos curtos e suporte a temas claro e escuro.`

---

### 7. Seção Perguntas frequentes (`#faq` — 6 perguntas)

- **Título da seção (`<h2>`):** `Perguntas frequentes`
- **Texto introdutório:** `Respostas diretas sobre como funciona este site, a montagem do pedido de orçamento e a organização de um projeto digital.`

1. **O formulário envia meu pedido de orçamento automaticamente?**
   `Não. Esta página funciona como um montador local de pedido de orçamento: você preenche os campos, revisa o texto organizado e copia o resumo para enviar pelo canal que preferir. Nenhum dado é enviado para servidores externos.`

2. **Posso montar um pedido mesmo sem saber exatamente qual serviço escolher?**
   `Sim. No campo Tipo de serviço existe a opção "Ainda não sei / Preciso definir". Basta descrever seu objetivo e o contexto do projeto para gerar um resumo organizado que ajude a esclarecer o escopo depois.`

3. **O que acontece com as informações que eu preencher no formulário?**
   `Os dados do formulário ficam apenas na memória da página atual e são descartados se você recarregar ou fechar o navegador. Apenas a preferência de tema claro ou escuro pode ser salva no armazenamento local do navegador. Se você copiar o resumo, o texto pode permanecer na área de transferência ou no histórico do seu dispositivo. Por segurança, não insira dados pessoais ou sensíveis nos campos livres.`

4. **Os projetos exibidos no portfólio são de clientes reais?**
   `Não. A Nexo Studio é um projeto demonstrativo e todos os três exemplos do portfólio são fictícios, criados apenas para ilustrar nossa abordagem em organização de conteúdo, interface e acessibilidade.`

5. **O que preciso informar para gerar um bom resumo do projeto?**
   `Bastam quatro informações: o tipo de serviço desejado (ou a opção de ainda definir), o objetivo principal em uma frase, uma descrição curta do contexto e a expectativa de prazo. Evite incluir documentos, contatos privados ou dados sensíveis.`

6. **O prazo escolhido no formulário define a data final de entrega?**
   `Não. A faixa de prazo serve apenas para registrar sua expectativa inicial no resumo do pedido. Prazos reais de desenvolvimento dependem do escopo detalhado, da complexidade das telas e das integrações envolvidas em cada projeto.`

---

### 8. Introdução ao formulário de pedido de orçamento (`#orcamento`)

- **Título da seção (`<h2>`):** `Monte seu pedido de orçamento`
- **Subtítulo / apoio:** `Organize as informações essenciais do seu projeto em quatro campos rápidos e copie o resumo do seu projeto para usar onde preferir.`
- **Aviso local de privacidade (alinhado a `NEXO_PRIVACIDADE_LOCAL`):** `Preenchimento local sem envio — os dados ficam só nesta página e somem ao recarregar. Não informe dados pessoais ou sensíveis nos campos livres.`
- **Bloco de resumo (título de seção complementar):** `Copie o resumo do seu projeto`
- **Apoio do bloco de resumo:** `Depois de gerar o resumo, revise os dados com calma e use o botão de cópia. Se alterar qualquer campo, atualize o resumo antes de copiar.`

---

### 9. Conteúdo do rodapé (`<footer>`)

- **Identificação da marca:** `Nexo Studio`
- **Descrição curta:** `Design e desenvolvimento web com foco em clareza, acessibilidade e interfaces bem estruturadas.`
- **Links de navegação de apoio (âncoras reais):** `Soluções` (`#servicos`) · `Como trabalhamos` (`#metodologia`) · `Portfólio` (`#portfolio`) · `Perguntas frequentes` (`#faq`) · `Orçamento` (`#orcamento`)
- **Nota institucional obrigatória:** `Projeto experimental e demonstrativo. Os exemplos de portfólio são fictícios. Esta página não utiliza cookies de rastreamento, não realiza envio automático de formulários e mantém os dados preenchidos apenas na sessão atual da página.`

---

## Parte 2 · Notas internas de produto (NÃO publicável)

### 1. Proposta de valor e posicionamento interno da marca

- **Posicionamento:** A **Nexo Studio** posiciona-se como uma agência/estúdio digital contemporâneo que traduz necessidades de empreendedores, pequenos empresários e profissionais autônomos em interfaces web claras, acessíveis e bem organizadas — inspirada na sobriedade editorial/hierárquica da Linear e na clareza previsível do GOV.UK Design System.
- **Tom de voz adotado:** profissional, moderno, objetivo, acolhedor e acessível; frases diretas na voz ativa, sem jargões técnicos desnecessários.
- **Expressões do briefing incorporadas integralmente:**
  - `Conheça nossas soluções`
  - `Encontre a solução para seu projeto`
  - `Monte seu pedido de orçamento`
  - `Copie o resumo do seu projeto`
- **Termos e padrões deliberadamente evitados:** "soluções 360°", "alavanque resultados", "revolucione sua marca", "vagas limitadas", "atendimento imediato", "garantia de vendas", "especialistas premiados", "envie agora e receba retorno em 24h".

---

### 2. Alternativa de título principal (Versão B — hipótese distinta)

| Versão | Título principal (`<h1>`) | Hipótese de comunicação | Status |
| --- | --- | --- | --- |
| **Versão A (aprovada e refinada)** | `Sites e sistemas web para apresentar seu negócio e organizar sua operação.` | Prioriza **clareza concreta da oferta principal** logo na abertura, mantendo `landing pages` e `UI/UX Design` destacados no texto de apoio e a natureza demonstrativa explícita desde o topo. | **Aprovada em 2026-12-28** (Pedro Henrique Santos) |
| **Versão B (alternativa descartada nesta entrega)** | `Estruture seu próximo site ou sistema web com clareza desde o primeiro resumo` | Prioriza entrada imediata no montador de orçamento para visitantes já decididos. | Registrada como referência histórica |

---

### 3. Quadro interno de alegações, provas disponíveis e limitações (`QA C01`)

> **Regra obrigatória antes de publicação:** Toda alegação ligada a **desempenho**, **acessibilidade** ou **comportamento funcional** (carregamento enxuto, contraste nos dois temas, teclado, leitor de tela, descarte ao recarregar, trava de cópia e fallback manual) **deverá ser verificada com evidência real na auditoria da jornada (`T01`–`T15`, `QA A01`–`QA S01`) antes de qualquer publicação**. Caso algum requisito não seja comprovado, o texto correspondente deverá ser ajustado antes de ir ao ar.

| Seção | Alegação feita na copy | Base / prova disponível nas fontes locais | Limitação ou cuidado obrigatório | Condição de publicação |
| --- | --- | --- | --- | --- |
| Hero / Soluções | Oferece 4 frentes: Sites institucionais, Landing pages, Sistemas web e UI/UX Design, em site demonstrativo experimental | Aprovação explícita do proprietário em `2026-12-28` e `DEC-06` | Identificar claramente a natureza demonstrativa já na abertura; não afirmar número de projetos entregues ou anos de mercado. | Liberado como proposta demonstrativa |
| Hero / Formulário | Monta um pedido de orçamento localmente e gera resumo copiável sem cadastro nem envio automático | `briefing-produto.md` e spec F01 (`RF07`–`RF12`, `T07`–`T11`) | Nunca prometer envio de e-mail, resposta da equipe ou atendimento real; **comprovar comportamento funcional em `T07`–`T11` e `T14`–`T15` antes de publicar**. | Condicionado à verificação funcional |
| Diferenciais / Metodologia | Acessibilidade (teclado, contraste claro/escuro, leitor de tela), responsividade e carregamento enxuto | Requisitos assumidos em `briefing-produto.md` e spec F01 (`RNF01`–`RNF08`) | Redigidos como características da proposta e do processo; **comprovar acessibilidade (`QA A01`–`A06`) e desempenho (`T13`/`QA D01`) antes de publicar**; nunca declarar conformidade WCAG sem auditoria real. | Condicionado à verificação de acessibilidade e desempenho |
| Metodologia | Trabalho organizado em 4 etapas (Entendimento → Estrutura → Desenvolvimento → Revisão) | Característica metodológica alinhada ao próprio processo do projeto | Não associar dias/semanas garantidos a cada etapa nem prometer entrega fixa. | Liberado como proposta de processo |
| Portfólio | Três projetos demonstrativos (`Clínica Aurora Saúde`, `Oficina Brasa & Grão`, `Painel Vereda Operações`) | `briefing-produto.md` e `DEC-06` (3 projetos fictícios) | Exibir selo textual `Projeto fictício` em cada card e aviso `NEXO_PORTFOLIO_FICTICIO` no topo da seção; zero métricas inventadas (ex.: "+40% de conversão"). | Liberado com identificação fictícia |
| FAQ | Dados ficam apenas em memória, tema usa `localStorage` técnico quando disponível, cópia pode permanecer na área de transferência ou histórico do dispositivo | `DEC-02`, `RNF04`, `01-pedido-orcamento-ux-writing.md` | **Comprovar comportamento real em `T03`, `T09`–`T11` e `QA S01` antes de publicar**; revisar texto se alguma regra mudar. | Condicionado à verificação funcional |
| SEO | `title` e `description` sem domínio canônico inventado | `DEC-05` e `perfis/site.md` | Revisar política de `robots` (`index` vs `noindex`) antes de qualquer publicação pública. | Liberado em ambiente local; revisar antes de publicar |
| — | Depoimentos, logotipos de clientes, prêmios, certificações, estatísticas comerciais | **Inexistentes** (`briefing-produto.md`: projeto experimental) | Proibido incluir em qualquer seção, card ou rodapé. | **Proibido** |

---

### 4. Consistência com UX Writing e Spec F01

- **Nomes exatos dos 4 serviços:** `Sites institucionais`, `Landing pages`, `Sistemas web` e `UI/UX Design` (maior nome = 20 caracteres; quando inserido em `{servico}` de `NEXO_SERVICO_SELECIONADO`, a mensagem final fica com **108 caracteres**, com folga em relação ao teto de 140).
- **Opção neutra no formulário:** `Ainda não sei / Preciso definir` (alinhada a `NEXO_ERRO_TIPO_SERVICO` e FAQ #2, sem prometer atendimento real).
- **Destinos de CTAs:** todos apontam exclusivamente para âncoras/ações reais da página (`#servicos`, `#metodologia`, `#portfolio`, `#faq`, `#orcamento` e pré-seleção de `tipoServico`).
- **Limites preservados:** nenhum código foi implementado, nenhuma imagem foi gerada e nenhuma dependência foi instalada nesta etapa.
