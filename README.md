# Skillpath

Responsive online-course landing page with course cards, a testimonial slider and an FAQ accordion.

## Project Overview

**Skillpath** is a front-end website for a design and development course platform. Visitors read the platform's benefits, browse six courses, see student testimonials and get answers in an FAQ section.

This project was designed and developed end-to-end, including the page layout, reusable React components, the content data file and the scroll animations.

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS v4
- Motion (scroll animations)
- Swiper
- Remix Icon

### Hosting
- Vercel

## How It Works

1. Benefits, courses, FAQ items and footer links come from `src/constant/data.js`.
2. Testimonials run in a Swiper slider; the FAQ opens one answer at a time.
3. Shared Motion variants in `src/motion/animation.js` animate each section into view.

## Platform Features

### Course Content
- Hero section
- Six benefits (flexible schedule, expert instruction, practical projects and more)
- Six course cards: Web Design, Mobile App Development, Front-End, UI/UX, Graphic Design, Advanced JavaScript
- Testimonials slider
- FAQ accordion (first question open by default)

### Layout & Motion
- Responsive header with a mobile menu
- Reusable `Title` component for section headings
- `whileInView` animations on every section

## Main Pages

### Home (single page)
- Header → Hero → Benefits → Courses → Testimonials → FAQ → Footer

## Quick Start

Requires **Node.js 20+**.

```powershell
npm install
npm run dev              # http://localhost:5173
```

## Author

**Nijat Allahverdiyev** — Full Stack Developer
