# Fluxos da Jornada F01 · Conhecer a Nexo Studio e montar resumo de pedido de orçamento

Etapa 02 · Origem [01-pedido-orcamento.md](01-pedido-orcamento.md) · Perfil site · Revisão 2026-12-28

> **Observação de rastreabilidade:** Todos os IDs (`RF##`, `RNF##`, `DEC-##`, `Estado E##`, `CO##` e `T##`) referem-se diretamente à spec aprovada [01-pedido-orcamento.md](01-pedido-orcamento.md). Os diagramas abaixo não dependem de cor para comunicar significado: retângulos representam ações ou estados e losangos representam decisões.

---

## Diagrama 1 · Descoberta institucional, navegação, tema e seleção de solução (`F01.A`–`F01.C`)

Cobre o carregamento inicial (`Estado E01`), a navegação responsiva mobile (`Estado E02`), a alternância de tema claro/escuro com `localStorage` técnico (`Estado E03`), a exploração de serviços, metodologia, portfólio fictício e FAQ (`Estado E04`), a pré-seleção de solução (`Estado E05`) e as condições adaptadas de viewport/zoom/movimento reduzido (`Estado E14`).

```mermaid
flowchart TD
  N01["Acessar pagina inicial da Nexo Studio (E01 / T01)"]
  N02["Carregar HTML inicial com proposta, secoes e pular para o conteudo (E01 / E14 / T01 / T12)"]
  N03{"Qual interacao inicial a pessoa escolhe?"}

  N04["Abrir menu responsivo em tela estreita com aria-expanded true (E02 / T02)"]
  N05{"Acao no menu responsivo?"}
  N06["Fechar menu com Escape ou botao fechar e devolver foco ao gatilho (E02 / T02)"]
  N07["Fechar menu e mover foco para a secao escolhida sem encobrir alvo (E02 / T02)"]

  N08["Alternar tema claro ou escuro com nome estavel e aria-pressed tentando salvar em localStorage tecnico (E03 / DEC-02 / T03)"]
  N09["Manter foco no controle de tema, confirmar salvamento apenas se gravacao funcionar e preservar formulario em memoria (E03 / T03)"]

  N10["Explorar 4 servicos, metodologia, 3 projetos ficticios e 5 a 6 perguntas do FAQ (E04 / DEC-06 / T04)"]
  N11{"Acao durante a exploracao?"}
  N12["Expandir ou recolher item do FAQ por clique, toque, Enter ou Espaco (E04 / T04)"]
  N13["Encerrar leitura satisfeito sem iniciar orcamento (saida valida)"]

  N14["Acionar Selecionar solucao em um servico (E05 / T05)"]
  N15["Atualizar apenas tipoServico preservando objetivo, descricao e prazo (E05 / T05)"]
  N16{"Ja existia resumo gerado anteriormente?"}
  N17["Marcar resumo como desatualizado e impedir copia ate atualizar (E10 / DEC-04 / T08)"]
  N18["Deslocar ate o formulario respeitando movimento reduzido e focar proximo passo (E05 / E14 / T05 / T12)"]
  N19["Ir diretamente ao formulario de pedido de orcamento (Diagrama 2 / E06)"]

  N01 --> N02
  N02 --> N03

  N03 -->|"Navegar em tela estreita"| N04
  N03 -->|"Trocar tema"| N08
  N03 -->|"Explorar conteudo"| N10
  N03 -->|"Ir direto ao orcamento"| N19

  N04 --> N05
  N05 -->|"Escape ou fechar"| N06
  N05 -->|"Escolher secao"| N07
  N06 --> N03
  N07 --> N10

  N08 --> N09
  N09 --> N03

  N10 --> N11
  N11 -->|"Abrir ou fechar FAQ"| N12
  N11 -->|"Selecionar uma solucao"| N14
  N11 -->|"Ir ao formulario sem pre-selecao"| N19
  N11 -->|"Apenas consultar e sair"| N13
  N12 --> N10

  N14 --> N15
  N15 --> N16
  N16 -->|"Sim"| N17
  N16 -->|"Nao"| N18
  N17 --> N18
  N18 --> N19
```

### Resumo textual acessível (Diagrama 1)

