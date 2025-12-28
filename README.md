# BeyondChats Backend Assignment

This project scrapes real blog articles from beyondchats.com, filters irrelevant links, stores the data in MongoDB Atlas, and exposes the data through an API.

## Tech Stack
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Cheerio

## API Endpoint
GET /articles  
Returns all scraped blog articles in JSON format.

## How to Run the Project
1. npm install
2. node index.js
3. Open http://localhost:3000/articles
