---
name: repoctx
description: "Verificar e manter sincronizadas as seções derivadas do código em AGENTS.md (comandos, módulos e dependências) usando o CLI nativo RepoCtx v0.10.0, detectando comandos fantasma e caminhos obsoletos sem alterar instruções humanas ou blocos gerados pelo Next.js."
license: MIT
compatibility: "Requer o executável nativo repoctx v0.10.0 em .tools/repoctx.exe (Windows), .tools/repoctx (POSIX) ou via variável REPOCTX_BIN, com validação SHA-256 obrigatória antes da execução. Não presume instalação no PATH global."
metadata:
  version: "0.10.0"
  upstream: "https://github.com/SrIruma/repoctx"
---

# RepoCtx · Verificação e manutenção de contexto técnico

## Política de integração local (pt-BR)

Esta cópia adapta a Skill oficial do **RepoCtx `v0.10.0`** (SrIruma, licença MIT) para este projeto. Em qualquer agente (Codex, Antigravity ou compatíveis), conduza perguntas, recomendações, alertas, progresso e relatórios em **português do Brasil**, preservando a sintaxe original de comandos, flags, caminhos e saídas técnicas brutas.

- **Aprovação explícita obrigatória:** a presença desta Skill **não** autoriza baixar binários, instalar ferramentas globais, criar hooks Git, inserir marcadores ou sobrescrever `AGENTS.md` automaticamente. Antes de qualquer escrita em `AGENTS.md` (ou outro arquivo de contexto), apresente o diff completo e aguarde aprovação afirmativa.
- **Recomendações justificadas:** quando houver escolha técnica com base em evidência, apresente a alternativa **(recomendado)** primeiro com justificativa objetiva em uma frase. Recomendação não equivale a autorização.
- **Preservação integral:** preserve byte a byte todas as instruções humanas fora dos marcadores `<!-- repoctx:start -->` e `<!-- repoctx:end -->`, inclusive os blocos mantidos automaticamente pelo Next.js (`<!-- BEGIN:nextjs-agent-rules -->` e `<!-- BEGIN:nextjs-agent-upgrade -->`).
- **Escopo honesto:** RepoCtx verifica comandos declarados em manifests e existência de caminhos referenciados. Ele **não** executa testes, **não** valida comportamento funcional e **não** substitui o fechamento de jornada (`spec ↔ auditoria`).

## Quando usar

- Quando houver mudança técnica relevante em `package.json`, scripts, dependências, manifests ou estrutura de diretórios.
- Quando a pessoa pedir para auditar se `AGENTS.md` possui caminhos quebrados (*stale paths*) ou comandos inexistentes (*ghost commands*).
- Para pré-visualizar (em modo somente leitura) a atualização das tabelas de comandos e módulos antes de aprovar a escrita.

## Quando NÃO usar

- Para editar diretrizes humanas, decisões de produto, políticas de idioma ou regras de negócio em `AGENTS.md` — esses trechos pertencem à equipe.
- Para substituir verificadores de jornada (`padrao-frontend/qa/verificar-jornada.mjs`) ou a auditoria funcional/acessibilidade.
- Para executar `init --force` sobre um `AGENTS.md` existente (isso sobrescreveria instruções humanas).

## Fluxo de trabalho recomendado

> **Localização e integridade do executável (não presumir PATH global):** utilize sempre `.tools/repoctx.exe` (Windows), `.tools/repoctx` (POSIX) ou o caminho definido na variável de ambiente `REPOCTX_BIN`. Antes de executar diretamente o binário, confirme o SHA-256 oficial da release `v0.10.0` (registrado em [ORIGEM.md](ORIGEM.md)). O comando `npm run qa:contexto:repoctx` já executa essa verificação automaticamente.

