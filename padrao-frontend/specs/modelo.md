# F01 · [Tarefa com resultado observável]

Status proposto · Perfil [site/sistema/app] · Origem [pedido, briefing e contrato] · Revisão [data]

## Recorte

Ator, permissão, pré-condição, ponto de entrada, sequência principal, saída e condição de sucesso. Declarar o que fica fora. Distinguir fato, hipótese e dependência.

## Contrato e interface

Campos e validação, fonte real de dados, efeitos de escrita, duplicidade, cancelamento e reconciliação. Anotar componentes reutilizados, escopo de marca, ordem de leitura, modo estreito e adaptação nativa.

| ID | Gatilho e estado | Conteúdo ou chave | Ação e destino | Foco ou anúncio | Teste |
| --- | --- | --- | --- | --- | --- |
| E01 | [condição] | [mensagem] | [recuperação] | [efeito] | T01 |

## Critérios de aceite

- T01 · Dado [contexto], quando [ação], então [resultado verificável], inclusive [teclado ou tecnologia assistiva].
- T02 · Dada [falha], quando [tentativa], então [recuperação segura e dados preservados, se permitido].

## Decisões e verificação

Regra conflitante, fontes, opção adotada ou pendência. Registrar resultado por teste, ambiente, evidência, data e risco residual. Separar verificações previstas das executadas.

## Resultados de aceite

Uma linha por critério Tnn. Acrescente verificações de QA aplicáveis (por exemplo, A02) com escopo claramente relacionado aos critérios. A tabela resume o último resultado válido, não substitui o registro detalhado de auditoria. Antes da primeira execução, use — para revisão e evidência. Ao criar a auditoria, aponte cada ID para sua seção correspondente, inclusive quando pendente.

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| T01 | não executado | — | — | Executar o cenário |
| T02 | não executado | — | — | Executar o cenário |

No fechamento, use [o roteiro de QA](../qa/revisao.md#fechamento-da-jornada-spec--auditoria) e o [modelo de auditoria](../qa/modelo-auditoria.md). Registre decisões confirmadas e referências aos retestes. Não transforme uma hipótese em decisão aprovada. Ao alterar comportamento, invalide resultados afetados até o reteste. Veja o [exemplo fictício](../exemplos/fechamento/spec.md).
