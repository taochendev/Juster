const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./analyses.db', (err) => {
    if (err) {
        console.error('Database connection error:', err.message);
    } else {
        console.log('Connected to the analyses database.');
    }
});

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS analyses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        topics TEXT,
        sentiment TEXT,
        keywords TEXT,
        summary TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Table creation error:', err.message);
        }
    });
});

function saveAnalysis(data) {
    return new Promise((resolve, reject) => {
        const stmt = db.prepare(`INSERT INTO analyses (title, topics, sentiment, keywords, summary) VALUES (?, ?, ?, ?, ?)`);
        
        stmt.run(
            data.title, 
            Array.isArray(data.topics) ? data.topics.join(',') : data.topics, 
            data.sentiment, 
            Array.isArray(data.keywords) ? data.keywords.join(',') : data.keywords, 
            data.summary,
            function(err) {
                if (err) {
                    console.error('Save error:', err);
                    reject(err);
                } else {
                    console.log('Analysis saved with ID:', this.lastID);
                    resolve(this.lastID);
                }
            }
        );
        
        stmt.finalize();
    });
}

module.exports = { db, saveAnalysis };
