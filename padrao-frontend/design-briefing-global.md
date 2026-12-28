# Briefing global de design

Versão 1.0.0 · Base para sites, sistemas e apps · Idioma inicial pt-BR

## Como decidir

O objetivo é permitir que a pessoa entenda a proposta, conclua a tarefa e se recupere de falhas. Preservar acessibilidade, honestidade da informação, segurança e capacidade de teste em todos os perfis. Cada produto escolhe público, linguagem, tipografia, composição, tema, densidade e movimento. Este documento fornece valores iniciais para projetos novos. Ao adotar em um produto existente, identificar sua fonte oficial e registrar diferenças antes de substituir valores.

Ordem de trabalho para decisões de produto e design

1. Ler o pedido, o contrato real e as restrições da plataforma. Registrar o que existe e o que ainda é hipótese.
2. Consultar o briefing do produto e a especificação do fluxo. Aplicar os fundamentos deste documento nas lacunas.
3. Usar referências visuais para explorar alternativas. Se duas decisões aprovadas divergirem, citar as fontes, o impacto e a decisão necessária. Avançar nas partes independentes.
4. Registrar exceções com justificativa, alternativa acessível, responsável e data de revisão. Reavaliar os fluxos afetados ao alterar a base.

## Hierarquia e composição

- Começar pela tarefa principal. Definir entrada, ação primária por contexto, caminho de volta, leitura em ordem lógica e consequência da ação. Verificar se a primeira tela comunica propósito e próximo passo.
- Site público pode usar direção editorial, imagens e narrativa. Sistema privilegia reconhecimento, comparação, densidade ajustável e ações frequentes. App privilegia alcance do toque, continuidade, retorno e interrupções.
- Esboçar em largura estreita e larga. Definir pontos de quebra quando o conteúdo precisar. Testar títulos longos, idioma alternativo, teclado virtual, zoom, dados ausentes e conexão lenta. Evitar alturas rígidas para texto.
- Escolher um detalhe visual distintivo que reforce o conteúdo. Garantir leitura sem depender de imagem, transparência ou movimento. Verificar licença, origem e uso permitido dos ativos.

## Fundamentos iniciais

A paleta neutra vem do briefing do Portfolio Platform. Os nomes abaixo identificam papéis de cor. A fonte dos valores executáveis na base web é `design/tokens.css`. Atualizar tabela, implementação e testes juntos em caso de mudança. Para mobile, transportar os papéis para o tema nativo.

| Papel | Claro | Escuro |
| --- | --- | --- |
| background | #F8FAFC | #0F172A |
| surface | #FFFFFF | #1E293B |
| foreground | #0F172A | #F8FAFC |
| muted | #475569 | #CBD5E1 |
| border | #CBD5E1 | #334155 |
| control-border | #64748B | #94A3B8 |
| primary | #334155 | #CBD5E1 |
| primary-hover | #1E293B | #E2E8F0 |
| primary-foreground | #FFFFFF | #0F172A |
| focus-ring | #334155 | #CBD5E1 |
| success | #166534 | #86EFAC |
| error | #B91C1C | #FCA5A5 |
| warning | #92400E | #FCD34D |
| info | #1D4ED8 | #93C5FD |

- Usar `border` como decoração e `control-border` quando o limite identifica um controle. Separar o contorno de foco do preenchimento da ação com espaço contrastante. Validar com as superfícies adjacentes reais.
- Feedback usa texto ou ícone com nome em superfície neutra. A severidade vem do estado explícito da aplicação. Uma marca pode alterar a ação e o foco dentro do seu escopo. Preservar estados compartilhados e testar os pares novamente, inclusive em portais e sobreposições.
- Web com tema claro por padrão e escuro em `html[data-theme="dark"]`. Respeitar preferência explícita. Tratar preferência do sistema no mesmo ponto de decisão. Prevenir divergência entre HTML inicial e hidratação. Suportar ambos os modos quando oferecidos.
- Geist e Geist Mono são sugestões com fallback local de sistema. Usar fonte do produto ou nativa quando adequado. Escala web em rem de 0,75 / 0,875 / 1 / 1,125 / 1,25 / 1,5 / 2 / 2,5. Reservar o menor tamanho para metadados secundários. Corpo 1rem com entrelinha 1,5. Títulos 1,2–1,3. Pesos 400, 500, 600 e 700.
- Espaço em múltiplos de 4, nas referências 4, 8, 12, 16, 24, 32, 48 e 64. Raios 4, 8, 12, 16 e cápsula. Sombras discretas em sobreposições. Valores de sombra, curva e raio de cápsula no CSS são propostas ajustáveis. Manter escala tipográfica dinâmica em apps.
- Ícones com traço e tamanho consistentes. Rótulo visível nas ações ambíguas. Ocultar ícones redundantes da árvore de acessibilidade. Preservar alternativa textual para gráficos, mídia e imagens informativas.

