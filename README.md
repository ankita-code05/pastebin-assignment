# Pastebin Lite

A Pastebin-like application built with Next.js and MongoDB Atlas.

## Features
- Create a paste
- Shareable URL
- TTL expiry support
- View count limits
- Deterministic expiry testing

## Run Locally

1. Install dependencies:

npm install

2. Create `.env.local`:

MONGO_URI=your_mongodb_atlas_url  
BASE_URL=http://localhost:3000  

3. Start dev server:

npm run dev

## Persistence Layer
MongoDB Atlas is used for persistence across requests.
