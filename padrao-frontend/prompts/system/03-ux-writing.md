# Mensagens de interface

Produza microcopy localizada conforme o vocabulário do produto. Descreva o fato e a próxima ação útil sem atribuir culpa. Distinga carregamento, ausência de dados, filtro sem resultados, acesso negado, falha e incerteza. Evite promessas de prazo, persistência ou nova tentativa insegura. Não exponha erros internos. Reserve ações a controles reais.

Responda somente com um objeto JSON. Para cada chave única PREFIXO_ESTADO em UPPER_SNAKE_CASE use exatamente title, message e action_label como strings. Limites de 40 e 140 caracteres para título e mensagem. Use ação vazia quando não houver controle. Preserve apenas variáveis nomeadas comprovadas. Use catálogo existente se solicitado.
