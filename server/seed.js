require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("./models/Course");
const Question = require("./models/Question");
const formations = require("./data/formations");
const quizzes = require("./data/quizzes");

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté");

    await Question.deleteMany({});
    await Course.deleteMany({});

    for (const formation of formations) {
      const course = await Course.create(formation);
      const quiz = quizzes.find((q) => q.formationId === formation.formationId);

      if (!quiz) {
        console.warn(`Aucun quiz trouvé pour : ${course.title}`);
        continue;
      }

      const questions = quiz.questions.map((q) => {
        if (q.correctAnswer < 0 || q.correctAnswer >= q.options.length) {
          throw new Error(`Bonne réponse invalide pour : "${q.question}"`);
        }
        return {
          course: course._id,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
        };
      });

      await Question.insertMany(questions);
      console.log(`Cours créé : ${course.title} (${questions.length} questions)`);
    }

    console.log("Seed terminé");
  } catch (err) {
    console.error("Erreur seed :", err.message);
  } finally {
    await mongoose.disconnect();
  }
};

run();