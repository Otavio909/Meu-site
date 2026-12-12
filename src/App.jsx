
import { useState, useEffect } from 'react'

import './App.css'
import Decoracao from './components/decoracao'
import Cabecalho from './components/cabecalho'
import Inicio from './components/inicio'
import Sobre from './components/sobre'
import Projetos from './components/projetos'
import Contato from './components/contato'
import Rodape from './components/rodape'

function App() {

  const [tema, setTema] = useState(() => {
    return localStorage.getItem('tema') || 'claro'
  })

  useEffect(() => {

    document.documentElement.setAttribute(
      'data-tema', tema
    )

    localStorage.setItem('tema', tema)

  }, [tema])

  function alternarTema() {
    setTema(temaAtual =>
      temaAtual === 'claro' ? 'escuro' : 'claro'
    )
  }

  return (
    <div className="pagina">
        
      <Decoracao />
      
      <Cabecalho
        tema={tema}
        alternarTema={alternarTema}
      />

      <main>
        <Inicio />
        <Sobre />
        <Projetos />
        <Contato />
      </main>

      <Rodape />

    </div>
  )
}


export default App