1. **Entrada (`Estado E01` / `T01`):** Ao abrir a página inicial da Nexo Studio, todo o conteúdo essencial (proposta, 4 serviços, metodologia, 3 projetos demonstrativos fictícios, FAQ e formulário) já está disponível no HTML inicial, com um único `<h1>`, hierarquia sequencial de títulos e link "Pular para o conteúdo" no primeiro `Tab`. Em largura de 320 CSS px, texto a 200%, zoom 400% ou `prefers-reduced-motion: reduce`, o layout se adapta sem corte nem rolagem horizontal (`Estado E14` / `T12`).
2. **Navegação responsiva (`Estado E02` / `T02`):** Em telas estreitas, a pessoa pode abrir o menu pelo botão com `aria-expanded`. Pressionar `Escape` ou acionar fechar recolhe o menu e devolve o foco ao botão gatilho; escolher uma seção recolhe o menu e leva à âncora sem que o cabeçalho encubra o título (`scroll-margin-top`).
3. **Alternância de tema (`Estado E03` / `T03`):** A pessoa pode alternar entre claro e escuro em qualquer momento por um botão de alternância com nome acessível estável (`Tema escuro`) e `aria-pressed` coerente. O tema é aplicado via `html[data-theme]` sem erro de hidratação, tenta salvar a preferência exclusivamente em `localStorage` técnico (`DEC-02`) — confirmando a persistência apenas quando a escrita tiver sucesso e degradando apenas para a visita atual caso falhe — mantendo o foco no botão e preservando eventuais dados já digitados no formulário em memória.
4. **Exploração institucional (`Estado E04` / `T04`):** A pessoa conhece os serviços, entende a metodologia, lê os 3 projetos explicitamente marcados como fictícios (inclusive para leitor de tela) e expande ou recolhe perguntas do FAQ via clique, toque, `Enter` ou `Espaço`. Ela pode encerrar a visita ali (saída válida) ou avançar para o orçamento.
5. **Seleção de solução (`Estado E05` / `T05`):** Ao acionar "Selecionar solução" em um serviço, apenas `tipoServico` é atualizado — objetivo, descrição e prazo já digitados são preservados. Se já houver um resumo gerado, ele transita para desatualizado (`Estado E10`, cópia bloqueada). A página desloca até o formulário (sem rolagem suave quando `prefers-reduced-motion: reduce` estiver ativo) e move o foco para orientar a continuação no Diagrama 2.

---

## Diagrama 2 · Montagem do orçamento, validação acessível, limpeza e resumo (`F01.D` — Parte 1)

Cobre o preenchimento em memória com aviso contra dados pessoais/sensíveis (`Estado E06`), erros de validação no padrão GOV.UK (`Estado E07`), recuperação (`Estado E08`), geração local do resumo (`Estado E09`), edição pós-geração com bloqueio de cópia (`Estado E10`), limpeza completa do formulário (`Estado E15`) e descarte ao recarregar (`Estado E13`).

