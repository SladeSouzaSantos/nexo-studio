# Organização do front-end

Partir de uma jornada vertical pequena. Ligar dados, regra, UI, conteúdo e teste. Extrair um componente compartilhado quando o comportamento e as responsabilidades coincidirem. Evitar pastas vazias e dependências por antecipação.

| Responsabilidade | React com Next.js App Router | Flutter |
| --- | --- | --- |
| Composição e rotas | src/app | lib/app |
| Exemplo de funcionalidade | src/features/catalogo | lib/features/catalogo |
| Primitivos e tema | src/shared/ui e src/styles | lib/shared/widgets e lib/theme |
| Traduções | catálogo adotado pelo projeto | lib/l10n se usar ARB |
| Contratos e efeitos | adaptador da funcionalidade, servidor para segredos | camada de dados da funcionalidade |
| Verificação | testes próximos da unidade e e2e | test e integration_test |

A camada compartilhada desconhece as funcionalidades. Uma tela recebe um modelo de visualização. O adaptador valida dados externos, preserva a diferença entre lista vazia e erro, mapeia permissões e separa estado de negócio do texto exibido. Cancelar consultas obsoletas ou ignorar respostas antigas. Evitar armazenar dados sensíveis em caches compartilhados. Para um site estático, páginas semânticas, CSS e pequenos módulos podem bastar.

## Primeiro fluxo

1. Identificar rota e fonte real. Confirmar dados exibíveis, efeito da ação e estados de erro. Manter exemplos locais explicitamente separados de produção.
2. Definir evento, transição de estado, chave de texto, papel visual e política de foco. Evitar combinações impossíveis de booleanos. Por exemplo, modelar a busca como inicial, carregando, com resultados, vazia ou com falha.
3. Implementar a menor unidade com semântica nativa. Testar comportamento por papel e nome acessível. Cobrir atraso e erro no adaptador e a tarefa completa no dispositivo.
4. Conectar ao pipeline existente. Separar resultados de testes automáticos, revisão humana e verificações que dependem do backend.

## Integração opcional na web

Importar `tokens.css` uma vez no CSS de entrada. Usar `color: var(--ds-foreground)` e `background: var(--ds-surface)`. Para Tailwind v4, examinar nomes em uso e importar `tailwind-v4.css` após o import do Tailwind e dos tokens. A ponte usa campos como `bg-surface` e `text-foreground`. Resolver conflitos com a configuração local. Conferir a saída compilada e os dois temas. Não carregar a ponte em CSS puro ou em Tailwind de outra geração.

Para um produto com módulos, personalizar `--ds-primary`, `--ds-primary-hover` e `--ds-primary-foreground` dentro de `[data-module="nome"]`, inclusive no tema escuro. Testar os pares de cada módulo separadamente. O teste fornecido cobre apenas os valores globais.

Documentação de apoio — [tema](https://tailwindcss.com/docs/theme) e [modo escuro](https://tailwindcss.com/docs/dark-mode).
