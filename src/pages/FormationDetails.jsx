
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { formationsData } from '../data/formationsData';

function FormationDetails() {
  const { id } = useParams();

  const formation = formationsData.find(
    (item) => item.id === Number(id)
  );

  const [activeLesson, setActiveLesson] = useState(0);

  if (!formation) {
    return (
      <div className="container py-5 text-center">
        <h2>Formation introuvable</h2>

        <Link to="/formations" className="btn btn-resq mt-3">
          Retour aux formations
        </Link>
      </div>
    );
  }

  return (
    <section className="container py-5">

      <Link to="/formations" className="text-decoration-none">
        ← Retour aux formations
      </Link>

      <div className="mt-4 mb-5">
        <span className="badge bg-primary mb-3">
          {formation.category}
        </span>

        <h1 className="register-title">
          {formation.title}
        </h1>

        <p className="text-secondary">
          {formation.introduction}
        </p>

        <div className="d-flex gap-4 flex-wrap mt-3">
          <span>📚 {formation.level}</span>
          <span>⏱️ {formation.duration}</span>
          <span>📖 {formation.lessons.length} leçons</span>
        </div>
      </div>

      <div className="card shadow-sm border-0 p-4 mb-4">
        <h3 className="mb-3">Objectifs pédagogiques</h3>

        <ul className="list-group list-group-flush">
          {formation.objectives.map((objective, index) => (
            <li className="list-group-item" key={index}>
              ✓ {objective}
            </li>
          ))}
        </ul>
      </div>

      <div className="card shadow-sm border-0 p-4">
        <h3 className="mb-4">Contenu de la formation</h3>

        <div className="row g-4">

          <div className="col-md-4">
            {formation.lessons.map((lesson, index) => (
              <button
                key={index}
                onClick={() => setActiveLesson(index)}
                className={`btn w-100 text-start mb-2 ${
                  activeLesson === index
                    ? 'btn-primary'
                    : 'btn-outline-primary'
                }`}
              >
                Leçon {index + 1} : {lesson.title}
              </button>
            ))}
          </div>

          <div className="col-md-8">
            <div className="bg-light rounded p-4 h-100">

              <h4>
                {formation.lessons[activeLesson].title}
              </h4>

              <p className="text-secondary mt-3">
                {formation.lessons[activeLesson].content}
              </p>

              <div className="d-flex justify-content-between mt-4">

                <button
                  className="btn btn-outline-primary"
                  disabled={activeLesson === 0}
                  onClick={() => setActiveLesson(activeLesson - 1)}
                >
                  Précédent
                </button>

                <button
                  className="btn btn-resq"
                  disabled={activeLesson === formation.lessons.length - 1}
                  onClick={() => setActiveLesson(activeLesson + 1)}
                >
                  Suivant
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bouton pour accéder au quiz */}

      <div className="text-center mt-5">
        <h3 className="mb-3">
          Prêt à tester tes connaissances ?
        </h3>

        <p className="text-secondary mb-4">
          Vérifie ce que tu as appris avec un quiz interactif.
        </p>

        <Link
          to={`/quiz/${formation.id}`}
          className="btn btn-resq btn-lg"
        >
          Commencer le quiz
        </Link>
      </div>
      

    </section>
  );
}

export default FormationDetails;
