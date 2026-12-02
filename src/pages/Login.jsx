
import { useState } from 'react';
import { Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    alert('Formulaire de connexion validé ! Le backend sera connecté ensuite.');
  }

  return (
    <section className="register-section">
      <div className="container py-5">
        <div className="register-card mx-auto">

          <div className="text-center mb-4">
            <h2 className="register-title">Bienvenue sur ResQ</h2>
            <p className="text-secondary">
              Connectez-vous pour poursuivre votre apprentissage.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Adresse e-mail</label>
              <input
                type="email"
                className="form-control"
                placeholder="exemple@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Mot de passe</label>
              <input
                type="password"
                className="form-control"
                placeholder="Votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-resq w-100">
              Se connecter
            </button>
          </form>

          <p className="text-center mt-4 mb-0">
            Vous n'avez pas encore de compte ?{' '}
            <Link to="/register" className="register-link">
              S'inscrire
            </Link>
          </p>

        </div>
      </div>
    </section>
  );
}

export default Login;
