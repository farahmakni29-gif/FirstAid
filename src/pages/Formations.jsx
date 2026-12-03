
import { Link } from 'react-router-dom';
import { formationsData } from '../data/formationsData';

function Formations() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Nos formations</h1>
        <p className="text-secondary">
          Apprenez les gestes essentiels de premiers secours.
        </p>
      </div>

      <div className="row g-4">
        {formationsData.map((formation) => (
          <div className="col-md-6 col-lg-3" key={formation.id}>
            <div className="card h-100 shadow-sm border-0">

              <img
                src={formation.image}
                alt={formation.title}
                className="card-img-top"
                style={{
                  height: '190px',
                  objectFit: 'cover'
                }}
              />

              <div className="card-body d-flex flex-column">

                <span className="badge bg-primary mb-2 align-self-start">
                  {formation.category}
                </span>

                <h5 className="card-title fw-bold">
                  {formation.title}
                </h5>

                <p className="card-text text-secondary">
                  {formation.introduction}
                </p>

                <div className="mt-auto">
                  <div className="d-flex justify-content-between mb-3">
                    <small>⏱ {formation.duration}</small>
                    <small>🎓 {formation.level}</small>
                  </div>

                  <Link
                    to={`/formation/${formation.id}`}
                    className="btn btn-primary w-100"
                  >
                    Découvrir la formation
                  </Link>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Formations;
