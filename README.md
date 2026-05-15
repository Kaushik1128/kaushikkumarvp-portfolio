# kaushikkumarvp-portfolio

Personal portfolio of [Kaushik Kumar Venkatesan Premkumar](https://www.linkedin.com/in/kaushikkumarvp/),
Machine Learning Engineer based in London.

Live at **[kaushikkumarvp.vercel.app](https://kaushikkumarvp.vercel.app)**.

## Stack

- **Next.js 16** (App Router) with **TypeScript**
- **Tailwind CSS v4**
- **Geist** font (Vercel)
- Deployed on **Vercel**

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project shape

```
app/                  # Next.js App Router
  layout.tsx          # Root layout, fonts, metadata
  page.tsx            # Single-page composition of all sections
  globals.css         # Tailwind + theme tokens
components/           # Section components (Hero, About, Projects, ...)
data/                 # Typed content: site, projects, skills, education
public/               # Static assets (resume PDF, profile photo)
```

The site is intentionally a single scrollable page — sections are composed in
`app/page.tsx`, and all content lives as typed data in `data/` so updating a
project description doesn't require touching JSX.

## License

Content (text, photo, projects) © Kaushik Kumar Venkatesan Premkumar.
Code is shared under the MIT License where reuse would be useful.
