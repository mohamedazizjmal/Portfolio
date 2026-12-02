# Mohamed Aziz Jmal — Portfolio with an AI assistant

A one-page portfolio (projects, experience, skills, education, contact) with a built-in
assistant that answers recruiters' questions about you, in English, French or Arabic.

**Cost: $0.** Hosting on Vercel's free Hobby plan, the model through Groq's free tier.

## How it works

```
Browser (index.html + app.js)
   │  POST /api/chat  { messages }
   ▼
Vercel Edge Function (api/chat.js)
   │  system prompt = rules + your whole profile.js as JSON
   ▼
Groq API (open-weight LLM, streamed)  ──►  answer streams back word by word
```

- `profile.js` is the **single source of truth**. The page is rendered from it and the
  assistant is grounded on it, so updating one file updates both.
- The API key stays on the server (environment variable), never in the browser.
- The assistant is told to answer only from your profile and to say "I don't know, contact
  him" otherwise — no invented facts.
- Your profile is small (~2k tokens), so the whole thing fits in the prompt. That's more
  reliable than retrieval at this size. If it grows a lot (blog posts, full reports), switch
  to RAG — a good interview talking point.

## Files

| File | What it is |
|---|---|
| `profile.js` | All your content. **Edit this.** |
| `index.html`, `style.css`, `app.js` | The page |
| `api/chat.js` | The serverless assistant endpoint |
| `dev-server.mjs` | Local preview (`npm run dev`) |
| `me.webp`, `me.png`, `avatar.webp` | Your photo (background removed) and chat avatar. Replace them to change the photo |
| `fonts/` | Poppins, self-hosted (SIL Open Font License) |
| `cv.pdf` | **Add your CV here** with this exact name |

## 1. Fill in your details

Open `profile.js` and replace every `TODO`: email, LinkedIn, GitHub, school start year,
spoken languages, availability, and project links (GitHub repos / live demo of Maktaba).
Then drop your CV into the folder as `cv.pdf`.

Preview locally (Node 18+):

```bash
npm run dev            # demo answers, no key needed
GROQ_API_KEY=gsk_... npm run dev   # real answers
```

Open http://localhost:3000.

## 2. Get a free Groq API key

1. Sign up at https://console.groq.com (no credit card).
2. API Keys → Create API key → copy it (`gsk_...`). Never commit it to GitHub.

## 3. Put the code on GitHub

```bash
cd portfolio
git init && git add . && git commit -m "Portfolio with AI assistant"
# create an empty repo on github.com (e.g. "portfolio"), then:
git remote add origin https://github.com/<your-username>/portfolio.git
git branch -M main && git push -u origin main
```

## 4. Deploy on Vercel (free)

1. Sign in at https://vercel.com with your GitHub account (Hobby plan = free).
2. **Add New → Project** → import your `portfolio` repo.
3. Framework preset: **Other**. No build command needed.
4. **Environment Variables**: add `GROQ_API_KEY` = your key.
   Optional: `GROQ_MODEL` to change the model (default `llama-3.3-70b-versatile`;
   see https://console.groq.com/docs/models for the current list).
5. **Deploy.** You get a public URL like `https://mohamed-jmal.vercel.app`
   (rename it under Settings → Domains).

Every `git push` redeploys automatically.

## Limits to know

- Groq's free tier is rate-limited per day/minute. Plenty for recruiter traffic; if the limit
  is hit, visitors see a "try again in a minute" message plus your email.
- If Groq retires the default model, set `GROQ_MODEL` to a current one in Vercel — no code
  change needed.

## Ideas to go further

- Log anonymised questions (e.g. Vercel KV / Supabase free tier) to see what recruiters ask.
- Add a French version of the page.
- Add RAG over your project READMEs so the assistant can answer deeper technical questions.
