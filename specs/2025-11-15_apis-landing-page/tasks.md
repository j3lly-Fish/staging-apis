# Task Breakdown: APIS Data Systems Landing Page

## Overview
Total Task Groups: 18
Estimated Timeline: 8-12 weeks
Architecture: Next.js 14+ App Router, TypeScript, Tailwind CSS, shadcn/ui, Unicorn Studio, Framer Motion

## Execution Order Summary
1. Foundation & Setup (Phase 1)
2. Design System & Component Library (Phase 2)
3. Navigation & Layout (Phase 3)
4. Content Sections - Top to Bottom (Phases 4-11)
5. Responsive & Optimization (Phases 12-13)
6. Accessibility & SEO (Phases 14-15)
7. Analytics & Testing (Phases 16-17)
8. Deployment (Phase 18)

---

## Task List

### Phase 1: Project Foundation & Setup

#### Task Group 1.1: Initial Project Setup
**Dependencies:** None
**Estimated Time:** 2-3 hours

- [ ] 1.1.0 Complete project foundation setup
  - [ ] 1.1.1 Initialize Next.js 14+ project with TypeScript
    - Run: `npx create-next-app@latest apis-landing --typescript --tailwind --app --src-dir`
    - Verify App Router structure is created
    - Confirm TypeScript configuration is present
  - [ ] 1.1.2 Install core dependencies
    - `npm install framer-motion lucide-react @radix-ui/react-*`
    - `npm install react-hook-form @hookform/resolvers zod`
    - `npm install @vercel/analytics`
    - Verify package.json includes all required dependencies
  - [ ] 1.1.3 Install shadcn/ui CLI and initialize
    - Run: `npx shadcn-ui@latest init`
    - Configure components path, colors, and styling
    - Verify components.json is created
  - [ ] 1.1.4 Setup folder structure
    - Create: `/src/app`, `/src/components`, `/src/lib`, `/src/types`
    - Create subdirectories: `/src/components/ui`, `/src/components/sections`, `/src/components/forms`
    - Create: `/public/images`, `/public/logos`, `/public/integrations`
  - [ ] 1.1.5 Configure environment variables
    - Create `.env.local` with placeholders for email service API keys
    - Add `.env.example` for documentation
    - Add environment variables to `.gitignore`
  - [ ] 1.1.6 Initialize git repository (if not already initialized)
    - Run: `git init`
    - Create `.gitignore` with Next.js, Node.js, and environment files
    - Initial commit: "Initialize Next.js project for APIS landing page"

**Acceptance Criteria:**
- Next.js project runs successfully with `npm run dev`
- TypeScript compiles without errors
- All core dependencies installed
- Folder structure matches specification
- Git repository initialized with initial commit

**Blockers/Notes:**
- None - can proceed immediately

---

#### Task Group 1.2: Design Tokens & Tailwind Configuration
**Dependencies:** Task Group 1.1
**Estimated Time:** 1-2 hours

