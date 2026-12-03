const express = require("express");
const { body, validationResult } = require("express-validator");
const Course = require("../models/Course");
const Question = require("../models/Question");
const Result = require("../models/Result");
const { auth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

const courseRules = [
  body("formationId").isInt({ min: 1 }).withMessage("formationId invalide"),
  body("title").trim().notEmpty().withMessage("Titre requis"),
  body("category").trim().notEmpty().withMessage("Catégorie requise"),
  body("level").trim().notEmpty().withMessage("Niveau requis"),
  body("introduction").trim().notEmpty().withMessage("Introduction requise"),
  body("objectives").optional().isArray(),
  body("lessons").optional().isArray(),
];

const questionRules = [
  body("question").trim().notEmpty().withMessage("Question requise"),
  body("options").isArray({ min: 2 }).withMessage("2 options minimum"),
  body("correctAnswer").isInt({ min: 0 }).withMessage("Bonne réponse invalide"),
  body("explanation").trim().notEmpty().withMessage("Explication requise"),
];

const pickCourse = (b) => ({
  formationId: b.formationId,
  title: b.title,
  category: b.category,
  duration: b.duration,
  level: b.level,
  image: b.image,
  introduction: b.introduction,
  objectives: b.objectives,
  lessons: b.lessons,
  sources: b.sources,
});

// ---------- Lecture (utilisateurs connectés) ----------

router.get("/", auth, async (req, res) => {
  try {
    const courses = await Course.find()
      .sort("formationId")
      .select("formationId title category duration level image introduction");
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

router.get("/:id", auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Cours introuvable" });
    res.json(course);
  } catch (err) {
    res.status(404).json({ message: "Cours introuvable" });
  }
});

router.get("/:id/questions", auth, async (req, res) => {
  try {
    const questions = await Question.find({ course: req.params.id }).select(
      "-correctAnswer -explanation"
    );
    res.json(questions);
  } catch (err) {
    res.status(404).json({ message: "Cours introuvable" });
  }
});

// ---------- Administration (admin uniquement) ----------

router.get("/:id/questions/admin", auth, requireAdmin, async (req, res) => {
  try {
    res.json(await Question.find({ course: req.params.id }));
  } catch (err) {
    res.status(404).json({ message: "Cours introuvable" });
  }
});

router.post("/", auth, requireAdmin, courseRules, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const course = await Course.create(pickCourse(req.body));
    res.status(201).json(course);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Ce formationId existe déjà" });
    }
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

router.put("/:id", auth, requireAdmin, courseRules, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const course = await Course.findByIdAndUpdate(req.params.id, pickCourse(req.body), {
      new: true,
      runValidators: true,
    });
    if (!course) return res.status(404).json({ message: "Cours introuvable" });
    res.json(course);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Ce formationId existe déjà" });
    }
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

router.delete("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Cours introuvable" });
    await Question.deleteMany({ course: course._id });
    await Result.deleteMany({ course: course._id });
    res.json({ message: "Cours supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

router.post("/:id/questions", auth, requireAdmin, questionRules, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { question, options, correctAnswer, explanation } = req.body;
    if (correctAnswer >= options.length) {
      return res.status(400).json({ message: "La bonne réponse doit être une position valide" });
    }
    if (!(await Course.exists({ _id: req.params.id }))) {
      return res.status(404).json({ message: "Cours introuvable" });
    }
    const created = await Question.create({
      course: req.params.id,
      question,
      options,
      correctAnswer,
      explanation,
    });
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;