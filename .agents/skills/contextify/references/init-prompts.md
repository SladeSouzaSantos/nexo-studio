# Perguntas de inicialização — adaptação Phasscode em pt-BR

Adaptado para interação em português da referência de perguntas do Contextify 0.3.5 (MIT, Adam Boudjemaa). Referência de origem: https://github.com/Aboudjem/contextify/blob/5e093decba1bbb1b1cf692efd7ac4fdb9b1a1411/skills/contextify/references/init-prompts.md.

No init, use até três perguntas, apenas quando a resposta não estiver no repositório. Não pergunte a stack comprovada. Em check apenas reporte; em update ou accept solicite confirmação explícita antes da escrita.

| Quando | Pergunta em pt-BR | Orientação |
| --- | --- | --- |
| Destinos de instruções auxiliares incertos | Quais agentes precisam de arquivos auxiliares além de AGENTS.md? | Recomende manter só AGENTS.md se os agentes selecionados já o leem; acrescente ponteiros só quando necessários e confirmados. Não invente um alvo Antigravity. |
| Comando de teste único ou aprovação não demonstrados | Existe um comando de teste específico ou alguma ação que necessita de autorização e não está documentada no projeto? | Recomende deixar a informação técnica sem confirmação até obter evidência. Não invente comandos. |
| Diff de arquivos ou metadados proposto | Você autoriza aplicar exatamente as alterações exibidas? | Ofereça revisar antes de aplicar (recomendado) ou autorizar a aplicação do diff exibido. Não trate silêncio como autorização. |

Use português nas perguntas, títulos, alternativas, descrições, avisos e recomendações. Coloque a opção tecnicamente recomendada primeiro, com o sufixo **(recomendado)** e motivo curto; se for preferência pessoal sem critério, não marque recomendação arbitrária. Preservar logs e nomes de comandos; explicar em português. Em modo não interativo, entregar proposta sem modificar arquivos. Inclusão da skill não autoriza execução, escrita ou instalação de hook automaticamente.
