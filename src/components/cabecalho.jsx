
function Cabecalho({ tema, alternarTema }) {
  return (
    <header className="cabecalho">

      <h2>meu cantinho :)</h2>

      <nav>
        <a href="#sobre">Sobre</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>

        <button
          className="botao-tema"
          onClick={alternarTema}
          aria-label={
            tema === 'claro'
              ? 'Ativar modo escuro'
              : 'Ativar modo claro'
          }
        >
          {tema === 'claro' ? '🌙' : '☀️'}
        </button>

      </nav>

    </header>
  )
}

export default Cabecalho
