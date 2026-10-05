import { Link } from 'react-router-dom'

function NavBar(): React.JSX.Element {
  return (
    <nav>
      <Link to="/" className="btn btn--text" title="Question (Ctrl+1)">
        Question <span className="shortcut">Ctrl+1</span>
      </Link>
      <Link to="/courses" className="btn btn--text" title="Courses (Ctrl+2)">
        Courses <span className="shortcut">Ctrl+2</span>
      </Link>
      <Link to="/statistics" className="btn btn--text" title="Statistics (Ctrl+3)">
        Statistics <span className="shortcut">Ctrl+3</span>
      </Link>
      <Link to="/settings" className="btn btn--text" title="Settings (Ctrl+4)">
        Settings <span className="shortcut">Ctrl+4</span>
      </Link>
      <Link to="/new-question" className="btn btn--text" title="Nouvelle question (Ctrl+5)">
        Nouvelle question <span className="shortcut">Ctrl+5</span>
      </Link>
    </nav>
  )
}

export default NavBar