```mermaid
flowchart TD
  F01["Entrar no formulario de orcamento com aviso local e contra dados sensiveis (E06 / RF07 / RF12)"]
  F02["Preencher tipoServico, objetivoProjeto, descricao e prazoDesejado em memoria (E06 / DEC-03)"]
  F03{"Qual acao a pessoa realiza no formulario?"}

  F04["Recarregar pagina ou encerrar sessao (E13 / T11)"]
  F05["Descartar dados do formulario mantendo apenas tema no localStorage tecnico (E13 / DEC-02 / T11)"]

  F06["Acionar Limpar formulario (E15 / T14)"]
  F07["Zerar 4 campos, remover erros e resumo, focar tipoServico e anunciar limpeza (E15 / T14)"]

  F08["Acionar Gerar resumo ou Atualizar resumo (E06 / E08)"]
  F09{"Todos os 4 campos atendem as regras de DEC-03?"}

  F10["Estado de erro: campos vazios, so espacos ou fora do limite (E07 / T06)"]
  F11["Preservar valores digitados, focar sumario de erros e associar aria-invalid e aria-describedby (E07 / T06)"]
  F12{"Proximo passo apos erro?"}
  F13["Navegar pelo link do sumario ate o campo invalido e corrigir (E08 / T06)"]
  F14["Sair do formulario sem gerar resumo (saida voluntaria)"]

  F15["Incrementar versao local e gerar resumo estruturado em texto puro sem envio remoto (E09 / T07)"]
  F16["Mover foco ao titulo do resumo e anunciar disponibilidade uma vez em aria-live (E09 / T07)"]
  F17{"O que a pessoa faz com o resumo gerado?"}

  F18["Editar qualquer campo do formulario ou trocar servico (E10 / T08)"]
  F19["Marcar resumo como desatualizado, anunciar estado e impedir copia ate atualizar (E10 / DEC-04 / T08)"]
  F20{"Proximo passo com resumo desatualizado?"}
  F21["Seguir para copia do resumo atualizado (Diagrama 3 / E11 / E12 / E16)"]

  F01 --> F02
  F02 --> F03

  F03 -->|"Recarregar ou fechar aba"| F04
  F04 --> F05

  F03 -->|"Limpar formulario"| F06
  F06 --> F07
  F07 --> F02

  F03 -->|"Gerar resumo"| F08
  F08 --> F09

  F09 -->|"Invalido ou vazio"| F10
  F10 --> F11
  F11 --> F12
  F12 -->|"Corrigir campos"| F13
  F12 -->|"Limpar formulario"| F06
  F12 -->|"Abandonar"| F14
  F13 --> F08

  F09 -->|"Valido"| F15
  F15 --> F16
  F16 --> F17

  F17 -->|"Copiar resumo"| F21
  F17 -->|"Editar campo"| F18
  F17 -->|"Limpar formulario"| F06
  F17 -->|"Recarregar ou sair"| F04

  F18 --> F19
  F19 --> F20
  F20 -->|"Atualizar resumo"| F08
  F20 -->|"Limpar formulario"| F06
  F20 -->|"Abandonar"| F14
```

### Resumo textual acessível (Diagrama 2)

1. **Preenchimento seguro (`Estado E06` / `DEC-03`):** O formulário exibe rótulos persistentes, texto de ajuda, aviso claro de que não há envio automático e orientação explícita para não inserir dados pessoais ou sensíveis nos campos livres (`objetivoProjeto` e `descricao`). O campo `tipoServico` inclui a opção de serviço ainda não definido e `prazoDesejado` oferece faixas pré-definidas com opção `"Sem prazo definido / A combinar"`.
2. **Descarte ao recarregar (`Estado E13` / `T11`):** Se a pessoa recarregar ou encerrar a página, todos os dados do formulário são descartados (nada é gravado em cookies, `localStorage`, `sessionStorage` ou servidor; apenas o tema escolhido permanece no `localStorage` técnico).
3. **Limpeza explícita (`Estado E15` / `T14`):** A qualquer momento (em preenchimento, erro, resumo gerado ou desatualizado), acionar "Limpar formulário" zera os 4 campos, remove mensagens de erro, resumo e avisos de cópia, devolve o foco ao campo `tipoServico` e anuncia a ação uma vez em `aria-live="polite"`.
4. **Validação e recuperação sem culpa (`Estados E07` e `E08` / `T06`):** Se houver campo vazio, composto apenas por espaços ou fora dos limites (`5–140` em objetivo; `20–1.000` em descrição), nenhum resumo incompleto é gerado. Um sumário de erros recebe o foco (`tabindex="-1"`) com links diretos para cada campo inválido; cada campo recebe `aria-invalid="true"` e mensagem associada via `aria-describedby`, preservando tudo que já foi preenchido. A pessoa pode corrigir e tentar novamente, limpar o formulário ou sair livremente (sem ciclo obrigatório).
5. **Geração local do resumo (`Estado E09` / `T07`):** Quando todos os campos são válidos, a aplicação incrementa o identificador local da versão do resumo, renderiza o texto puro estruturado (sem `dangerouslySetInnerHTML`, sem chamada de API e sem simular envio), move o foco para o cabeçalho do resumo e anuncia uma única vez em `aria-live="polite"`. Cliques repetidos em "Gerar resumo" apenas recalculam idempotentemente sem duplicar blocos.
6. **Bloqueio de cópia de resumo desatualizado (`Estado E10` / `DEC-04` / `T08`):** Se a pessoa editar qualquer campo (ou selecionar outro serviço) após gerar o resumo, o resumo é marcado como desatualizado e o controle de cópia fica bloqueado até que ela clique em "Atualizar resumo" (ou limpe o formulário / saia).

