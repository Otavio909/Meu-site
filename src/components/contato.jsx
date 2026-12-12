
function Contato() {

  const redes = [
    {
      id: 1,
      nome: 'GitHub',
      icone: '💻',
      cor: '#a8c5f0',
      link: 'https://github.com/Otavio909'
    },
    {
      id: 2,
      nome: 'Instagram',
      icone: '📸',
      cor: '#f4b8d0',
      link: 'https://www.instagram.com/otavio_o_pequeno/'
    },
    {
      id: 3,
      nome: 'Steam',
      icone: '🎮',
      cor: '#f8d66d',
      link: 'https://steamcommunity.com/profiles/76561198792770988/'
    },
    
    
  ]

  return (
    <section className="contato" id="contato">

      <h2 className="titulo-secao">
        Bora conversar? 
      </h2>

      <p className="contato-descricao">
        Se quiser trocar uma ideia, me conhecer
        melhor ou acompanhar meus projetos,
        você pode me encontrar por aqui!
      </p>

      <div className="redes">
        {redes.map((rede) => (
          <a
            key={rede.id}
            className="rede"
            style={{ backgroundColor: rede.cor }}
            href={rede.link || undefined}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{rede.icone}</span>
            <strong>{rede.nome}</strong>
          </a>
        ))}
      </div>

    </section>
  )
}

export default Contato
