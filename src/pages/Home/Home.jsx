import { useState } from 'react'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'

const Home = () => {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero" style={{ margin: '2rem 0' }}>
          <img src={reactLogo} style={{ width: '120px', margin: '1rem' }} alt="React logo" />
          <img src={viteLogo} style={{ width: '100px', margin: '1rem' }} alt="Vite logo" />
        </div>
        <div>
          <h1>Nova Syndicate</h1>
          <p>Plateforme moderne et scalable</p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
          style={{
            padding: '10px 20px',
            fontSize: '18px',
            marginTop: '20px',
            cursor: 'pointer',
            border: '1px solid var(--border)',
            background: 'var(--accent-bg)',
            borderRadius: '8px'
          }}
        >
          Count is {count}
        </button>
      </section>
    </>
  )
}

export default Home
