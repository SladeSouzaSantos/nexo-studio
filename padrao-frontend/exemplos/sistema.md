# Sistema · Catálogo de ferramentas

Recorte de referência do MCP Portfolio Console. Hipótese didática de catálogo já carregado com filtro local, botão para limpar e permissão de consulta. A integração real precisa ser confirmada. Escopo limitado à consulta.

## Critérios e estados

| Estado | Condição | Chave | Ação, foco e teste |
| --- | --- | --- | --- |
| E01 | Consulta em andamento | MCP_LOADING | Manter foco e anunciar uma vez. T01 impede exibir vazio durante a consulta. |
| E02 | Catálogo vazio | MCP_EMPTY | T02 omite botão de filtro sem utilidade. |
| E03 | Filtro sem resultados | MCP_NO_MATCH | T03 limpa a busca e devolve foco ao campo. |
| E04 | Consulta falhou | MCP_LOAD_ERROR | T04 permite repetir a leitura sem repetir uma execução. |
| E05 | Sem permissão | MCP_DENIED | T05 não mostra dados anteriores nem detalhes internos. |
| E06 | Dados autorizados | MCP_READY | T06 mostra apenas ferramentas disponíveis e mantém a navegação por teclado. |

```mermaid
flowchart TD
  A["E01 · Consultar catálogo"] --> B{"Resultado"}
  B -->|Negado| C["E05 · Sem acesso"]
  B -->|Falha| D["E04 · Oferecer nova consulta"]
  D -->|Tentar de novo| A
  B -->|Vazio| E["E02 · Catálogo vazio"]
  B -->|Com dados| F["E06 · Listar ferramentas"]
  F --> G{"Filtro encontra itens?"}
  G -->|Sim| H["Mostrar itens filtrados"]
  G -->|Não| I["E03 · Sem resultados"]
  I -->|Limpar busca| F
```

A consulta pode falhar, ser negada ou retornar um catálogo vazio ou preenchido. Com itens, a busca local pode ser desfeita sem repetir a consulta.

Em um fluxo separado de execução, distinguir transporte, protocolo e resultado da ferramenta. Resposta HTTP bem-sucedida isolada não confirma a operação. Em caso de timeout após envio, conferir o efeito antes de oferecer nova execução. Usar o vocabulário e o prefixo MCP_ apenas nesse produto.
