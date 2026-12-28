# F01 · Exemplo fictício de salvar uma anotação

Exemplo didático, não é uma auditoria de um produto real.

## Critérios de aceite

- T01 · Ao salvar com teclado, o diálogo fecha e o foco retorna ao controle de abertura.
- T02 · A confirmação é anunciada uma vez por tentativa pelo leitor de tela nos cenários definidos (sucesso e falha).

## Resultados de aceite

| ID | Resultado | Revisão | Evidência | Pendência |
| --- | --- | --- | --- | --- |
| T01 | passou | exemplo-r1 | [T01](auditoria.md#t01) | — |
| T02 | parcial | exemplo-r1 | [T02](auditoria.md#t02) | Falta leitor real no cenário de falha |
| A02 | parcial | exemplo-r1 | [A02](auditoria.md#a02) | Falta leitor real no cenário de falha |

## Decisões

Neste exemplo, a regra de confirmação por tentativa foi previamente autorizada. O cenário de sucesso seria confirmado no reteste, mas o de falha continuaria pendente. Não declarar aprovação integral.
