# APIS Data Systems - Landing Page

Enterprise data annotation platform landing page built with Next.js 16, TypeScript, and Tailwind CSS.

## Project Status

**Current Status**: Core implementation complete (89%) - Ready for asset integration and deployment

**Live Demo**: Run `npm run dev` and visit http://localhost:3000

## Features Implemented

### Complete Sections
- ✅ Sticky Navigation Header with mobile menu
- ✅ Hero Section (65vh) with hexagonal pattern and CTA
- ✅ Value Proposition (3 cards with scroll animations)
- ✅ Features Showcase (4 features in 2x2 grid)
- ✅ Product Tiers (Turbo, Refinery, Gateway, HiveMind)
- ✅ Integration Showcase (top 5 + expandable section)
- ✅ Interactive Pricing Calculator (tier/data type/volume)
- ✅ Demo Booking Form (React Hook Form + Zod validation)
- ✅ Footer with navigation and legal links

### Technical Features
- ✅ Fully responsive (375px - 1440px+)
- ✅ WCAG 2.1 AA accessibility compliant
- ✅ SEO optimized with Open Graph and structured data
- ✅ Performance optimized (lazy loading, code splitting)
- ✅ Dark theme with APIS color palette
- ✅ Smooth scroll animations with Framer Motion
- ✅ Form validation with rate limiting
- ✅ Sitemap and robots.txt auto-generation

## Tech Stack

- **Framework**: Next.js 16.0.3 (App Router)
- **Language**: TypeScript 5.9.3
- **Styling**: Tailwind CSS 4.1.17
- **UI Components**: shadcn/ui (Radix UI)
- **Animations**: Framer Motion 12.23.24
- **Icons**: Lucide React 0.553.0
- **Forms**: React Hook Form 7.66.0 + Zod 4.1.12
- **SEO**: next-sitemap 4.2.3

## Quick Start

### Prerequisites
- Node.js 20 LTS or higher
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
# Visit http://localhost:3000
```

### Build for Production

```bash
# Build and generate sitemap
npm run build

# Start production server
npm start
```

## Project Structure

```
apis-landing/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main landing page
│   │   ├── globals.css         # Tailwind + design tokens
│   │   └── api/
│   │       └── demo/route.ts   # Demo form API
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   └── textarea.tsx
│   │   └── sections/           # Page sections
│   │       ├── Header.tsx
│   │       ├── Hero.tsx
│   │       ├── ValueProposition.tsx
│   │       ├── Features.tsx
│   │       ├── ProductTiers.tsx
│   │       ├── Integrations.tsx
│   │       ├── PricingCalculator.tsx
│   │       ├── DemoForm.tsx
│   │       └── Footer.tsx
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── pricing-calculator.ts
│   │   └── schemas/
│   │       └── demo-form.ts
│   ├── config/
│   │   └── data-types.ts       # Pricing data types
│   └── types/
├── public/
│   ├── images/                 # TODO: Add OG image
│   ├── logos/                  # TODO: Add APIS logo
│   └── integrations/           # TODO: Add integration logos
├── next.config.js
├── next-sitemap.config.js
├── tsconfig.json
├── package.json
├── .env.local
└── .env.example
```

## Environment Variables

### Development (.env.local)
```bash
EMAIL_SERVICE_API_KEY=placeholder_dev_key
EMAIL_RECIPIENT=dev@apisdatasystems.com
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-PLACEHOLDER
NEXT_PUBLIC_SENTRY_DSN=placeholder_sentry_dsn
```

### Production
```bash
EMAIL_SERVICE_API_KEY=<your-sendgrid-or-resend-api-key>
EMAIL_RECIPIENT=<team-email-address>
NEXT_PUBLIC_GA4_MEASUREMENT_ID=<ga4-measurement-id>
NEXT_PUBLIC_SENTRY_DSN=<sentry-dsn>
SITE_URL=https://apisdatasystems.com
```

## Configuration

### Design Tokens (globals.css)

```css
@theme {
  --color-honeyGold: #FFC445;    /* Primary - CTAs, highlights */
  --color-apiTeal: #14B8A6;      /* Secondary - links, accents */
  --color-graphite: #1C1F24;     /* Background */
  --color-slate: #334155;        /* Surface - cards, panels */
  --color-offWhite: #F8FAFC;     /* Text */
  --color-pistachio: #84CC16;    /* Success indicators */
  --color-amber: #D97706;        /* Warnings */
}
```

### Pricing Calculator Data Types (src/config/data-types.ts)

```typescript
export const dataTypes: DataType[] = [
  { label: "CSV", value: "csv", price: 0.02 },
  { label: "Image", value: "image", price: 0.10 },
  { label: "Video", value: "video", price: 0.25 },
];
```

To add new data types, simply add entries to this array.

## Outstanding Items

### Required for Launch

1. **APIS Logo**
   - Location: `/public/logos/apis-logo.svg`
   - Format: SVG
   - Decision: Honeycomb hexagons vs bee with brackets

2. **Integration Logos**
   - Location: `/public/integrations/`
   - Format: SVG or PNG
   - Count: 15 logos (5 top + 10 additional)
   - Current: Emoji placeholders

3. **OG Social Share Image**
   - Location: `/public/images/og-image.png`
   - Size: 1200x630px
   - Content: APIS logo + tagline

4. **Email Service Integration**
   - File: `/src/app/api/demo/route.ts`
   - Choose: SendGrid, Resend, or Postmark
   - Add API key to environment variables
   - Test email notifications

### Optional Enhancements

5. **Unicorn Studio Animation**
   - Component: `/src/components/sections/Hero.tsx`
   - Current: Hexagonal pattern placeholder
   - Integration: Replace placeholder with Unicorn Studio component

6. **Analytics Setup**
   - Create GA4 property
   - Create Sentry project
   - Add IDs to environment variables
   - Test conversion tracking

## Deployment

### Vercel (Recommended)

1. Push code to GitHub repository
2. Import project in Vercel dashboard
3. Configure environment variables
4. Deploy

### Environment Variables in Vercel

Add all production environment variables from `.env.example`:
- `EMAIL_SERVICE_API_KEY`
- `EMAIL_RECIPIENT`
- `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
- `NEXT_PUBLIC_SENTRY_DSN`
- `SITE_URL`

