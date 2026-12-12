
import avatar from '../assets/avatar.webp'

function Inicio() {
  return (
    <section className="inicio" id="inicio">

      <div className="inicio-texto">
       

        <h1>Prazer, sou o <span>Otávio!</span></h1>

        <p>
          Bem-vindo ao meu cantinho na internet.
          Aqui você vai conhecer um pouco sobre mim
          e as coisas que gosto de fazer.
        </p>

        <a className="botao" href="#sobre">
          Me conheça ↓
        </a>
      </div>

      <div className="inicio-imagem">
        <span className="estrela estrela-1">✦</span>

        <img src={avatar} alt="Meu avatar" />

        <span className="estrela estrela-2">✧</span>
        <span className="estrela estrela-3">✦</span>
      </div>

    </section>
  )
}

export default Inicio
