# Spec Requirements: APIS Landing Page

## Initial Description

Create an engaging and eye-catching landing page for APIS (a Data/Analytics platform targeting enterprise clients). The landing page should feature:
- Hero section with Unicorn Studio animation library integration
- Product features showcase
- Integration showcase
- Call-to-action to book a demo

**Tech Stack:**
- React/Next.js framework
- Unicorn Studio for animations
- Tailwind CSS for styling
- Target audience: Enterprise/corporate clients

## Requirements Discussion

### First Round Questions

**Q1: Hero Animation Specifications**
What type of animation should the hero section feature using Unicorn Studio?

**Answer:** Data-flow visualization, interactive with mouse hover

**Q2: Hero Section Height**
What height should the hero section be?

**Answer:** Compact (60-70vh) to encourage scrolling

**Q3: Value Proposition Focus**
What are the primary value propositions to emphasize?

**Answer:** Transparency in Pricing and Data Handling + Data Compliance (PCI-DSS, GDPR)

**Q4: Features to Highlight**
Which features should be showcased?

**Answer:** Real-time Analytics Dashboard, Integration Data Compliance, Collaborative Workspaces, API Access

**Q5: Features Presentation**
How should features be presented?

**Answer:** Keep it simple (no "Learn More" links)

**Q6: Integration Showcase Approach**
How should integrations be displayed?

**Answer:** Show top 5, with expansion for rest

**Q7: Logo and Brand Assets**
Where are logo and brand assets located?

**Answer:** User added logo to logo folder and business info to info folder

**Q8: Demo Booking Mechanism**
What system should handle demo requests?

**Answer:** Simple email notification via free service

**Q9: Post-Submission Experience**
What happens after demo form submission?

**Answer:** Inline success message with next steps

**Q10: Brand Guidelines**
Are there design specifications or brand guidelines?

**Answer:** Provided in design concepts PDF

**Q11: Additional Sections**
Are there any additional sections needed beyond the core structure?

**Answer:** No additional sections beyond core structure

**Q12: Hero Animation Loading State**
How should the hero animation loading be handled?

**Answer:** Use loading skeleton

**Q13: Out of Scope Items**
What features are explicitly out of scope?

**Answer:** Multi-language, blog, live chat, pricing page, docs, login, video demos - all confirmed out of scope

### Existing Code to Reference

No similar existing features identified for reference. This is a new project.

### Visual Assets

#### Files Provided:
- `Landing Page Design Concepts.pdf`: Comprehensive design specification including logo concepts, color palette, typography, hero messaging, product tiers, pricing calculator, and complete page structure

#### Visual Insights:

**Logo Concepts (Two Versions):**
1. Honeycomb hexagons (golden) with "APIS DATA SYSTEMS" text
2. Bee with code brackets {bee} with "APIS DATA SYSTEMS" text

**Color Palette:**
- Primary (Honey Gold): #FFC445 - Highlights, CTAs
- Secondary (API Teal): #14B8A6 - Links, accents
- Background (Graphite): #1C1F24 - Dark mode/default background
- Surface (Slate): #334155 - Panels, modals
- Text: #F8FAFC - White/Off-White body text
- Success (Pistachio): #84CC16 - Quality/Pass indicators
- Warning (Amber): #D97706 - Alerts

**Typography:**
- Primary Headline Font: Space Grotesk
- Additional Options: IBM Plex Mono, Satoshi, Inter

**Visual Theme:**
- Hexagons, bees, circuits, data nodes
- Honeycomb grids transforming into structured datasets
- Flow diagrams: raw → labeled → audited data
- Real UI excerpts

**Hero Section Messaging:**
- Headline: "From Raw to Reliable — Data You Can Trust"
- Subtext: "Turning messy data into meaningful intelligence — securely and at scale."
- CTA: "Book a Demo" (highlighted in Honey Gold)

**Fidelity Level:** High-fidelity design specifications with exact color codes, typography choices, and detailed content structure

## Business Context

### Company Overview
- **Company Name:** APIS Data Systems
- **Core Business:** Data annotation/labeling enterprise for AI/ML teams
- **Mission:** "Sustainable, ethical, and transparent data-annotation enterprise"
- **Tagline:** "From Raw to Reliable — Governed Data for Smarter AI"

### Brand Values
1. **Transparency:** Open systems and communication
2. **Altruism:** Ethical workforce (professionals, not gig labor)
3. **Intelligence:** Passion and skill in execution

### Target Market
- **Primary:** Early-stage AI startups
- **Secondary:** Scaling AI companies transitioning to enterprise

