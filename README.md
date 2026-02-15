<div align="center">

# SaaS Unit Economics Calculator

**Simple calculator for CAC, LTV, and payback period with benchmark comparisons for SaaS founders**

![Next.js](https://img.shields.io/badge/Next.js-333?style=flat-square) ![Recharts](https://img.shields.io/badge/Recharts-333?style=flat-square) ![Vercel Edge Functions for sharing](https://img.shields.io/badge/Vercel%20Edge%20Functions%20for%20sharing-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-SaaS%20Platform-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

SaaS founders need quick marketing advice validation and want to check if their unit economics are viable before scaling

## Who Is This For?

Indie hackers, SaaS founders, startup marketers


## Inspiration & Source

This product was built to address **real user needs** discovered from community feedback:

- **r/SaaS**: [Drop your SaaS, I’ll give you marketing advice, for free.](https://reddit.com/r/SaaS/comments/1r4flpp/drop_your_saas_ill_give_you_marketing_advice_for/) (115 upvotes, 562 comments)

> Built because real people asked for it.


## Features

- **Input CAC, LTV, ARPU, Churn rate**
- **Visual payback period timeline**
- **Industry benchmark comparison (B2B vs B2C)**
- **Shareable report link generation**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js | Core dependency |
| Recharts | Core dependency |
| Vercel Edge Functions for sharing | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-saas-unit-economics-calcu.git
cd mvp-saas-unit-economics-calcu
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Input CAC, LTV, ARPU, Churn rate**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Visual payback period timeline**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Industry benchmark comparison (B2B vs B2C)**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
