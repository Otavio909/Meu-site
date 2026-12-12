
function Rodape() {

  const ano = new Date().getFullYear()

  return (
    <footer className="rodape">

      <p>Feito com carinho e um pouco de código </p>

      <span>© {ano} Otávio</span>

      <a href="#inicio">
        Voltar ao topo ↑
      </a>

    </footer>
  )
}

export default Rodape
