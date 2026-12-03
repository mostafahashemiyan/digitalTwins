# Mostafa Hashemiyan — Digital Twin

A Vercel-ready professional Digital Twin built from Mostafa's latest CV and existing career portfolio.

## What is included

- `index.html` — chat-first Digital Twin landing page
- `portfolio.html` — existing full career portfolio, updated to use the latest CV and latest AIRING metrics
- `api/chat.js` — Vercel serverless chat endpoint using the OpenAI Responses API
- `assets/Mostafa_Hashemiyan_CV.pdf` — latest CV provided for this build
- `styles.css`, `app.js` — responsive UI and chat logic

## Add a profile photo (optional)

A placeholder `MH` avatar is included at `assets/profile.jpg`. Replace that file with your own square profile photo (keep the same filename) and the site will use it automatically.

## Local development

1. Install the Vercel CLI if needed:
   `npm i -g vercel`
2. Copy `.env.example` to `.env.local` and add your API key.
3. Run:
   `vercel dev`
4. Open the local URL shown by Vercel.

Do **not** commit `.env.local` or your API key.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. In Vercel, choose **Add New > Project** and import the repository.
3. In **Project Settings > Environment Variables**, add `OPENAI_API_KEY` as a Secret.
4. Optional: add `OPENAI_MODEL=gpt-6.2-sol`. If omitted, the code uses `gpt-6-luna` to keep public-chat costs low.
5. Deploy. Vercel will serve the static frontend and `/api/chat` serverless function automatically.

## Updating the Digital Twin later

When your CV changes, update two places:

1. Replace `assets/Mostafa_Hashemiyan_CV.pdf`.
2. Update the `PROFILE` block in `api/chat.js` so the chatbot stays grounded in the latest verified facts.

The current bot is intentionally not an open-ended personal assistant. It is instructed to answer only from the verified professional profile and to say when a fact is not available rather than inventing it.
