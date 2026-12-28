# Auditoria ilustrativa de F01

Dados, resultados e evidências abaixo são **fictícios**. Não são testes executados. Servem apenas para demonstrar o formato.

## Resultados consolidados

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| T01 | passou | exemplo-r1 | [T01](#t01) | — |
| T02 | parcial | exemplo-r1 | [T02](#t02) | Falta leitor real no cenário de falha |
| A02 | parcial | exemplo-r1 | [A02](#a02) | Falta leitor real no cenário de falha |

## Evidências por critério

### T01

Exemplo de relato: acionar Salvar com Enter; diálogo fechado; foco no controle de abertura. Registro ilustrativo do sucesso em teclado.

### T02

Exemplo de relato: no sucesso, um anúncio de confirmação por tentativa, com fala registrada. Falta observar o leitor real no cenário de falha.

### A02

Escopo de exemplo: T02, apenas sucesso. A fala efetiva e o foco precisam ser registrados no ambiente real. A simulação da falha não substitui a evidência faltante.

## Fechamento

A spec espelha os resultados e aponta para estas seções. A verificação documental pode passar mesmo com T02 e A02 parciais. Em produção, ambiguidades e dados de execução devem ser resolvidos antes de aprovar o escopo.
