# Lead Scoring Calculator

An interactive tool for calculating and visualising lead scores based on multiple criteria including engagement, demographics, and company fit.

## Features

- **Multi-dimensional scoring** across engagement, demographics, and company fit
- **Real-time score calculation** with visual feedback
- **Colour-coded priority indicators** (hot, warm, cold, unqualified)
- **Detailed breakdown** of scoring components
- **Clean, intuitive interface** for quick lead assessment
- **Fully responsive design**

## Live Demo

Visit [https://lead-scoring-calculator-swart.vercel.app](https://lead-scoring-calculator-swart.vercel.app)

## Tech Stack

- React 18
- Vite
- Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

## How It Works

The calculator combines two scoring dimensions:

### Behavioural Scoring
- Email opens (2 pts each)
- Email clicks (5 pts each)
- Website visits (3 pts each)
- Form submissions (10 pts each)

### Demographic Scoring
- Job title (5-20 pts)
- Company size (5-15 pts)
- Industry fit (5-15 pts)

### Scoring Thresholds
- **Hot Lead**: 80+ points
- **Warm Lead**: 50-79 points
- **Cold Lead**: 25-49 points
- **Unqualified**: <25 points

## Built By

[Edou Mota](https://github.com/TheDuGuy) - RevOps & Marketing Automation Specialist
