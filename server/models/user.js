const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    lastName: { type: String, required: true, trim: true },
    firstName: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1, max: 120 },
    medicalKnowledge: { type: String, enum: ["yes", "no"], required: true },
    previousFirstAidTraining: { type: String, enum: ["yes", "no"], required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);