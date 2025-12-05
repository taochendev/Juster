const express = require('express');
const bodyParser = require('body-parser');
const path = require("path");
const { saveAnalysis, db } = require('./database');
const { analyzeText } = require('./llmService');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, 'public')));

app.post('/analyze', async (req, res) => {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
        return res.status(400).json({ error: 'Empty input - please provide text to analyze' });
    }

    try {
        const analysisResult = await analyzeText(text);
        saveAnalysis(analysisResult);
        return res.status(200).json(analysisResult);
    } catch (error) {
        console.error('Analysis error:', error);
        return res.status(500).json({ error: error.message });
    }
});

app.get('/search', (req, res) => {
    const topic = req.query.topic;
    
    if (!topic) {
        return res.status(400).json({ error: 'Topic parameter is required' });
    }
    
    const query = `SELECT * FROM analyses WHERE topics LIKE ? OR keywords LIKE ?`;
    const params = [`%${topic}%`, `%${topic}%`];

    db.all(query, params, (err, rows) => {
        if (err) {
            console.error('Search error:', err);
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

app.get('/analyses', (req, res) => {
    const query = `SELECT * FROM analyses ORDER BY id DESC`;
    
    db.all(query, [], (err, rows) => {
        if (err) {
            console.error('Fetch error:', err);
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
