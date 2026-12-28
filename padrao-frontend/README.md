# Padrão de front-end · 2.3

Use a mesma forma de definir, construir e testar interfaces em **sites, sistemas e aplicativos**. Cada produto conserva sua identidade e suas regras de negócio. A base inclui um guia visual, instruções para IA, modelos de especificação, tokens web e um roteiro de revisão.

## Comece por aqui

Esta pasta contém os 53 arquivos do padrão. Se o gerador já criou o projeto, o código da aplicação e os comandos de execução ficam um nível acima. Para continuar, use estes passos.

1. Confirme o perfil inicial e a combinação de tecnologias. Cada jornada pode aplicar as orientações de um perfil diferente.
2. Abra `padrao-frontend/briefing-produto.md`. Comece com a pessoa, a tarefa principal, a plataforma, o contrato disponível e o que está fora de escopo. Mantenha as lacunas explícitas.
3. Leia `design-briefing-global.md` e o perfil em `perfis/`. Abra `design/guia.html` no navegador para explorar os dois temas, a busca local, os estados de interface, a copy e a lista de verificação.
4. Copie `specs/modelo.md` para `specs/01-nome-da-jornada.md` e defina uma tarefa de ponta a ponta. Use `exemplos/` como referência. A IA pode preencher o primeiro rascunho a partir do briefing.
5. Escolha uma etapa da tabela abaixo e execute o pedido curto. Antes da entrega, percorra `qa/revisao.md` e registre quais testes passaram, falharam ou ficaram pendentes. Use o modelo de auditoria e sincronize o resultado na spec antes de passar a tarefa a outro agente.

## Como pedir à IA

### Com a skill Padrão de front-end

Na conversa com a skill disponível, use o nome e peça apenas o que precisa. Se os arquivos estiverem no seu PC e a conversa não tiver acesso a eles, anexe o briefing do produto e a spec relevante. O diretório local de outro agente no VS Code pode ter configurações próprias.

> Use @padrao-frontend para refinar a busca do catálogo. Leia o briefing do produto. Gere a spec com estados, foco e critérios de aceite. Limite a entrega ao planejamento.

> Use @padrao-frontend para criar a copy da Greencity. A única ação disponível é abrir um guia sobre consumo. Não temos uma estimativa de economia aprovada.

> Use @padrao-frontend para revisar a retomada de uma vistoria em Flutter. A conexão pode cair depois do envio. Cubra resultado incerto, prevenção de duplicidade e TalkBack.

A skill seleciona instruções especializadas conforme a tarefa. Ela não monitora todos os projetos. Para tornar o padrão recorrente no seu projeto, verifique o AGENTS.md na raiz. O gerador de aplicações já inclui essas regras. Em projetos antigos, adapte o trecho de `AGENTS.exemplo.md` às instruções existentes. Preserve as instruções existentes e ajuste os caminhos. Em ferramentas com outro arquivo de contexto, use o mesmo trecho no local apropriado.

### Com System Prompt e User Prompt

1. Use `prompts/system/00-base.md` junto com **um** arquivo especializado da mesma pasta. Se a ferramenta não tiver campo de sistema, envie os dois como instruções de trabalho.
2. Abra o arquivo de mesmo nome em `prompts/user/`. Substitua os colchetes pelos dados da tarefa e forneça apenas o recorte necessário do briefing, da spec e das fontes.
3. Guarde a saída revisada com a jornada. Reuse IDs de estado e teste. Uma correção de campo normalmente precisa de 07, da spec e dos testes afetados. Uma campanha pode começar por 04 e 13.

Não é preciso enviar os 13 pares juntos. Os números são identificadores. Na adaptação do curso, o antigo 04 de extração virou o User Prompt de 03. O novo 04 cuida de copy.

## Escolha a etapa

