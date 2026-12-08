# Misturat Alade: Portfolio

An evidence-led portfolio built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Pages

| Route | Content |
| --- | --- |
| `/` | Headline, introduction, selected experience, four capabilities, case studies, contact |
| `/experience` | Pearls Africa Foundation: three areas of responsibility, plus a record timeline |
| `/projects` | Case study index |
| `/projects/gbaja-summer-code-camp` | Project 01, with a photo gallery grouped by school |
| `/projects/building-ai-you-can-trust` | Project 02 |
| `/how-i-work` | Eight capabilities, each linked to where it was demonstrated |
| `/evidence` | Evidence library in five categories |
| `/about` | About, education, record, contact, CV |

## Where things live

All wording and evidence metadata live in `content/`, separate from the components:

- `content/profile.ts`: name, introduction, **email, LinkedIn, CV path**
- `content/experience.ts`: Pearls Africa responsibilities and the timeline
- `content/projects.ts`: case studies
- `content/capabilities.ts`: the How I Work table
- `content/evidence.ts`: every evidence item

## Filling in the placeholders

Anything not yet supplied shows a clearly marked **To be added** badge and no link, so the site never has a broken link. To fill them in:

1. **Contact details**: set `email` and `linkedin` in `content/profile.ts`.
2. **CV**: save the PDF as `public/documents/misturat-alade-cv.pdf` and set `cv: "/documents/misturat-alade-cv.pdf"`.
3. **Photos and documents**:
   - Keep originals in `evidence-private/`. That folder is git-ignored and never deployed.
   - Redact first: student names, and faces where consent is unclear; phone numbers; private messages; real calendar entries; matriculation numbers and signatures.
   - Copy only **approved, redacted** files into `public/evidence/<category>/`. Everything in `public/` is publicly accessible once deployed.
   - In `content/evidence.ts`, set the item's `src` (e.g. `"/evidence/gbaja/ajibeda-01.jpg"`). For photos, also set `width` and `height`.
   - To add more photos for a school, copy an entry and keep the same `school` value.
4. **Dates**: set `currentRole.startDate` and the `null` dates in `record` in `content/experience.ts`.
5. **Testimonials**: add `quote` and `attribution` to a testimonial item, only with the author's written permission.

Never invent evidence, figures or testimonials to fill a gap.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

Requires Node 20.9 or later.

## Deploy to Vercel

1. Create an empty GitHub repository, e.g. `misturat-alade-portfolio`. Do not add a README.
2. Push this folder to it:
   ```bash
   git remote add origin https://github.com/<your-username>/misturat-alade-portfolio.git
   git push -u origin main
   ```
3. On vercel.com: **Add New → Project → Import** the repository. The framework preset is detected as Next.js. Keep the defaults.
4. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with the final URL, e.g. `https://misturatalade.vercel.app`.
5. Deploy.
6. To get `misturatalade.vercel.app`: **Project → Settings → Domains → Add**, enter `misturatalade.vercel.app`. If it's taken, Vercel says so. Good alternatives: `misturat-alade.vercel.app`, `misturatalade-portfolio.vercel.app`. Update `NEXT_PUBLIC_SITE_URL` to match and redeploy.
7. Check the live site on desktop and mobile: navigation, the evidence library, every image, and the CV download.

Every later `git push` to `main` redeploys automatically.