---

## Diagrama 3 · Cópia do resumo, trava concorrente, falha e fallback manual (`F01.D` — Parte 2)

Cobre a cópia bem-sucedida (`Estado E11`), a falha ou indisponibilidade da Clipboard API com fallback manual (`Estado E12`) e a trava exclusiva de execução (`copiaEmAndamento`) que impede qualquer segunda escrita concorrente na área de transferência enquanto uma promessa assíncrona estiver pendente — inclusive após cliques repetidos, edição, limpeza ou atualização do resumo (`Estado E16`).

```mermaid
flowchart TD
  C01["Resumo gerado disponivel para revisao (E09 / T07)"]
  C02{"O resumo esta sincronizado com o formulario atual?"}
  C03["Impedir copia e orientar acionar Atualizar resumo (E10 / DEC-04 / T08)"]

  C04{"Existe copia assincrona anterior ainda em andamento?"}
  C05{"O conteudo do formulario mudou desde o inicio dessa copia?"}
  C05A["Ignorar clique repetido preservando foco e mantendo tentativa valida em curso (E11 / T09 / T15)"]
  C05B["Bloquear nova escrita concorrente com aria-disabled e aria-busy ate a operacao pendente encerrar (E16 / T15)"]

  C06["Acionar Copiar resumo ativando trava unica, aria-busy e registrando versao vigente sem perder foco (E11 / E16)"]
  C07{"API navigator.clipboard.writeText esta disponivel?"}
  C08["Iniciar escrita assincrona unica na area de transferencia aguardando Promise (E11 / E16)"]

  C09{"Houve edicao, limpeza ou nova geracao antes da Promise concluir?"}
  C10["Resultado incerto para texto anterior: invalidar tentativa obsoleta e manter trava ate finalizar (E16 / T15)"]
  C11{"Qual alteracao ocorreu enquanto a Promise segue pendente?"}
  C12["Exibir resumo desatualizado com copia bloqueada (E10 / E16 / T15)"]
  C13["Exibir formulario limpo com foco em tipoServico (E15 / E16 / T14 / T15)"]
  C14["Exibir novo resumo atualizado com copia aguardando liberacao da trava (E09 / E16 / T15)"]
  C15["Promise anterior finaliza em finally: descartar feedback obsoleto e liberar trava (E16 / T15)"]

  C16{"A Promise vigente resolveu com sucesso?"}
  C17["Liberar trava, confirmar copia uma vez em aria-live, manter foco e avisar sobre area de transferencia ou historico (E11 / T09)"]
  C18{"Proximo passo apos copia confirmada?"}
  C19["Colar resumo no canal escolhido pelo visitante (sucesso concluido)"]

  C20["Liberar trava e anunciar falha na copia automatica sem declarar sucesso falso (E12 / T10)"]
  C21["Exibir fallback manual com bloco somente leitura selecionavel e instrucao para computador ou celular (E12 / T10)"]
  C22{"Proximo passo no fallback manual?"}
  C23["Selecionar e copiar manualmente o texto integro (recuperacao concluida)"]

  C01 --> C02
  C02 -->|"Nao (desatualizado)"| C03
  C02 -->|"Sim (atualizado)"| C04

  C04 -->|"Sim (trava ativa)"| C05
  C04 -->|"Nao (trava livre)"| C06
  C05 -->|"Nao (mesmo conteudo)"| C05A
  C05 -->|"Sim (conteudo alterado)"| C05B
  C05A --> C16
  C05B --> C15

  C06 --> C07
  C07 -->|"Nao"| C20
  C07 -->|"Sim"| C08

  C08 --> C09
  C09 -->|"Sim (corrida assincrona)"| C10
  C10 --> C11
  C11 -->|"Edicao de campo"| C12
  C11 -->|"Limpar formulario"| C13
  C11 -->|"Novo resumo gerado ou atualizado"| C14
  C12 --> C15
  C13 --> C15
  C14 --> C15
  C15 -->|"Se houver resumo atualizado"| C01

  C09 -->|"Nao (versao ainda vigente)"| C16
  C16 -->|"Sim"| C17
  C16 -->|"Nao (erro ou permissao negada)"| C20

  C17 --> C18
  C18 -->|"Usar texto copiado"| C19
  C18 -->|"Editar formulario"| C03
  C18 -->|"Limpar formulario"| C13
  C18 -->|"Copiar novamente"| C04

  C20 --> C21
  C21 --> C22
  C22 -->|"Copiar manualmente"| C23
  C22 -->|"Tentar copia automatica novamente"| C04
  C22 -->|"Editar formulario"| C03
  C22 -->|"Limpar formulario"| C13
```

