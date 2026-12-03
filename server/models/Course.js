const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    formationId: { type: Number, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    duration: { type: String },
    level: { type: String, required: true },
    image: { type: String },
    introduction: { type: String, required: true },
    objectives: [String],
    lessons: [
      {
        title: { type: String, required: true },
        content: { type: String, required: true },
      },
    ],
    sources: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);