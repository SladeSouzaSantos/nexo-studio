## Front-end

Para uma alteração de interface, leia `padrao-frontend/design-briefing-global.md`, `padrao-frontend/briefing-produto.md` e apenas a spec, o perfil e o prompt de sistema relevantes. O perfil inicial é site. Se disponível, use a skill `padrao-frontend` para a etapa. Preserve as decisões locais aprovadas.

Antes de implementar, identifique tarefa, contrato real, estados, foco e teste de aceite. Use componentes e tokens existentes. Evite segredos, endpoints imaginários e sucesso sem confirmação. Verifique com `padrao-frontend/qa/revisao.md` e os comandos reais do projeto. Relate evidências, limitações e testes pendentes. Não faça commit ou publicação sem pedido.

Antes de retomar uma jornada, leia sua spec e a auditoria mais recente. Feche alterações autorizadas nos dois documentos, com critérios estáveis, revisão testada, evidências e pendências, conforme o protocolo de `padrao-frontend/qa/revisao.md`. Não altere critérios sem autorização nem declare cobertura não realizada. Em modo revisão, apenas proponha mudanças. Combine a responsabilidade pelos arquivos em trabalho paralelo e releia alterações concorrentes antes de gravar.

MCPs, Contextify e equivalentes são opcionais. Consulte `padrao-frontend/contexto/ferramentas.md` quando necessário. Não instale ou configure ferramentas automaticamente. Evidência de leitor virtual não substitui fala de leitor real.

## Comunicação e recomendações

Interaja em português do Brasil: perguntas, alternativas, títulos, confirmações, recomendações, avisos, progresso e relatórios. Mantenha sintaxe original de comandos, logs e identificadores; explique-os em pt-BR. Só pergunte se a resposta não puder ser obtida das fontes locais. Quando houver escolha com justificativa técnica, coloque a opção **(recomendado)** primeiro e explique o motivo em uma frase. Não presuma consentimento nem marque preferência pessoal como recomendação técnica.

Consulte padrao-frontend/contexto/ferramentas.md quando houver dúvida sobre a ferramenta recomendada. No fechamento autorizado, se Contextify estiver incluído e houver mudança técnica relevante, use o verificador de contexto local quando disponível. Em dúvida, recomende checar; não declare contexto validado se o check foi dispensado ou não executado. Init, update, accept e hooks exigem aprovação explícita. Preserve critérios e resultados de spec e auditoria.

## Projeto

React + Next.js + TypeScript + Tailwind CSS 4. Consulte README.md e phasscode.json. O catálogo em padrao-frontend/design é uma referência de trabalho. A aplicação deve usar os arquivos de tema do código-fonte.

## Skill e fontes do projeto

A skill padrao-frontend 2.3 está em .agents/skills/padrao-frontend/SKILL.md. Use-a para a etapa solicitada, se o agente suportar skills. Priorize as instruções, briefings, prompts, specs, auditorias e decisões aprovadas deste repositório. Use as referências da skill apenas como complemento ou quando faltar o equivalente local. Se houver divergência não autorizada, registre a pendência; não sobrescreva as decisões do produto.

Contextify 0.3.5 está incluído localmente. Recomende init após preparação do repositório e check diante de mudança técnica relevante. Use node padrao-frontend/qa/verificar-contexto.mjs conforme roteiro; init, update, accept e hooks exigem aprovação explícita. Mantenha toda interação com a pessoa em pt-BR, mesmo ao usar ferramentas externas.