### Resumo textual acessível (Diagrama 3)

1. **Pré-verificação de sincronismo (`DEC-04` / `Estado E10`):** A cópia só pode ser iniciada quando o resumo corresponde exatamente aos valores atuais do formulário. Caso contrário, o controle permanece bloqueado com orientação para atualizar o resumo primeiro.
2. **Trava exclusiva contra escrita concorrente (`Estado E16` / `T09` / `T15`):** Antes de chamar `navigator.clipboard.writeText`, a interface verifica se já existe uma operação anterior pendente (`copiaEmAndamento`). Se o visitante apenas clicar novamente em "Copiar resumo" sem alterar o conteúdo, o clique repetido é ignorado **sem invalidar a tentativa válida em curso** e sem perder o foco do botão (`aria-disabled="true"` + `aria-busy="true"` em vez de `disabled` nativo). Se houver alteração, limpeza ou geração de novo resumo enquanto a promessa anterior ainda estiver pendente, nenhuma nova escrita concorrente é iniciada até a promessa anterior assentar em `finally`.
3. **Cópia bem-sucedida (`Estado E11` / `T09`):** Com a trava livre, Clipboard API disponível e Promise resolvida para a revisão vigente, a trava é liberada, o foco permanece no botão "Copiar resumo", uma confirmação clara é exibida e anunciada uma única vez em `aria-live="polite"`, e fica transparente que o texto copiado pode permanecer na área de transferência ou no histórico do dispositivo. A pessoa pode encerrar e colar o resumo no canal desejado, copiar novamente, editar ou limpar o formulário.
4. **Falha ou indisponibilidade da API (`Estado E12` / `T10`):** Se `navigator.clipboard.writeText` não existir ou falhar por qualquer motivo (restrição do ambiente, contexto não seguro, permissão ou erro inesperado — sem atribuir toda falha a bloqueio do navegador), a trava é liberada e a aplicação não declara sucesso falso: anuncia a falha em linguagem clara e oferece fallback manual acessível (bloco/textarea somente leitura com texto íntegro pronto para seleção e cópia manual em desktop ou toque longo em dispositivos móveis). A pessoa pode copiar manualmente, tentar novamente, editar ou limpar.
5. **Resultado incerto por corrida assíncrona (`Estado E16` / `T15`):** Se a pessoa editar qualquer campo, limpar o formulário ou atualizar/gerar um novo resumo enquanto uma escrita anterior na área de transferência ainda estiver pendente, a tentativa anterior é invalidada, a interface transita imediatamente para `Estado E10`, `Estado E15` ou `Estado E09` (mantendo a nova cópia bloqueada até o encerramento da operação pendente) e, quando a Promise antiga finalizar em `finally`, descarta o feedback obsoleto sem anunciar sucesso enganoso e libera a trava para uma nova cópia limpa.

---

## Comportamento de acessibilidade por marco da jornada