- [ ] 1.2.0 Complete design token configuration
  - [ ] 1.2.1 Write 2-4 focused tests for color token usage
    - Test custom color classes render correctly
    - Test font family application
    - Verify design token accessibility
  - [ ] 1.2.2 Extend Tailwind config with APIS color palette
    - Add custom colors to `tailwind.config.ts`:
      - `honeyGold: '#FFC445'` (primary)
      - `apiTeal: '#14B8A6'` (secondary)
      - `graphite: '#1C1F24'` (background)
      - `slate: '#334155'` (surface)
      - `offWhite: '#F8FAFC'` (text)
      - `pistachio: '#84CC16'` (success)
      - `amber: '#D97706'` (warning)
    - Configure color variants (hover, active states)
  - [ ] 1.2.3 Configure Space Grotesk font using next/font
    - Import Space Grotesk from Google Fonts
    - Add fallback fonts: system-ui, sans-serif
    - Configure font weights: 400, 500, 600, 700
    - Export font variable for use in components
  - [ ] 1.2.4 Setup responsive breakpoints
    - Configure breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1440px`
    - Match desktop-first approach for enterprise audience
  - [ ] 1.2.5 Create custom animation keyframes
    - Add fadeIn, slideUp, scaleIn animations
    - Configure timing functions for smooth entrances
    - Add prefers-reduced-motion support
  - [ ] 1.2.6 Document design tokens
    - Create `/src/styles/design-tokens.md` with color usage guidelines
    - Include typography scale and spacing system
    - Document animation usage patterns
  - [ ] 1.2.7 Run design token tests
    - Verify custom colors work in components
    - Test font loading in browser
    - Ensure animations respect reduced motion preferences

**Acceptance Criteria:**
- All 2-4 tests pass
- Custom color classes work (e.g., `bg-honeyGold`, `text-apiTeal`)
- Space Grotesk font loads correctly
- Responsive breakpoints function as expected
- Design tokens documented

**Blockers/Notes:**
- None - can proceed after Task Group 1.1

---

### Phase 2: Design System & Base Components

#### Task Group 2.1: shadcn/ui Component Installation
**Dependencies:** Task Group 1.2
**Estimated Time:** 1-2 hours

- [ ] 2.1.0 Complete shadcn/ui component setup
  - [ ] 2.1.1 Write 2-4 focused tests for base components
    - Test Button component renders with variants
    - Test Form component handles validation
    - Test Card component displays content correctly
  - [ ] 2.1.2 Install shadcn/ui Button component
    - Run: `npx shadcn-ui@latest add button`
    - Create Honey Gold variant for CTAs
    - Create API Teal variant for secondary actions
  - [ ] 2.1.3 Install Form components
    - Run: `npx shadcn-ui@latest add form input label textarea select`
    - Customize styling for dark theme (Graphite background)
    - Add focus states with API Teal accent
  - [ ] 2.1.4 Install Card component
    - Run: `npx shadcn-ui@latest add card`
    - Style for Slate surface color
    - Add hover states with subtle elevation
  - [ ] 2.1.5 Install Slider component (for pricing calculator)
    - Run: `npx shadcn-ui@latest add slider`
    - Customize track and thumb colors (Honey Gold)
  - [ ] 2.1.6 Install Accordion component (for integration showcase)
    - Run: `npx shadcn-ui@latest add accordion`
    - Style with smooth transitions
  - [ ] 2.1.7 Verify component accessibility
    - Test keyboard navigation on all components
    - Verify ARIA labels are present
    - Check color contrast ratios
  - [ ] 2.1.8 Run base component tests
    - Verify Button variants render correctly
    - Test Form validation displays errors
    - Ensure Card hover states work

**Acceptance Criteria:**
- All 2-4 tests pass
- All shadcn/ui components installed and styled
- Components match APIS color palette
- Keyboard navigation works on all interactive elements
- Accessibility attributes present

**Blockers/Notes:**
- None - can proceed after design tokens setup

---

#### Task Group 2.2: Base Layout & Typography System
**Dependencies:** Task Group 2.1
**Estimated Time:** 2-3 hours

- [ ] 2.2.0 Complete base layout structure
  - [ ] 2.2.1 Write 2-4 focused tests for layout components
    - Test RootLayout renders children correctly
    - Test typography scale is responsive
    - Test container max-width constraints
  - [ ] 2.2.2 Create root layout component
    - File: `/src/app/layout.tsx`
    - Apply Space Grotesk font globally
    - Set Graphite background color (#1C1F24)
    - Set Off-White text color (#F8FAFC)
    - Include metadata (title, description)
  - [ ] 2.2.3 Create typography component library
    - File: `/src/components/ui/typography.tsx`
    - Create Heading component (h1-h6) with responsive sizing
    - Create Paragraph component with line height optimization
    - Use clamp() for fluid typography scaling
  - [ ] 2.2.4 Setup global styles
    - File: `/src/app/globals.css`
    - Reset default styles
    - Apply smooth scrolling behavior
    - Set up CSS variables for colors and spacing
  - [ ] 2.2.5 Create container component
    - Max-width: 1440px for large screens
    - Responsive padding: 4rem desktop, 2rem tablet, 1rem mobile
    - Center content horizontally
  - [ ] 2.2.6 Create section wrapper component
    - Standard vertical spacing between sections (8rem desktop, 4rem mobile)
    - Dark/light section background options
  - [ ] 2.2.7 Run layout component tests
    - Verify RootLayout applies global styles
    - Test typography scales correctly across breakpoints
    - Ensure container constraints work

**Acceptance Criteria:**
- All 2-4 tests pass
- Root layout applies global font and colors
- Typography scales smoothly across screen sizes
- Container component centers content properly
- Global styles reset browser defaults

**Blockers/Notes:**
- None - can proceed after shadcn/ui component installation

---

### Phase 3: Navigation & Header

#### Task Group 3.1: Sticky Navigation Header
**Dependencies:** Task Group 2.2
**Estimated Time:** 3-4 hours

- [ ] 3.1.0 Complete navigation header
  - [ ] 3.1.1 Write 2-6 focused tests for navigation
    - Test header remains sticky on scroll
    - Test smooth scroll to sections works
    - Test mobile menu toggle functionality
    - Test background blur activates on scroll
  - [ ] 3.1.2 Create header component structure
    - File: `/src/components/sections/Header.tsx`
    - Fixed position with z-index for overlay
    - Transparent background initially, blur on scroll
    - Full-width with centered content container
  - [ ] 3.1.3 Add APIS logo placeholder
    - Create logo container with proper sizing
    - Add note: "Logo selection TBD - honeycomb hexagons vs bee with brackets"
    - Use SVG format for crisp rendering
    - Ensure logo is accessible (alt text)
  - [ ] 3.1.4 Implement navigation links
    - Links: Features, Products, Pricing, Demo
    - Smooth scroll to corresponding sections using scroll-behavior
    - Active state highlighting (API Teal underline)
    - Hover states with smooth transitions
  - [ ] 3.1.5 Add scroll-based background effect
    - Use Framer Motion or scroll event listener
    - Activate backdrop blur when scrolled > 50px
    - Smooth transition between transparent and blurred states
  - [ ] 3.1.6 Create mobile hamburger menu
    - Hamburger icon (lucide-react Menu icon)
    - Slide-out menu panel from right side
    - Overlay background with blur effect
    - Close button (lucide-react X icon)
    - Vertical navigation link stack
  - [ ] 3.1.7 Implement responsive behavior
    - Desktop: horizontal navigation (lg breakpoint and above)
    - Mobile/Tablet: hamburger menu (below lg breakpoint)
    - Ensure touch targets are 44x44px minimum on mobile
  - [ ] 3.1.8 Run navigation tests
    - Verify sticky header stays fixed on scroll
    - Test smooth scroll navigation
    - Verify mobile menu opens/closes
    - Test background blur effect

**Acceptance Criteria:**
- All 2-6 tests pass
- Header remains fixed at top during scroll
- Navigation links smooth scroll to sections
- Mobile menu functions correctly on small screens
- Background blur activates on scroll
- Logo placeholder ready for final asset

**Blockers/Notes:**
- BLOCKED: Final logo asset selection (honeycomb vs bee with brackets)
- Can proceed with placeholder logo

---

### Phase 4: Hero Section with Unicorn Studio

#### Task Group 4.1: Hero Layout & Structure
**Dependencies:** Task Group 3.1
**Estimated Time:** 4-5 hours

- [ ] 4.1.0 Complete hero section
  - [ ] 4.1.1 Write 2-6 focused tests for hero section
    - Test hero height is 60-70vh
    - Test loading skeleton displays before animation
    - Test CTA button scrolls to demo form
    - Test animation lazy loads
  - [ ] 4.1.2 Create hero section container
    - File: `/src/components/sections/Hero.tsx`
    - Height: 65vh (middle of 60-70vh range)
    - Full viewport width
    - Flexbox centering for content
    - Background: Graphite (#1C1F24)
  - [ ] 4.1.3 Implement loading skeleton
    - Hexagonal pattern matching brand theme
    - Pulse animation while loading
    - Prevent layout shift (maintain 65vh height)
    - Fade out when animation loads
  - [ ] 4.1.4 Integrate Unicorn Studio animation
    - Research Unicorn Studio npm package
    - Implement data-flow visualization (raw → labeled → audited)
    - Add lazy loading to defer until above fold
    - Implement error boundary for graceful failure
  - [ ] 4.1.5 Add mouse hover interactivity
    - Bind mouse move events to animation
    - Add hover effects on data flow nodes
    - Optimize performance (throttle events)
  - [ ] 4.1.6 Create hero text content
    - Headline: "From Raw to Reliable — Data You Can Trust"
      - Font: Space Grotesk, Bold
      - Color: Off-White with Honey Gold accent on "Reliable"
      - Size: clamp(2rem, 5vw, 3.5rem)
    - Subtext: "Turning messy data into meaningful intelligence — securely and at scale."
      - Font: Space Grotesk, Regular
      - Color: Off-White with reduced opacity (80%)
      - Size: clamp(1rem, 2.5vw, 1.25rem)
  - [ ] 4.1.7 Add "Book a Demo" CTA button
    - Button text: "Book a Demo"
    - Background: Honey Gold (#FFC445)
    - Text color: Graphite (dark for contrast)
    - Smooth scroll to demo form section on click
    - Hover state: slightly darker Honey Gold
    - Size: large (48px height minimum)
  - [ ] 4.1.8 Add scroll indicator
    - Animated chevron or arrow at bottom of hero
    - Subtle bounce animation
    - API Teal color (#14B8A6)
    - Fade out after user scrolls
  - [ ] 4.1.9 Optimize animation performance
    - Implement lazy loading with React.lazy or dynamic import
    - Preload critical animation assets
    - Monitor frame rate (target: 60fps)
    - Reduce complexity on mobile devices
  - [ ] 4.1.10 Run hero section tests
    - Verify height is correct (65vh)
    - Test loading skeleton displays
    - Verify CTA scrolls to demo form
    - Test animation lazy loads

**Acceptance Criteria:**
- All 2-6 tests pass
- Hero section is 65vh height
- Loading skeleton prevents layout shift
- Unicorn Studio animation loads and is interactive
- Mouse hover effects work smoothly
- Headline and subtext display correctly with proper styling
- CTA button scrolls smoothly to demo form
- Scroll indicator visible and functional
- Performance target: 60fps animation

**Blockers/Notes:**
- May require additional research on Unicorn Studio integration
- Animation asset files may need to be provided

---

### Phase 5: Value Proposition Section

#### Task Group 5.1: Value Props Content & Design
**Dependencies:** Task Group 4.1
**Estimated Time:** 3-4 hours

- [ ] 5.1.0 Complete value proposition section
  - [ ] 5.1.1 Write 2-5 focused tests for value props
    - Test three value prop cards render
    - Test entrance animations trigger on scroll
    - Test hexagonal visual accents display
    - Test card hover effects work
  - [ ] 5.1.2 Create value proposition section container
    - File: `/src/components/sections/ValueProposition.tsx`
    - Section background: slightly lighter than Graphite (subtle variation)
    - Padding: 8rem top/bottom on desktop, 4rem on mobile
  - [ ] 5.1.3 Create section headline
    - Optional headline: "Why APIS Data Systems?"
    - Or go directly to cards without section headline
    - Use Space Grotesk, semibold
  - [ ] 5.1.4 Create three value prop cards
    - Card 1: Transparency in Pricing and Data Handling
      - Icon: Lucide React "Eye" or "Shield" with API Teal color
      - Headline: "Complete Transparency"
      - Description: "Open pricing, clear data handling policies, and no hidden fees. You always know what you're getting."
      - Background: Slate (#334155)
      - Hexagonal accent border or corner decoration
    - Card 2: Data Compliance
      - Icon: Lucide React "CheckCircle" or "Lock" with API Teal color
      - Headline: "Enterprise-Grade Compliance"
      - Description: "PCI-DSS and GDPR certified. Your data security and regulatory requirements are our priority."
      - Badge visuals: PCI-DSS, GDPR logos (if available)
      - Background: Slate (#334155)
      - Hexagonal accent border or corner decoration
    - Card 3: Data Quality
      - Icon: Lucide React "Star" or "Award" with API Teal color
      - Headline: "Expert-Curated Intelligence"
      - Description: "Professional annotators, not gig labor. Every dataset benefits from skilled, passionate humans."
      - Background: Slate (#334155)
      - Hexagonal accent border or corner decoration
  - [ ] 5.1.5 Implement card layout
    - Desktop: 3-column grid with equal width
    - Tablet: 2-column grid (third card spans below)
    - Mobile: single column stack
    - Gap: 2rem between cards
  - [ ] 5.1.6 Add hexagonal visual theme elements
    - SVG hexagon decorations in corners or backgrounds
    - Honey Gold or API Teal colored hexagons
    - Subtle, non-distracting placement
  - [ ] 5.1.7 Implement scroll-triggered entrance animations
    - Use Framer Motion `useInView` hook
    - Fade in + slide up effect
    - Stagger animation (each card animates slightly after previous)
    - Respect prefers-reduced-motion
  - [ ] 5.1.8 Add hover effects
    - Subtle scale (1.02) on hover
    - Glow effect with API Teal shadow
    - Smooth transition (300ms)
  - [ ] 5.1.9 Run value props tests
    - Verify all three cards render
    - Test entrance animations on scroll
    - Verify hexagonal accents display
    - Test hover effects

**Acceptance Criteria:**
- All 2-5 tests pass
- Three value prop cards display correctly
- Hexagonal visual theme elements present
- Scroll-triggered animations work smoothly
- Cards are responsive across breakpoints
- Hover effects enhance interactivity

**Blockers/Notes:**
- Compliance badge assets (PCI-DSS, GDPR logos) may be needed

---

### Phase 6: Features Showcase Section

#### Task Group 6.1: Feature Cards Implementation
**Dependencies:** Task Group 5.1
**Estimated Time:** 3-4 hours

- [ ] 6.1.0 Complete features showcase section
  - [ ] 6.1.1 Write 2-5 focused tests for features
    - Test four feature cards render
    - Test 2x2 grid layout on desktop
    - Test icons display correctly
    - Test scroll animations trigger
  - [ ] 6.1.2 Create features section container
    - File: `/src/components/sections/Features.tsx`
    - Section background: Graphite (#1C1F24)
    - Padding: 8rem top/bottom on desktop, 4rem on mobile
  - [ ] 6.1.3 Create section headline
    - Headline: "Built for AI/ML Teams"
    - Subtext: "Everything you need to transform raw data into reliable intelligence"
    - Center-aligned
  - [ ] 6.1.4 Create four feature cards
    - Feature 1: Real-time Analytics Dashboard (NOTE: Name may need clarification)
      - Icon: Lucide React "BarChart3" or "Activity"
      - Headline: "Real-time Analytics Dashboard"
      - Description: Placeholder - "Track annotation progress, quality metrics, and team performance in real-time."
      - Note: Content TBD - may need to align with data annotation focus
    - Feature 2: Integration Data Compliance
      - Icon: Lucide React "Shield" or "Lock"
      - Headline: "Integration Data Compliance"
      - Description: Placeholder - "Enterprise-grade security and certification management across all integrations."
    - Feature 3: Collaborative Workspaces
      - Icon: Lucide React "Users" or "GitBranch"
      - Headline: "Collaborative Workspaces"
      - Description: Placeholder - "Team-based annotation workflows with role-based access and review processes."
    - Feature 4: API Access
      - Icon: Lucide React "Code" or "Braces"
      - Headline: "API Access"
      - Description: Placeholder - "Programmatic integration with your ML pipelines via REST API and SDKs."
  - [ ] 6.1.5 Implement feature card styling
    - Background: Slate (#334155) with subtle border
    - Icon: API Teal (#14B8A6) background circle
    - Headline: Space Grotesk, semibold, Off-White
    - Description: smaller font, Off-White with 80% opacity
    - Padding: 2rem inside cards
    - Border radius: 12px
  - [ ] 6.1.6 Create feature grid layout
    - Desktop: 2x2 grid (2 columns, 2 rows)
    - Tablet: 2 columns, 2 rows (maintain grid)
    - Mobile: single column stack (4 rows)
    - Gap: 2rem between cards
  - [ ] 6.1.7 Add honeycomb/circuit visual theme
    - Subtle hexagon or circuit pattern in card backgrounds
    - Or honeycomb SVG decorations
    - Keep subtle to not distract from content
  - [ ] 6.1.8 Implement scroll-triggered animations
    - Use Framer Motion `useInView` hook
    - Stagger animation (cards animate in sequence)
    - Fade in + scale effect
    - Respect prefers-reduced-motion
  - [ ] 6.1.9 Add simple hover effects
    - Subtle elevation increase (box shadow)
    - Icon color shift to Honey Gold on hover
    - Smooth transition (250ms)
  - [ ] 6.1.10 Run features section tests
    - Verify all four cards render
    - Test 2x2 grid on desktop
    - Verify icons display
    - Test scroll animations

**Acceptance Criteria:**
- All 2-5 tests pass
- Four feature cards display in 2x2 grid on desktop
- Icons render correctly with proper styling
- Card descriptions are clear and scannable
- No "Learn More" links (kept simple)
- Hover effects work smoothly
- Responsive layout stacks properly on mobile

**Blockers/Notes:**
- BLOCKED: Feature descriptions/copy need stakeholder input
- "Real-time Analytics Dashboard" name may need revision to match data annotation focus
- Can proceed with placeholder copy

---

### Phase 7: Product Tiers Section

#### Task Group 7.1: Product Tier Cards
**Dependencies:** Task Group 6.1
**Estimated Time:** 3-4 hours

- [ ] 7.1.0 Complete product tiers section
  - [ ] 7.1.1 Write 2-6 focused tests for tiers
    - Test four tier cards render
    - Test horizontal layout on desktop
    - Test tier progression visual hierarchy
    - Test bullet points display correctly
  - [ ] 7.1.2 Create product tiers section container
    - File: `/src/components/sections/ProductTiers.tsx`
    - Section background: slightly lighter variation of Graphite
    - Padding: 8rem top/bottom on desktop, 4rem on mobile
  - [ ] 7.1.3 Create section headline
    - Headline: "Solutions for Every Stage"
    - Subtext: "From rapid prototyping to enterprise-scale MLOps"
    - Center-aligned
  - [ ] 7.1.4 Create Turbo tier card
    - Tier badge: "TURBO" (small badge at top)
    - Headline: "Upload and go. Instant labeling, no red tape."
    - Key features (bullet points):
      - "Instant labeling for simple tasks"
      - "Preset data types (CSV, Image, Video)"
      - "Fast turnaround within SLAs"
      - "Perfect for rapid prototyping"
    - Background: Slate (#334155)
    - Accent color: Honey Gold border top
  - [ ] 7.1.5 Create Refinery tier card
    - Tier badge: "REFINERY" (small badge at top)
    - Headline: "Quality-controlled, evaluated, and governed data pipelines."
    - Key features (bullet points):
      - "95% accuracy guarantee with QA"
      - "Flag labels for review anytime"
      - "3 evaluation metrics before/after"
      - "Any dataset type supported"
    - Background: Slate (#334155)
    - Accent color: API Teal border top
    - Visual indicator: "Popular" or "Recommended" badge (optional)
  - [ ] 7.1.6 Create Gateway tier card
    - Tier badge: "GATEWAY" (small badge at top)
    - Headline: "Enterprise-grade compliance and security, connected to your infrastructure."
    - Key features (bullet points):
      - "Compliance consulting included"
      - "Snowflake, Vertex AI, Databricks integrations"
      - "Dedicated account manager (Beekeeper)"
      - "Continuous import/export workflows"
    - Background: Slate (#334155)
    - Accent color: Pistachio border top
  - [ ] 7.1.7 Create HiveMind tier card
    - Tier badge: "HIVEMIND" (small badge at top)
    - Headline: "Continuous learning. Automated evaluation and retraining."
    - Key features (bullet points):
      - "Fully integrated into model endpoints"
      - "Automatic retraining and evaluation"
      - "Virtual MLOps outsourcing"
      - "Long-term partnership (5+ year contracts)"
    - Background: Slate (#334155) with subtle gradient
    - Accent color: Honey Gold border top
    - Visual indicator: "Premium" badge
  - [ ] 7.1.8 Implement horizontal card layout
    - Desktop: 4 cards in single row (equal width)
    - Large tablet: 2x2 grid
    - Mobile: single column stack
    - Gap: 1.5rem between cards
  - [ ] 7.1.9 Add visual hierarchy for tier progression
    - Subtle size or elevation increase from Turbo → HiveMind
    - Or keep equal size with accent color progression
    - Center card (Refinery or Gateway) slightly emphasized
  - [ ] 7.1.10 Add hover effects
    - Scale effect (1.03) on hover
    - Accent border color glow
    - Smooth transition (300ms)
  - [ ] 7.1.11 Implement scroll animations
    - Stagger entrance from left to right
    - Fade in + slide up effect
    - Respect prefers-reduced-motion
  - [ ] 7.1.12 Run product tiers tests
    - Verify all four tier cards render
    - Test horizontal layout on desktop
    - Verify visual hierarchy
    - Test bullet points display

**Acceptance Criteria:**
- All 2-6 tests pass
- All 4 product tiers display with correct headlines
- Key features listed as bullet points (3-4 per tier)
- Horizontal layout on desktop, stacked on mobile
- Visual progression shows tier advancement
- Hover effects enhance interactivity
- Scroll animations work smoothly

**Blockers/Notes:**
- None - all tier content provided in design concepts

---

### Phase 8: Integration Showcase Section

#### Task Group 8.1: Integration Grid & Expansion
**Dependencies:** Task Group 7.1
**Estimated Time:** 3-4 hours

- [ ] 8.1.0 Complete integration showcase section
  - [ ] 8.1.1 Write 2-5 focused tests for integrations
    - Test top 5 integration logos render
    - Test expansion toggle works
    - Test logo hover effects (grayscale to color)
    - Test responsive grid layout
  - [ ] 8.1.2 Create integration showcase section container
    - File: `/src/components/sections/Integrations.tsx`
    - Section background: Graphite (#1C1F24)
    - Padding: 8rem top/bottom on desktop, 4rem on mobile
  - [ ] 8.1.3 Create section headline
    - Headline: "Integrates With Your Stack"
    - Subtext: "Connect seamlessly to your data infrastructure and ML platforms"
    - Center-aligned
  - [ ] 8.1.4 Add top 5 integration logos
    - Logo placeholders for:
      1. Snowflake
      2. Vertex AI (Google)
      3. Databricks
      4. AWS SageMaker (suggested)
      5. Azure ML (suggested)
    - Note: Specific integrations TBD - need final list from stakeholder
    - Logo format: SVG or WebP optimized
    - Size: consistent dimensions (e.g., 120px width)
  - [ ] 8.1.5 Implement logo styling
    - Initial state: grayscale filter
    - Hover state: full color with smooth transition
    - Or: initial state full color with glow on hover
    - Background: Slate (#334155) rounded container per logo
    - Padding: 1.5rem inside containers
  - [ ] 8.1.6 Create top 5 grid layout
    - Desktop: 5 logos in single row
    - Tablet: 3 columns, 2 rows (5th logo centered)
    - Mobile: 2 columns, stacked
    - Gap: 2rem between logo containers
    - Center-aligned grid
  - [ ] 8.1.7 Implement "View All Integrations" expansion
    - Button: "View All Integrations" with API Teal accent
    - Expandable section below (Accordion or toggle)
    - Additional 10-15 integration logos in expanded section
    - Same styling as top 5 logos
    - Smooth expand/collapse animation
  - [ ] 8.1.8 Populate expanded integrations
    - Add additional logos (placeholders):
      - PostgreSQL, MongoDB, BigQuery, Redshift, S3
      - TensorFlow, PyTorch, Hugging Face
      - Airflow, MLflow, Kubeflow
      - Slack, Jira (workflow integrations)
    - Maintain consistent grid layout in expanded state
  - [ ] 8.1.9 Optimize logo loading
    - Use Next.js Image component for automatic optimization
    - Lazy load expanded integration logos
    - Preload top 5 logos for immediate display
  - [ ] 8.1.10 Add hover micro-interactions
    - Subtle scale (1.05) on hover
    - Glow effect with API Teal shadow
    - Smooth transition (250ms)
  - [ ] 8.1.11 Run integration showcase tests
    - Verify top 5 logos render
    - Test expansion toggle
    - Verify hover effects
    - Test grid layout responsiveness

**Acceptance Criteria:**
- All 2-5 tests pass
- Top 5 integration logos display prominently
- Logo hover effects work (grayscale to color or glow)
- "View All Integrations" expansion functions correctly
- Grid layout is responsive across breakpoints
- Logo images are optimized for performance

**Blockers/Notes:**
- BLOCKED: Need final list of top 5 integrations from stakeholder
- BLOCKED: Integration logo assets (SVG or PNG files)
- Can proceed with placeholder logos

---

### Phase 9: Interactive Pricing Calculator

#### Task Group 9.1: Pricing Calculator UI
**Dependencies:** Task Group 8.1
**Estimated Time:** 5-6 hours

- [ ] 9.1.0 Complete pricing calculator
  - [ ] 9.1.1 Write 2-8 focused tests for pricing calculator
    - Test tier selection updates calculation
    - Test data type selection updates price
    - Test volume slider updates estimate
    - Test 500k+ threshold shows "Contact Sales"
    - Test disclaimer shows for non-Turbo tiers
    - Test input validation works
  - [ ] 9.1.2 Create pricing calculator section container
    - File: `/src/components/sections/PricingCalculator.tsx`
    - Section background: slightly lighter variation of Graphite
    - Padding: 8rem top/bottom on desktop, 4rem on mobile
  - [ ] 9.1.3 Create section headline and subtext
    - Headline: "Transparent Pricing for Every Stage of AI Development"
    - Subtext: "Whether you're an enterprise or a startup, Apis makes quality measurable — and pricing predictable."
    - Center-aligned
    - Honey Gold accent on key words
  - [ ] 9.1.4 Design calculator UI layout
    - Desktop: single card/panel with all controls
    - Mobile: vertical stack of controls
    - Background: Slate (#334155)
    - Border radius: 16px
    - Padding: 3rem inside
  - [ ] 9.1.5 Implement tier selection
    - Component: Radio buttons or tab interface
    - Options: Turbo, Refinery, Gateway, HiveMind
    - Active state: Honey Gold accent
    - Layout: horizontal on desktop, stacked on mobile
  - [ ] 9.1.6 Implement data type selector
    - Component: shadcn/ui Select component
    - Options:
      - CSV - $0.02/item
      - Image - $0.10/item
      - Video - $0.25/item
    - Display price per item in dropdown
    - Store as extensible config array for future data types
  - [ ] 9.1.7 Create volume slider and input
    - Component: shadcn/ui Slider component
    - Range: 0 - 500,000 items
    - Dual input: slider + manual text input
    - Sync both inputs (slider ↔ text input)
    - Text input validation: numbers only, max 500k
    - Slider track: Honey Gold
  - [ ] 9.1.8 Implement price calculation logic
    - File: `/src/lib/pricing-calculator.ts`
    - Function: `calculatePrice(tier, dataType, volume)`
    - Formula: `volume * dataTypePrice`
    - Return formatted price string (e.g., "$1,234.56")
    - Handle 500k+ threshold: return "Contact Sales"
  - [ ] 9.1.9 Display calculated price
    - Large, prominent display
    - Font size: clamp(2rem, 4vw, 3rem)
    - Color: Honey Gold (#FFC445)
    - Format: "$X,XXX.XX" or "Contact Sales" button
    - Update in real-time as inputs change
  - [ ] 9.1.10 Add 500k+ threshold "Contact Sales" button
    - Condition: volume > 500,000
    - Replace price display with CTA button
    - Button text: "Contact Sales for Enterprise Pricing"
    - Button style: Honey Gold background
    - Click: scroll to demo form
  - [ ] 9.1.11 Implement tier-specific disclaimer
    - Show disclaimer for Refinery, Gateway, HiveMind only
    - Hide disclaimer for Turbo (Turbo prices are final)
    - Text: "Final Prices may vary depending on project scope."
    - Font size: small (0.875rem)
    - Color: Off-White with 60% opacity
    - Position: below price display
  - [ ] 9.1.12 Make calculator extensible
    - Store data types in config file: `/src/config/data-types.ts`
    - Format: `{ label: 'CSV', price: 0.02, value: 'csv' }`
    - Easy to add new types by updating config array
  - [ ] 9.1.13 Add input validation
    - Volume input: numbers only, no negative values
    - Max volume: 500,000 (enforce in slider and text input)
    - Show validation errors below inputs
  - [ ] 9.1.14 Implement mobile-responsive layout
    - Desktop: all controls in single row or compact grid
    - Tablet: 2-column layout
    - Mobile: vertical stack
    - Ensure touch targets are 44x44px minimum
  - [ ] 9.1.15 Run pricing calculator tests
    - Verify tier selection updates calculation
    - Test data type changes update price
    - Test volume slider updates estimate
    - Verify 500k+ shows "Contact Sales"
    - Test disclaimer displays for non-Turbo tiers
    - Test validation works

**Acceptance Criteria:**
- All 2-8 tests pass
- Tier selection works (Turbo, Refinery, Gateway, HiveMind)
- Data type selector includes CSV, Image, Video with correct prices
- Volume slider and text input sync correctly
- Price calculation is accurate and updates in real-time
- 500k+ threshold triggers "Contact Sales" button
- Disclaimer shows only for non-Turbo tiers
- Calculator is extensible (easy to add new data types)
- Mobile layout is touch-friendly
- Input validation prevents invalid entries

**Blockers/Notes:**
- None - all pricing specifications provided

---

### Phase 10: Demo Booking Form

#### Task Group 10.1: Form Implementation with Email Integration
**Dependencies:** Task Group 9.1
**Estimated Time:** 5-6 hours

- [ ] 10.1.0 Complete demo booking form
  - [ ] 10.1.1 Write 2-8 focused tests for demo form
    - Test form validation with Zod schema
    - Test required fields show errors
    - Test email validation (RFC 5322)
    - Test form submission sends email
    - Test success message displays
    - Test loading state during submission
    - Test rate limiting prevents spam
  - [ ] 10.1.2 Create demo form section container
    - File: `/src/components/sections/DemoForm.tsx`
    - Section background: Graphite (#1C1F24)
    - Padding: 8rem top/bottom on desktop, 4rem on mobile
    - Section ID: "demo" (for smooth scroll navigation)
  - [ ] 10.1.3 Create section headline
    - Headline: "Ready to Transform Your Data?"
    - Subtext: "Book a demo to see how APIS can accelerate your AI development"
    - Center-aligned
  - [ ] 10.1.4 Setup React Hook Form with Zod schema
    - File: `/src/lib/schemas/demo-form.ts`
    - Schema fields:
      - companyName: string, required, min 2 characters
      - email: string, required, email format (RFC 5322)
      - phone: string, optional (or required - TBD)
      - companyInfo: string, optional, max 500 characters
    - Export typed schema for form validation
  - [ ] 10.1.5 Create form component
    - File: `/src/components/forms/DemoBookingForm.tsx`
    - Use shadcn/ui Form components (Input, Label, Textarea)
    - Implement useForm hook with zodResolver
    - Dark theme styling (Graphite background, Off-White text)
  - [ ] 10.1.6 Implement form fields
    - Company Name:
      - Input type: text
      - Placeholder: "Your Company Name"
      - Required field indicator (asterisk)
      - Error message below field
    - Email:
      - Input type: email
      - Placeholder: "your.email@company.com"
      - Required field indicator
      - Validation: RFC 5322 email regex
      - Error message below field
    - Phone:
      - Input type: tel
      - Placeholder: "+1 (555) 123-4567"
      - Optional or required (TBD - need stakeholder input)
      - Error message below field (if required)
    - Company Size/Info:
      - Textarea component
      - Placeholder: "Tell us about your data annotation needs..."
      - Optional field
      - Max 500 characters
      - Character count indicator
  - [ ] 10.1.7 Add field validation with error messages
    - Display inline errors below each field
    - Error color: Amber (#D97706)
    - Show errors on blur or submit attempt
    - Clear errors when user corrects input
  - [ ] 10.1.8 Create submit button
    - Text: "Book a Demo"
    - Background: Honey Gold (#FFC445)
    - Text color: Graphite (dark for contrast)
    - Loading state: spinner + "Sending..." text
    - Disabled state during submission
    - Size: large (48px height minimum)
  - [ ] 10.1.9 Create email API route
    - File: `/src/app/api/demo/route.ts`
    - Method: POST
    - Validate request body with Zod schema
    - Implement rate limiting (max 3 submissions per IP per hour)
    - Call email service API (SendGrid/Resend/Postmark)
    - Return success/error response
  - [ ] 10.1.10 Integrate email service
    - Research free tier options: SendGrid, Resend, Postmark
    - Note: Service selection TBD - need stakeholder preference
    - Install SDK: `npm install @sendgrid/mail` (or alternative)
    - Configure API key in environment variables
    - Create email template with submission data
    - Send to: team email address (configure in .env)
  - [ ] 10.1.11 Implement form submission logic
    - On submit: validate form with Zod
    - If valid: call API route with fetch
    - Show loading state (disable button, show spinner)
    - Handle success: display success message
    - Handle errors: show error message, re-enable form
  - [ ] 10.1.12 Create success message component
    - Replace form with inline success message (not modal)
    - Message: "Thanks! We'll be in touch within 24 hours."
    - Icon: Lucide React "CheckCircle" with Pistachio color
    - Additional text: "Check your email for confirmation"
    - Reset option: small "Submit another request" link (optional)
  - [ ] 10.1.13 Implement rate limiting
    - Client-side: disable submit button for 60 seconds after submission
    - Server-side: track submissions by IP address
    - Max: 3 submissions per IP per hour
    - Return 429 status code if limit exceeded
    - Display user-friendly error message
  - [ ] 10.1.14 Style for mobile-friendly touch targets
    - All inputs: minimum 48px height
    - Touch targets: 44x44px minimum (especially submit button)
    - Adequate spacing between fields (1.5rem)
    - Large tap area for submit button
  - [ ] 10.1.15 Add error handling
    - Network errors: "Something went wrong. Please try again."
    - Validation errors: field-specific messages
    - Rate limit errors: "Too many requests. Please wait and try again."
    - Email service errors: "Unable to send. Please email us directly at contact@apisdatasystems.com"
  - [ ] 10.1.16 Run demo form tests
    - Verify validation with Zod schema
    - Test required fields show errors
    - Test email validation
    - Test form submission
    - Verify success message displays
    - Test rate limiting

**Acceptance Criteria:**
- All 2-8 tests pass
- Form validates correctly with Zod schema
- Required fields (Company Name, Email) enforced
- Email validation uses RFC 5322 compliant regex
- Form submits successfully and sends email notification
- Success message displays inline after submission
- Loading state shows during submission
- Rate limiting prevents spam (3 per hour per IP)
- Mobile touch targets are 44x44px minimum
- Error messages are clear and actionable

**Blockers/Notes:**
- BLOCKED: Email service selection (SendGrid/Resend/Postmark)
- BLOCKED: Phone field requirement (required vs optional)
- BLOCKED: Team email address for notifications
- Can proceed with placeholder email service integration

---

### Phase 11: Footer Section

#### Task Group 11.1: Footer Implementation
**Dependencies:** Task Group 10.1
**Estimated Time:** 2-3 hours

- [ ] 11.1.0 Complete footer section
  - [ ] 11.1.1 Write 2-4 focused tests for footer
    - Test footer renders with correct content
    - Test navigation links scroll to sections
    - Test copyright year is dynamic
    - Test responsive layout works
  - [ ] 11.1.2 Create footer component
    - File: `/src/components/sections/Footer.tsx`
    - Background: Graphite (#1C1F24)
    - Border top: subtle Slate (#334155) line
    - Padding: 4rem top/bottom, 2rem on mobile
  - [ ] 11.1.3 Add company branding
    - APIS Data Systems logo (same as header)
    - Tagline: "From Raw to Reliable — Governed Data for Smarter AI"
    - Font: Space Grotesk, smaller size
    - Color: Off-White with 80% opacity
  - [ ] 11.1.4 Create footer navigation links
    - Echo main navigation: Features, Products, Pricing, Demo
    - Smooth scroll to corresponding sections
    - Hover state: API Teal underline
    - Layout: horizontal list on desktop, stacked on mobile
  - [ ] 11.1.5 Add legal links
    - Privacy Policy (placeholder link or "#")
    - Terms of Service (placeholder link or "#")
    - Note: Add actual links when legal pages are available
    - Layout: separate section or integrated with nav
  - [ ] 11.1.6 Add copyright notice
    - Text: "© 2025 APIS Data Systems. All rights reserved."
    - Dynamic year: use JavaScript `new Date().getFullYear()`
    - Font size: small (0.875rem)
    - Color: Off-White with 60% opacity
  - [ ] 11.1.7 Add social proof elements (optional)
    - Social media icons if channels are active
    - Certification badges (PCI-DSS, GDPR, SOC 2)
    - Note: Optional - include only if assets available
  - [ ] 11.1.8 Implement responsive footer layout
    - Desktop: multi-column grid (logo left, nav center, legal right)
    - Tablet: 2-column layout
    - Mobile: single column stack (center-aligned)
    - Ensure adequate spacing and readability
  - [ ] 11.1.9 Run footer tests
    - Verify footer renders
    - Test navigation links scroll
    - Verify copyright year is current
    - Test responsive layout

**Acceptance Criteria:**
- All 2-4 tests pass
- Footer displays company branding and tagline
- Navigation links scroll smoothly to sections
- Legal links present (even if placeholder)
- Copyright year updates dynamically
- Responsive layout works across breakpoints
- Styling matches overall design system

**Blockers/Notes:**
- Legal page links may be placeholders initially
- Social media icons optional (only if channels are active)

---

### Phase 12: Responsive Design & Mobile Optimization

#### Task Group 12.1: Cross-Device Responsiveness
**Dependencies:** Task Group 11.1
**Estimated Time:** 4-5 hours

- [ ] 12.1.0 Complete responsive design implementation
  - [ ] 12.1.1 Write 2-6 focused tests for responsive design
    - Test mobile breakpoints work correctly
    - Test hero animation performs on mobile
    - Test mobile navigation menu functions
    - Test pricing calculator is usable on mobile
    - Test form touch targets are 44x44px
  - [ ] 12.1.2 Audit all sections for mobile breakpoints
    - Test each section at: 375px, 640px, 768px, 1024px, 1440px
    - Identify layout issues, text overflow, or broken grids
    - Document issues in checklist
  - [ ] 12.1.3 Optimize hero animation for mobile
    - Reduce animation complexity on small screens
    - Test performance on mobile devices (target: 30fps minimum)
    - Consider static fallback image for very small screens
    - Ensure touch interactions work (not just mouse hover)
  - [ ] 12.1.4 Verify mobile navigation menu
    - Test hamburger menu opens/closes smoothly
    - Verify overlay background works
    - Test navigation links close menu on click
    - Ensure menu is accessible via keyboard
  - [ ] 12.1.5 Adjust typography scale for mobile
    - Review all heading sizes on mobile
    - Ensure clamp() functions work correctly
    - Adjust line heights for readability on small screens
    - Test body text is minimum 16px (prevent zoom on iOS)
  - [ ] 12.1.6 Verify 44x44px touch targets
    - Audit all buttons, links, and interactive elements
    - Ensure minimum 44x44px tap targets on mobile
    - Add adequate spacing between interactive elements
    - Test on actual mobile device (not just browser DevTools)
  - [ ] 12.1.7 Optimize pricing calculator for mobile
    - Stack all controls vertically on mobile
    - Ensure slider is easily draggable on touchscreen
    - Test text input is easy to type in on mobile keyboard
    - Verify price display is clearly visible
  - [ ] 12.1.8 Test form usability on mobile
    - Verify all form fields are easy to tap
    - Test mobile keyboard displays correctly (email, tel, text)
    - Ensure submit button is easily tappable
    - Test success message is readable on small screens
  - [ ] 12.1.9 Review grid layouts on tablet
    - Test value props, features, tiers on tablet (768px-1024px)
    - Adjust column counts for optimal readability
    - Ensure no awkward gaps or overflow
  - [ ] 12.1.10 Test on multiple devices
    - iPhone SE (375px width)
    - iPhone 14 Pro (393px width)
    - iPad (768px width)
    - Desktop (1440px+ width)
    - Use real devices or browser DevTools device emulation
  - [ ] 12.1.11 Fix identified responsive issues
    - Address all layout issues from audit
    - Adjust breakpoints as needed
    - Refine spacing and sizing
  - [ ] 12.1.12 Run responsive design tests
    - Verify mobile breakpoints work
    - Test hero animation on mobile
    - Verify mobile menu functions
    - Test calculator usability on mobile
    - Verify touch targets are correct size

**Acceptance Criteria:**
- All 2-6 tests pass
- All sections responsive across breakpoints (375px - 1440px+)
- Hero animation performs well on mobile (30fps minimum)
- Mobile navigation menu fully functional
- Typography scales smoothly with clamp()
- All touch targets meet 44x44px minimum
- Pricing calculator is usable on mobile
- Demo form is touch-friendly
- Tested on multiple device sizes

**Blockers/Notes:**
- Requires testing on real devices for accurate touch target validation

---

### Phase 13: Performance Optimization

#### Task Group 13.1: Performance Tuning & Lighthouse Audit
**Dependencies:** Task Group 12.1
**Estimated Time:** 4-5 hours

- [ ] 13.1.0 Complete performance optimization
  - [ ] 13.1.1 Write 2-6 focused tests for performance
    - Test lazy loading works for below-fold sections
    - Test Unicorn Studio animation lazy loads
    - Test code splitting reduces bundle size
    - Test images are optimized
    - Test Lighthouse performance score > 90
  - [ ] 13.1.2 Implement lazy loading for below-fold sections
    - Use React.lazy for components below fold
    - Implement Intersection Observer for scroll-triggered loading
    - Lazy load: Features, Tiers, Integrations, Pricing, Form sections
    - Keep Hero and Value Props eagerly loaded (above fold)
  - [ ] 13.1.3 Optimize Unicorn Studio animation loading
    - Implement dynamic import for animation library
    - Defer loading until hero is visible
    - Show loading skeleton while animation loads
    - Implement error boundary for graceful failure
  - [ ] 13.1.4 Setup code splitting and dynamic imports
    - Use Next.js dynamic imports for heavy components
    - Split pricing calculator logic into separate chunk
    - Split form validation into separate chunk
    - Use React.lazy for non-critical components
  - [ ] 13.1.5 Optimize images with Next.js Image component
    - Replace all <img> tags with <Image> from next/image
    - Set appropriate width and height attributes
    - Use WebP format with PNG/JPG fallback
    - Implement blur placeholder for better perceived performance
    - Optimize integration logos (SVG preferred)
  - [ ] 13.1.6 Run Lighthouse audit
    - Test on both mobile and desktop
    - Target scores:
      - Performance: > 90
      - Accessibility: > 90
      - Best Practices: > 90
      - SEO: > 90
    - Document initial scores and improvement areas
  - [ ] 13.1.7 Optimize for Core Web Vitals
    - LCP (Largest Contentful Paint): < 2.5s
      - Optimize hero section loading
      - Preload critical fonts
      - Optimize hero animation or use static image
    - FID (First Input Delay): < 100ms
      - Minimize JavaScript execution time
      - Defer non-critical scripts
    - CLS (Cumulative Layout Shift): < 0.1
      - Set explicit dimensions for images
      - Reserve space for loading skeleton
      - Avoid layout shifts during font loading
  - [ ] 13.1.8 Implement bundle size optimization
    - Run: `npm run build` and analyze bundle
    - Install bundle analyzer: `npm install @next/bundle-analyzer`
    - Identify large dependencies
    - Remove unused dependencies
    - Use tree shaking for libraries
  - [ ] 13.1.9 Setup preloading for critical assets
    - Preload Space Grotesk font files
    - Preload hero background or animation assets
    - Preload critical CSS
    - Use <link rel="preload"> in Next.js Head
  - [ ] 13.1.10 Test load time
    - Target: sub-3-second load on 4G connection
    - Test on slow 3G network (Chrome DevTools throttling)
    - Measure Time to Interactive (TTI)
    - Measure First Contentful Paint (FCP)
  - [ ] 13.1.11 Optimize third-party scripts
    - Defer Google Analytics loading
    - Use Next.js Script component with strategy="lazyOnload"
    - Minimize impact of external scripts on performance
  - [ ] 13.1.12 Re-run Lighthouse audit
    - Verify all optimizations improved scores
    - Ensure all targets met (Performance > 90, LCP < 2.5s, etc.)
    - Document final scores
  - [ ] 13.1.13 Run performance tests
    - Verify lazy loading works
    - Test animation lazy loads
    - Verify bundle size is optimized
    - Test images are optimized
    - Verify Lighthouse score > 90

**Acceptance Criteria:**
- All 2-6 tests pass
- Lazy loading implemented for below-fold sections
- Unicorn Studio animation lazy loads efficiently
- Code splitting reduces initial bundle size
- All images use Next.js Image component with optimization
- Lighthouse Performance score > 90 (mobile and desktop)
- Core Web Vitals met: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Page load time < 3 seconds on 4G connection
- Bundle size optimized (no unused dependencies)
- Critical assets preloaded

**Blockers/Notes:**
- Unicorn Studio animation may significantly impact performance - may need fallback strategy

---

### Phase 14: Accessibility Implementation

#### Task Group 14.1: WCAG 2.1 AA Compliance
**Dependencies:** Task Group 13.1
**Estimated Time:** 4-5 hours

- [ ] 14.1.0 Complete accessibility implementation
  - [ ] 14.1.1 Write 2-6 focused tests for accessibility
    - Test keyboard navigation works for all interactive elements
    - Test screen reader announces sections correctly
    - Test color contrast meets WCAG AA
    - Test focus indicators are visible
    - Test prefers-reduced-motion disables animations
  - [ ] 14.1.2 Ensure keyboard navigation for all interactive elements
    - Test tab order is logical (top to bottom, left to right)
    - Verify all buttons, links, and form fields are keyboard accessible
    - Test mobile menu opens/closes with keyboard
    - Ensure pricing calculator is fully keyboard navigable
    - Test form submission works with keyboard (Enter key)
  - [ ] 14.1.3 Add proper ARIA labels and roles
    - Navigation: `<nav role="navigation" aria-label="Main navigation">`
    - Sections: use semantic HTML5 (<section>, <article>, <footer>)
    - Buttons: ensure descriptive aria-label if text not clear
    - Form fields: associate labels with inputs using htmlFor/id
    - Mobile menu: aria-expanded state on hamburger button
    - Pricing calculator: aria-live region for price updates
  - [ ] 14.1.4 Implement visible focus indicators
    - Add custom focus styles (not browser default)
    - Use API Teal outline for focus state
    - Ensure 3px minimum outline width
    - Test focus visible on all interactive elements
    - Use :focus-visible for keyboard-only focus (avoid mouse click focus)
  - [ ] 14.1.5 Test screen reader compatibility
    - Test with VoiceOver (Mac/iOS)
    - Test with NVDA (Windows) if possible
    - Verify all content is announced correctly
    - Test image alt text is descriptive
    - Verify form errors are announced
    - Test success messages are announced
  - [ ] 14.1.6 Ensure color contrast meets WCAG 2.1 AA
    - Test all text-on-background combinations
    - Minimum ratios:
      - Normal text (< 18pt): 4.5:1
      - Large text (>= 18pt): 3:1
    - Use WebAIM contrast checker or browser DevTools
    - Fix any contrast failures:
      - Off-White (#F8FAFC) on Graphite (#1C1F24): verify 4.5:1
      - Honey Gold (#FFC445) on Graphite: verify 4.5:1
      - API Teal (#14B8A6) on Graphite: verify 4.5:1
  - [ ] 14.1.7 Add skip-to-content link
    - Link at very top of page (visually hidden until focused)
    - Text: "Skip to main content"
    - On click: jump focus to main content area
    - Visible on keyboard focus
    - Position: absolute, top left corner when focused
  - [ ] 14.1.8 Implement prefers-reduced-motion for animations
    - Wrap all Framer Motion animations in motion wrapper
    - Check for `prefers-reduced-motion: reduce` media query
    - Disable or simplify animations when user prefers reduced motion
    - Test: System Settings > Accessibility > Reduce Motion (Mac)
    - Ensure page is still usable without animations
  - [ ] 14.1.9 Run axe DevTools accessibility audit
    - Install axe DevTools browser extension
    - Run audit on entire page
    - Fix all Critical and Serious issues
    - Document Moderate and Minor issues for future improvement
    - Re-run audit to verify fixes
  - [ ] 14.1.10 Verify semantic HTML hierarchy
    - One <h1> per page (hero headline)
    - Logical heading hierarchy (h1 → h2 → h3, no skipping)
    - Use <section> for major sections
    - Use <article> where appropriate
    - Use <footer> for footer content
    - Ensure no div soup (use semantic elements)
  - [ ] 14.1.11 Test form accessibility
    - All labels associated with inputs
    - Error messages linked to fields with aria-describedby
    - Required fields indicated with aria-required
    - Invalid fields indicated with aria-invalid
    - Success message announced with aria-live="polite"
  - [ ] 14.1.12 Add alt text for all images
    - Descriptive alt text for integration logos
    - Decorative images: empty alt="" (or aria-hidden)
    - APIS logo: "APIS Data Systems logo"
    - Verify no images missing alt attribute
  - [ ] 14.1.13 Run accessibility tests
    - Verify keyboard navigation works
    - Test screen reader compatibility
    - Verify color contrast meets WCAG AA
    - Test focus indicators are visible
    - Verify reduced-motion preference works

**Acceptance Criteria:**
- All 2-6 tests pass
- Full keyboard navigation works for all interactive elements
- Proper ARIA labels and semantic HTML throughout
- Focus indicators visible and meet 3px minimum outline
- Screen reader announces all content correctly
- Color contrast meets WCAG 2.1 AA (4.5:1 for normal text)
- Skip-to-content link implemented and functional
- Animations respect prefers-reduced-motion
- axe DevTools reports zero Critical/Serious issues
- Semantic HTML hierarchy is logical
- All images have appropriate alt text

**Blockers/Notes:**
- May require adjusting colors if contrast ratios don't meet WCAG AA

---

### Phase 15: SEO & Metadata

#### Task Group 15.1: Search Engine Optimization
**Dependencies:** Task Group 14.1
**Estimated Time:** 3-4 hours

- [ ] 15.1.0 Complete SEO and metadata implementation
  - [ ] 15.1.1 Write 2-5 focused tests for SEO
    - Test page title and description are set
    - Test Open Graph tags are present
    - Test structured data is valid JSON-LD
    - Test sitemap.xml is generated
    - Test semantic HTML hierarchy
  - [ ] 15.1.2 Setup Next.js Metadata API
    - File: `/src/app/layout.tsx` or `/src/app/page.tsx`
    - Use Next.js 14+ Metadata object export
    - Configure metadata for homepage
  - [ ] 15.1.3 Add page title and meta description
    - Title: "APIS Data Systems - From Raw to Reliable Data You Can Trust"
    - Description: "Enterprise data annotation platform for AI/ML teams. Transparent pricing, expert-curated datasets, and GDPR/PCI-DSS compliance. Transform messy data into meaningful intelligence."
    - Character limits: Title < 60 chars, Description < 160 chars
  - [ ] 15.1.4 Implement Open Graph tags for social sharing
    - og:title: Same as page title
    - og:description: Same as meta description
    - og:type: "website"
    - og:url: "https://apisdatasystems.com" (or production URL)
    - og:image: Social share image (1200x630px recommended)
    - og:site_name: "APIS Data Systems"
    - twitter:card: "summary_large_image"
    - twitter:title, twitter:description, twitter:image (same as OG)
  - [ ] 15.1.5 Create social share image
    - Size: 1200x630px (optimal for Facebook/Twitter)
    - Include: APIS logo, tagline, brand colors
    - Format: PNG or JPG
    - Store in: `/public/images/og-image.png`
    - Note: May need design assistance for this asset
  - [ ] 15.1.6 Create JSON-LD structured data
    - Schema type: Organization
    - Include: name, logo, url, description
    - Schema type: Product (optional, for product tiers)
    - Validate with Google's Rich Results Test
    - Inject via <script type="application/ld+json">
  - [ ] 15.1.7 Setup next-sitemap for sitemap.xml
    - Install: `npm install next-sitemap`
    - Create: `/next-sitemap.config.js`
    - Configure: siteUrl, generateRobotsTxt: true
    - Add to package.json: `"postbuild": "next-sitemap"`
    - Generate sitemap: will auto-generate on build
  - [ ] 15.1.8 Ensure semantic HTML hierarchy
    - Verify one <h1> per page (hero headline)
    - Logical heading order: h1 → h2 → h3 (no skipping levels)
    - Section headings use h2, subsections use h3
    - Review all sections for proper hierarchy
  - [ ] 15.1.9 Add alt text for all images (if not done in accessibility phase)
    - Integration logos: "Snowflake logo", "Vertex AI logo", etc.
    - Decorative images: empty alt="" or aria-hidden
    - Ensure no images missing alt attribute
  - [ ] 15.1.10 Configure robots.txt
    - Allow all crawlers: `User-agent: *\nAllow: /`
    - Include sitemap location
    - Will be auto-generated by next-sitemap
  - [ ] 15.1.11 Add canonical URL
    - Set canonical URL to production domain
    - Prevents duplicate content issues
    - Include in Next.js metadata
  - [ ] 15.1.12 Optimize page load speed for SEO
    - Verify Core Web Vitals (from Phase 13)
    - Ensure page is mobile-friendly
    - Test with Google PageSpeed Insights
  - [ ] 15.1.13 Validate structured data
    - Use Google Rich Results Test
    - Verify JSON-LD is valid
    - Fix any errors or warnings
  - [ ] 15.1.14 Run SEO tests
    - Verify page title and description
    - Test Open Graph tags
    - Verify structured data is valid
    - Test sitemap.xml is generated
    - Verify semantic HTML

**Acceptance Criteria:**
- All 2-5 tests pass
- Page title and meta description are optimized and under character limits
- Open Graph tags present for all social platforms
- Social share image created and properly sized (1200x630px)
- JSON-LD structured data is valid and includes Organization schema
- Sitemap.xml auto-generates on build
- Semantic HTML hierarchy is correct (one h1, logical heading order)
- All images have alt text
- robots.txt allows crawling
- Canonical URL set to production domain
- Structured data validates with Google Rich Results Test

**Blockers/Notes:**
- BLOCKED: Social share image (may need design asset)
- BLOCKED: Production domain URL (for canonical and OG tags)
- Can proceed with placeholder URL

---

### Phase 16: Analytics & Monitoring

#### Task Group 16.1: Analytics Setup & Error Tracking
**Dependencies:** Task Group 15.1
**Estimated Time:** 3-4 hours

- [ ] 16.1.0 Complete analytics and monitoring setup
  - [ ] 16.1.1 Write 2-5 focused tests for analytics
    - Test Google Analytics loads correctly
    - Test conversion tracking fires on form submit
    - Test event tracking works for key interactions
    - Test Sentry captures errors
  - [ ] 16.1.2 Integrate Google Analytics 4
    - Create GA4 property (or get tracking ID from stakeholder)
    - Install: `npm install @next/third-parties`
    - Add GoogleAnalytics component to layout.tsx
    - Use measurement ID: G-XXXXXXXXXX (placeholder)
    - Verify tracking works in GA4 real-time reports
  - [ ] 16.1.3 Setup conversion tracking for demo form
    - Track event: "demo_form_submission"
    - Fire on successful form submit (after API call succeeds)
    - Include event parameters: {company_name, email (hashed for privacy)}
    - Use GA4 gtag('event', 'demo_form_submission', {...})
  - [ ] 16.1.4 Implement event tracking for key interactions
    - Event: "pricing_calculator_used"
      - Fire when user interacts with calculator
      - Parameters: {tier, data_type, volume}
    - Event: "view_all_integrations"
      - Fire when user expands integration showcase
    - Event: "cta_click"
      - Fire when CTA buttons clicked (Book a Demo)
      - Parameter: {cta_location} (hero, pricing, etc.)
    - Event: "navigation_link_click"
      - Fire when navigation links clicked
      - Parameter: {section} (features, products, etc.)
  - [ ] 16.1.5 Integrate Sentry error tracking
    - Create Sentry project (or get DSN from stakeholder)
    - Install: `npm install @sentry/nextjs`
    - Run: `npx @sentry/wizard@latest -i nextjs`
    - Configure Sentry DSN in environment variables
    - Test error capture with intentional error
  - [ ] 16.1.6 Setup Vercel Analytics (optional)
    - Install: `npm install @vercel/analytics`
    - Add Analytics component to layout.tsx
    - Automatic Web Vitals tracking
    - Note: Optional - only if deploying to Vercel
  - [ ] 16.1.7 Configure error boundaries
    - Create error boundary component for sections
    - Wrap critical sections (Hero, Form) with error boundaries
    - Log errors to Sentry when caught
    - Display user-friendly error message
  - [ ] 16.1.8 Test analytics in development
    - Use GA4 debug mode or browser extension
    - Verify events fire correctly
    - Check event parameters are captured
    - Test in private browsing to avoid ad blockers
  - [ ] 16.1.9 Setup Content Security Policy (optional)
    - Configure CSP headers in next.config.js
    - Allow GA4 and Sentry domains
    - Prevent XSS attacks
    - Note: Optional for enhanced security
  - [ ] 16.1.10 Document analytics events
    - Create: `/docs/analytics-events.md`
    - List all tracked events with descriptions
    - Include event parameters and triggers
    - For future reference and team onboarding
  - [ ] 16.1.11 Run analytics tests
    - Verify GA4 loads
    - Test conversion tracking on form submit
    - Verify event tracking for interactions
    - Test Sentry error capture

**Acceptance Criteria:**
- All 2-5 tests pass
- Google Analytics 4 integrated and tracking pageviews
- Conversion tracking fires on demo form submission
- Event tracking works for pricing calculator, integrations expansion, CTA clicks
- Sentry error tracking captures and reports errors
- Error boundaries prevent full page crashes
- Analytics events documented
- Vercel Analytics integrated (if deploying to Vercel)

**Blockers/Notes:**
- BLOCKED: GA4 measurement ID (need to create property or get from stakeholder)
- BLOCKED: Sentry DSN (need to create project or get from stakeholder)
- Can proceed with placeholder IDs for development

---

### Phase 17: Testing & QA

#### Task Group 17.1: Comprehensive Testing
**Dependencies:** Task Group 16.1
**Estimated Time:** 6-8 hours

- [ ] 17.1.0 Complete comprehensive testing and QA
  - [ ] 17.1.1 Review all existing tests from previous task groups
    - Collect tests from Task Groups 1-16
    - Total approximate tests: 30-80 tests across all groups
    - Verify each group's tests pass independently
  - [ ] 17.1.2 Run full test suite
    - Execute: `npm run test`
    - Verify all existing tests pass
    - Fix any failing tests from previous phases
    - Target: 100% pass rate
  - [ ] 17.1.3 Test all interactive elements
    - Hero CTA button scrolls to demo form
    - Navigation links smooth scroll to sections
    - Mobile menu opens/closes
    - Pricing calculator updates in real-time
    - Volume slider syncs with text input
    - Integration showcase expands/collapses
    - Demo form submits successfully
    - Success message displays after submission
  - [ ] 17.1.4 Verify form validation and submission
    - Test required field validation (Company Name, Email)
    - Test email format validation (invalid emails rejected)
    - Test character limits (Company Info max 500 chars)
    - Test successful submission flow
    - Verify email notification sent (check inbox)
    - Test error handling (network failure, rate limit)
    - Test rate limiting (3 submissions per hour)
  - [ ] 17.1.5 Test pricing calculator calculations
    - Verify CSV calculation: volume × $0.02
    - Verify Image calculation: volume × $0.10
    - Verify Video calculation: volume × $0.25
    - Test all tier selections (Turbo, Refinery, Gateway, HiveMind)
    - Verify 500k+ threshold shows "Contact Sales" button
    - Test disclaimer appears only for non-Turbo tiers
    - Verify calculation updates in real-time
  - [ ] 17.1.6 Verify email notifications work
    - Submit test demo form
    - Check team inbox for notification email
    - Verify all form data included in email
    - Test email formatting is readable
    - Note: Requires email service to be configured
  - [ ] 17.1.7 Cross-browser testing
    - Test in Google Chrome (latest)
    - Test in Safari (latest) - Mac/iOS
    - Test in Firefox (latest)
    - Test in Microsoft Edge (latest)
    - Document any browser-specific issues
    - Fix critical cross-browser bugs
  - [ ] 17.1.8 Mobile device testing
    - Test on iPhone (Safari)
    - Test on Android phone (Chrome)
    - Test on iPad (Safari)
    - Verify touch interactions work
    - Test mobile menu functionality
    - Verify form is usable on mobile keyboard
    - Check hero animation performance on mobile
  - [ ] 17.1.9 Test all animations and interactions
    - Hero animation loads and is interactive
    - Scroll-triggered animations on value props
    - Scroll-triggered animations on features
    - Product tier entrance animations
    - Integration logo hover effects
    - Card hover effects throughout page
    - Button hover states
    - Verify prefers-reduced-motion disables animations
  - [ ] 17.1.10 Verify accessibility features
    - Test keyboard navigation (Tab through entire page)
    - Test screen reader (VoiceOver or NVDA)
    - Verify focus indicators visible
    - Test skip-to-content link
    - Verify color contrast (run axe DevTools)
    - Check ARIA labels are present
  - [ ] 17.1.11 Test performance across network speeds
    - Fast 4G: verify < 3 second load
    - Slow 3G: verify page is still usable
    - Use Chrome DevTools network throttling
    - Monitor Core Web Vitals in real conditions
    - Test Unicorn Studio animation loading on slow connection
  - [ ] 17.1.12 Verify SEO and metadata
    - View page source and check meta tags
    - Verify Open Graph tags present
    - Check JSON-LD structured data
    - Test social share preview (Twitter Card Validator, FB Debugger)
    - Verify sitemap.xml is accessible
  - [ ] 17.1.13 Test analytics tracking
    - Submit demo form and verify GA4 conversion event
    - Use pricing calculator and verify event fires
    - Click navigation links and verify events
    - Check GA4 real-time reports for all events
    - Intentionally trigger error and verify Sentry captures it
  - [ ] 17.1.14 Create pre-launch QA checklist
    - Document: `/docs/pre-launch-checklist.md`
    - Include all critical items to verify before launch
    - Assign checkboxes for each item
    - Cover: functionality, performance, accessibility, SEO, analytics
  - [ ] 17.1.15 Fix all critical and high-priority bugs
    - Triage bugs found during testing
    - Priority levels: Critical, High, Medium, Low
    - Fix all Critical and High priority bugs
    - Document Medium/Low bugs for post-launch
  - [ ] 17.1.16 Conduct final end-to-end test
    - Simulate complete user journey:
      1. Land on hero → scroll through sections
      2. Use pricing calculator
      3. Submit demo form
      4. Verify email received
    - Test on desktop and mobile
    - Verify no errors in browser console
    - Confirm smooth user experience

**Acceptance Criteria:**
- All existing tests from Task Groups 1-16 pass (30-80 tests)
- All interactive elements function correctly
- Form validation and submission work flawlessly
- Pricing calculator calculations are accurate
- Email notifications send successfully
- Cross-browser compatibility verified (Chrome, Safari, Firefox, Edge)
- Mobile device testing completed on iOS and Android
- All animations and interactions work smoothly
- Accessibility features verified
- Performance targets met across network speeds
- SEO metadata and social sharing work correctly
- Analytics tracking verified
- Pre-launch checklist created
- All Critical and High priority bugs fixed
- End-to-end user journey tested successfully

**Blockers/Notes:**
- BLOCKED: Email service must be configured to test notifications
- Requires access to real mobile devices for thorough testing

---

### Phase 18: Deployment & Launch Preparation

#### Task Group 18.1: Production Deployment
**Dependencies:** Task Group 17.1
**Estimated Time:** 3-4 hours

- [ ] 18.1.0 Complete deployment and launch
  - [ ] 18.1.1 Setup Vercel project
    - Create Vercel account (or use existing)
    - Import Next.js project from Git repository
    - Configure project settings (Framework: Next.js, Root Directory: ./)
    - Note: Assumes code is in Git repository
  - [ ] 18.1.2 Configure environment variables in Vercel
    - Add all production environment variables:
      - Email service API key (SendGrid/Resend/Postmark)
      - Email recipient address for demo form
      - Google Analytics 4 measurement ID
      - Sentry DSN
    - Mark sensitive variables as "Encrypted"
    - Verify all required variables are set
  - [ ] 18.1.3 Setup custom domain (if applicable)
    - Add custom domain in Vercel project settings
    - Configure DNS records (A record or CNAME)
    - Wait for DNS propagation (can take up to 48 hours)
    - Note: May use Vercel subdomain (*.vercel.app) initially
  - [ ] 18.1.4 Configure SSL/TLS
    - Vercel provides automatic SSL/TLS certificates
    - Verify HTTPS is enabled
    - Test SSL certificate is valid (no browser warnings)
    - Force HTTPS redirect (automatic via Vercel)
  - [ ] 18.1.5 Run final build locally
    - Execute: `npm run build`
    - Verify build completes without errors
    - Check bundle size warnings
    - Review build output for any issues
    - Test production build locally: `npm start`
  - [ ] 18.1.6 Create pre-launch checklist and verify all items
    - [ ] All sections complete and responsive
    - [ ] Forms working and sending emails
    - [ ] Pricing calculator calculating correctly
    - [ ] Analytics tracking verified
    - [ ] Performance targets met (Lighthouse > 90, LCP < 2.5s)
    - [ ] Accessibility compliant (WCAG 2.1 AA)
    - [ ] SEO metadata complete (title, description, OG tags)
    - [ ] All Critical/High bugs fixed
    - [ ] Cross-browser testing complete
    - [ ] Mobile testing complete
    - [ ] Email notifications working
    - [ ] Error tracking (Sentry) configured
    - [ ] Environment variables set in Vercel
    - [ ] Custom domain configured (if applicable)
    - [ ] SSL/TLS certificate valid
  - [ ] 18.1.7 Deploy to Vercel production
    - Push code to main/master branch (triggers auto-deploy)
    - Or: Manual deploy via Vercel dashboard
    - Monitor deployment logs for errors
    - Wait for deployment to complete
  - [ ] 18.1.8 Verify production deployment
    - Visit production URL
    - Test all critical functionality:
      - Navigation works
      - Hero animation loads
      - Pricing calculator works
      - Demo form submits successfully
      - Email notification received
    - Check browser console for errors
    - Verify analytics tracking in GA4 real-time
  - [ ] 18.1.9 Run post-deployment Lighthouse audit
    - Test production URL (not local or preview)
    - Verify Performance score > 90
    - Verify all Core Web Vitals met
    - Compare to pre-deployment scores
    - Fix any regressions if scores dropped
  - [ ] 18.1.10 Test on real devices post-deployment
    - Test on iPhone (mobile)
    - Test on Android phone (mobile)
    - Test on iPad (tablet)
    - Test on desktop browsers
    - Verify all functionality works in production
  - [ ] 18.1.11 Monitor for errors post-launch
    - Check Sentry for any new errors
    - Monitor GA4 for traffic and conversions
    - Review Vercel logs for any issues
    - Set up alerts for critical errors (Sentry, Vercel)
  - [ ] 18.1.12 Create rollback plan
    - Document steps to rollback to previous version if needed
    - Vercel allows instant rollback via dashboard
    - Keep previous deployment available for quick revert
  - [ ] 18.1.13 Update documentation
    - Document production URL
    - Document deployment process for future updates
    - Create handoff documentation for stakeholder/team
    - Include: environment variables, analytics setup, email service config
  - [ ] 18.1.14 Notify stakeholders of launch
    - Send launch notification email
    - Include production URL
    - Share analytics dashboard access
    - Provide any necessary login credentials
    - Request feedback and final approval

**Acceptance Criteria:**
- Vercel project created and configured
- All environment variables set in production
- Custom domain configured (if applicable) with valid SSL/TLS
- Production build completes without errors
- Pre-launch checklist 100% complete
- Deployment to production successful
- All critical functionality verified in production
- Post-deployment Lighthouse score > 90
- Real device testing completed post-launch
- Error monitoring active and no critical errors
- Rollback plan documented
- Stakeholders notified and documentation provided

**Blockers/Notes:**
- BLOCKED: Production environment variables (email API key, GA4 ID, Sentry DSN)
- BLOCKED: Custom domain (if applicable)
- BLOCKED: Stakeholder approval for final launch

---

## Open Questions & Decisions Needed

### Critical Blockers (Must resolve before implementation)
1. **Logo Selection**: Honeycomb hexagons vs bee with brackets - which logo to use?
2. **Email Service**: SendGrid, Resend, or Postmark - which service to integrate?
3. **Phone Field**: Required or optional in demo form?
4. **Top 5 Integrations**: Which specific 5 integrations to showcase? (Snowflake, Vertex AI, Databricks + 2 more)

### Content Blockers (Can proceed with placeholders)
5. **Feature Descriptions**: Specific copy needed for all 4 features (especially "Real-time Analytics Dashboard" - may need renaming)
6. **Feature Naming**: "Real-time Analytics Dashboard" doesn't align with data annotation business model - rename to "Annotation Dashboard" or similar?
7. **Integration Logos**: Need actual logo assets (SVG or PNG files) for integrations
8. **Social Share Image**: Need design asset (1200x630px) for Open Graph

### Configuration Blockers (Can configure during deployment)
9. **GA4 Measurement ID**: Need Google Analytics 4 property created and tracking ID
10. **Sentry DSN**: Need Sentry project created and DSN key
11. **Production Domain**: Final domain name for canonical URL and OG tags
12. **Team Email**: Email address for demo form notifications

### Nice-to-Have (Post-launch)
13. **About Section**: Include on landing page or create separate page?
14. **Social Media Links**: Which social channels to link in footer (if any)?
15. **Compliance Badges**: PCI-DSS, GDPR, SOC 2 badge images (if available)

---

## Technical Dependencies

### External Libraries
- Next.js 14+
- TypeScript 5+
- Tailwind CSS 3+
- shadcn/ui (Radix UI primitives)
- Framer Motion
- Unicorn Studio
- React Hook Form
- Zod
- Email service SDK (SendGrid/Resend/Postmark)
- Google Analytics 4
- Sentry

### Assets Needed
- APIS logo (SVG) - selection TBD
- Integration logos (5 primary + 10-15 additional)
- Social share image (1200x630px)
- Compliance badges (optional)
- Unicorn Studio animation assets

### Third-Party Services
- Email service (SendGrid/Resend/Postmark)
- Google Analytics 4
- Sentry error tracking
- Vercel hosting
- Domain registrar (if custom domain)

---

## Success Metrics

### Performance Targets
- Lighthouse Performance Score: > 90
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1
- Total Page Load Time: < 3s on 4G

### Accessibility Targets
- WCAG 2.1 AA Compliance: 100%
- axe DevTools: Zero Critical/Serious issues
- Keyboard Navigation: 100% functional
- Screen Reader Compatibility: Full support

### Quality Targets
- All Critical/High Bugs: 0
- Cross-Browser Compatibility: Chrome, Safari, Firefox, Edge
- Mobile Device Testing: iOS (iPhone, iPad), Android
- Test Pass Rate: 100% (all 30-80 tests passing)

### Conversion Targets (Post-Launch)
- Demo Form Submission Rate: Track via GA4
- Pricing Calculator Usage: Track via GA4
- Time on Page: Monitor engagement
- Bounce Rate: Monitor via GA4

---

## Estimated Timeline

**Total Duration:** 8-12 weeks (depending on asset availability and blocker resolution)

### Week 1-2: Foundation & Design System
- Phase 1: Project Foundation (Tasks 1.1-1.2)
- Phase 2: Design System & Base Components (Tasks 2.1-2.2)
- Phase 3: Navigation & Header (Task 3.1)

### Week 3-4: Core Content Sections
- Phase 4: Hero Section (Task 4.1)
- Phase 5: Value Proposition (Task 5.1)
- Phase 6: Features Showcase (Task 6.1)

### Week 5-6: Product Tiers & Integration
- Phase 7: Product Tiers (Task 7.1)
- Phase 8: Integration Showcase (Task 8.1)

### Week 7-8: Interactive Components
- Phase 9: Pricing Calculator (Task 9.1)
- Phase 10: Demo Form (Task 10.1)
- Phase 11: Footer (Task 11.1)

### Week 9-10: Optimization & Polish
- Phase 12: Responsive Design (Task 12.1)
- Phase 13: Performance Optimization (Task 13.1)
- Phase 14: Accessibility (Task 14.1)

### Week 11: Pre-Launch
- Phase 15: SEO & Metadata (Task 15.1)
- Phase 16: Analytics & Monitoring (Task 16.1)
- Phase 17: Testing & QA (Task 17.1)

### Week 12: Launch
- Phase 18: Deployment & Launch (Task 18.1)
- Post-launch monitoring and fixes

---

## Notes for Implementation

### Test-Driven Approach
- Each task group starts with writing 2-8 focused tests
- Tests cover only critical behaviors (not exhaustive coverage)
- Each task group ends with running ONLY those tests (not full suite)
- Final testing phase (17.1) runs complete suite and fills critical gaps

### Incremental Development
- Build top-to-bottom: Hero → Value Props → Features → Tiers → Integrations → Pricing → Form → Footer
- Test each section independently before moving to next
- Commit frequently with descriptive messages

### Performance-First
- Lazy load below-fold sections
- Optimize images with Next.js Image component
- Monitor bundle size throughout development
- Test on slow connections regularly

### Accessibility-First
- Use semantic HTML from the start
- Ensure keyboard navigation works as features are built
- Test with screen reader incrementally
- Verify color contrast before finalizing designs

### Placeholder Strategy
- Use placeholder content for blocked items (logo, integration logos, copy)
- Mark placeholders clearly in code with TODO comments
- Replace with final assets before launch

---

## File Structure Reference

```
apis-landing/
├── public/
│   ├── images/
│   │   ├── og-image.png (social share image)
│   ├── logos/
│   │   ├── apis-logo.svg (TBD: honeycomb or bee)
│   └── integrations/
│       ├── snowflake.svg
│       ├── vertex-ai.svg
│       └── ... (integration logos)
├── src/
│   ├── app/
│   │   ├── layout.tsx (root layout, global metadata)
│   │   ├── page.tsx (landing page)
│   │   ├── globals.css (global styles)
│   │   └── api/
│   │       └── demo/
│   │           └── route.ts (demo form API route)
│   ├── components/
│   │   ├── ui/ (shadcn/ui components)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── slider.tsx
│   │   │   └── ... (other shadcn components)
│   │   ├── sections/ (page sections)
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── ValueProposition.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── ProductTiers.tsx
│   │   │   ├── Integrations.tsx
│   │   │   ├── PricingCalculator.tsx
│   │   │   ├── DemoForm.tsx
│   │   │   └── Footer.tsx
│   │   └── forms/
│   │       └── DemoBookingForm.tsx
│   ├── lib/
│   │   ├── pricing-calculator.ts (calculation logic)
│   │   └── schemas/
│   │       └── demo-form.ts (Zod validation schema)
│   ├── config/
│   │   └── data-types.ts (pricing data types config)
│   └── types/
│       └── index.ts (TypeScript type definitions)
├── docs/
│   ├── analytics-events.md
│   ├── pre-launch-checklist.md
│   └── deployment.md
├── .env.local (local environment variables)
├── .env.example (environment variable template)
├── next.config.js (Next.js configuration)
├── tailwind.config.ts (Tailwind + design tokens)
├── next-sitemap.config.js (sitemap configuration)
└── package.json
```

---

## Final Notes

This tasks breakdown provides a comprehensive, strategically ordered plan for implementing the APIS Data Systems landing page. The phased approach ensures:

1. **Solid foundation** before building complex features
2. **Incremental testing** throughout development
3. **Performance and accessibility** baked in from the start
4. **Clear dependencies** between task groups
5. **Realistic timeline** with buffer for blockers

**Key Success Factors:**
- Resolve critical blockers early (logo, email service, integrations list)
- Test continuously throughout development (not just at the end)
- Prioritize performance and accessibility from day one
- Use placeholder content to maintain momentum when assets are delayed
- Commit frequently with clear, descriptive messages
- Monitor bundle size and performance metrics throughout development

**Ready to Start:** Task Group 1.1 (Initial Project Setup) can begin immediately with no blockers.
