const mongoose = require('mongoose');

const DatasetSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true },
  description: String,
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Dataset', DatasetSchema);
