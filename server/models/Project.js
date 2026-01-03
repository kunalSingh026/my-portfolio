const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String, // We will store the URL of the image
    required: true,
  },
  tags: [String], // Array of strings like ["React", "Node", "MongoDB"]
  category: {
    type: String, // e.g., "Full Stack", "Frontend", "UI/UX"
    default: "Full Stack"
  },
  demoLink: {
    type: String, // Live URL
  },
  githubLink: {
    type: String, // GitHub Repo URL
  },
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

module.exports = mongoose.model('Project', projectSchema);