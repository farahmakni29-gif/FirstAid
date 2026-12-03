const express = require("express");
const { body, validationResult } = require("express-validator");
const Question = require("../models/Question");
const { auth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.put(
  "/:id",
  auth,
  requireAdmin,
  [
    body("question").trim().notEmpty().withMessage("Question requise"),
    body("options").isArray({ min: 2 }).withMessage("2 options minimum"),
    body("correctAnswer").isInt({ min: 0 }).withMessage("Bonne réponse invalide"),
    body("explanation").trim().notEmpty().withMessage("Explication requise"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { question, options, correctAnswer, explanation } = req.body;
      if (correctAnswer >= options.length) {
        return res.status(400).json({ message: "La bonne réponse doit être une position valide" });
      }
      const updated = await Question.findByIdAndUpdate(
        req.params.id,
        { question, options, correctAnswer, explanation },
        { new: true, runValidators: true }
      );
      if (!updated) return res.status(404).json({ message: "Question introuvable" });
      res.json(updated);
    } catch (err) {
      res.status(404).json({ message: "Question introuvable" });
    }
  }
);

router.delete("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const deleted = await Question.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Question introuvable" });
    res.json({ message: "Question supprimée" });
  } catch (err) {
    res.status(404).json({ message: "Question introuvable" });
  }
});

module.exports = router;