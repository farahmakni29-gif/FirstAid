
import { Link } from 'react-router-dom';
import { FaBookMedical, FaClipboardCheck, FaHeartPulse, FaUserShield } from 'react-icons/fa6';

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-7 py-5">
              <span className="hero-label">
                APPRENDRE • AGIR • SAUVER
              </span>

              <h1 className="hero-title mt-4">
                Chaque seconde compte.
                <br />
                Chaque geste peut
                <span> sauver une vie.</span>
              </h1>

              <p className="hero-description mt-4">
                Apprenez les gestes de premiers secours grâce
                à des formations interactives et des mises
                en situation pratiques.
              </p>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to="/register" className="btn btn-resq btn-lg">
                  Commencer maintenant →
                </Link>

                <a href="#formations" className="btn btn-outline-light btn-lg">
                  Découvrir
                </a>
              </div>
            </div>

            <div className="col-lg-5 text-center py-5">
              <div className="hero-symbol">
                <FaHeartPulse />
                <span>RESQ</span>
                <small>Les gestes qui sauvent</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section py-5" id="formations">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">APPRENDRE À SAUVER</span>
            <h2 className="section-title mt-2">
              Préparez-vous à réagir
            </h2>
            <p className="text-secondary">
              Des outils simples pour apprendre les bons réflexes.
            </p>
          </div>

          <div className="row g-4">
            <Feature
              icon={<FaBookMedical />}
              title="Formations"
              description="Des cours courts, illustrés et faciles à comprendre."
            />

            <Feature
              icon={<FaClipboardCheck />}
              title="Quiz interactifs"
              description="Testez vos connaissances et progressez."
            />

            <Feature
              icon={<FaHeartPulse />}
              title="Scénarios pratiques"
              description="Entraînez-vous à réagir face à différentes urgences."
            />

            <Feature
              icon={<FaUserShield />}
              title="Votre progression"
              description="Suivez vos formations et vos résultats."
            />
          </div>
        </div>
      </section>

      <section className="emergency-section py-4" id="urgences">
        <div className="container text-center">
          <h3>En situation d'urgence, chaque seconde compte.</h3>
          <p className="mb-0">
            ResQ est un outil pédagogique et ne remplace pas
            les services de secours.
          </p>
        </div>
      </section>
    </>
  );
}

function Feature({ icon, title, description }) {
  return (
    <div className="col-md-6 col-lg-3">
      <div className="feature-card h-100">
        <div className="feature-icon">{icon}</div>
        <h5>{title}</h5>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default Home;
