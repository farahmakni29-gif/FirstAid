const express = require("express");
const { body, validationResult } = require("express-validator");
const Question = require("../models/Question");
const Result = require("../models/Result");
const { auth } = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  auth,
  [
    body("courseId").isMongoId().withMessage("Cours invalide"),
    body("answers").isArray({ min: 1 }).withMessage("Réponses requises"),
    body("answers.*.questionId").isMongoId().withMessage("Question invalide"),
    body("answers.*.selectedIndex").isInt({ min: 0 }).withMessage("Réponse invalide"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { courseId, answers } = req.body;
      const questions = await Question.find({ course: courseId });

      if (questions.length === 0) {
        return res.status(404).json({ message: "Quiz introuvable" });
      }

      const corrections = questions.map((q) => {
        const given = answers.find((a) => a.questionId === q._id.toString());
        const selectedIndex = given ? given.selectedIndex : null;
        return {
          questionId: q._id,
          question: q.question,
          options: q.options,
          selectedIndex,
          correctAnswer: q.correctAnswer,
          isCorrect: selectedIndex === q.correctAnswer,
          explanation: q.explanation,
        };
      });

      const score = corrections.filter((c) => c.isCorrect).length;
      const total = questions.length;
      const percentage = Math.round((score / total) * 100);

      await Result.create({
        user: req.user.id,
        course: courseId,
        score,
        total,
        percentage,
        answers: corrections.map((c) => ({
          question: c.questionId,
          selectedIndex: c.selectedIndex,
          isCorrect: c.isCorrect,
        })),
      });

      res.status(201).json({ score, total, percentage, corrections });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur serveur" });
    }
  }
);

router.get("/me", auth, async (req, res) => {
  try {
    const results = await Result.find({ user: req.user.id })
      .populate("course", "title category")
      .select("-answers")
      .sort("-createdAt");
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;