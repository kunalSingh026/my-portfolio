const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  icon: {
    type: String, // URL to an icon or a react-icon class name
    required: true,
  },
  category: {
    type: String, 
    enum: ['Frontend', 'Backend', 'Tools', 'Soft Skills'], // Restrict to these values
    required: true,
  },
  level: {
    type: Number, // Optional: 1-100 for a progress bar
    default: 80
  }
});

module.exports = mongoose.model('Skill', skillSchema);