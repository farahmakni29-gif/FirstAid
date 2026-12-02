const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    level: { type: String, enum: ["débutant", "intermédiaire", "avancé"], default: "débutant" },
    intro: { type: String, required: true },
    steps: [{ text: { type: String, required: true }, image: String }],
    warnings: [String],
    emergencyNumber: { type: String, default: "190" },
    sources: [String],
    videoUrl: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);