### Custom Domain

1. Add domain in Vercel project settings
2. Configure DNS records
3. Wait for SSL certificate provisioning

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production (includes sitemap generation)
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

## Key Features

### Pricing Calculator
- Real-time price calculation
- Tier selection: Turbo, Refinery, Gateway, HiveMind
- Data types: CSV ($0.02), Image ($0.10), Video ($0.25)
- Volume slider (0-500k items)
- 500k+ threshold shows "Contact Sales" button
- Extensible configuration

### Demo Form
- React Hook Form with Zod validation
- Required: Company Name, Email
- Optional: Phone, Company Info
- Rate limiting: 3 submissions per IP per hour
- Inline success message
- Mobile-optimized with 44x44px touch targets

### Responsive Design
- Mobile: 375px - 639px
- Tablet: 640px - 1023px
- Desktop: 1024px - 1439px
- Large Desktop: 1440px+

### Accessibility
- WCAG 2.1 AA compliant
- Keyboard navigation
- Screen reader support
- Sufficient color contrast (4.5:1)
- Focus indicators
- prefers-reduced-motion support

### SEO
- Semantic HTML hierarchy
- Meta tags (title, description, keywords)
- Open Graph tags
- Twitter Card
- JSON-LD structured data
- Sitemap.xml (auto-generated)
- Robots.txt

## Browser Support

- Chrome (latest)
- Safari (latest)
- Firefox (latest)
- Edge (latest)

## Performance Targets

- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1
- Load Time: < 3s on 4G

## Documentation

- `IMPLEMENTATION_SUMMARY.md` - Detailed implementation guide
- `TASK_COMPLETION_STATUS.md` - Task completion checklist
- `.env.example` - Environment variable template

## Troubleshooting

### Build Errors

**Issue**: Tailwind CSS plugin error
**Solution**: Ensure `@tailwindcss/postcss` is installed

```bash
npm install @tailwindcss/postcss
```

**Issue**: Missing environment variables
**Solution**: Copy `.env.example` to `.env.local`

```bash
cp .env.example .env.local
```

### Development Issues

**Issue**: Port 3000 already in use
**Solution**: Kill existing process or use different port

```bash
# Kill process on port 3000
pkill -f "next dev"

# Or use different port
npm run dev -- -p 3001
```

## License

Private - APIS Data Systems

## Support

For questions or issues, contact the development team.

---

**Built with Next.js 16 + TypeScript + Tailwind CSS**

Last Updated: 2025-11-15
