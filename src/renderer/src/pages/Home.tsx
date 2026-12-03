import MascotToggle from '@renderer/components/MascotToggle'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Home(): React.JSX.Element {
  const navigate = useNavigate()

  // Enter Espace to launch a session
  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === ' ' || e.code === 'Space') navigate('/session')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [navigate])

  return (
    <div className="radial-bg page">
      <div className="home-center" style={{ flexDirection: 'column', display: 'flex' }}>
        <MascotToggle />
        <button className="btn btn--text home-start-btn" onClick={() => navigate('/session')}>
          Questions !
        </button>
      </div>
    </div>
  )
}

export default Home
