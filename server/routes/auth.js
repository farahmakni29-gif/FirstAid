const { auth } = require("../middleware/auth");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");

const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { message: "Trop de tentatives, réessayez plus tard" },
});


const router = express.Router();

const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

router.post(
  "/register",
  authLimiter,
  [
    body("lastName").trim().notEmpty().withMessage("Nom requis"),
    body("firstName").trim().notEmpty().withMessage("Prénom requis"),
    body("age").isInt({ min: 1, max: 120 }).withMessage("Âge invalide"),
    body("medicalKnowledge").isIn(["yes", "no"]).withMessage("Réponse invalide"),
    body("previousFirstAidTraining").isIn(["yes", "no"]).withMessage("Réponse invalide"),
    body("email").isEmail().withMessage("Email invalide"),
    body("password").isLength({ min: 6 }).withMessage("6 caractères minimum"),
    body("confirmPassword")
      .custom((value, { req }) => value === req.body.password)
      .withMessage("Les mots de passe ne correspondent pas"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const {
        lastName,
        firstName,
        age,
        medicalKnowledge,
        previousFirstAidTraining,
        email,
        password,
      } = req.body;

      if (await User.findOne({ email })) {
        return res.status(400).json({ message: "Email déjà utilisé" });
      }

      const hashed = await bcrypt.hash(password, 10);
      const user = await User.create({
        lastName,
        firstName,
        age,
        medicalKnowledge,
        previousFirstAidTraining,
        email,
        password: hashed,
      });

      res.status(201).json({
        token: createToken(user),
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur serveur" });
    }
  }
);

router.post(
  "/login",
  authLimiter,
  [body("email").isEmail(), body("password").notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Identifiants incorrects" });
      }

      res.json({
        token: createToken(user),
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur serveur" });
    }
  }
);
router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});
module.exports = router;