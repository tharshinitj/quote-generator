const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required."],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Project description is required."]
    },
    technologies: {
      type: [String],
      required: [true, "Please add technologies used in the project."],
      validate: {
        validator: (value) => value.length > 0,
        message: "At least one technology is required."
      }
    },
    githubLink: {
      type: String,
      required: [true, "GitHub link is required."]
    },
    liveLink: {
      type: String,
      required: [true, "Live demo link is required."]
    },
    image: {
      type: String,
      required: [true, "Project image is required."]
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: true }
  }
);

module.exports = mongoose.model("Project", projectSchema);

