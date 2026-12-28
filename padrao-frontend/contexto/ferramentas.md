# Ferramentas opcionais de contexto e qualidade

O padrão depende dos critérios e das evidências, não de um fornecedor de IA, MCP, IDE ou framework. Use apenas ferramentas disponíveis, autorizadas e pertinentes. Antes de executar, confirme a stack, versão, ambiente, permissões e isolamento. Não instale nem configure servidores, hooks, serviços ou credenciais automaticamente. Não envie dados privados ou segredos para serviços externos.

| Ferramenta opcional | Quando usar | Equivalente ou limite |
| --- | --- | --- |
| Playwright MCP | Jornadas web, teclado, foco, viewport, recarga, falhas e sincronização entre abas | Suíte Playwright local ou outro teste de navegador que reproduza o cenário e registre o resultado. |
| NVDA Auditor MCP | Fala efetivamente emitida e foco no NVDA em Windows | Sessão manual com leitor real e registro de fala, foco, navegador, versão e cenário. Em apps, usar TalkBack ou VoiceOver conforme a plataforma. |
| Virtual Screen Reader Auditor MCP | Investigar semântica e comportamento assistivo simulado | Árvore de acessibilidade, testes automatizados equivalentes. Não comprova a fala de um leitor real. |
| Chrome DevTools MCP | Console, rede, layout, memória e diagnóstico de desempenho | DevTools local; para métricas do briefing, Lighthouse no build de produção, nas condições definidas. |
| ESLint MCP | Consultar e diagnosticar regras de lint aplicáveis à stack | Comandos e configuração local versionada; Flutter usa sua análise própria. |
| Next DevTools MCP | Diagnóstico específico de projetos Next.js | Logs, ferramentas e documentação da versão instalada. Não usar como requisito em Angular, Vue ou outras stacks. |
| Context7 | Consultar documentação de bibliotecas e APIs compatíveis com a versão utilizada | Documentação oficial da versão instalada. Não substitui contratos e código locais. |
| Figma MCP | Consultar componentes, tokens e frames autorizados | Arquivo, exportação ou especificação visual aprovada. Não publicar nem alterar o design remoto sem pedido. |
| Headroom MCP | Otimizar contexto de sessões longas quando necessário | Leitura seletiva dos arquivos. Não resumir a ponto de perder IDs, decisões, evidências, limitações ou contratos. |
| Contextify (Aboudjem) | Auxiliar a manutenção do contexto de agentes e identificar referências de arquivos desatualizadas | Revisar referências e diff local manualmente. Não é um MCP necessário nem uma validação semântica da spec ou uma suíte de QA. |

## Evidência antes da ferramenta

- Uma ferramenta marcada como habilitada não prova que o teste foi executado. Registrar a ferramenta realmente usada, versão, ambiente, cenário, dados fictícios, resultado e evidência.
- Uma alternativa conta quando cobre o mesmo cenário e produz a evidência exigida pelo critério. Não trocar a confirmação de fala real por snapshot, árvore ou simulação. Essas evidências são úteis como automação.
- Para A02, distinguir os cenários confirmados com leitor real dos não executados. Se só parte do escopo foi confirmada e não houve falha, marcar parcial e listar o restante. Se não houve evidência real, marcar não executado para essa verificação. Se houve falha conhecida, marcar falhou, mesmo com outros cenários aprovados.
- Em diálogos e fluxos dinâmicos, quando aplicável, testar foco inicial, contenção, Shift+Tab, Escape, retorno de foco, troca de janela e atualizações em outra aba. Registrar anúncios duplicados, ausência de anúncio ou conteúdo de fundo indevidamente alcançável.
- Para mobile, adaptar aos dispositivos e ferramentas da plataforma. Não forçar MCPs web em apps nativos.

## Contexto mantido no repositório

A spec e a auditoria revisadas são a referência de continuidade. O AGENTS.md aponta para elas; não replica todos os critérios. Contextify é um auxílio opcional para manter referências. Confirme a ferramenta e a versão (há projetos homônimos), leia sua ajuda e revise o diff antes de aceitar alterações. Quando usar comandos como `check`, inspecione a saída além do código de saída. Não confunda referências válidas com comportamento aprovado. Nenhuma ferramenta de contexto substitui o fechamento de jornada descrito em [revisão](../qa/revisao.md).

As configurações de MCPs e Contextify pertencem ao ambiente do desenvolvedor. O kit não as instala, não as executa automaticamente e não exige que Codex, Antigravity ou outro agente usem as mesmas ferramentas.

## Recomendações por momento

Use a indicação **(recomendado)** apenas quando a ferramenta atende ao objetivo e é compatível com o ambiente. Explique brevemente o benefício, não obrigue o uso nem solicite confirmação para cada escolha rotineira já autorizada. Se faltar uma decisão real, formule a pergunta e todas as alternativas em português do Brasil e destaque primeiro a opção sustentada pela evidência.

| Situação | Recomendação |
| --- | --- |
| Mudança de jornada web, teclado, foco ou sincronização entre abas | Playwright (recomendado) ou equivalente |
| Validação da fala e do foco em A02 | NVDA Auditor ou leitor real compatível (recomendado); automação virtual é complementar |
| Diagnóstico de console e rede web | Chrome DevTools (recomendado) |
| Erro específico de Next.js | Next DevTools (recomendado apenas nessa stack) |
| Dúvida de API da biblioteca instalada | Context7 ou documentação oficial da versão (recomendado) |
| Frame ou Design System autorizado no Figma | Figma MCP (recomendado quando a referência está no Figma) |
| Sessão longa com excesso de contexto | Headroom ou leitura seletiva (recomendado quando necessário, sem perder decisões) |
| Repositório multiagente sem contexto inicial validado | Contextify init (recomendado, proposta e aprovação explícita) |
| Mudança de dependências, scripts, módulos, paths, CI ou infraestrutura | Contextify check (recomendado) |
| Divergência técnica confirmada | Contextify update (recomendado após revisão e autorização); accept somente se apenas a evidência mudou e o texto ainda está correto |
| Mudança pontual de cor, copy ou componente sem impacto em referências técnicas | Contextify dispensável, salvo dúvida |

Contextify do kit 2.3 é a variante adaptada em português do Contextify 0.3.5 de Adam Boudjemaa, empacotada opcionalmente. O verificador Node usa o script Python upstream somente leitura; requer Git e Python 3.11+. Bash é necessário para os scripts shell do ciclo completo upstream. Consulte documentação de origem e revise os diffs. Não instale hooks ou configure CI automaticamente. Nenhuma verificação de contexto substitui o fechamento spec ↔ auditoria.
