# Christopher Alexander — Portfolio & Blog

Personal portfolio and technical blog of a Senior Full-Stack Engineer working on
healthcare platforms, medical imaging workflows and cloud-connected backend systems.

**Live site:** [chrisalex.online](https://www.chrisalex.online)

![Portfolio Live](docs/portfolio.png)

## Tech stack

- **Framework:** Next.js (App Router), TypeScript
- **Styling:** Tailwind CSS
- **Content:** MDX files in-repo (no CMS) — `gray-matter` for frontmatter,
  syntax-highlighted code blocks for technical posts
- **Deployment:** AWS Amplify Hosting, connected to this repo for CI/CD on push
- **DNS:** GoDaddy (apex domain forwards to `www` via 302, since GoDaddy
  doesn't support ANAME/ALIAS records at the root)

## Features

- **Home** — hero, capability areas, featured projects, expertise, engineering
  approach, supporting projects, latest articles and contact call to action
- **Projects** (`/projects`) — featured case studies and supporting projects;
  supporting projects keep their anchors (`/projects#contact-book`)
- **Case studies** (`/projects/hospital-information-system`,
  `/projects/dicom-pacs-centre`) — architecture, design decisions and status
- **Blog** (`/blog`, `/blog/[slug]`) — MDX posts with topic and tag filtering
- **About** and **Contact**
- **SEO** — canonical URLs, Open Graph, JSON-LD, sitemap and robots

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it locally.

## Project structure

```
/app                # App Router pages
/components          # Shared components (Nav, Footer, etc.)
/content/blog         # MDX blog posts
/data/projects.ts      # Project data (name, stack, links, highlights)
/public              # Static assets, resume PDF, favicons
```

## Writing a new blog post

Add a new `.mdx` file to `/content/blog` with frontmatter:

```yaml
---
title: "Post title"
date: "2026-09-01"
tags: ["aws-lambda", "serverless"]
category: "AWS & Cloud Systems" # one of CATEGORIES in lib/blog-shared.ts
draft: true # remove to publish
summary: "One or two sentence summary for the blog list and SEO."
---
```

Once `draft` is removed, the post appears in `/blog`, the sitemap and the Home
page's latest articles. Planned topics are listed in `content/content-plan.md`.

To show a real, anonymised project screenshot, put it in `/public` and set the
project's `image` field in `data/projects.ts`.

## Deployment

Connected to AWS Amplify Hosting via GitHub — pushes to `main` trigger an
automatic build and deploy.

## Contact

- [LinkedIn](https://www.linkedin.com/in/chrisalex30/)
- [GitHub](https://github.com/ChrisAlex30)
- Portfolio: [chrisalex.online](https://www.chrisalex.online)