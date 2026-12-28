# Briefing do produto

- Nome — meu-projeto (Nexo Studio).

- Responsável por decisões — Pedro Henrique Santos,
  proprietário do projeto e responsável pela aprovação
  das decisões de produto, design e escopo.

- Perfil inicial — site.

- Pessoa e contexto de uso — Empreendedores, pequenos
  empresários e profissionais autônomos interessados em
  criar ou modernizar sua presença digital. Utilizam
  computadores, tablets e smartphones, possuem diferentes
  níveis de conhecimento tecnológico e podem apresentar
  limitações visuais ou motoras.

- Tarefa principal — Conhecer os serviços da agência,
  identificar a solução adequada e montar um pedido de
  orçamento, gerando um resumo que possa ser copiado.

- Principal dúvida antes de agir — Entender quais serviços
  são oferecidos, como funciona o desenvolvimento e se
  a solução é adequada às necessidades do cliente.

- Objetivo de negócio e indicador — Incentivar potenciais
  clientes a iniciarem um pedido de orçamento.
  Utilizar a conclusão da jornada e a cópia bem-sucedida
  do resumo como indicadores experimentais.
  Meta inicial: pelo menos 80% de conclusão em um futuro
  teste de usabilidade.
  Não implementar rastreamento externo nesta entrega.

- Escopo da primeira entrega e exclusões —
  - Página inicial institucional.
  - Navegação responsiva.
  - Apresentação dos serviços.
  - Apresentação da metodologia de trabalho.
  - Portfólio demonstrativo, identificado como fictício.
  - Perguntas frequentes (FAQ).
  - Formulário para montagem de pedido de orçamento.
  - Validação de campos e mensagens acessíveis.
  - Geração e cópia do resumo do pedido.
  - Temas claro e escuro.
  - Metadados para SEO.
  - Feedback de sucesso e erro.

  Jornada completa:
  conhecer a agência → explorar os serviços →
  selecionar uma solução → preencher o formulário →
  revisar e copiar o resumo.

  Exclusões:
  autenticação, pagamentos, CMS, banco de dados,
  envio real de e-mails, CRM e painel administrativo.

- Stack selecionada — React + Next.js + TypeScript +
  Tailwind CSS 4.

- Versões instaladas e comandos verificados — Registrar
  as versões efetivamente instaladas e os resultados
  dos comandos de desenvolvimento, build, lint e QA.
  Não assumir que os comandos foram executados.

- Dados e integração — Utilizar dados estáticos e
  tipados para serviços, projetos demonstrativos e FAQ.
  O formulário deverá manter os dados temporariamente
  no cliente, gerar um resumo e permitir sua cópia.
  Não realizar chamadas a APIs inexistentes nem
  simular o envio bem-sucedido de uma solicitação.

- Conteúdo e privacidade — Utilizar informações fictícias.
  Solicitar apenas o tipo de serviço, objetivo do projeto,
  descrição e prazo desejado.
  Não coletar documentos, dados sensíveis ou informações
  pessoais desnecessárias.
  Não manter os dados após o encerramento da sessão
  ou recarregamento da página.
  Não utilizar cookies de rastreamento nesta entrega.

- Provas disponíveis — O projeto é experimental.
  Não existem depoimentos, clientes reais, certificações,
  resultados comerciais ou métricas comprovadas da agência.
  Toda demonstração deverá ser identificada como fictícia.
  Imagens e demais recursos deverão possuir autorização
  de uso ou licença compatível.

- Tom, termos preferidos e idiomas — Português do
  Brasil (pt-BR), com comunicação profissional, moderna,
  objetiva, acolhedora e acessível.

  Termos preferidos:
  - Conheça nossas soluções.
  - Encontre a solução para seu projeto.
  - Monte seu pedido de orçamento.
  - Copie o resumo do seu projeto.

  Evitar jargões desnecessários, promessas não comprovadas,
  falsa urgência, superlativos e mensagens manipulativas.

- Direção visual —
  - Linear: utilizar como referência conceitual para
    hierarquia visual, tipografia, espaçamento e
    organização de conteúdo.
  - GOV.UK Design System: utilizar como referência
    para acessibilidade, clareza dos formulários,
    mensagens de erro e previsibilidade das interações.

  Construir uma identidade original, sem reproduzir
  integralmente as interfaces das referências.

- Alterações à base —
  - Marca: Nexo Studio.
  - Identidade: contemporânea, tecnológica e profissional.
  - Paleta: tons neutros com destaque em azul-violeta.
  - Tipografia: Geist ou alternativa equivalente.
  - Densidade: confortável, priorizando legibilidade.
  - Temas: claro e escuro.
  - Movimento: microinterações e transições moderadas.
  - Respeitar a preferência prefers-reduced-motion.
  - Componentes baseados em tokens reutilizáveis.
  - Layout mobile-first.
  - Manter consistência entre todas as seções.

- Metas de desempenho e ambiente de medição —
  Executar medições com Lighthouse no build de produção,
  utilizando condições móveis controladas e registradas.
  Considerar a mediana de três execuções.

  Metas:
  - Performance Lighthouse: >= 90.
  - Acessibilidade Lighthouse: >= 95.
  - SEO Lighthouse: >= 95.
  - Best Practices Lighthouse: >= 90.
  - LCP: <= 2,5 segundos.
  - CLS: <= 0,1.
  - TBT: <= 200 milissegundos.
  - INP: <= 200 milissegundos, quando houver dados
    reais de campo disponíveis.

  Buscar conformidade com WCAG 2.2 nível AA.
  Pontuações automatizadas não substituem auditorias
  de acessibilidade.

- Testes críticos —
  - Navegação em desktop, tablet e smartphone.
  - Layout em largura de 320 pixels CSS.
  - Ampliação do conteúdo em 200%.
  - Navegação exclusivamente por teclado.
  - Ordem, visibilidade e gerenciamento do foco.
  - Compatibilidade com leitores de tela.
  - Contraste nos temas claro e escuro.
  - Preferência por movimento reduzido.
  - Abertura e fechamento do menu responsivo.
  - Interação com perguntas frequentes.
  - Validação de campos obrigatórios.
  - Anúncio acessível de erros e sucesso.
  - Geração correta do resumo do pedido.
  - Cópia do resumo e tratamento de falhas da área
    de transferência.
  - Ausência de erros inesperados no console.
  - SEO, carregamento e estabilidade visual.

  Registrar evidências, resultados, limitações e
  pendências. Diferenciar verificações automatizadas
  de testes realizados com leitores de tela reais.

- Decisões em aberto —
  - Aprovação final da identidade visual.
  - Seleção dos recursos de imagem.
  - Definição da quantidade de serviços e projetos
    demonstrativos.
  - Escolha de bibliotecas adicionais, somente quando
    tecnicamente justificadas.
  - Estratégia futura de integração com serviços reais.

  Responsável: Pedro Henrique Santos.
  Prazo: durante o refinamento e antes da implementação
  das funcionalidades afetadas.
