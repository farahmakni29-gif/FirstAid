
import { Link } from 'react-router-dom';
import {
  FaHeartPulse,
  FaLungs,
  FaBandage,
  FaFire
} from 'react-icons/fa6';

const formations = [
  {
    id: 1,
    title: 'Arrêt cardiaque et RCP',
    description: 'Reconnaître un arrêt cardiaque et découvrir les gestes de réanimation.',
    icon: <FaHeartPulse />,
    level: 'Débutant',
    duration: '20 min'
  },
  {
    id: 2,
    title: 'Étouffement',
    description: 'Reconnaître une obstruction des voies aériennes et agir rapidement.',
    icon: <FaLungs />,
    level: 'Débutant',
    duration: '15 min'
  },
  {
    id: 3,
    title: 'Hémorragies et blessures',
    description: 'Apprendre à reconnaître une hémorragie et protéger une victime.',
    icon: <FaBandage />,
    level: 'Débutant',
    duration: '15 min'
  },
  {
    id: 4,
    title: 'Brûlures',
    description: 'Découvrir les premiers gestes adaptés face à une brûlure.',
    icon: <FaFire />,
    level: 'Débutant',
    duration: '10 min'
  }
];

function Formations() {
  return (
    <section className="container py-5">

      <div className="text-center mb-5">
        <h1 className="register-title">Nos formations</h1>

        <p className="text-secondary">
          Apprenez les gestes essentiels qui peuvent sauver des vies.
        </p>
      </div>

      <div className="row g-4">

        {formations.map((formation) => (
          <div className="col-md-6 col-lg-3" key={formation.id}>

            <div className="card h-100 shadow-sm border-0 p-3">

              <div className="fs-1 mb-3 text-primary">
                {formation.icon}
              </div>

              <h5>{formation.title}</h5>

              <p className="text-secondary">
                {formation.description}
              </p>

              <div className="mt-auto">

                <div className="d-flex justify-content-between mb-3">
                  <small>{formation.level}</small>
                  <small>{formation.duration}</small>
                </div>

                <Link
                  to={`/formation/${formation.id}`}
                  className="btn btn-resq w-100"
                >
                  Découvrir
                </Link>

              </div>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Formations;

