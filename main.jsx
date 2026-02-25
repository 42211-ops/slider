import { useState } from 'react'
import './App.css'
import Xbox1 from './assets/xbox-series-x.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header></header>
        <section className="produtos">

          {/* Produto 1 */}
          <div className="card">
            <img src={Xbox1} alt="" className="img-card" />
            <h2 className="titulo-card">Xbox Series X</h2>
            <p className="desc">Console Microsoft Xbox Series X</p>
            <p className="preco">R$ 5.999,99</p>
            <div className="avaliacao"> ★ ★ ★ ★ ☆</div>
          </div>

        </section>
        <section className="destaque"></section>
        <footer></footer>
      </main>
    </>
  )
}

export default App