### Key Differentiators
1. **Ethically Sourced Workforce:** Workers treated as professionals, not gig labor
2. **Transparent Pricing:** Clear upfront tiers, no hidden fees
3. **Security & Compliance:** SOC 2, GDPR, PCI-DSS certifications
4. **Superior Customer Experience:** Dedicated client success teams

### Product Tiers (from Design Concepts)

**1. Turbo** (Basic Tier)
- Headline: "Upload and go. Instant labeling, no red tape."
- Features: No QA, limited support/revisions, preset data types
- Target: Simplest and easiest to automate (e.g., "Add columns to a CSV")

**2. Refinery** (Mid-Tier)
- Headline: "Quality-controlled, evaluated, and governed data pipelines."
- Features: 95% accuracy guarantee QA, ability to flag labels, 3 evaluation metrics, any dataset
- Target: Growth-stage teams with quality requirements

**3. Gateway** (Enterprise)
- Headline: "Enterprise-grade compliance and security, connected to your infrastructure."
- Features: Compliance consulting, integrations (Snowflake, Vertex AI, Databricks), account manager
- Target: Enterprise teams with compliance needs

**4. HiveMind** (Premium Enterprise)
- Headline: "Continuous learning. Automated evaluation and retraining."
- Features: Fully integrated into client's model endpoints, automatic retraining, virtual MLOps outsourcing
- Target: Mature organizations with end-to-end MLOps needs

## Requirements Summary

### Functional Requirements

