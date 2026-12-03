
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { quizData } from '../data/quizData';

function Quiz() {
  const { formationId } = useParams();

  const quiz = quizData.find(
    (item) => item.formationId === Number(formationId)
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!quiz) {
    return (
      <div className="container py-5 text-center">
        <h2>Quiz introuvable</h2>
        <Link to="/formations" className="btn btn-resq mt-3">
          Retour aux formations
        </Link>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  const handleValidation = () => {
    if (selectedAnswer === null) return;

    if (selectedAnswer === question.correctAnswer) {
      setScore((previousScore) => previousScore + 1);
    }

    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
      setSubmitted(false);
    } else {
      const finalScore =
        score + (selectedAnswer === question.correctAnswer ? 1 : 0);

      const result = {
        formationId: quiz.formationId,
        title: quiz.title,
        score: finalScore,
        total: quiz.questions.length,
        percentage: Math.round(
          (finalScore / quiz.questions.length) * 100
        ),
        date: new Date().toISOString()
      };

      try {
        const savedResults = JSON.parse(
          localStorage.getItem('resqResults') || '[]'
        );

        savedResults.push(result);

        localStorage.setItem(
          'resqResults',
          JSON.stringify(savedResults)
        );

        setScore(finalScore);
        setFinished(true);
      } catch (error) {
        console.error('Erreur lors de la sauvegarde du résultat :', error);
        alert('Impossible de sauvegarder ton résultat dans ce navigateur.');
      }
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <section className="container py-5 text-center">
        <h1 className="register-title">Quiz terminé !</h1>

        <div className="card shadow-sm border-0 p-5 mt-4 mx-auto"
          style={{ maxWidth: '650px' }}>
          <h2>Ton résultat</h2>

          <p className="display-4 text-primary fw-bold">
            {score} / {quiz.questions.length}
          </p>

          <p className="text-secondary">
            Tu as obtenu{' '}
            {Math.round((score / quiz.questions.length) * 100)}
            % de bonnes réponses.
          </p>

          <p className="text-success fw-semibold">
            Ton résultat a été enregistré !
          </p>

          <button
            className="btn btn-resq mt-3"
            onClick={restartQuiz}
          >
            Recommencer le quiz
          </button>

          <Link to="/dashboard" className="btn btn-outline-primary mt-3">
            Voir mon tableau de bord
          </Link>

          <Link to="/formations" className="mt-3">
            Retour aux formations
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="register-title">{quiz.title}</h1>

        <p className="text-secondary">
          Question {currentQuestion + 1} sur {quiz.questions.length}
        </p>

        <div className="progress mx-auto" style={{ maxWidth: '750px', height: '8px' }}>
          <div
            className="progress-bar"
            style={{
              width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%`
            }}
          />
        </div>
      </div>

      <div
        className="card shadow-sm border-0 p-4 mx-auto"
        style={{ maxWidth: '750px' }}
      >
        <h4 className="mb-4">{question.question}</h4>

        {question.options.map((option, index) => (
          <button
            key={index}
            disabled={submitted}
            onClick={() => setSelectedAnswer(index)}
            className={`btn text-start w-100 mb-3 ${
              selectedAnswer === index
                ? 'btn-primary'
                : 'btn-outline-primary'
            }`}
          >
            {option}
          </button>
        ))}

        {submitted && (
          <div className="alert alert-info mt-3">
            <strong>
              {selectedAnswer === question.correctAnswer
                ? 'Bonne réponse !'
                : 'Mauvaise réponse.'}
            </strong>

            <p className="mb-0 mt-2">
              {question.explanation}
            </p>
          </div>
        )}

        {!submitted ? (
          <button
            className="btn btn-resq mt-3"
            disabled={selectedAnswer === null}
            onClick={handleValidation}
          >
            Valider ma réponse
          </button>
        ) : (
          <button
            className="btn btn-resq mt-3"
            onClick={handleNext}
          >
            {currentQuestion === quiz.questions.length - 1
              ? 'Voir mon résultat'
              : 'Question suivante'}
          </button>
        )}
      </div>
    </section>
  );
}

export default Quiz;
