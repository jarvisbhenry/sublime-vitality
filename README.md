# Sublime Vitality - Premium Peptides Website

A modern, clean e-commerce website for Sublime Vitality, featuring premium peptides with individual product pages.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Deployment:** Vercel

## Features

- 🌿 Modern, clean design
- 📱 Fully responsive
- 🚀 Fast page loads with Next.js
- �_smooth animations
- 📄 Individual product pages with full details
- 🎯 SEO-friendly structure

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
gh repo create sublime-vitality --public --source=. --push
```

2. Connect to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Import the repository
   - Deploy!

## Project Structure

```
sublime-vitality/
├── src/
│   ├── app/
│   │   ├── page.js              # Homepage
│   │   ├── layout.js            # Root layout
│   │   ├── globals.css          # Global styles
│   │   ├── about/page.js        # About page
│   │   ├── contact/page.js      # Contact page
│   │   ├── faq/page.js          # FAQ page
│   │   └── products/
│   │       ├── page.js          # Products listing
│   │       └── [slug]/page.js   # Individual product pages
│   └── components/
│       ├── Header.js            # Navigation header
│       ├── Footer.js            # Site footer
│       ├── ProductCard.js       # Product grid card
│       └── ProductDetail.js     # Product detail page
├── public/
├── package.json
├── tailwind.config.js
└── next.config.js
```

## Products Included

- Tirzepatide, Semaglutide, Retatrutide (Weight Management)
- BPC-157, TB-500, BPC-157/TB-500, BPC-157/TB-500/GHK-Cu (Recovery)
- GHK-Cu, NAD+, Glutathione, MOTS-C (Anti-Aging & Energy)
- CJC-1295, Sermorelin, Tesamorelin, Ipamorelin, CJC-1295/Ipamorelin (Performance)
- HGH, IGF-1 LR3, PT-141, AOD-9604, Melanotan II (Specialty)

## License

MIT