#### 1. Hero Section
- **Animation:** Unicorn Studio data-flow visualization
- **Interactivity:** Mouse hover interactive effects
- **Height:** 60-70vh (compact to encourage scrolling)
- **Loading State:** Loading skeleton while animation loads
- **Content:**
  - Headline: "From Raw to Reliable — Data You Can Trust"
  - Subtext: "Turning messy data into meaningful intelligence — securely and at scale."
  - Primary CTA: "Book a Demo" button (Honey Gold #FFC445)
- **Visual Elements:** Data flow animations showing raw → labeled → audited data transformation

#### 2. Navigation Header
- APIS Data Systems logo (one of two provided concepts)
- Simple, clean navigation
- Sticky/fixed positioning for easy access

#### 3. Value Proposition Section
- Highlight key differentiators:
  - **Transparency in Pricing and Data Handling**
  - **Data Compliance:** PCI-DSS, GDPR certifications
  - **Data Quality:** Expert-curated data intelligence
- Visual presentation aligned with honeycomb/bee theme

#### 4. Features Showcase
Display exactly 4 features (based on user's answer):
1. **Real-time Analytics Dashboard**
2. **Integration Data Compliance**
3. **Collaborative Workspaces**
4. **API Access**

**Presentation Style:**
- Simple, scannable cards or sections
- No "Learn More" links (keep it simple)
- Icon or illustration support for each feature
- Benefit-focused messaging

**Note:** There is a potential inconsistency here. The business is focused on data annotation/labeling, but "Real-time Analytics Dashboard" suggests analytics platform features. This may need clarification with stakeholders. The features should likely emphasize the annotation platform capabilities rather than analytics.

#### 5. Product Tiers Section
Display all 4 product tiers with:
- **Turbo:** "Upload and go. Instant labeling, no red tape."
- **Refinery:** "Quality-controlled, evaluated, and governed data pipelines."
- **Gateway:** "Enterprise-grade compliance and security, connected to your infrastructure."
- **HiveMind:** "Continuous learning. Automated evaluation and retraining."

Each tier should include brief description without overwhelming detail.

#### 6. Integration Showcase
- **Display:** Top 5 integrations prominently (logos/visual display)
- **Expansion:** "View All Integrations" button or expandable section for complete list
- **Suggested Integrations:** Snowflake, Vertex AI, Databricks, cloud platforms, BI tools
- **Hover States:** Micro-interactions on integration logos

#### 7. Pricing Calculator (Interactive)
**Headline:** "Transparent Pricing for Every Stage of AI Development"

**Subtext:** "Whether you're an enterprise or a startup, Apis makes quality measurable — and pricing predictable."

**Functionality:**
- Tier selection: Turbo, Refinery, Gateway, HiveMind
- Data type selection: CSV ($0.02/item), Image ($0.10/item), Video ($0.25/item)
- Volume input: Slider or text input for number of items per month
- Price calculation: Dynamic display of estimated cost
- High-volume threshold: 500k+ items → "Contact Sales" button appears
- Disclaimer: "Final Prices may vary depending on project scope." (for Refinery, Gateway, HiveMind only; Turbo prices are final)
- Extensibility: Design to easily add more data types as offerings expand

#### 8. About Section (Optional/Secondary Priority)
Content from design concepts:

"Work is a universal language. At Apis Data Systems, our name isn't just a nod to 'APIs' — it's derived from Apis, the Latin word for bee. Bees embody focus, cooperation, and purpose. Our annotators form the heart of our hive, assigned to projects matching their expertise. Behind every dataset are passionate, skilled humans making your AI smarter, safer, and more reliable."

#### 9. Demo Booking Form
**Implementation:**
- Inline form (not modal or separate page)
- Fields:
  - Company name (required)
  - Email (required, validated)
  - Phone (optional or required - TBD)
  - Company size/Additional info (optional)
- Validation: React Hook Form + Zod schema validation
- Submission: Send email notification via free service (SendGrid free tier, Resend, or similar)
- Success State: Inline success message with next steps
- Mobile-friendly design
- CTA button styling: Honey Gold #FFC445

#### 10. Footer
- Company information
- Links to key pages (if applicable)
- Social proof elements (optional)
- Legal links (Privacy, Terms if needed)

### Design Requirements

#### Color System (Exact Specifications)
- **Primary (Honey Gold):** #FFC445 - All CTAs, highlights, interactive elements
- **Secondary (API Teal):** #14B8A6 - Links, accents, secondary interactive elements
- **Background (Graphite):** #1C1F24 - Default dark mode background
- **Surface (Slate):** #334155 - Cards, panels, modals
- **Text (Off-White):** #F8FAFC - Primary body text
- **Success (Pistachio):** #84CC16 - Success states, quality indicators
- **Warning (Amber):** #D97706 - Alerts, warnings

#### Typography
- **Primary Headline:** Space Grotesk
- **Alternative Options:** IBM Plex Mono, Satoshi, Inter
- Ensure font loading optimization using next/font

#### Visual Theme Elements
- Hexagon patterns (honeycomb grids)
- Bee imagery and metaphors
- Circuit/tech motifs
- Data node visualizations
- Flow diagrams showing data transformation

#### Responsive Design
- Desktop-first approach (primary audience: enterprise decision makers)
- Tablet optimization
- Mobile optimization with:
  - Touch-friendly tap targets (44x44px minimum)
  - Optimized hero animation performance
  - Adjusted typography and spacing
  - Mobile-friendly form layout

### Technical Requirements

#### Framework & Stack (from Product Tech Stack)
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript 5+
- **Runtime:** Node.js 20 LTS
- **Package Manager:** npm or pnpm
- **CSS:** Tailwind CSS 3+
- **UI Components:** shadcn/ui (Radix UI primitives)
- **Animation:**
  - Unicorn Studio (hero section primary animation)
  - Framer Motion (scroll animations, micro-interactions)
- **Icons:** Lucide React or Heroicons
- **Image Optimization:** Next.js Image component

#### Form & Validation
- **Form Management:** React Hook Form
- **Validation:** Zod (TypeScript-first schema validation)
- **Email Service:** SendGrid free tier, Resend, or Postmark

#### Performance Requirements
- **Load Time:** Sub-3-second initial load
- **Core Web Vitals:**
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1
- **Animation Loading:** Lazy loading for below-fold animations
- **Code Splitting:** Implement bundle optimization
- **Image Optimization:** Automatic via Next.js Image component

#### Accessibility Requirements
- **Standard:** WCAG 2.1 AA compliance
- **Keyboard Navigation:** Full keyboard accessibility
- **Screen Reader Support:** Proper ARIA labels and semantic HTML
- **Color Contrast:** Sufficient contrast ratios for all text
- **Focus Indicators:** Clear focus states for interactive elements
- **Motion Preferences:** Respect prefers-reduced-motion for animations

#### SEO Requirements
- **Metadata:** Next.js Metadata API for dynamic meta tags
- **Open Graph:** Complete Open Graph tags for social sharing
- **Structured Data:** JSON-LD schema markup (Organization, Product)
- **Sitemap:** next-sitemap for automatic sitemap.xml generation
- **Semantic HTML:** Proper heading hierarchy and semantic elements

#### Analytics & Monitoring
- **Analytics:** Google Analytics 4 with conversion tracking
- **Tag Management:** Google Tag Manager (optional)
- **Error Tracking:** Sentry for real-time error monitoring
- **Performance Monitoring:** Vercel Analytics or Sentry Performance

#### Deployment
- **Hosting:** Vercel (optimal Next.js performance)
- **CDN:** Vercel Edge Network
- **CI/CD:** Vercel Git integration or GitHub Actions
- **Environment Variables:** .env.local for development, Vercel Environment Variables for production
- **SSL/TLS:** Automatic via Vercel

### Reusability Opportunities

No existing codebase to reuse from. However, design for future reusability:
- Create reusable component library approach
- Establish design token system in Tailwind config
- Build modular, composable UI components
- Document component APIs for future use

### Scope Boundaries

#### In Scope:
- Single-page landing experience with smooth scroll navigation
- Hero section with Unicorn Studio animation and mouse hover interactivity
- Value proposition highlighting transparency and compliance
- 4-feature showcase section (simple presentation)
- Product tiers overview (all 4 tiers: Turbo, Refinery, Gateway, HiveMind)
- Integration showcase (top 5 + expansion)
- Interactive pricing calculator with volume slider and data type selection
- Demo booking form with email notification
- Responsive design (desktop, tablet, mobile)
- Performance optimization (sub-3s load time)
- WCAG 2.1 AA accessibility compliance
- SEO optimization with metadata and structured data
- Loading skeleton for hero animation
- Inline success message after demo form submission

#### Out of Scope (Explicitly Confirmed):
- Multi-language support/internationalization
- Blog or content management system
- Live chat functionality
- Separate pricing page (pricing calculator is on landing page)
- Documentation/docs section
- Login/authentication system
- Video demonstrations
- Customer portal or dashboard
- E-commerce/payment processing
- Email marketing automation
- A/B testing infrastructure (future phase)
- Advanced analytics dashboards
- Content management beyond the landing page

### Technical Considerations

#### Integration Points
- Email service API for demo form notifications
- Google Analytics 4 for tracking
- Unicorn Studio animation library integration
- Potential tag management via GTM

#### Performance Optimization Strategy
- Lazy load Unicorn Studio animation assets
- Code splitting for below-fold sections
- Next.js automatic image optimization
- Bundle analysis to monitor size
- CDN delivery via Vercel Edge Network

#### Browser & Device Support
- Modern browsers: Chrome, Safari, Firefox, Edge (latest 2 versions)
- Progressive enhancement approach
- Mobile-first responsive breakpoints
- Touch interaction support for mobile

#### Security Considerations
- Environment variable security (no secrets in code)
- Form validation and sanitization
- Rate limiting on demo form (prevent spam)
- Security headers via Next.js configuration
- SSL/TLS encryption via Vercel

### Content Hierarchy & User Flow

**Primary User Journey:**
1. **Land on hero** → Immediate visual impact with animated data-flow
2. **Scroll to value props** → Understand transparency, compliance, quality differentiation
3. **Review features** → Quick scan of 4 key platform capabilities
4. **Explore product tiers** → Understand which tier fits their needs
5. **View integrations** → Validate technical compatibility
6. **Check pricing** → Use calculator to estimate costs
7. **Book demo** → Submit form to engage with sales

**Secondary Paths:**
- Scroll directly to pricing calculator
- Expand integration showcase
- Navigate via header to specific sections

### Open Questions & Clarifications Needed

1. **Feature Naming Inconsistency:** User specified "Real-time Analytics Dashboard" as a feature, but the business model focuses on data annotation/labeling, not analytics. Should this be:
   - "Real-time Annotation Dashboard" (tracking labeling progress)?
   - "Data Quality Analytics" (metrics about annotation quality)?
   - Or is there an analytics component to the platform?

2. **Integration Showcase:** Which specific 5 integrations should be featured prominently? Suggested based on design docs: Snowflake, Vertex AI, Databricks, plus 2 more (AWS SageMaker? Azure ML? Google Cloud?).

3. **Demo Form Fields:** Should phone number be required or optional?

4. **About Section Placement:** Should the "About Apis" content be included on the landing page or saved for a separate page? User said "no additional sections," but this content exists in design concepts.

5. **Logo Selection:** Which of the two logo concepts should be used (honeycomb hexagons vs. bee with brackets)?

6. **Email Service Selection:** Preference between SendGrid, Resend, or Postmark for demo notifications?

7. **Features Content:** What specific content/descriptions should accompany each of the 4 features (Real-time Analytics Dashboard, Integration Data Compliance, Collaborative Workspaces, API Access)?

## Next Steps

1. Clarify the open questions above with stakeholders
2. Finalize integration logos and specific integrations to showcase
3. Select final logo concept
4. Prepare detailed copy for each section
5. Proceed to specification creation with technical implementation details
