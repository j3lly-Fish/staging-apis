# Specification: APIS Data Systems Landing Page

## Goal
Create a high-performance, conversion-focused landing page for APIS Data Systems that showcases their data annotation platform through an engaging Unicorn Studio hero animation, transparent pricing calculator, and streamlined demo booking flow. The landing page must achieve sub-3-second load times while maintaining WCAG 2.1 AA accessibility compliance and effectively communicating the brand's core values of transparency, ethical workforce, and data intelligence.

## User Stories
- As an enterprise decision-maker, I want to quickly understand APIS's value proposition and pricing structure so that I can evaluate if their data annotation platform fits my AI/ML team's needs
- As a startup founder, I want to use an interactive pricing calculator to estimate costs for my data labeling project so that I can determine if APIS is within budget before booking a demo

## Specific Requirements

**Hero Section with Unicorn Studio Animation**
- Implement 60-70vh compact hero section with Unicorn Studio data-flow visualization showing raw to labeled to audited data transformation
- Add mouse hover interactivity to animation elements for engagement
- Display loading skeleton with hexagonal pattern while animation assets load to prevent layout shift
- Include headline "From Raw to Reliable — Data You Can Trust" in Space Grotesk font with Honey Gold (#FFC445) accent
- Add subtext "Turning messy data into meaningful intelligence — securely and at scale." in off-white (#F8FAFC)
- Implement primary CTA button "Book a Demo" with Honey Gold background that scrolls to demo form
- Lazy load animation assets to optimize initial page load performance

**Sticky Navigation Header**
- Create fixed-position header with APIS Data Systems logo (selection between honeycomb hexagons or bee with brackets TBD)
- Implement smooth scroll navigation to major page sections
- Add subtle background blur/transparency effect on scroll
- Ensure header remains accessible and visible across all viewport sizes
- Include minimal navigation links to key sections (Features, Products, Pricing, Demo)

**Value Proposition Section**
- Display three core differentiators in card-based layout with hexagonal visual accents
- Transparency card: Highlight open pricing and clear data handling policies
- Compliance card: Showcase PCI-DSS and GDPR certifications with badge visuals
- Quality card: Emphasize expert-curated data intelligence and professional workforce
- Implement subtle entrance animations using Framer Motion on scroll into view
- Use API Teal (#14B8A6) accent color for icons and visual elements

**Features Showcase Section**
- Present exactly 4 features in scannable card grid (2x2 desktop, stacked mobile)
- Feature 1: Real-time Analytics Dashboard (NOTE: May need renaming to match data annotation business model)
- Feature 2: Integration Data Compliance - highlight security and certification management
- Feature 3: Collaborative Workspaces - team-based annotation workflows
- Feature 4: API Access - programmatic integration capabilities
- No "Learn More" links or navigation - keep presentation simple and focused
- Include icon or illustration for each feature using honeycomb/circuit visual theme
- Use benefit-focused messaging with 2-3 sentence descriptions per feature

**Product Tiers Overview Section**
- Display all 4 product tiers (Turbo, Refinery, Gateway, HiveMind) in horizontal card layout
- Turbo tier: "Upload and go. Instant labeling, no red tape." - emphasize speed and simplicity
- Refinery tier: "Quality-controlled, evaluated, and governed data pipelines." - highlight 95% accuracy guarantee
- Gateway tier: "Enterprise-grade compliance and security, connected to your infrastructure." - focus on integrations
- HiveMind tier: "Continuous learning. Automated evaluation and retraining." - emphasize automation and MLOps
- Include 3-4 key features per tier as bullet points
- Use Slate surface color (#334155) for cards with Honey Gold highlights on hover
- Implement visual hierarchy showing tier progression from basic to premium

**Integration Showcase with Expansion**
- Display top 5 integration logos prominently in grid layout above fold
- Suggested integrations: Snowflake, Vertex AI, Databricks, plus 2 additional (TBD: AWS SageMaker, Azure ML, etc.)
- Add "View All Integrations" expandable section below for complete integration list
- Implement hover state micro-interactions on integration logos (scale, glow effect)
- Use grayscale logos with color reveal on hover for visual consistency
- Ensure integration logos are optimized SVGs or WebP format for performance

**Interactive Pricing Calculator**
- Headline: "Transparent Pricing for Every Stage of AI Development"
- Subtext: "Whether you're an enterprise or a startup, Apis makes quality measurable — and pricing predictable."
- Tier selection: Radio button or tab interface for Turbo, Refinery, Gateway, HiveMind
- Data type dropdown: CSV ($0.02/item), Image ($0.10/item), Video ($0.25/item)
- Volume input: Dual input with slider (0-500k range) and manual text input field
- Real-time price calculation display with large, prominent estimated cost
- High-volume threshold: When volume exceeds 500k items, replace price with "Contact Sales" CTA button
- Tier-specific disclaimer: Show "Final Prices may vary depending on project scope." for Refinery, Gateway, HiveMind only (Turbo prices are final)
- Extensible architecture: Design data type configuration to easily add new types via config array
- Use Honey Gold for interactive elements and calculated price display

**Demo Booking Form**
- Inline form positioned at bottom of landing page (not modal or separate page)
- Required fields: Company name (text input), Email (email input with validation)
- Optional/TBD fields: Phone number (text input), Company size/info (textarea)
- Implement React Hook Form with Zod schema validation
- Email validation: RFC 5322 compliant regex pattern
- Submit button: "Book a Demo" with Honey Gold background and loading state
- Error handling: Inline field-specific error messages below each input
- Success state: Replace form with inline success message including next steps and expected response time
- Email notification: Send submission data to team via email service (SendGrid/Resend/Postmark TBD)
- Rate limiting: Implement client-side and API route rate limiting to prevent spam submissions
- Mobile-friendly: Touch-optimized inputs with 44x44px minimum tap targets

**Footer Section**
- Company information: APIS Data Systems branding and tagline
- Navigation links: Echo main navigation sections
- Legal links: Privacy Policy, Terms of Service (placeholders if not yet available)
- Copyright notice with current year dynamically generated
- Optional: Social media links if channels are active
- Use Graphite background (#1C1F24) with off-white text (#F8FAFC)

**Responsive Design Implementation**
- Desktop-first breakpoints: 1440px (large desktop), 1024px (desktop), 768px (tablet), 640px (mobile)
- Hero animation: Reduce complexity on mobile, ensure touch interactions work
- Pricing calculator: Stack tier selection and inputs vertically on mobile
- Product tiers: Switch from horizontal cards to vertical stack on tablet and below
- Touch targets: Ensure all interactive elements meet 44x44px minimum on mobile
- Typography scaling: Implement fluid typography using clamp() for smooth scaling across viewports

## Visual Design

**`planning/visuals/Landing Page Design Concepts.pdf`**
- Two logo concepts provided: honeycomb hexagons (golden) vs. bee with code brackets - selection TBD
- Complete color palette with exact hex codes for all UI elements and states
- Primary font specified as Space Grotesk for headlines with alternatives (IBM Plex Mono, Satoshi, Inter)
- Visual theme elements: hexagons, bees, circuits, data nodes, honeycomb grids
- Hero messaging finalized: headline, subtext, and CTA button text all specified
- Product tier headlines and descriptions provided for all 4 tiers
- Pricing calculator layout and interaction specifications detailed
- About section content provided (may be out of scope for landing page based on requirements)

## Existing Code to Leverage

**Next.js App Router Structure**
- Use Next.js 14+ App Router with TypeScript for file-based routing and React Server Components
- Implement page.tsx as main landing page with client components for interactive sections
- Use layout.tsx for shared navigation header and footer across potential future pages
- Leverage Next.js Image component for automatic optimization of logos and visual assets
- Implement metadata API for SEO title, description, Open Graph tags

**shadcn/ui Component Library**
- Button component for CTAs with variant system (default, outline, ghost)
- Card component for feature showcase, product tiers, and value proposition sections
- Form components (Input, Label, Textarea) with built-in accessibility support
- Select component for pricing calculator tier and data type selection
- Slider component for pricing calculator volume input
- Accordion component for expandable integration showcase
- Ensure all components follow Radix UI primitives for accessibility

**Tailwind CSS Design Token System**
- Extend tailwind.config.ts with APIS color palette as custom theme colors
- Define custom spacing scale aligned with 8px grid system
- Configure font families with Space Grotesk as primary and fallback options
- Set up responsive breakpoints matching design specifications
- Create custom animation keyframes for scroll-triggered entrance effects

**React Hook Form + Zod Pattern**
- Define Zod schema for demo form validation with typed error messages
- Implement useForm hook with resolver for automatic validation
- Use register method for input binding with validation rules
- Handle form submission with async/await pattern for API route call
- Display validation errors using form state and conditional rendering

**Framer Motion Animation Library**
- Use motion components for scroll-triggered entrance animations on value props and features
- Implement useInView hook to trigger animations when sections enter viewport
- Define reusable animation variants for consistent entrance effects across sections
- Add respect for prefers-reduced-motion media query to disable animations for accessibility
- Create subtle hover animations for interactive elements (cards, buttons, logos)

## Out of Scope
- Multi-language support or internationalization infrastructure
- Blog section or content management system integration
- Live chat widget or customer support integration
- Separate pricing page (pricing calculator lives on landing page)
- Documentation or developer portal sections
- User authentication, login, or account creation functionality
- Video demonstrations or embedded media players beyond Unicorn Studio animation
- Customer dashboard or portal access
- E-commerce checkout or payment processing functionality
- Email marketing automation or newsletter signup beyond demo form
- A/B testing infrastructure or experimentation framework
- Advanced analytics dashboards beyond Google Analytics 4 page tracking
- Content management beyond static landing page content
- About page as separate route (content exists but user specified no additional sections)
- Customer testimonials or social proof sections (not mentioned in requirements)
