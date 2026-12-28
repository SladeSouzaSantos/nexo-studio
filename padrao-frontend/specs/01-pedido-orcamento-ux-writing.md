# UX Writing complementar · Jornada F01 (Nexo Studio)

Etapa 03 · Origem [01-pedido-orcamento.md](01-pedido-orcamento.md), [01-pedido-orcamento-fluxos.md](01-pedido-orcamento-fluxos.md) e [briefing-produto.md](../briefing-produto.md) · Catálogo JSON [01-pedido-orcamento-mensagens.pt-BR.json](01-pedido-orcamento-mensagens.pt-BR.json) · Revisão 2026-12-28

> **Finalidade deste artefato:** Reunir rótulos, textos auxiliares, opções de formulário, modelo de resumo e textos para tecnologias assistivas que **não** pertencem ao schema estrito `{title, message, action_label}` do catálogo JSON, mantendo o catálogo 100% compatível com `padrao-frontend/qa/verificar.mjs`.

---

## 1. Navegação e controles acessíveis (`F01.A`–`F01.C`)

| Elemento | Texto visível | Texto ou atributo acessível | Observação de uso |
| --- | --- | --- | --- |
| Link de salto (skip link) | `Pular para o conteúdo principal` | Visível ao receber foco (`:focus-visible`) apontando para `#conteudo-principal` | Primeiro item focável no topo da página (`Estado E01`, `T01`). |
| Landmark de navegação | — | `aria-label="Navegação principal"` | Envolve links das seções. |
| Links de navegação | `Soluções`, `Como trabalhamos`, `Portfólio`, `Perguntas frequentes`, `Orçamento` | Âncoras reais (`#servicos`, `#metodologia`, `#portfolio`, `#faq`, `#orcamento`) | Termos alinhados ao briefing; sem itens mortos. |
| Botão abrir menu mobile | `Menu` | `aria-expanded="false"`, `aria-controls="menu-navegacao-mobile"`, `aria-label="Abrir menu de navegação"` | Alvo mínimo 44×44 CSS px (`Estado E02`, `T02`). |
| Botão fechar menu mobile | `Fechar` | `aria-expanded="true"` no gatilho / `aria-label="Fechar menu de navegação"` | `Escape` também fecha e devolve foco ao botão `Menu`. |
| Alternador de tema (controle de alternância) | `Tema escuro` | Nome acessível estável (`Tema escuro`) + `aria-pressed="false"` quando claro ativo e `aria-pressed="true"` quando escuro ativo | Não alternar rótulo junto com `aria-pressed`, evitando leitura ambígua em leitores de tela (`DEC-02`, `Estado E03`, `T03`). Confirmar persistência apenas quando `localStorage.setItem` tiver sucesso (`NEXO_TEMA_*_ATIVO` vs. `NEXO_TEMA_*_SESSAO`). |
| CTA principal na abertura | `Conheça nossas soluções` | Link real para `#servicos` | Expressão preferida do briefing. |
| CTA secundário na abertura | `Monte seu pedido de orçamento` | Link real para `#orcamento` | Expressão preferida do briefing. |
| Ação nos cards de serviço | `Selecionar solução` | `aria-label="Selecionar solução: {servico}"` | Atualiza apenas `tipoServico`, preservando demais campos (`Estado E05`, `T05`). |
| Selo do portfólio demonstrativo | `Projeto fictício` | Texto real no card (não apenas cor/ícone) + contexto da seção `NEXO_PORTFOLIO_FICTICIO` | Garantir leitura clara em leitor de tela (`Estado E04`, `T04`). |
| Botões do FAQ | Texto da pergunta | Controle nativo (`<button aria-expanded>` ou `<summary>`) | Expansão por clique, toque, `Enter` ou `Espaço` (`Estado E04`, `T04`). |

---

## 2. Formulário de pedido de orçamento: rótulos, ajuda e opções (`F01.D`)

### Aviso de privacidade e uso local (acima dos campos)