| ID e nome do arquivo | Quando usar | O que revisar |
| --- | --- | --- |
| 01-refinamento | Antes de definir a tela | Regras, riscos, estados e critérios de aceite |
| 02-fluxo | Quando há decisões e retornos | Mermaid e descrição textual |
| 03-ux-writing | Mensagens, erros e feedback | JSON de interface, limites e ações reais |
| 04-copy | Apresentação, campanha ou onboarding | Promessa, prova, objeção e destino |
| 13-direcao | Antes do layout final | Wireframes, hierarquia, leitura e composição |
| 06-tokens | Ao criar ou alterar o tema | Pares, escopo, estados, escalas e movimento |
| 11-arquitetura | Ao estruturar uma funcionalidade | Fronteiras, dados, pastas e testes |
| 07-componente | Ao criar ou ajustar controles | API, semântica, foco, estados e interação |
| 08-stitch | Quando a entrada é HTML exportado | Componentização, ativos e divergências |
| 09-figma | Quando há frame ou captura | Variantes, adaptação e comparação |
| 10-motion | Se movimento ajudar a tarefa | Interrupção, custo e redução de movimento |
| 12-auditoria | Antes de entregar ou após mudança | Achados, evidências, reteste e fechamento spec ↔ auditoria |
| 05-readme | Ao documentar o que ficou pronto | Comandos reais, decisões e pendências |

Cada nome da primeira coluna recebe a extensão `.md` em ambas as pastas.

## Três maneiras de começar

| Superfície | Primeira jornada recomendada | Exemplo preenchido |
| --- | --- | --- |
| Site | Entender a oferta, avaliar uma prova e seguir um link real | `exemplos/site.md` · Greencity |
| Sistema | Consultar uma lista autorizada, filtrar e recuperar a busca vazia | `exemplos/sistema.md` · console MCP |
| App | Registrar uma visita e retomar após interrupção | `exemplos/app.md` · Flutter |

Um mesmo produto pode usar os três perfis em áreas diferentes. Defina uma spec por jornada. No Portfolio Platform, mantenha a Home e o layout compartilhado neutros e use os escopos `portfolio-ai`, `mcp-console` e `knowledge-studio` apenas nas respectivas áreas. No console, preserve o prefixo MCP_ e diferencie transporte, protocolo e resultado da ferramenta. Esses detalhes pertencem a esse produto.

## De onde vem cada decisão

| Artefato | Responsabilidade |
| --- | --- |
| `design-briefing-global.md` | Padrões comuns, valores iniciais e critérios de qualidade |
| `briefing-produto.md` | Público, identidade, capacidades, provas, stack e restrições |
| `perfis/` | Ajustes para cada tipo de superfície |
| `specs/` | Estado, gatilho, texto, foco, dado, ação e teste por jornada |
| `design/referencias.md` | Como aproveitar Galaxy, ORDEM, Velora, Dataly e GRAVYX |
| `design/arquitetura.md` | Organização React/Next.js e Flutter, integração e limites |
| `design/tokens.css` | Valores executáveis da base web |
| `design/tailwind-v4.css` | Ponte opcional para projetos com Tailwind v4 |
| `design/guia.html` | Catálogo demonstrativo autônomo, com identidade própria |
| `exemplos/mensagens.pt-BR.json` | Exemplo de catálogo com seis estados |
| `qa/` | Verificações reproduzíveis, roteiro manual e auditoria por jornada |
| `contexto/ferramentas.md` | MCPs, Contextify e alternativas opcionais por finalidade |

O guia visual contém uma cópia dos tokens para funcionar como arquivo avulso. Depois de alterar a paleta, atualize a tabela do briefing e a folha de estilos. Para criar uma nova amostra sem sobrescrever o guia, execute o comando de prévia abaixo. Em um app, adapte os papéis ao tema da plataforma. A integração com Tailwind e Flutter deve ser testada no produto.

## Comunicação e ferramentas recomendadas