| Marco do fluxo | Interação por teclado / toque | Gerenciamento de foco | Semântica e leitor de tela | Condição de retorno / saída |
| --- | --- | --- | --- | --- |
| Abertura e salto (`E01`) | `Tab` no topo revela "Pular para o conteúdo"; `Enter` salta para `<main>` | Foco inicial natural; alvo de salto com `scroll-margin-top` | `<html lang="pt-BR">`, landmarks (`header`, `nav`, `main`, `footer`), único `<h1>` | Qualquer seção ou saída direta |
| Menu responsivo (`E02`) | `Enter`/`Espaço` abre; `Tab`/`Shift+Tab` navega; `Escape` fecha | Foco vai ao painel/primeiro item ao abrir; retorna ao botão gatilho ao fechar por `Escape` | `button[aria-expanded][aria-controls]`, sem armadilha de foco | Seleção de âncora, `Escape` ou redimensionamento (`CO05`) |
| Seletor de tema (`E03`) | `Enter`/`Espaço` alterna tema | Foco permanece no controle de tema | Nome acessível estável (`Tema escuro`) + `aria-pressed="false"` (claro) / `"true"` (escuro); confirmação de salvamento condicionada ao sucesso real de `localStorage` | Alternância reversível sem recarregar |
| Portfólio fictício e FAQ (`E04`) | `Enter`/`Espaço` expande/recolhe FAQ; alvos ≥ 44×44 CSS px | Foco permanece no botão/summary acionado | Identificação textual de projeto fictício nos 3 itens; `alt` adequado nos ativos; estado expandido exposto | Leitura concluída ou seleção de serviço |
| Seleção de serviço (`E05`) | `Enter`/`Espaço` seleciona solução | Foco movido ao formulário (sem encobrir pelo header); rolagem imediata com `prefers-reduced-motion` | Anúncio discreto em `aria-live="polite"` confirmando o serviço pré-selecionado | Edição em `E06` ou atualização em `E10` |
| Validação com erro (`E07`, `E08`) | `Enter` envia; links no sumário levam ao campo inválido | Foco vai ao sumário de erros (`tabindex="-1"`) | `aria-invalid="true"` + `aria-describedby` por campo; sumário com região acessível | Correção, limpeza (`E15`) ou abandono |
| Resumo e atualização (`E09`, `E10`) | `Tab` percorre resumo e ações; cópia bloqueada em `E10` | Foco vai ao cabeçalho do resumo ao gerar (`E09`); permanece no campo ao editar (`E10`) | Anúncio único em `aria-live="polite"` ao gerar e ao ficar desatualizado | Cópia (`E11`/`E12`), atualização (`E09`) ou limpeza (`E15`) |
| Cópia, trava, falha e corrida (`E11`, `E12`, `E16`) | `Enter`/`Espaço` copia quando trava livre; durante `copiaEmAndamento` usa `aria-disabled="true"` e `aria-busy="true"` sem `disabled` nativo; cliques repetidos no mesmo conteúdo não invalidam a cópia em curso | Foco preservado no botão durante e após a operação assíncrona em `E11`/`E12`/`E16`; fallback selecionável em `E12` | Região `aria-live="polite"` dedicada sem duplicação; nunca anunciar sucesso em `E12` ou `E16` | Uso do texto, fallback manual, nova tentativa após liberação da trava ou limpeza |
| Limpar formulário (`E15`) | `Enter`/`Espaço` aciona limpeza | Foco retorna ao primeiro campo (`tipoServico`) | Anúncio único em `aria-live="polite"` confirmando limpeza | Novo preenchimento em `E06` |

---

## Matriz de rastreabilidade (Etapa 02 ↔ Spec F01)

| Diagrama | Requisitos cobertos | Decisões refletidas | Estados cobertos | Cenários ocultos | Critérios de aceite |
| --- | --- | --- | --- | --- | --- |
| Diagrama 1 · Descoberta, navegação, tema e seleção | `RF01`–`RF06`, `RF11`, `RNF01`–`RNF03`, `RNF06`–`RNF09` | `DEC-01`, `DEC-02`, `DEC-05`, `DEC-06` | `E01`, `E02`, `E03`, `E04`, `E05`, `E10`, `E14` | `CO02`, `CO05`, `CO06`, `CO08`, `CO10` | `T01`, `T02`, `T03`, `T04`, `T05`, `T12`, `T13` |
| Diagrama 2 · Formulário, validação, limpeza e resumo | `RF07`–`RF09`, `RF12`, `RNF01`, `RNF04`, `RNF05`, `RNF08` | `DEC-02`, `DEC-03`, `DEC-04` | `E06`, `E07`, `E08`, `E09`, `E10`, `E13`, `E15` | `CO03`, `CO04`, `CO06`, `CO07`, `CO09` | `T06`, `T07`, `T08`, `T11`, `T14` |
| Diagrama 3 · Cópia, falha, fallback e corrida assíncrona | `RF09`, `RF10`, `RF12`, `RNF01`, `RNF04`, `RNF05` | `DEC-04` | `E09`, `E10`, `E11`, `E12`, `E15`, `E16` | `CO01`, `CO03`, `CO04`, `CO11` | `T08`, `T09`, `T10`, `T14`, `T15` |
