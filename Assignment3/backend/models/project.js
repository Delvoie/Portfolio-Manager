const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true, maxlength: 50 },
    description: { type: String, required: true, maxlength: 200 },
    skills: [{ type: String, required: true }]
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);