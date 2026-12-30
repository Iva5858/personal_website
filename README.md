## Isaac Velez – Personal Website & Portfolio

Source code for my personal portfolio, built with **Next.js 16 (App Router)** and **TypeScript**.  
It showcases my background as an MS in AI (Robotics & Perception) student at Columbia University, and a curated set of projects in machine learning, robotics, statistical computing, quantitative finance, and LLMs.

---

### Main Sections

| Route | Description |
|---|---|
| `/` | Hero, about preview, featured projects |
| `/projects` | Project grid with topic filters and search |
| `/projects/[id]` | Individual project detail pages |
| `/resume` | Inline PDF résumé viewer, download link, "last updated" date |
| `/contact` | Contact form (Web3Forms) plus email and social links |
| `/llms.txt` | Machine-readable markdown index for AI/LLM crawlers |
| `/sitemap.xml` | Auto-generated sitemap |
| `/robots.txt` | Crawler rules |

---

### Projects

Each project's facts live in one file, `app/projects/content/<name>.ts`. `app/projects/data.ts` lists them in display order and picks the featured ones. The grid, detail pages, sitemap and `/llms.txt` all read from there.

A project can also have its own page design in `app/projects/experiences/`; the rest share the default layout.

Each project's cover image lives in `public/images/projects/project<id>/` — the folder number is kept in sync with the project's `id`.

---

### Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Images**: `next/image`
- **Forms**: Web3Forms API
- **Analytics**: Vercel Analytics + Speed Insights

---

### Project Structure

```
app/
├── page.tsx                    # Home page
├── layout.tsx                  # Root layout (metadata, fonts, analytics)
├── globals.css                 # Global styles (Tailwind v4)
├── robots.ts                   # Crawler rules
├── sitemap.ts                  # Auto-generated sitemap from projects/data.ts
├── llms.txt/
│   └── route.ts                # /llms.txt — markdown index for AI/LLM crawlers
├── resume/
│   └── page.tsx                # Résumé viewer (PDF embed + download + last-updated date)
├── contact/
│   ├── layout.tsx
│   └── page.tsx                # Contact form (Web3Forms)
├── projects/
│   ├── data.ts                 # Field definitions, project order, featured projects
│   ├── content/                # One file of facts per project
│   ├── experiences/            # Pages designed for a single project, registered in index.ts
│   ├── blocks/                 # Pieces shared by experiences
│   ├── page.tsx                # Projects listing page
│   ├── [id]/
│   │   ├── page.tsx            # Dynamic project detail page
│   │   └── not-found.tsx
│   └── 1/demo, 2/demo          # Redirects from the old demo addresses
└── components/
    ├── ConditionalLayout.tsx
    ├── Footer.tsx
    ├── HomePage.tsx
    ├── LabClip.tsx              # The robot clip on the home page
    ├── Navigation.tsx
    ├── ProjectBrowser.tsx       # Topic filters and search
    └── ProjectTiles.tsx         # Project tiles, on the home page and /projects

scripts/
├── export-mnist.py             # Retrains the digit network and writes public/data/mnist
└── set-build-date.mjs          # Writes NEXT_PUBLIC_BUILD_DATE into .env.local (see below)
```

---

### Getting Started (Local Development)

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up environment variables**

   The contact form uses [Web3Forms](https://web3forms.com/). Create a `.env.local` file:

   ```bash
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key_here
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com   # used in sitemap/llms.txt
   YOUTUBE_API_KEY=your_key_here                 # optional: live view counts; without it the stored counts are shown
   ```

   `NEXT_PUBLIC_BUILD_DATE` doesn't need to be set manually — `scripts/set-build-date.mjs` writes it into `.env.local` automatically before every `dev` and `build` run (via the `predev`/`prebuild` npm hooks), merging with whatever else is already in that file. It powers the "last updated" text in the footer and résumé page, so it stays current on every deploy without manual edits.

3. **Add your résumé**

   Drop your PDF at `public/Velez_Isaac_Resume_Website.pdf` — the `/resume` page and its download link both reference that exact path.

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000`.

---

### Adding a Project

Create `app/projects/content/my-project.ts`, then import it in `app/projects/data.ts` and add it to the `projects` array:

```ts
import type { Project } from '../data';

export const myProject: Project = {
  id: 14,                            // unique, used for routing (/projects/14)
  title: 'My Project',
  shortTitle: 'My project',          // a few plain words, shown on the tile
  tagline: 'One plain sentence, shown on the tile.',
  description: 'Short description shown on the project page.',
  technologies: ['Python', 'NumPy'],
  category: 'Machine Learning',
  topics: ['Machine learning'],      // filter buttons on /projects that show it
  image: '/images/projects/project14/cover.webp',  // keep the folder number in sync with id
  timeframe: 'January 2027 - Present',
  current: true,                     // optional: still being worked on
  interactive: false,
  githubUrl: 'https://github.com/...',
  details: `Extended write-up shown on the detail page.`,
};
```

Use a picture of the project itself for `image`, such as a capture of its visualization, about 1400 px wide. It is cropped to fill the tile. To show all of it, set `imageColor` to its background color.

To give the project its own page, add a component in `app/projects/experiences/<name>/` and register it in `experiences/index.ts`. To feature it on the home page, add its id to `featuredProjectIds`.

The entry is automatically picked up by the project grid, the detail page router, the sitemap, and `/llms.txt`.

---

### SEO & AI Crawler Support

- **`/sitemap.xml`** — generated from `sitemap.ts`, includes all static pages and every project detail page.
- **`/robots.txt`** — generated from `robots.ts`, allows all crawlers except `/api/`.
- **`/llms.txt`** — generated from `llms.txt/route.ts` using `projects/data.ts` as the source. Follows the [llms.txt convention](https://llmstxt.org/) for AI-readable site descriptions. Updated automatically whenever project data changes.

---

### Deployment

Deployed on **Vercel** (Next.js default settings).

- Build command: `npm run build` — the `prebuild` hook regenerates `NEXT_PUBLIC_BUILD_DATE` on every deploy, so the site's "last updated" mentions always reflect the actual deploy date.
- `lightningcss-linux-x64-gnu` is declared in `optionalDependencies` to ensure the correct native binary is installed on Vercel's Linux build machines (required by Tailwind CSS v4).

---

### License

**Dual licensing:**

- **Code / template** — MIT License. Free to use as a portfolio template.
- **Personal content** — All biographical text, project descriptions, and images are copyright Isaac Velez. Do not reproduce or repurpose personal content without permission.

In short: use the structure, replace the content.
