# Sistema web

Modelar tarefas e papéis. Separar shell, navegação e componentes compartilhados das regras de cada módulo. Verificar autorização no servidor e evitar exibir registros de outra sessão durante transições. Preservar filtros não sensíveis e posição ao voltar quando for seguro. Delimitar seleção por página ou conjunto total. Em tabelas usar cabeçalhos, nome, indicação de ordenação e acesso às ações em largura estreita.

Tratar concorrência de busca, resposta atrasada, página vazia após remoção, alterações não salvas e conflito de versão. Confirmar consequências irreversíveis. Distinguir solicitação aceita de efeito concluído. Evitar repetição automática de gravações. Oferecer revisão apenas se existir. Testar sessão expirada, troca de perfil e rede instável.

Para Next.js, inspecionar o roteador e as convenções antes de definir fronteiras. No App Router, isolar interação no menor componente cliente adequado. Manter segredos no servidor. Verificar serialização, cache por usuário e hidratação. Em chat, separar geração, interrupção, resposta parcial e ausência de evidência. Evitar anunciar cada token.

Aceite típico — a busca mais recente vence e a sessão sem acesso não recebe dados privados.
