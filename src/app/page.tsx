export default function App() {
  return (
    <main className="ph-main mx-auto text-foreground">
      <div className="ph-line" aria-hidden="true"></div>
      <p className="ph-kicker">Site · React / Next.js</p>
      <h1 className="ph-title">Meu Projeto</h1>
      <p className="ph-lead">
        Use esta abertura para contar a quem seu projeto atende e o que a pessoa
        pode fazer aqui.
      </p>
      <details>
        <summary>Como personalizar esta tela</summary>
        <ol>
          <li>Defina o público e a tarefa no briefing do produto.</li>
          <li>Substitua esta demonstração pelo primeiro fluxo.</li>
          <li>Teste o conteúdo com teclado, zoom e leitor de tela.</li>
        </ol>
      </details>
    </main>
  );
}
