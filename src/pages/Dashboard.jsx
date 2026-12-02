
import { Link } from 'react-router-dom';
import {
  FaBookMedical,
  FaClipboardCheck,
  FaTrophy,
  FaChartLine,
  FaArrowRight
} from 'react-icons/fa6';

// Récupérer les résultats enregistrés dans le navigateur
function getSavedResults() {
  try {
    const results = JSON.parse(
      localStorage.getItem('resqResults') || '[]'
    );

    return Array.isArray(results) ? results : [];
  } catch {
    return [];
  }
}

function Dashboard() {
  const userName = 'Utilisateur';

  const formations = [
    { id: 1, title: 'Arrêt cardiaque et RCP' },
    { id: 2, title: 'Étouffement' },
    { id: 3, title: 'Hémorragies et blessures' },
    { id: 4, title: 'Brûlures' }
  ];

  const results = getSavedResults();

  // Formations ayant au moins un quiz terminé
  const completedIds = [
    ...new Set(results.map(result => Number(result.formationId)))
  ];

  const completedCount = completedIds.length;

  // Meilleur score obtenu
  const bestScore = results.length > 0
    ? Math.max(...results.map(result => Number(result.percentage) || 0))
    : 0;

  // Progression globale
  const progress = Math.round(
    (completedCount / formations.length) * 100
  );

  const stats = [
    {
      title: 'Formations disponibles',
      value: formations.length,
      icon: <FaBookMedical />,
      color: 'primary'
    },
    {
      title: 'Quiz terminés',
      value: completedCount,
      icon: <FaClipboardCheck />,
      color: 'success'
    },
    {
      title: 'Meilleur score',
      value: `${bestScore}%`,
      icon: <FaTrophy />,
      color: 'warning'
    },
    {
      title: 'Progression',
      value: `${progress}%`,
      icon: <FaChartLine />,
      color: 'info'
    }
  ];

  // Afficher les résultats les plus récents
  const recentResults = [...results].reverse().slice(0, 5);

  return (
    <section className="container py-5">

      <div className="mb-5">
        <h1 className="register-title">
          Bonjour, {userName} !
        </h1>
        <p className="text-secondary">
          Bienvenue dans ton espace personnel ResQ.
          Continue ton apprentissage des gestes de premiers secours.
        </p>
      </div>

      {/* Statistiques */}
      <div className="row g-4 mb-5">
        {stats.map((stat, index) => (
          <div className="col-md-6 col-lg-3" key={index}>
            <div className="card border-0 shadow-sm p-4 h-100">
              <div className={`fs-2 text-${stat.color} mb-3`}>
                {stat.icon}
              </div>
              <p className="text-secondary mb-1">
                {stat.title}
              </p>
              <h2 className="fw-bold">{stat.value}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Progression */}
      <div className="card border-0 shadow-sm p-4 mb-5">
        <h3 className="mb-3">Ma progression générale</h3>

        <div className="progress" style={{ height: '12px' }}>
          <div
            className="progress-bar bg-success"
            role="progressbar"
            style={{ width: `${progress}%` }}
            aria-valuenow={progress}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>

        <p className="text-secondary mt-2 mb-0">
          Tu as terminé {progress}% de ton parcours.
          ({completedCount} formation(s) évaluée(s) sur 4)
        </p>
      </div>

      {/* Formations */}
      <div className="mb-5">
        <h3 className="mb-3">Mes formations</h3>

        <div className="row g-4">
          {formations.map((formation) => {
            const completed = completedIds.includes(formation.id);

            return (
              <div className="col-md-6" key={formation.id}>
                <div className="card border-0 shadow-sm p-4 h-100">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="mb-0">{formation.title}</h5>

                    {completed && (
                      <span className="badge bg-success">
                        Quiz terminé
                      </span>
                    )}
                  </div>

                  <p className="text-secondary">
                    Découvre cette formation et teste tes connaissances.
                  </p>

                  <Link
                    to={`/formation/${formation.id}`}
                    className="btn btn-outline-primary mt-auto"
                  >
                    {completed ? 'Revoir la formation' : 'Commencer'}
                    <FaArrowRight className="ms-2" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Historique des quiz */}
      <div className="card border-0 shadow-sm p-4 mb-5">
        <h3 className="mb-3">Mes derniers résultats</h3>

        {recentResults.length === 0 ? (
          <p className="text-secondary mb-0">
            Tu n'as pas encore terminé de quiz.
            Tes résultats apparaîtront ici.
          </p>
        ) : (
          recentResults.map((result, index) => (
            <div
              key={`${result.formationId}-${index}`}
              className="d-flex justify-content-between align-items-center border-bottom py-3"
            >
              <div>
                <h6 className="mb-1">{result.title}</h6>
                <small className="text-secondary">
                  {result.date
                    ? new Date(result.date).toLocaleDateString('fr-FR')
                    : 'Date non disponible'}
                </small>
              </div>

              <div className="text-end">
                <strong>{result.score}/{result.total}</strong>
                <div className="text-success fw-bold">
                  {result.percentage}%
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="text-center mt-5">
        <Link to="/formations" className="btn btn-resq btn-lg">
          Explorer toutes les formations
        </Link>
      </div>

    </section>
  );
}

export default Dashboard;
