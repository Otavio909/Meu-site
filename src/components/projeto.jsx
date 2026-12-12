
function Projeto({ nome, descricao, icone, tecnologias, cor, link }) {
  return (
    <article
      className="projeto"
      style={{ backgroundColor: cor }}
    >

      <span className="projeto-icone">
        {icone}
      </span>

      <h3>{nome}</h3>

      <p>{descricao}</p>

      <div className="tecnologias">
        {tecnologias.map((tecnologia) => (
          <span key={tecnologia}>
            {tecnologia}
          </span>
        ))}
      </div>

      {link ? (
        <a
          className="projeto-link"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver projeto ↗
        </a>
      ) : (
        <span className="projeto-indisponivel">
          Link em breve
        </span>
      )}

    </article>
  )
}

export default Projeto