1. **Auditoria complementar somente leitura (recomendado no projeto):**
   `npm run qa:contexto:repoctx` (executa `node padrao-frontend/qa/verificar-contexto-repoctx.mjs`, validando o SHA-256 de `.tools/repoctx.exe` ou `REPOCTX_BIN`, restringindo `--file` ao repositório, verificando o contrato JSON completo, checando completude de scripts via `info --json` e diferenciando `ferramenta indisponível`, `verificação dispensada`, `auditoria parcial`, `divergência` e `auditoria aprovada`).
   Em revisões incrementais: `npm run qa:contexto:repoctx -- --since <rev>`.
   *Importante:* quando `AGENTS.md` contiver referências a `node_modules/` (blocos gerados pelo Next.js), execute `npm install` antes da auditoria.
2. **Inspeção somente leitura de manifests (após validar SHA-256 do binário):**
   `.\.tools\repoctx.exe info . --json` (ou `& $env:REPOCTX_BIN info . --json` no PowerShell) — confirma manifests detectados (`package.json`), gerenciador de pacotes, scripts e dependências sem alterar arquivos.
3. **Prévia antes de qualquer escrita:**
   `.\.tools\repoctx.exe generate . --dry-run` — confirma se o arquivo possui marcadores `<!-- repoctx:start -->` / `<!-- repoctx:end -->` e se seria atualizado. Como o `--dry-run` do RepoCtx `v0.10.0` não exibe o diff linha a linha, gere o diff em uma cópia temporária e apresente-o à pessoa antes de solicitar autorização para executar a escrita.
4. **Escrita somente após aprovação do diff:**
   Com autorização explícita e após validar a integridade do binário, execute `.\.tools\repoctx.exe generate . --file AGENTS.md` e confirme em seguida com `npm run qa:contexto:repoctx` e `git diff AGENTS.md`.

## Regras operacionais

- Nunca edite manualmente as tabelas entre `<!-- repoctx:start -->` e `<!-- repoctx:end -->`.
- Nunca remova os blocos `<!-- BEGIN:nextjs-agent-rules -->` / `<!-- END:nextjs-agent-rules -->` nem `<!-- BEGIN:nextjs-agent-upgrade -->` / `<!-- END:nextjs-agent-upgrade -->` mantidos pelo Next.js.
- Nunca use `repoctx init --force` em um repositório que já possua `AGENTS.md`.
- Prefira `--file AGENTS.md` quando quiser restringir explicitamente o alvo da auditoria ou geração.

## Limitações conhecidas (`v0.10.0`)

- **Marcadores mencionados no texto humano:** `generate` pode interpretar a sequência literal dos delimitadores dentro de uma frase como um bloco gerável, inclusive entre crases. Reproduzido em cópia isolada, onde o comando inseriu as tabelas tanto na frase quanto no bloco estrutural. No texto humano, use os nomes `repoctx:start` e `repoctx:end`, sem a sintaxe de comentário HTML. Confira o diff gerado em cópia isolada e preserve as instruções humanas.
- **Escopo da checagem de comandos:** `repoctx audit` valida comandos apenas quando há marcadores `<!-- repoctx:start -->` / `<!-- repoctx:end -->` com tabela de comandos (sem marcadores, reporta `commands check skipped` e audita apenas caminhos).
- **Dependências em `node_modules/`:** referências geradas pelo Next.js (ex.: `node_modules/next/dist/docs/`) passam quando `node_modules/` está instalado localmente, mas aparecem como `stale path` em clones limpos sem `npm install` prévio (use `--since` ou rode após `npm install`).
- **`--dry-run` sem diff textual:** `generate --dry-run` informa apenas `would update AGENTS.md`; produza o diff em cópia isolada antes de pedir aprovação.
- **Série `0.x`:** o contrato CLI é documentado pelo projeto upstream, mas pode sofrer alterações até `1.0.0`.

## Formato de relatório de auditoria (pt-BR)

Ao reportar o resultado de `repoctx audit`, apresente:
- Arquivo auditado, pontuação (`score/100`), revisão/ambiente e comando executado.
- Resumo dos checks (`commands` e `paths`) citando exatamente os caminhos ou comandos reportados (sem parafrasear).
- Se tudo passar, informe objetivamente sem inventar achados e sem declarar aprovação funcional da aplicação.
