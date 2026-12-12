
import Hobby from './hobby'

function Sobre() {

  const hobbies = [
    {
      id: 1,
      icone: '🎮',
      nome: 'Jogos',
      cor: '#a8c5f0'
    },
    {
      id: 2,
      icone: '💻',
      nome: 'Programação',
      cor: '#b9d8a8'
    },
    {
      id: 3,
      icone: '🎧',
      nome: 'Música',
      cor: '#f8d66d'
    },
    {
      id: 4,
      icone: '🦸',
      nome: 'quadrinhos',
      cor: '#f4b8d0'
    },
    {
        id: 5,
        icone: '🏋️',
        nome: 'Academia',
        cor: '#f87e7e'
    }
  ]

  return (
    <section className="sobre" id="sobre">

      <h2 className="titulo-secao">
        Um pouco sobre mim!
      </h2>

      <div className="sobre-texto">
        <p>
          Opa! Meu nome é Otávio. Gosto de videogames, academia e sou gosto muito de assuntos variados, como programação, musica e  quadrinhos.
        </p>

        <p>
          Criei este site para compartilhar um
          pouco sobre quem eu sou, meus interesses.
        </p>
      </div>

      <h3 className="subtitulo">
        Coisas que eu gosto 
      </h3>

      <div className="hobbies">
        {hobbies.map((hobby) => (
          <Hobby
            key={hobby.id}
            icone={hobby.icone}
            nome={hobby.nome}
            cor={hobby.cor}
          />
        ))}
      </div>

    </section>
  )
}

export default Sobre
