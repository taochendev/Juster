# LLM Knowledge Extractor

A Node.js application that analyzes text using LLM services to extract summaries, topics, sentiment, and keywords.

## Setup and Run Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables (optional):**
   Create a `.env` file with your OpenAI API key:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

3. **Run the application:**
   ```bash
   npm start
   ```

4. **Access the application:**
   Open your browser and go to `http://localhost:3001`

## Design Choices

I built this application using a simple Express.js server and SQLite for storing data. I wanted to keep things organized. The LLM service is in its own module. This makes it easy to change providers or use mock responses for testing. I chose SQLite because it is easy to set up and requires no configuration, which is great for a prototype. The frontend is just one HTML file with plain JavaScript. This keeps things simple and shows how the API work

## Trade-offs Made

I used a mock LLM response instead of a real API key. This lets the application run right away. For keyword extraction, I used a basic frequency method instead of advanced natural language processing. Error handling is simple but covers the main problems. The user interface works but is not fancy. I focused on making it functional rather than visually appealing.

## API Endpoints

- `POST /analyze` - Analyze text and return structured data
- `GET /search?topic=xyz` - Search analyses by topic or keyword  
- `GET /analyses` - Get all stored analyses

## Features

- Text analysis with summary, topics, sentiment, and keywords
- Local keyword extraction (most frequent nouns)
- SQLite database for persistence
- Web interface for testing
- Error handling for empty input and API failures 