Os agentes devem perguntar, oferecer opções, confirmar decisões e explicar recomendações em português do Brasil. Se houver uma escolha técnica, indique primeiro a opção com (recomendado) e motivo breve; recomendação não é consentimento. Comandos e evidências técnicas originais não são traduzidos. Consulte contexto/ferramentas.md para a ferramenta recomendada. Após mudanças técnicas relevantes, o Contextify pode ser recomendado; não é requisito de toda tarefa e não realiza init, update, accept ou hooks automaticamente.

## Continuidade entre agentes

A spec descreve o comportamento aprovado e resume a última verificação válida. A auditoria guarda os detalhes, evidências e histórico. A cada entrega autorizada, siga o protocolo de fechamento em [QA](qa/revisao.md) e use [o modelo de auditoria](qa/modelo-auditoria.md). Critérios alterados exigem reteste ou registro de pendência, sem apagar resultados anteriores. Em modo somente revisão, proponha as alterações sem editar. Em trabalho paralelo, coordene a autoria dos arquivos e releia os diffs.

Use os mesmos 13 pares de prompts. MCPs e Contextify não são requisitos. O [guia de ferramentas](contexto/ferramentas.md) explica quando usar as opções e equivalentes locais. O exemplo [spec](exemplos/fechamento/spec.md) e [auditoria](exemplos/fechamento/auditoria.md) demonstra o fechamento com cobertura parcial fictícia.

## Validação e manutenção

Na raiz do projeto, execute conforme a necessidade.

```powershell
node .\padrao-frontend\qa\verificar.mjs
node .\padrao-frontend\qa\gerar-previa.mjs
```

O primeiro comando verifica a presença dos pares de prompts, o formato e os limites do catálogo de exemplo, a coerência da tabela com as 14 cores e 36 combinações de contraste em fundos opacos. Para validar outro catálogo com o mesmo formato, acrescente o caminho absoluto do JSON. O teste usa o formato CSS inicial do kit. Atualize-o se trocar de estrutura ou adotar novos escopos.

Ao fechar uma jornada, execute (substitua os nomes pelos arquivos reais):

```powershell
node .\padrao-frontend\qa\verificar-jornada.mjs .\padrao-frontend\specs\01-nome-da-jornada.md .\padrao-frontend\qa\01-nome-da-jornada-auditoria.md
```

O verificador de jornada compara os resultados consolidados, IDs, revisões, pendências e links. Utilize os títulos e colunas dos modelos. Uma jornada pendente, porém coerente, pode passar na verificação documental. Isso não torna os testes aprovados nem substitui a avaliação humana. Specs antigas podem ser adaptadas sem apagar decisões e históricos.

Para contexto técnico, execute node padrao-frontend/qa/verificar-contexto.mjs se pertinente. As flags --forcar e --estrito ampliam a cobertura da verificação (a segunda é opt-in para gates), conforme qa/revisao.md. Contextify ausente ou não inicializado não é evidência de aprovação.

O segundo comando da lista inicial cria um HTML com data e hora em `design/` a partir do guia e dos tokens locais. Abra o arquivo gerado e revise as alterações.

Inclua a primeira verificação como etapa adicional do CI se mantiver a estrutura. Preserve lint, análise de tipos, testes, SCA, SAST e DAST já existentes. Acrescente testes de interação para a tarefa e auditoria de acessibilidade nos estados críticos. Reprove regressões reproduzíveis e registre exceções justificadas. Testes automáticos cobrem parte da qualidade. Use teclado, leitor de tela, zoom e dispositivos reais nas jornadas aplicáveis.

**Critério de conclusão** — a ação principal e a recuperação foram verificadas, o texto corresponde ao comportamento, dados privados permanecem protegidos e os riscos pendentes têm destino registrado. Não declarar conformidade WCAG sem avaliação adequada.

Para evoluir a base, registre versão, decisão, motivo e impacto. Atualize os arquivos de cada produto de forma revisada. A cópia local e a skill instalada evoluem de modo independente. Para atualizar um projeto existente, gere a versão nova em outra pasta e compare antes de incorporar.
