<div align="center">

<img src="public/apple-touch-icon.png" alt="Code Notebook logo" width="96" />

# Code Notebook

A blog for developers who want to write better code, build amazing projects and grow their careers. Built with Next.js 14 and Tailwind CSS, with Markdown posts, search and category filters, a reading progress bar, dark and light themes, and a working contact form.

[![Live Demo](https://img.shields.io/badge/Live_Demo-code--notebook--five.vercel.app-4f46e5?style=for-the-badge&logo=vercel&logoColor=white)](https://code-notebook-five.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-4f46e5)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/home.png" alt="Code Notebook home page in the dark theme" width="100%" />
</p>

| Blog | Post |
| :---: | :---: |
| ![Blog page with search, category filters and post cards](docs/screenshots/blog.png) | ![A post page with its cover image, details and reading progress bar](docs/screenshots/post.png) |
| **Contact** | **Light theme** |
| ![The contact form on the About page](docs/screenshots/about.png) | ![Home page in the light theme](docs/screenshots/home-light.png) |

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Writing a post](#writing-a-post)
- [Deployment](#deployment)
- [Demo notice](#demo-notice)
- [Known limitations](#known-limitations)
- [License](#license)

## About

**Code Notebook** is a tech blog about web development, React, Next.js, TypeScript, CSS and AI. Posts are plain Markdown files in the repository, so publishing a new article is as simple as adding a file and pushing. Every post page is generated at build time, so the site stays fast and needs no database.

## Features

| Page | What it shows |
| --- | --- |
| **Home** (`/`) | Hero with a typing animation · quote of the day with a "new quote" button · what the blog offers · the three latest posts · FAQ accordion |
| **Blog** (`/blog`) | Every post as a card · search by title or excerpt · category filters · more posts load as you scroll |
| **Post** (`/blog/<slug>`) | Cover image, category, date, read time and author · the article with tables, code blocks and other GitHub-flavoured Markdown · share button · reading progress bar |
| **About** (`/about`) | About the blog, its values and tech stack · social links · a contact form that emails you |
| **404** | A custom "page not found" page |

### Highlights

- **Markdown posts**: each post is a file in `content/posts/` with front matter for its title, date, category and cover image. Posts are sorted by date automatically.
- **Static post pages**: every post is pre-rendered with its own title, description and Open Graph tags for link previews.
- **Search and filters**: find posts by title or excerpt, or narrow them down by category. There are 16 posts in 5 categories: AI & ML, CSS, Next.js, React and TypeScript.
- **Reading progress**: a bar on post pages shows how far you've read.
- **Share button**: uses your phone's share sheet when available, otherwise copies the link.
- **Dark and light themes**: dark by default, with a toggle in the navbar that remembers your choice.
- **Working contact form**: `POST /api/contact` sends the message to your inbox through Gmail SMTP with Nodemailer.
- **Smooth motion**: page sections, cards and the FAQ animate in with Framer Motion.
- **SEO ready**: per-post metadata, plus a `sitemap.xml` that lists every post and a `robots.txt`.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 14](https://nextjs.org/) (App Router, static generation, Route Handlers) |
| UI | React 18, [Tailwind CSS 3](https://tailwindcss.com/) with the Typography plugin, [React Icons](https://react-icons.github.io/react-icons/), Inter font |
| Animation | [Framer Motion](https://motion.dev/) and [Typed.js](https://mattboldt.github.io/typed.js/) |
| Content | Markdown with [gray-matter](https://github.com/jonschlinkert/gray-matter) front matter, rendered by [react-markdown](https://github.com/remarkjs/react-markdown) with remark-gfm and rehype-raw |
| Email | [Nodemailer](https://nodemailer.com/) over Gmail SMTP |
| Language | TypeScript (strict) |
| Hosting | [Vercel](https://vercel.com/) |

## Project structure

```text
app/
├── page.tsx              # Home page
├── blog/
│   ├── page.tsx          # Blog list
│   ├── BlogClient.tsx    # Search, category filters and infinite scroll
│   └── [slug]/           # Post page and its metadata
├── about/page.tsx        # About page and contact form
├── api/contact/route.ts  # Sends contact form messages with Nodemailer
├── sitemap.ts            # sitemap.xml with every page and post
├── robots.ts             # robots.txt
├── layout.tsx            # Root layout, metadata and icons
├── loading.tsx
└── not-found.tsx         # 404 page
components/               # Navbar, footer, hero, quote, features, FAQ, blog cards, reading progress
content/posts/            # Blog posts (Markdown)
lib/
├── posts.ts              # Reads and sorts the posts
└── site-url.ts           # Live address used by the sitemap and robots.txt
public/
├── blogs/                # Post cover images
├── favicon.ico           # Browser tab icon
└── apple-touch-icon.png  # Home screen icon
styles/globals.css        # Global styles
types/index.ts            # Post type
docs/screenshots/         # Images used in this README
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- [pnpm](https://pnpm.io/) (npm or yarn also work)
- A Gmail account with an [App Password](https://myaccount.google.com/apppasswords), if you want the contact form to send emails

### 1. Clone and install

```bash
git clone https://github.com/MuddasarGhafoor/Code-Notebook.git
cd Code-Notebook
pnpm install
```

### 2. Configure the environment

Copy [`.env.example`](.env.example) to `.env.local` and fill it in:

```env
EMAIL_USER=your-address@gmail.com
EMAIL_PASS=your-16-character-app-password
```

`EMAIL_USER` is both the account that sends the email and the inbox that receives messages. `EMAIL_PASS` must be a Gmail App Password (this needs 2-Step Verification turned on), not your normal Gmail password. The rest of the site works without these, and only the contact form needs them.

### 3. Run the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run Next.js linting |

## Writing a post

1. Add a cover image to `public/blogs/`.
2. Create a file in `content/posts/`. Its name becomes the URL, so `my-first-post.mdx` is published at `/blog/my-first-post`.
3. Start the file with front matter, then write the post in Markdown:

```markdown
---
title: "My First Post"
date: "2026-07-01"
excerpt: "A one or two sentence summary shown on the blog cards."
coverImage: "/blogs/my-first-post.png"
readTime: "5 min read"
category: "React"
author: "Your Name"
---

# My First Post

Write the article here. Tables, code blocks and task lists all work.
```

A new `category` gets its own filter on the blog page automatically. Posts use the `.mdx` extension but are rendered as Markdown, so raw HTML works but JSX components don't.

## Deployment

The live version runs on Vercel:

1. Import the repository into [Vercel](https://vercel.com/new).
2. Add the `EMAIL_USER` and `EMAIL_PASS` environment variables for the contact form.
3. Deploy.

The sitemap and robots.txt use Vercel's production address automatically. If you add a custom domain, set `NEXT_PUBLIC_SITE_URL` to it.

## Demo notice

The posts are AI-generated sample articles, written to show how the blog looks and works with real content.

## Known limitations

- The contact form has no spam protection or rate limiting.
- Form input is placed into the email's HTML without escaping. Escape it and use the visitor's address as `replyTo` before relying on the form.

## License

The source code is released under the [MIT License](LICENSE). © 2026 Muddasar Ali Ghafoor.

The post cover images in `public/blogs/` may include third-party artwork and are **not** covered by the license. The posts themselves are AI-generated sample content.

---

<div align="center">

Built by [MuddasarGhafoor](https://github.com/MuddasarGhafoor) · [Live demo](https://code-notebook-five.vercel.app/)

</div>
