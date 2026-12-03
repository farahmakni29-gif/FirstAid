
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg resq-navbar">
      <div className="container">

        <Link className="navbar-brand resq-logo" to="/">
          ResQ<span>.</span>
        </Link>

        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#resqMenu"
          aria-controls="resqMenu"
          aria-expanded="false"
          aria-label="Ouvrir le menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="resqMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Accueil
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/formations">
                Formations
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#urgences">
                Urgences
              </a>
            </li>

            <li className="nav-item">
              <Link className="btn btn-resq" to="/login">
                Connexion
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

