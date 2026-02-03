# Notes Backend API

Minimal backend API for managing notes with validation, intelligent updates,
search normalization, and rate limiting.

## Features
- Create, update, list, and search notes
- Input trimming & empty string validation
- Detect no-change updates
- Case-insensitive search in title & content
- Rate limit: 5 note creations per minute

## Tech Stack
- Node.js
- Express

## How to Run
npm install
node server.js

## Testing
Tested using Postman.