- **Título / texto:** usar `NEXO_PRIVACIDADE_LOCAL` (`Preenchimento local sem envio` — *"Os dados ficam só nesta página e somem ao recarregar. Não informe dados pessoais ou sensíveis nos campos livres."*).
- **Indicação de obrigatoriedade:** informar no topo do formulário: `Todos os campos são obrigatórios.` (evitando depender apenas de asterisco sem explicação).

### Campos aprovados em `DEC-03`

| Campo (`id` / `name`) | Rótulo persistente (`<label>`) | Texto auxiliar (`aria-describedby`) | Opções / limites |
| --- | --- | --- | --- |
| `tipoServico` | `Tipo de serviço` | `Escolha a solução mais próxima do seu objetivo ou selecione Ainda não sei / Preciso definir.` | 1 opção neutra inicial (`Selecione uma solução`) + 4 serviços aprovados (`Sites institucionais`, `Landing pages`, `Sistemas web`, `UI/UX Design`) + opção neutra **`Ainda não sei / Preciso definir`** (`DEC-03`, sem prometer atendimento real). |
| `objetivoProjeto` | `Objetivo do projeto` | `Resuma em uma frase o que você espera alcançar (5 a 140 caracteres). Não informe dados pessoais ou sensíveis.` | Texto de linha única; mínimo 5 e máximo 140 caracteres após `trim`. Não usar placeholder como substituto do rótulo. |
| `descricao` | `Descrição do projeto` | `Explique o contexto, público e funcionalidades desejadas (20 a 1.000 caracteres). Não inclua CPF, documentos, senhas ou dados pessoais sensíveis.` | `textarea` com contador informativo discreto (`{atual} de 1.000 caracteres`, fora de `aria-live` para evitar ruído a cada tecla); mínimo 20 e máximo 1.000 caracteres após `trim`. |
| `prazoDesejado` | `Prazo desejado` | `Indique sua expectativa de prazo para compor o resumo. Não representa garantia de entrega.` | 1 opção neutra inicial (`Selecione um prazo`) + faixas fixas: `Até 30 dias`, `1 a 3 meses`, `Mais de 3 meses`, **`Sem prazo definido / A combinar`** (`DEC-03`). |

---

## 3. Controles de ação do formulário e do resumo (`F01.D`)

| Controle | Rótulo visível | Estado e acessibilidade |
| --- | --- | --- |
| Gerar primeiro resumo | `Gerar resumo` | Botão `type="submit"` primário (`Estado E06` → `E09` ou `E07`). |
| Atualizar resumo existente | `Atualizar resumo` | Substitui o rótulo do botão primário quando já existe resumo gerado ou desatualizado (`Estado E09` / `E10`). |
| Limpar formulário | `Limpar formulário` | Botão `type="button"` secundário; zera os 4 campos, erros e resumo, devolve foco a `tipoServico` e anuncia `NEXO_FORMULARIO_LIMPO` (`Estado E15`, `T14`). |
| Copiar resumo (disponível) | `Copiar resumo` | Habilitado apenas em `Estado E09` atualizado e com trava `copiaEmAndamento` livre (`Estado E11`, `T09`). |
| Copiar resumo (em andamento / trava ativa) | `Copiando resumo…` | Usar `aria-disabled="true"` + `aria-busy="true"` (nunca `disabled` nativo) para preservar o foco durante a operação assíncrona; cliques repetidos com o mesmo conteúdo são ignorados sem invalidar a tentativa em curso (`Estados E11`, `E16`, `T09`, `T15`). |
| Copiar resumo (desatualizado) | `Copiar resumo` | Impedido via `aria-disabled="true"` + guarda no manipulador + `aria-describedby` apontando para `NEXO_RESUMO_DESATUALIZADO`, mantendo descoberta pelo teclado e bloqueando efetivamente a cópia até acionar `Atualizar resumo` (`Estado E10`, `DEC-04`, `T08`). |
| Fallback manual — selecionar texto | `Selecionar texto` | Botão auxiliar exibido no `Estado E12` que foca e seleciona o conteúdo do `<textarea readonly>` para facilitar `Ctrl+C`/`Cmd+C` no desktop ou toque longo em dispositivos móveis (`T10`). |
| Fallback manual — tentar novamente | `Tentar novamente` | Reaciona a cópia automática (respeitando a trava única `copiaEmAndamento`) se o visitante desejar tentar outra vez (`Estado E12`). |

