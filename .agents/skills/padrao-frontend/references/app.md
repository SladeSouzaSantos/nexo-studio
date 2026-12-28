# App móvel

Mapear ação de voltar, áreas seguras, alcance de toque, teclado virtual, interrupção e retorno. Preservar apenas dados permitidos. Solicitar permissão no momento de uso com justificativa. Oferecer saída quando negada ou revogada. Evitar dependência exclusiva de gesto. Identificar dados locais, pendentes e confirmados. Explicitar política de sincronização, conflitos e duplicidade antes de prometer offline.

No Flutter, organizar por funcionalidade com widgets, estado e repositório conforme a arquitetura existente. Usar ThemeData, ColorScheme e ThemeExtension para papéis adicionais. Respeitar escala de fonte, contraste e preferência de animação. Verificar árvore Semantics, rótulos, ordem do foco, SafeArea e teclado. Usar arquivos ARB quando essa for a convenção. Em outras stacks, aplicar equivalentes nativos.

Para testes em Flutter, verificar androidTapTargetGuideline, iOSTapTargetGuideline, labeledTapTargetGuideline e textContrastGuideline conforme aplicável. Projetar para 48 dp no Android e 44 pt no iOS. Validar em TalkBack e VoiceOver nos sistemas suportados. Testar retomada após fechar, rotação e perda de rede. [Guia de testes](https://docs.flutter.dev/ui/accessibility/accessibility-testing)

Aceite típico — ao retornar do segundo plano durante uma gravação, o app informa o estado conhecido sem disparar uma segunda gravação.
