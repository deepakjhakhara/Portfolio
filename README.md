# Deepak Jhakhara — Portfolio

Premium responsive portfolio built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Already configured

- Correct name: **Deepak Jhakhara**
- Resume PDF at `public/Deepak_Jhakhara_Resume.pdf`
- Email, GitHub, LinkedIn and LeetCode profile from the supplied resume
- PulseChat live deployment
- AI Radiologist Assistant Google Colab notebook
- Previous portfolio live URL
- Engineering Snapshot section with the verified 120+ DSA problem count and a direct LeetCode profile link (no third-party live-stats dependency)

## Project links

The resume contains a PulseChat live URL and an AI Radiologist Colab notebook URL; both are linked in the project cards. It does not contain direct repository or live deployment URLs for DataSphere or Scholar Trust, so those cards deliberately do not invent links. Add the exact public repository URLs in `src/data.ts` when available.

## Contact form

The form uses Web3Forms if `VITE_WEB3FORMS_KEY` is configured. Without a key, it falls back to the visitor's email app using your verified email address. Get a free key at https://web3forms.com/.

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository at https://vercel.com/new.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.
