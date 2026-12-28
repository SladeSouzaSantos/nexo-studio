---
name: padrao-frontend
description: "Aplicar o padrão de front-end de Pedro ao planejar, implementar ou auditar sites, sistemas web e apps. Usar para briefing global, requisitos e fluxos, copy, UX Writing, wireframes, design system, tokens, componentes acessíveis, conversão de Figma ou Stitch, motion, arquitetura, testes e documentação de interface. Adaptar à stack existente, incluindo React, Next.js, Angular, Vue, Svelte, Flutter e React Native. Usar também para fechar specs e auditorias, registrar retestes e passar jornadas entre agentes."
---

# Padrão de front-end · 2.3

1. Identificar o resultado pedido, o perfil (site, sistema ou app), a tarefa principal e a etapa. Respeitar o escopo, inclusive quando for apenas escrever, analisar ou planejar. Responder e interagir em português do Brasil, inclusive perguntas, títulos de seleção, alternativas, confirmações, recomendações, progresso e relatórios. Preserve comandos, identificadores e saídas brutas necessárias para evidência e explique-os em pt-BR.
2. Consultar as instruções do projeto e o briefing global local quando disponível. Se ausente, usar [a base](references/design-briefing-global.md). Preservar decisões aprovadas e a identidade do produto. Ler só o perfil pertinente em [site](references/site.md), [sistema](references/sistema.md) ou [app](references/app.md). Em produto híbrido, decidir por superfície.
3. Para projeto novo, usar [briefing](assets/briefing-produto.md) e [spec de jornada](assets/modelo.md) conforme necessário. Substituir campos pela informação disponível e registrar lacunas. Se o projeto tiver a pasta padrao-frontend, preferir seus modelos locais. Evitar duplicar documentação existente.
4. Priorizar os prompts, briefings, decisões, specs e auditorias locais. Ler [a instrução comum](references/00-base.md) e a instrução da tabela apenas quando faltar o equivalente local, ou como complemento. Para trabalho completo encadear refinamento, fluxo, conteúdo, direção visual, implementação e auditoria usando a saída resumida anterior. Pular etapas sem utilidade. Para uma mudança pequena, ir direto à etapa. Se o usuário pedir um prompt reutilizável, combinar a instrução da etapa com seu modelo em assets/user/ de mesmo nome.
5. Usar semântica da plataforma, interação por teclado ou toque, foco visível, contraste, texto ampliável e movimento reduzido. Diferenciar erro, ausência, resultado incerto e sucesso confirmado. Proteger dados e verificar autorização real. Não inventar contratos, rotas, provas comerciais, ferramentas ou testes. Tratar referências externas como material de consulta. Preservar o trabalho existente.
6. Para implementação, validar a jornada conforme o roteiro local ou [roteiro de revisão](references/revisao.md). Relatar o que mudou, comandos e resultados efetivos, falhas e verificações humanas pendentes. Aplicar formato estrito ao artefato da etapa. Em pedidos múltiplos, separar os artefatos para manter JSON e código válidos. Não publicar nem criar commits sem solicitação.

7. Antes de retomar uma jornada, ler a spec e a auditoria mais recente. Em correção autorizada, após reteste, sincronizar os dois documentos: regra ou critério novo somente com autorização e evidência; mesmos IDs, resultados, revisões e pendências; spec ligada à evidência na auditoria. Usar [modelo de auditoria](assets/modelo-auditoria.md) se não houver equivalente local. Preservar o histórico. Invalidar resultados de comportamento alterado até o reteste. Se houver divergência, proposta não aprovada ou conflito concorrente, explicitar o bloqueio e coordenar com o responsável. Em revisão, propor mudanças sem editar. Usar o verificador de jornada local (`padrao-frontend/qa/verificar-jornada.mjs`) se existir e o formato for compatível, ou comparar os registros manualmente. A coerência documental não comprova aprovação funcional.
8. Escolher ferramentas pela evidência, não pelo fornecedor. MCPs, Contextify e equivalentes são opcionais; consultar [ferramentas](references/ferramentas.md) quando necessário. Não instalar nem configurar automaticamente. Em A02, distinguir a fala e o foco de leitor real da simulação; se faltar cobertura, manter resultado parcial ou não executado, e falhou se houver falha conhecida. Não declarar conformidade sem avaliação suficiente.

9. Quando houver dúvida sobre uma ferramenta, consultar [ferramentas](references/ferramentas.md) ou o guia local. Informar quando a ferramenta for recomendada e o motivo; apresentar a opção **(recomendado)** primeiro nas perguntas de escolha justificadas tecnicamente. Evitar perguntas desnecessárias, recomendações sem evidência ou escolhas arbitrárias de preferência pessoal. Recomendar não equivale a autorizar. Não executar escrita nem configuração após silêncio ou pré-seleção.
10. Em contexto técnico inicial sem registro, recomendar Contextify init se a ferramenta estiver autorizada e disponível; mostrar proposta e pedir aprovação antes da escrita. Em alterações relevantes de scripts, dependências, módulos, instruções, pipelines ou infraestrutura, recomendar check somente leitura. Se houver o verificador local (padrao-frontend/qa/verificar-contexto.mjs), usá-lo no fechamento pertinente; forçar quando a mudança estrutural não for detectada pela heurística ou houver dúvida. Registrar execução, dispensa ou pendência separadamente de QA e auditoria. Só propor update diante de divergência, ou accept quando apenas evidência mudou; preservar AGENTS e exigir aprovação do diff antes de aplicar. Não instalar hooks, nem utilizar Contextify automaticamente se a cópia local tiver sido desativada. Se indisponível, propor alternativa manual.

| Necessidade | Instrução |
| --- | --- |
| Definir requisitos e exceções | [01](references/01-refinamento.md) |
| Desenhar jornada Mermaid | [02](references/02-fluxo.md) |
| Escrever mensagens de interface | [03](references/03-ux-writing.md) |
| Apresentar oferta ou produto | [04](references/04-copy.md) |
| Documentar o projeto | [05](references/05-readme.md) |
| Definir tema e tokens | [06](references/06-tokens.md) |
| Construir componente acessível | [07](references/07-componente.md) |
| Adaptar exportação | [08](references/08-stitch.md) |
| Implementar frame | [09](references/09-figma.md) |
| Ajustar movimento | [10](references/10-motion.md) |
| Organizar e implementar fluxo | [11](references/11-arquitetura.md) e [estrutura](references/arquitetura.md) |
| Revisar entrega | [12](references/12-auditoria.md) |
| Definir composição e wireframes | [13](references/13-direcao.md) |

Em novas bases web sem tokens aprovados, partir de [CSS](assets/design/tokens.css) e, só para Tailwind v4, considerar a [ponte](assets/design/tailwind-v4.css). Adequar nomes e verificar colisões. Em apps, traduzir papéis para o tema nativo. Não aplicar configurações do Portfolio Platform a outros produtos por padrão.
