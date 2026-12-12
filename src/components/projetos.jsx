
import { useState } from 'react'
import Projeto from './projeto'

function Projetos() {

  const [filtro, setFiltro] = useState('Todos')

  const categorias = ['Todos', 'PHP', 'React', 'Outros']

  const projetos = [
    
    {
        id: 1,
        nome: ' Catalogo Literatura Russa',
        descricao: 'catalogo de livros russos, com informações sobre autores, obras e gêneros literários feito para estudo de programação.', 
        icone: '📚',
        tecnologias: ['HTML', 'tailwind', 'JavaScript'],
        categoria: 'Outros',
        cor: '#a8c5f0',
        link: 'https://github.com/Otavio909/Literatura-Russa'
    },
    {
      id: 2,
      nome: 'Sistema de Restaurante',
      descricao: 'Sistema de gerenciamento de pedidos, mesas, estoque e pagamentos.',
      icone: '🍔',
      tecnologias: ['PHP', 'MySQL', 'JavaScript'],
      categoria: 'PHP',
      cor: '#f8d66d',
      link: 'https://github.com/Otavio909/Crud-em-PHP-com-mysql'
    },
    {
      id: 3,
      nome: 'Meu Site Pessoal',
      descricao: 'Um espaço para compartilhar meus interesses, experiências e projetos.',
      icone: '✏️',
      tecnologias: ['React', 'JavaScript', 'CSS'],
      categoria: 'React',
      cor: '#b9d8a8',
      link: ''
    },
    {
        id: 4,
        nome: 'Gerenciador de Tarefas',
        icone: '📝',
        descricao: 'Um site simples para organizar e acompanhar suas tarefas diárias, também feito para estudar programação.',
        tecnologias: ['React', 'JavaScript', 'tailwind'],
        link: 'https://github.com/Otavio909/EstudandoReact',
        categoria: 'React',
        cor: '#f4b8d0'
    }
  ]

  const projetosFiltrados = projetos.filter(
    (projeto) => filtro === 'Todos' || projeto.categoria === filtro
  )

  return (
    <section className="projetos" id="projetos">

      <h2 className="titulo-secao">
        Meus projetos!
      </h2>

      <p className="projetos-descricao">
        Algumas coisas que já criei pelo caminho.
      </p>

      <div className="filtros">

        {categorias.map((categoria) => (
          <button
            key={categoria}
            className={`filtro ${filtro === categoria ? 'ativo' : ''}`}
            onClick={() => setFiltro(categoria)}
            aria-pressed={filtro === categoria}
          >
            {categoria}
          </button>
        ))}

      </div>

      <div className="lista-projetos">

        {projetosFiltrados.map((projeto) => (
          <Projeto
            key={projeto.id}
            nome={projeto.nome}
            descricao={projeto.descricao}
            icone={projeto.icone}
            tecnologias={projeto.tecnologias}
            cor={projeto.cor}
            link={projeto.link}
          />
        ))}

      </div>

    </section>
  )
}

export default Projetos