## Contrato de componente

Documentar finalidade, entradas e valores padrão, eventos, anatomia, variantes, restrições de composição, tradução, tokens, uso com teclado e toque, foco, estados e testes. Começar pelo controle nativo. Compor componentes comuns sem introduzir regras de um domínio no outro.

Considerar repouso, hover quando disponível, foco, pressionado, selecionado, indisponível e ocupado. Distinguir carregamento inicial, atualização, primeira utilização, filtro sem resultados, validação, dados parciais, erro, indisponibilidade de rede, sessão expirada, acesso negado, resultado incerto e sucesso confirmado. Selecionar apenas os aplicáveis. Para cada um, definir gatilho, conteúdo, ação segura, anúncio, destino do foco e saída.

## Linguagem e confiança

Copy comunica benefício verificável, público, evidência e ação concreta. UX Writing orienta a tarefa com termos estáveis, verbos diretos e recuperação sem culpa. Separar mensagens localizadas de condições de negócio. Respeitar idioma e pluralização. Não prometer preço, economia, prazo, capacidade, resultado ou persistência sem fonte. Evitar urgência artificial e escolhas manipulativas.

Ocultar um botão ajuda a orientar. O servidor precisa verificar autorização por operação e recurso. Proteger dados sensíveis em telas, URLs, logs, telemetria e capturas. Expor o mínimo em erros. Não mostrar sucesso sem confirmação de negócio. Ao perder a resposta de uma operação com efeito, verificar o resultado antes de repetir.

## Movimento e desempenho

Transições funcionais de 120–200 ms como ponto de partida. Reservar narrativa mais longa para onde melhorar a compreensão. Preservar rolagem, foco, seleção de texto e cancelamento. Com redução de movimento, mostrar o estado final e preservar avisos. Garantir conteúdo essencial se a animação falhar. Medir interação, estabilidade de layout e custo de recursos em dispositivo representativo.

## Critérios para entrega

Na web, adotar WCAG 2.2 AA como meta. Exigir navegação por teclado, ordem lógica, foco visível e não encoberto, nomes claros e alternativas a gestos. Verificar contraste de pelo menos 4,5:1 para texto comum, 3:1 para texto grande e 3:1 para informação visual essencial de controles e gráficos nos casos aplicáveis. Projetar alvos de 44 × 44 CSS px quando possível. Conferir o mínimo AA de 24 × 24 CSS px ou uma exceção aplicável, como espaçamento suficiente. Testar texto a 200% e refluxo em largura equivalente a 320 CSS px, considerando exceções para conteúdo bidimensional.

Em software nativo, usar WCAG2ICT como orientação, sem transpor unidades e regras de HTML literalmente. Testar tecnologia assistiva e convenções de cada plataforma. Incluir validações automáticas e revisão humana de cada jornada afetada. Documentar cobertura, evidência, pendências e riscos. Um teste de contraste não certifica a experiência.

Referências para revisão

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) e [WCAG2ICT](https://www.w3.org/TR/wcag2ict-22/)
- [Avaliação de acessibilidade](https://www.w3.org/WAI/test-evaluate/tools/) e [testes no Flutter](https://docs.flutter.dev/ui/accessibility/accessibility-testing)
- [Controle de acesso no servidor](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