---

## 4. Modelo de texto puro do resumo gerado (`Estado E09` / `T07`)

O resumo exibido na tela e enviado à área de transferência contém **apenas** os 4 campos aprovados, renderizados em texto puro (sem HTML):

```text
Pedido de orçamento — Nexo Studio (resumo local)

Tipo de serviço: {servico}
Objetivo do projeto: {objetivo}
Descrição do projeto: {descricao}
Prazo desejado: {prazo}

Observação: resumo montado localmente no site demonstrativo Nexo Studio, sem envio automático.
```

- **Nota de transparência junto ao bloco do resumo:** `Este resumo não foi enviado automaticamente. Copie o texto para compartilhar pelo canal de sua preferência.`
- **Nota de privacidade após cópia confirmada (`Estado E11`):** coberta em `NEXO_COPIA_SUCESSO` (*"Resumo copiado. O texto pode permanecer na área de transferência ou no histórico do dispositivo."*).

---

## 5. Mensagens e regras para tecnologias assistivas (`QA A02`)

### Estratégia de regiões vivas (`aria-live`)

- Usar **uma única região `aria-live="polite"` dedicada e estável** (montada desde o carregamento inicial) para anúncios de status do formulário e da cópia, evitando disputa entre múltiplas regiões.
- Nunca colocar o contador de caracteres em `aria-live` contínuo.
- Ao repetir a mesma ação com o mesmo desfecho (ex.: clicar duas vezes em `Copiar resumo` após liberação da trava), alternar de forma segura o gatilho da região viva para garantir **exatamente 1 anúncio por tentativa concluída**, sem duplicação (`CO04`, `T09`).
- Nunca anunciar sucesso se a revisão do resumo mudou ou o formulário foi limpo durante uma cópia assíncrona pendente (`Estado E16`, `T15`).

### Anúncios previstos em leitor de tela

| Evento / Estado | Texto anunciado (ou chave JSON) | Comportamento de foco |
| --- | --- | --- |
| Serviço pré-selecionado (`Estado E05`) | `NEXO_SERVICO_SELECIONADO` (`{servico}` substituído pelo nome real) | Foco movido ao formulário (sem encobrir pelo header). |
| Erro de validação (`Estado E07`) | Foco no sumário (`role="region"` com `aria-labelledby` → `NEXO_VALIDACAO_SUMARIO.title`) + lista de links para cada campo inválido | Foco vai ao contêiner do sumário (`tabindex="-1"`). |
| Resumo gerado pela primeira vez (`Estado E09`) | `NEXO_RESUMO_PRONTO.title` + `NEXO_RESUMO_PRONTO.message` | Foco movido ao cabeçalho da seção de resumo (`tabindex="-1"`). |
| Resumo atualizado após edição (`Estado E09`) | `NEXO_RESUMO_ATUALIZADO.title` + `NEXO_RESUMO_ATUALIZADO.message` | Foco movido ao cabeçalho da seção de resumo (`tabindex="-1"`). |
| Edição pós-geração (`Estado E10`) | `NEXO_RESUMO_DESATUALIZADO.title` + `NEXO_RESUMO_DESATUALIZADO.message` (apenas na transição para desatualizado, não a cada tecla) | Foco permanece no campo em edição. |
| Cópia iniciada (`Estado E11`) | `NEXO_COPIA_PENDENTE.title` (apenas se a operação levar tempo perceptível ou imediatamente via estado ocupado sem duplicar com o sucesso) | Foco permanece no botão `Copiar resumo`. |
| Cópia confirmada (`Estado E11`) | `NEXO_COPIA_SUCESSO.title` + `NEXO_COPIA_SUCESSO.message` | Foco permanece no botão `Copiar resumo`. |
| Falha na cópia (`Estado E12`) | `NEXO_COPIA_FALHA.title` + `NEXO_COPIA_MANUAL.message` | Foco permanece no botão ou pode seguir para `Selecionar texto` via `Tab`. |
| Cópia pendente bloqueando nova tentativa (`Estado E16`) | `NEXO_COPIA_BLOQUEADA_PENDENTE.message` | Foco permanece no controle em interação. |
| Cópia anterior descartada por edição/limpeza (`Estado E16`) | Nenhum anúncio de sucesso; estado vigente (`E10` ou `E15`) prevalece | Foco permanece no controle em interação. |
| Limpeza do formulário (`Estado E15`) | `NEXO_FORMULARIO_LIMPO.title` + `NEXO_FORMULARIO_LIMPO.message` | Foco devolvido ao primeiro campo (`tipoServico`). |
| Campo somente leitura de fallback manual (`Estado E12`) | `aria-label="Texto completo do resumo do pedido para cópia manual"` | Alcançável por `Tab`; ao acionar `Selecionar texto`, recebe foco e seleção total. |

