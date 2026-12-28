import { offeredServices } from './nexo-service-options';

export const hero = {
  eyebrow: 'Nexo Studio · Projeto demonstrativo de design e desenvolvimento web',
  title: 'Sites e sistemas web para apresentar seu negócio e organizar sua operação.',
  description: 'Projetamos sites institucionais, landing pages, sistemas web e interfaces de UI/UX Design com foco em leitura confortável, acesso por qualquer dispositivo e manutenção simples. Este site é uma demonstração experimental da Nexo Studio: explore a proposta e monte o resumo do seu pedido de orçamento em poucos passos.',
  action: 'Conheça nossas soluções',
  note: 'Demonstração experimental sem cadastro nem envio automático: você organiza o escopo nesta página e copia o resumo pronto para compartilhar onde preferir.',
};

export const services = {
  label: 'Soluções',
  title: 'Encontre a solução para seu projeto',
  description: 'Cada frente resolve uma necessidade específica — da primeira presença profissional na web à criação de fluxos internos mais organizados. Selecione uma opção para preencher automaticamente o tipo de serviço no formulário de orçamento.',
  items: [
    {
      title: offeredServices.institutional,
      description: 'Apresente sua marca, seus serviços e a forma como você trabalha com uma estrutura clara, rápida e fácil de navegar.',
      audience: 'Empresas, escritórios e profissionais autônomos que precisam de uma base confiável para apresentar sua oferta em computadores, tablets e celulares.',
      delivery: 'Arquitetura de informações objetiva, páginas responsivas, metadados estruturados para buscadores e navegação acessível por teclado e leitor de tela.',
    },
    {
      title: offeredServices.landing,
      description: 'Concentre a atenção em uma oferta, serviço ou lançamento específico com leitura direta e próximo passo bem definido.',
      audience: 'Campanhas, validação de novos serviços ou apresentação focada de uma proposta única sem distrações desnecessárias.',
      delivery: 'Hierarquia visual orientada à decisão, seções objetivas para responder dúvidas frequentes, carregamento enxuto e foco na ação principal.',
    },
    {
      title: offeredServices.systems,
      description: 'Organize rotinas, cadastros, consultas e fluxos de trabalho em interfaces web previsíveis e fáceis de operar no dia a dia.',
      audience: 'Negócios que precisam sair de planilhas dispersas ou modernizar painéis e ferramentas internas acessadas pelo navegador.',
      delivery: 'Mapeamento de fluxos e estados de erro, telas desenhadas para reduzir retrabalho, componentes reutilizáveis e validações claras.',
    },
    {
      title: offeredServices.design,
      description: 'Estruture jornadas, wireframes e sistemas visuais antes do código para reduzir retrabalho e deixar a experiência mais intuitiva.',
      audience: 'Projetos em início de definição ou produtos já existentes que precisam melhorar usabilidade, consistência visual e acessibilidade.',
      delivery: 'Refinamento de fluxos, organização de hierarquia, definição de componentes reutilizáveis e revisão de clareza das interfaces.',
    },
  ],
};

export const values = {
  label: 'Diferenciais',
  title: 'Como cuidamos de cada entrega',
  description: 'Em vez de promessas genéricas, nossa proposta se apoia em critérios práticos de clareza, acessibilidade e organização técnica.',
  items: [
    {
      title: 'Comunicação direta e escopo visível',
      description: 'Organizamos objetivos, telas e limites do projeto antes da implementação para que cada decisão fique compreensível para quem contrata.',
    },
    {
      title: 'Acessibilidade considerada desde o início',
      description: 'Estruturamos contraste nos temas claro e escuro, navegação por teclado, rótulos claros e compatibilidade com leitores de tela como parte da interface — não como ajuste posterior.',
    },
    {
      title: 'Leitura confortável em qualquer tela',
      description: 'Desenhamos primeiro para telas estreitas e ajustamos a hierarquia para tablets e desktops, preservando legibilidade mesmo com texto ampliado.',
    },
    {
      title: 'Base técnica limpa e sustentável',
      description: 'Priorizamos semântica da web, componentes reutilizáveis e carregamento enxuto para facilitar evoluções futuras sem depender de soluções improvisadas.',
    },
  ],
};

export const methodology = {
  label: 'Metodologia',
  title: 'Como funciona o desenvolvimento',
  description: 'Um processo em quatro etapas para reduzir incertezas, alinhar expectativas e dar visibilidade sobre o que entra em cada fase.',
  steps: [
    {
      number: '01',
      title: 'Entendimento e recorte',
      description: 'Mapeamos o público, o objetivo central, o que faz parte da primeira entrega e o que fica para depois, evitando escopos confusos.',
    },
    {
      number: '02',
      title: 'Fluxos, conteúdo e estrutura visual',
      description: 'Definimos os caminhos de navegação, a organização das informações e o visual da interface com foco em leitura rápida e previsibilidade.',
    },
    {
      number: '03',
      title: 'Desenvolvimento responsivo e acessível',
      description: 'Construímos as páginas e componentes com código semântico, atenção ao desempenho, tratamento de erros e adaptação a diferentes dispositivos.',
    },
    {
      number: '04',
      title: 'Revisão prática e entrega',
      description: 'Conferimos navegação por teclado, contraste, comportamento em telas pequenas e clareza dos textos antes de concluir a entrega.',
    },
  ],
};

