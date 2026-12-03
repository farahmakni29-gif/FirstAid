
import { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setSuccess('');

    // Vérifier la longueur du mot de passe
    if (password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }

    // Vérifier la correspondance des mots de passe
    if (password !== confirmPassword) {
      setError('Les deux mots de passe ne correspondent pas.');
      return;
    }

    setSuccess('Les informations sont valides ! Le formulaire est prêt pour la connexion au backend.');
  }

  return (
    <section className="register-section">
      <div className="container py-5">
        <div className="register-card mx-auto">

          <div className="text-center mb-4">
            <h2 className="register-title">Rejoignez ResQ</h2>
            <p className="text-secondary">
              Créez votre compte et apprenez les gestes qui sauvent.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">Nom</label>
                <input type="text" className="form-control"
                  placeholder="Votre nom" required />
              </div>

              <div className="col-md-6">
                <label className="form-label">Prénom</label>
                <input type="text" className="form-control"
                  placeholder="Votre prénom" required />
              </div>

              <div className="col-12">
                <label className="form-label">Âge</label>
                <input type="number" className="form-control"
                  placeholder="Votre âge" min="1" max="120" required />
              </div>

              <div className="col-12">
                <label className="form-label">
                  Avez-vous des connaissances médicales ?
                </label>
                <select className="form-select" required defaultValue="">
                  <option value="" disabled>Choisissez une réponse</option>
                  <option value="yes">Oui</option>
                  <option value="no">Non</option>
                </select>
              </div>

              <div className="col-12">
                <label className="form-label">
                  Avez-vous déjà suivi une formation aux premiers secours ?
                </label>
                <select className="form-select" required defaultValue="">
                  <option value="" disabled>Choisissez une réponse</option>
                  <option value="yes">Oui</option>
                  <option value="no">Non</option>
                </select>
              </div>

              <div className="col-12">
                <label className="form-label">Adresse e-mail</label>
                <input type="email" className="form-control"
                  placeholder="exemple@email.com" required />
              </div>

              <div className="col-md-6">
                <label className="form-label">Mot de passe</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Minimum 8 caractères"
                  minLength={8}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Confirmer le mot de passe
                </label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirmer"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              {error && (
                <div className="col-12">
                  <div className="alert alert-danger mb-0">
                    {error}
                  </div>
                </div>
              )}

              {success && (
                <div className="col-12">
                  <div className="alert alert-success mb-0">
                    {success}
                  </div>
                </div>
              )}

              <div className="col-12 mt-4">
                <button type="submit" className="btn btn-resq w-100">
                  Créer mon compte
                </button>
              </div>

            </div>
          </form>

          <p className="text-center mt-4 mb-0">
            Vous avez déjà un compte ?{' '}
            <Link to="/login" className="register-link">
              Se connecter
            </Link>
          </p>

        </div>
      </div>
    </section>
  );
}

export default Register;

