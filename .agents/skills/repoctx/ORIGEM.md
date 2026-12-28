# RepoCtx — origem e atribuição

Integrado localmente como experimento opcional e complementar de engenharia de contexto, sem substituir o Contextify nem alterar verificadores existentes sem aprovação explícita.

- **Autor:** SrIruma.
- **Repositório oficial:** https://github.com/SrIruma/repoctx
- **Versão avaliada:** `v0.10.0` (publicada em `2026-10-22T21:15:58Z`).
- **Licença:** MIT (arquivo [LICENSE](LICENSE) preservado integralmente).
- **Integridade verificada do binário nativo Windows AMD64 (`repoctx_windows_amd64.exe`, 3.405.824 bytes):**
  - SHA-256 oficial (`SHA256SUMS.txt` e digest da API de Releases do GitHub): `0653250d980696a4e97357737a1049d8383aecdc5e78275ae77aaff85387dd28`
  - Verificado em execução nativa no Windows (`AMD64`, sem WSL) em `2026-12-28`.
- **Disponibilização local persistente (não versionada):** `.tools/repoctx.exe` (ignorado no `.gitignore`, acessível aos diferentes agentes sem privilégios administrativos nem alterações no `PATH` global), ou caminho alternativo via variável de ambiente `REPOCTX_BIN`.
- **Verificador complementar somente leitura:** `npm run qa:contexto:repoctx` (`padrao-frontend/qa/verificar-contexto-repoctx.mjs`), com validação SHA-256 da versão fixada `v0.10.0` e diferenciação explícita entre `ferramenta indisponível`, `verificação dispensada`, `auditoria parcial`, `divergência` e `auditoria aprovada`.
- **Pré-condição operacional:** quando `AGENTS.md` contiver referências a `node_modules/` (como os blocos gerados pelo Next.js), executar a auditoria após `npm install`.
- **Adaptações desta cópia local:**
  - `SKILL.md` traduzido e adaptado para português do Brasil a partir do `skills/repoctx/SKILL.md` oficial da tag `v0.10.0`, incorporando a política local de recomendações justificadas com **(recomendado)** primeiro, aprovação explícita do diff antes de qualquer escrita em `AGENTS.md`, proibição de instalação automática de binários/hooks e preservação integral das instruções existentes (incluindo blocos gerados pelo Next.js).
  - Nenhum executável foi versionado dentro do repositório do projeto nem instalado globalmente no sistema.
- **Limitações conhecidas:** projeto em série `0.x` (contrato CLI pode evoluir até `1.0.0`); não substitui revisão humana, QA de jornada nem a especificação/auditoria do produto.
- **Geração de contexto no `v0.10.0`:** em uma cópia isolada, `generate` reconheceu os delimitadores literais mencionados entre crases em uma frase humana e inseriu tabelas também nessa frase. O `AGENTS.md` usa os nomes `repoctx:start` e `repoctx:end` em prosa e reserva os comentários HTML para delimitar o bloco estrutural.
