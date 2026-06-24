const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const TestCase = require('./models/TestCase');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('../client'));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ EchoTest DB Connected"))
    .catch(err => console.log("❌ DB Error: ", err));


// --- ROUTES ---

// 1. Generate Test Case (The Logic Engine)
app.post('/api/generate', async (req, res) => {
    const { feature, requirement, priority } = req.body;
    
    // Rule-Based Logic Engine (Simulating AI)
    let generatedSteps = [
        `Navigate to the ${feature} module.`,
        `Input data based on requirement: ${requirement}`,
        `Click the submit/action button.`,
        `Verify system processing indicator appears.`,
        `Check database for record persistence.`
    ];

    const newTest = new TestCase({
        feature,
        requirement,
        steps: generatedSteps,
        expectedResult: `System should successfully process the ${feature} request without errors.`,
        priority
    });

    const savedTest = await newTest.save();
    res.json(savedTest);
});

// 2. Get All Records for Repository
app.get('/api/repository', async (req, res) => {
    const tests = await TestCase.find().sort({ createdAt: -1 });
    res.json(tests);
});

// 3. Get Stats for Dashboard
app.get('/api/stats', async (req, res) => {
    const count = await TestCase.countDocuments();
    const highPriority = await TestCase.countDocuments({ priority: 'High' });
    res.json({ total: count, high: highPriority });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 EchoTest Server running on ${PORT}`));