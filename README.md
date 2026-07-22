# Christopher Alexander — Portfolio & Blog

Personal portfolio and technical blog, built to showcase backend-focused full
stack engineering work with a particular focus on AWS serverless architecture
and microservices.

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

- **Home** — hero, featured project teasers, latest blog posts, tech stack,
  fully responsive nav (hamburger menu below `md`) and footer
- **Projects** (`/projects`) — full write-ups for each project with live/GitHub
  links; home page project cards deep-link here via anchors
  (`/projects#contact-book`, etc.) instead of duplicating content
- **Blog** (`/blog`, `/blog/[slug]`) — MDX-powered posts on AWS Lambda,
  serverless architecture, and microservices patterns, tied directly to the
  real projects built and deployed from this portfolio
- **About** (`/about`) — bio, career timeline, grouped skills, current
  certification progress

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
summary: "One or two sentence summary for the blog list and SEO."
---
```

The post will automatically appear in `/blog` and in the Home page's latest
posts section.

## Deployment

Connected to AWS Amplify Hosting via GitHub — pushes to `main` trigger an
automatic build and deploy.

## Contact

- [LinkedIn](https://linkedin.com/in/christopher-alexander-942496290)
- [GitHub](https://github.com/ChrisAlex30)
- Portfolio: [chrisalex.online](https://www.chrisalex.online)