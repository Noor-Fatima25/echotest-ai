const mongoose = require('mongoose');

const testCaseSchema = new mongoose.Schema({
    feature: { type: String, required: true },
    requirement: { type: String, required: true },
    steps: [{ type: String }],
    expectedResult: { type: String },
    priority: { 
        type: String, 
        enum: ['Low', 'Medium', 'High'], 
        default: 'Medium' 
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TestCase', testCaseSchema);