export const portfolio = {
  label: 'Portfólio demonstrativo',
  title: 'Exemplos de projetos demonstrativos',
  badge: 'Projeto fictício',
  items: [
    {
      asset: 'aurora',
      title: 'Clínica Aurora Saúde',
      category: 'Site institucional',
      description: 'Conceito de site institucional voltado a pacientes em busca de especialidades, preparo para consultas e informações de localização com leitura simples no celular.',
      focus: 'Hierarquia clara de especialidades, alto contraste para leitura confortável, navegação direta e seção de dúvidas frequentes fácil de percorrer pelo teclado.',
      alt: 'Mockup fictício da Clínica Aurora Saúde com especialidades e preparo para consultas em desktop e celular.',
    },
    {
      asset: 'brasa',
      title: 'Oficina Brasa & Grão',
      category: 'Landing page',
      description: 'Conceito de página focada na apresentação de uma assinatura mensal de cafés artesanais, destacando etapas de escolha, tipos de moagem e perguntas frequentes sem excesso visual.',
      focus: 'Narrativa enxuta em uma página, comparação simples entre modalidades de assinatura e chamada principal clara sem gatilhos de falsa urgência.',
      alt: 'Mockup fictício da Oficina Brasa & Grão com apresentação da assinatura e opções de moagem de café.',
    },
    {
      asset: 'vereda',
      title: 'Painel Vereda Operações',
      category: 'Sistemas web · UI/UX Design',
      description: 'Conceito de interface web para acompanhamento de pedidos internos e manutenção de equipamentos em uma pequena distribuidora, substituindo controles manuais dispersos.',
      focus: 'Filtros previsíveis, estados claros para lista vazia ou erro de preenchimento, formulários organizados em blocos curtos e suporte a temas claro e escuro.',
      alt: 'Mockup fictício do Painel Vereda Operações com filtros e lista de pedidos e manutenções.',
    },
  ],
} as const;

export const faq = {
  title: 'Perguntas frequentes',
  description: 'Respostas diretas sobre como funciona este site, a montagem do pedido de orçamento e a organização de um projeto digital.',
  items: [
    {
      title: 'O formulário envia meu pedido de orçamento automaticamente?',
      description: 'Não. Esta página funciona como um montador local de pedido de orçamento: você preenche os campos, revisa o texto organizado e copia o resumo para enviar pelo canal que preferir. Nenhum dado é enviado para servidores externos.',
    },
    {
      title: 'Posso montar um pedido mesmo sem saber exatamente qual serviço escolher?',
      description: 'Sim. No campo Tipo de serviço existe a opção "Ainda não sei / Preciso definir". Basta descrever seu objetivo e o contexto do projeto para gerar um resumo organizado que ajude a esclarecer o escopo depois.',
    },
    {
      title: 'O que acontece com as informações que eu preencher no formulário?',
      description: 'Os dados do formulário ficam apenas na memória da página atual e são descartados se você recarregar ou fechar o navegador. Apenas a preferência de tema claro ou escuro pode ser salva no armazenamento local do navegador. Se você copiar o resumo, o texto pode permanecer na área de transferência ou no histórico do seu dispositivo. Por segurança, não insira dados pessoais ou sensíveis nos campos livres.',
    },
    {
      title: 'Os projetos exibidos no portfólio são de clientes reais?',
      description: 'Não. A Nexo Studio é um projeto demonstrativo e todos os três exemplos do portfólio são fictícios, criados apenas para ilustrar nossa abordagem em organização de conteúdo, interface e acessibilidade.',
    },
    {
      title: 'O que preciso informar para gerar um bom resumo do projeto?',
      description: 'Bastam quatro informações: o tipo de serviço desejado (ou a opção de ainda definir), o objetivo principal em uma frase, uma descrição curta do contexto e a expectativa de prazo. Evite incluir documentos, contatos privados ou dados sensíveis.',
    },
    {
      title: 'O prazo escolhido no formulário define a data final de entrega?',
      description: 'Não. A faixa de prazo serve apenas para registrar sua expectativa inicial no resumo do pedido. Prazos reais de desenvolvimento dependem do escopo detalhado, da complexidade das telas e das integrações envolvidas em cada projeto.',
    },
  ],
};
