# Revisão antes da entrega

Duplicar por jornada. Para cada verificação, registrar passou, falhou, parcial, não executado ou não aplicável com justificativa. Usar ambiente de teste autorizado e dados fictícios. Remover dados privados das evidências.

| ID | Procedimento | Evidência esperada |
| --- | --- | --- |
| A01 | Percorrer início, erro e conclusão com Tab, Shift+Tab, Enter, Espaço e Escape conforme controle. Testar setas em padrões compostos. | Ordem lógica, foco visível sem ficar oculto, sem armadilha, diálogo devolve foco ao sair. |
| A02 | Usar leitor de tela no fluxo real. Conferir idioma, títulos, regiões, nomes, estados, valor, erro e status assíncrono. | A ação e o resultado são identificáveis. Sem anúncios duplicados ou alteração de foco inesperada. |
| A03 | Conferir texto normal e grande, campos, foco, ícones, hover e erro nos temas reais, inclusive sobre imagens. Simular alto contraste. | Valores e exceções documentados. O conteúdo continua compreensível sem cor. |
| A04 | Ampliar texto a 200%, testar 320 CSS px e zoom de 400% a partir de 1280 CSS px na web. Testar espaçamento aumentado, orientação e texto longo. | Sem corte, ações escondidas ou rolagem em dois eixos, salvo exceção aplicável. |
| A05 | Conferir alvos, alternativa a arrastar, pausa de movimento automático, ausência de flashes perigosos, redução de movimento, legendas e alternativas de mídia. | Mesma tarefa disponível com menor precisão motora e sem efeitos. |
| A06 | Errar um campo, revisar a consequência, corrigir e concluir. Verificar preenchimento automático, colagem, gerenciador de senhas e dados já informados. | Rótulos persistentes, erro associado ao campo, sugestão clara, autenticação acessível e revisão quando necessária. |
| P01 | No app, testar leitor nativo, escala máxima, teclado virtual, retorno, suspensão, autorização revogada e modo avião. | Conteúdo alcançável, dados protegidos, nenhuma operação duplicada. |
| F01 | Exercitar estados da spec, cliques repetidos, atraso, resposta fora de ordem e timeout após envio. | Feedback fiel, recuperação viável e confirmação do efeito real. |
| S01 | Revisar autorização de cada ação com os perfis de teste previstos e inspecionar respostas, cache, logs e URLs. | Dados privados ausentes para perfis sem acesso. Segredos e mensagens internas ausentes da UI. |
| C01 | Conferir prova de cada alegação, destino de cada CTA, chaves, variáveis, pluralização e truncamento. | Texto corresponde à capacidade disponível e à localidade. |
| D01 | Comparar a referência aprovada em dimensões equivalentes. Medir peso, carregamento, estabilidade e interação nas condições do briefing. | Evidência antes/depois e justificativa para divergências. |
| E01 | Executar comandos existentes de lint, análise de tipos, testes, build, acessibilidade automatizada e fluxo ponta a ponta. | Comando, ambiente e resultado real. Manter SCA, SAST e DAST já configurados. |

## Registro por execução

| ID do teste | Versão e ambiente | Resultado | Evidência sem dados pessoais | Impacto e próxima ação |
| --- | --- | --- | --- | --- |
| [ID] | [versão, dispositivo, navegador ou leitor] | não executado | — | [responsável] |