---

## 6. Variáveis nomeadas e rastreabilidade do catálogo JSON

### Variável nomeada utilizada no JSON

- `{servico}` — usada apenas em `NEXO_SERVICO_SELECIONADO`, preenchida exclusivamente com o nome exato do serviço selecionado nos dados estáticos tipados (mesmo com o nome mais longo previsto, a mensagem permanece abaixo do limite de 140 caracteres).

### Mapa de rastreabilidade (`NEXO_*` ↔ Spec F01)

| Chave JSON | Estado(s) F01 | Critério(s) |
| --- | --- | --- |
| `NEXO_SERVICO_SELECIONADO` | `E05` | `T05` |
| `NEXO_PORTFOLIO_FICTICIO` | `E04` | `T04`, `QA C01` |
| `NEXO_TEMA_CLARO_ATIVO`, `NEXO_TEMA_ESCURO_ATIVO`, `NEXO_TEMA_CLARO_SESSAO`, `NEXO_TEMA_ESCURO_SESSAO` | `E03` | `T03` |
| `NEXO_PRIVACIDADE_LOCAL` | `E06`, `E13` | `T07`, `T11`, `QA C01`, `QA S01` |
| `NEXO_VALIDACAO_SUMARIO`, `NEXO_ERRO_*` (6 chaves) | `E07`, `E08` | `T06`, `QA A06` |
| `NEXO_RESUMO_VAZIO` | `E06` | `T01`, `T07` |
| `NEXO_RESUMO_PRONTO`, `NEXO_RESUMO_ATUALIZADO` | `E09` | `T07`, `T08` |
| `NEXO_RESUMO_DESATUALIZADO` | `E10` | `T08` |
| `NEXO_COPIA_PENDENTE`, `NEXO_COPIA_SUCESSO` | `E11` | `T09` |
| `NEXO_COPIA_FALHA`, `NEXO_COPIA_MANUAL` | `E12` | `T10` |
| `NEXO_COPIA_BLOQUEADA_PENDENTE`, `NEXO_COPIA_INTERROMPIDA` | `E16` | `T15`, `QA F01` |
| `NEXO_FORMULARIO_LIMPO` | `E15` | `T14` |

---

## 7. Verificação executada (somente catálogo JSON)

- **Comando executado:** `node padrao-frontend/qa/verificar.mjs "d:\portfolio-dev\programming_portfolio\web\meu-projeto\padrao-frontend\specs\01-pedido-orcamento-mensagens.pt-BR.json"`
- **Saída real:** `OK · 13 pares de prompts · 25 mensagens · 36 pares de contraste. Revisão manual pendente para o produto.`
- **Métricas verificadas:** 25 chaves válidas com prefixo `NEXO_`, maior `title` com 35/40 caracteres e maior `message` com 116/140 caracteres.
- **Escopo da validação:** confirma formato JSON, padrão de chaves e limites de caracteres; não substitui revisão editorial humana nem testes de tela/leitor real (`T01`–`T15` seguem `não executado`).
