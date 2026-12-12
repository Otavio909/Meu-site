
function Hobby({ icone, nome, cor }) {
  return (
    <div
      className="hobby"
      style={{ backgroundColor: cor }}
    >
      <span>{icone}</span>
      <h3>{nome}</h3>
    </div>
  )
}

export default Hobby
