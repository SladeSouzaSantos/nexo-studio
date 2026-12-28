# App · Registro de visita

Cenário fictício de vistoria em Flutter. A pessoa registra uma observação e pode anexar uma foto. Neste exemplo a foto é opcional, existe rascunho local permitido e o envio precisa de rede. Não há fila automática.

| ID | Evento | Mensagem e ação | Teste |
| --- | --- | --- | --- |
| V01 | Permissão de câmera negada | “Você pode continuar sem foto.” Continuar sem foto | Concluir sem pedir permissão em loop. |
| V02 | Sem rede antes de enviar | “Rascunho salvo neste dispositivo. Conecte-se para enviar.” Voltar ao rascunho | Verificar gravação local antes de mostrar o texto. |
| V03 | App suspenso após o envio | “Ainda não confirmamos o envio. Confira a visita antes de enviar de novo.” Ver visitas | Retomar sem disparar outra gravação. |
| V04 | Envio confirmado | “Visita registrada.” Ver visita | Abrir o registro correto com leitor de tela. |

Usar o tema e a navegação da plataforma. Testar o formulário com teclado virtual e escala máxima de texto. Confirmar retenção e limpeza de rascunhos por sessão antes da implementação. Omitir a promessa de armazenamento se o contrato mudar.