Priorizar bloqueios de tarefa e riscos de dados. Registrar pendências e revisão da correção. Usar esta amostra junto à avaliação completa dos critérios aplicáveis da [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Para controles complexos consultar os [padrões WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/).

## Escolha de ferramentas

Consulte [ferramentas opcionais](../contexto/ferramentas.md). MCPs, ferramentas locais e Contextify são opcionais. Use o equivalente que cubra o cenário e produza a evidência exigida. Para A02, registre separadamente fala e foco de leitor real, ambiente e cobertura. Snapshot, análise de árvore e leitor virtual são evidência automatizada, não de fala real.

## Fechamento da jornada (spec ↔ auditoria)

1. Antes de atuar, leia a spec, a auditoria mais recente e as decisões autorizadas. Use o ID da jornada e IDs estáveis de critérios (T01, T02 etc.). Não confunda o ID da jornada F01 com a verificação F01 desta lista.
2. Execute os testes pertinentes e registre o ambiente, a revisão efetivamente testada (commit mais identificação do diff se houver alterações locais, ou identificador inequívoco do snapshot), o esperado, o observado, a evidência e as lacunas em uma auditoria por jornada. Use [modelo de auditoria](modelo-auditoria.md).
3. Se o reteste confirmar uma regra nova já autorizada, atualize a regra, os estados e os critérios afetados da spec e referencie a evidência. Caso seja uma proposta ou mudança de escopo não autorizada, preserve o critério aprovado, registre a divergência e solicite uma decisão. Nunca enfraqueça um critério para transformar uma falha em aprovação.
4. Ao encerrar a intervenção autorizada, atualize **os dois documentos** na mesma entrega. Espelhe ID, resultado, revisão e pendência nas tabelas de resultados; na spec, aponte para a seção correspondente da auditoria. A auditoria mantém os detalhes e o histórico. Resultados de revisão anterior não comprovam comportamento alterado: reteste os critérios afetados ou marque-os pendentes. Preserve resultados anteriores com seu escopo original.
5. Use os estados passou, falhou, parcial, não executado e não aplicável. Passou exige evidência de todo o escopo do critério. Falhou tem prioridade quando existe falha conhecida. Parcial exige evidência do subconjunto aprovado e a lista do que falta. Não executado declara o que resta testar. Não aplicável exige justificativa explícita.
6. Confira a coerência usando `node padrao-frontend/qa/verificar-jornada.mjs <spec.md> <auditoria.md>`, ou revisão equivalente. O verificador apenas compara tabelas, IDs, revisões, estados e referências; não roda testes, não avalia a pertinência da evidência e não certifica acessibilidade.
7. Em trabalho paralelo, combine o responsável por cada jornada e pelos arquivos compartilhados, releia as últimas alterações antes de escrever e resolva conflitos sem sobrescrever o trabalho de outro agente. Se não puder sincronizar a spec e a auditoria, declare o fechamento pendente e indique exatamente o que falta. Em modo somente revisão, registre a proposta sem editar arquivos.

Uma jornada com evidências parciais pode encerrar a intervenção com pendências explícitas, mas não pode ser declarada totalmente aprovada. Bloqueios e riscos residuais devem permanecer visíveis também para o próximo agente.

## Verificação recomendada de contexto técnico

No fechamento, recomende o Contextify para mudanças relevantes em scripts, dependências, arquivos, módulos, infraestrutura, workflows ou instruções do agente. Se estiver incluído, execute o verificador somente leitura quando autorizado pelo escopo: node padrao-frontend/qa/verificar-contexto.mjs. O modo padrão usa uma heurística de alterações locais e commits desde o registro disponível. Se houver dúvida, mudança arquitetural não detectada ou preparação de release, use --forcar. Para um gate opt-in no CI, use --estrito (força a verificação e reprova divergência, ausência de stamp ou erro de check quando a ferramenta local estiver incluída).

Registre se foi recomendado, dispensado, pendente de inicialização, executado sem divergências, com divergências ou com erro; indique motivo, ambiente e próxima ação. Uma verificação dispensada não é aprovação. Check com saída de divergência não é aprovação ainda que o programa retorne zero. Proponha accept só se a evidência mudou e o texto ainda estiver correto; ou update quando o conteúdo mudou. Nunca inicialize, escreva, instale ou aplique hooks automaticamente. Em modo somente revisão, proponha ajustes sem escrever. Todas as perguntas e confirmações devem ser em pt-BR.
