const axios = require('axios');

function extractKeywords(text) {
    const words = text.toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/)
        .filter(word => word.length > 3);
    
    const wordCount = {};
    words.forEach(word => {
        wordCount[word] = (wordCount[word] || 0) + 1;
    });
    
    return Object.entries(wordCount)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 3)
        .map(([word]) => word);
}

async function analyzeText(text) {
    try {
        const keywords = extractKeywords(text);
        
        const mockResponse = {
            title: text.split(' ').slice(0, 5).join(' ') + '...',
            topics: ['technology', 'innovation', 'development'],
            sentiment: 'positive',
            summary: 'This text discusses technological advancements and innovative solutions in the modern world.',
            keywords: keywords
        };
        
        return mockResponse;
        
    } catch (error) {
        throw new Error('LLM API failure: ' + error.message);
    }
}

module.exports = { analyzeText };
