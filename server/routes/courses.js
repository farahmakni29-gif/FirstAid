const express = require("express");
const Course = require("../models/Course");
const Question = require("../models/Question");
const { auth } = require("../middleware/auth");

const router = express.Router();

// Liste des cours (sans les leçons)
router.get("/", auth, async (req, res) => {
  try {
    const courses = await Course.find()
      .sort("formationId")
      .select("formationId title category duration level introduction");
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Un cours complet (objectifs et leçons)
router.get("/:id", auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Cours introuvable" });
    res.json(course);
  } catch (err) {
    res.status(404).json({ message: "Cours introuvable" });
  }
});

// Questions du quiz : la bonne réponse et l'explication ne sont jamais envoyées
router.get("/:id/questions", auth, async (req, res) => {
  try {
    const questions = await Question.find({ course: req.params.id })
      .select("-correctAnswer -explanation");
    res.json(questions);
  } catch (err) {
    res.status(404).json({ message: "Cours introuvable" });
  }
});

module.exports = router;