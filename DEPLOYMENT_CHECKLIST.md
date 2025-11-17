# Deployment Checklist - APIS Data Systems Landing Page

Use this checklist to ensure all items are completed before launching to production.

## Pre-Deployment Checklist

### 1. Asset Integration

#### Logo
- [ ] Final logo design selected (honeycomb hexagons OR bee with brackets)
- [ ] Logo exported as SVG
- [ ] Logo uploaded to `/public/logos/apis-logo.svg`
- [ ] Logo displays correctly in header
- [ ] Logo displays correctly in footer
- [ ] Logo is accessible (has alt text)

#### Integration Logos
- [ ] Top 5 integration logos obtained:
  - [ ] Snowflake
  - [ ] Vertex AI
  - [ ] Databricks
  - [ ] AWS SageMaker
  - [ ] Azure ML
- [ ] Additional 10 integration logos obtained
- [ ] All logos uploaded to `/public/integrations/`
- [ ] All logos are optimized SVG or WebP format
- [ ] Logos display correctly on integration section
- [ ] Hover effects work correctly

#### Social Share Image
- [ ] OG image created (1200x630px)
- [ ] Image includes APIS logo and tagline
- [ ] Image uploaded to `/public/images/og-image.png`
- [ ] OG image tested with Facebook Debugger
- [ ] OG image tested with Twitter Card Validator

#### Optional: Unicorn Studio Animation
- [ ] Decision made: Use Unicorn Studio animation OR keep hexagonal pattern
- [ ] If using: Animation files obtained
- [ ] If using: Animation integrated in Hero component
- [ ] If using: Loading skeleton displays before animation
- [ ] If using: Animation performs well on mobile (30fps+)

---

### 2. Email Service Setup

- [ ] Email service selected (SendGrid / Resend / Postmark)
- [ ] Account created with selected service
- [ ] API key generated
- [ ] API key added to `.env.local` for testing
- [ ] Email template tested locally
- [ ] Test submission sent successfully
- [ ] Email arrives in correct inbox
- [ ] Email content is formatted correctly
- [ ] Email includes all form data

---

### 3. Analytics Configuration

#### Google Analytics 4
- [ ] GA4 property created
- [ ] Measurement ID obtained
- [ ] Measurement ID added to environment variables
- [ ] GA4 tested in development
- [ ] Conversion event for demo form configured
- [ ] Event tracking tested (pricing calculator, integrations, navigation)
- [ ] Real-time reports showing data

#### Sentry Error Tracking
- [ ] Sentry project created
- [ ] DSN obtained
- [ ] DSN added to environment variables
- [ ] Sentry tested in development
- [ ] Test error captured successfully
- [ ] Error alerts configured

---

### 4. Content Review

#### Copy Verification
- [ ] All headlines reviewed and approved
- [ ] All descriptions reviewed and approved
- [ ] Feature descriptions finalized
- [ ] Product tier features verified
- [ ] Pricing calculator rates confirmed
- [ ] Demo form fields finalized
- [ ] Footer links verified
- [ ] Legal pages created or placeholder links confirmed

#### SEO Metadata
- [ ] Page title reviewed (< 60 characters)
- [ ] Meta description reviewed (< 160 characters)
- [ ] Keywords list finalized
- [ ] Open Graph title and description finalized
- [ ] Twitter Card metadata reviewed

---

### 5. Technical Verification

#### Build & Performance
- [ ] Production build succeeds: `npm run build`
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] Bundle size reviewed (use `npm run build` output)
- [ ] Sitemap generated successfully
- [ ] Robots.txt generated successfully

#### Functionality Testing
- [ ] Navigation scrolls to correct sections
- [ ] Mobile menu opens and closes
- [ ] Hero CTA scrolls to demo form
- [ ] Pricing calculator calculates correctly
- [ ] Volume slider syncs with text input
- [ ] 500k+ threshold shows "Contact Sales"
- [ ] Integration expansion works
- [ ] Demo form validation works
- [ ] Demo form submits successfully
- [ ] Success message displays
- [ ] Rate limiting prevents spam (3 per hour)

#### Responsive Testing
- [ ] Tested on mobile (375px width)
- [ ] Tested on tablet (768px width)
- [ ] Tested on desktop (1440px width)
- [ ] All touch targets are 44x44px minimum
- [ ] Typography scales correctly
- [ ] Images don't overflow
- [ ] No horizontal scroll on mobile

#### Cross-Browser Testing
- [ ] Chrome (latest)
- [ ] Safari (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

---

### 6. Accessibility Verification

- [ ] Keyboard navigation works on all interactive elements
- [ ] Tab order is logical
- [ ] Focus indicators visible
- [ ] Skip-to-content link works (via semantic HTML)
- [ ] Screen reader tested (VoiceOver or NVDA)
- [ ] All images have alt text
- [ ] ARIA labels present where needed
- [ ] Color contrast meets WCAG AA (4.5:1)
- [ ] Forms have proper labels
- [ ] Error messages are announced
- [ ] Success messages are announced
- [ ] Animations respect prefers-reduced-motion

---

### 7. SEO Verification

- [ ] Page source shows meta tags correctly
- [ ] Open Graph tags present
- [ ] JSON-LD structured data validates
- [ ] Sitemap.xml accessible at /sitemap.xml
- [ ] Robots.txt accessible at /robots.txt
- [ ] Canonical URL correct
- [ ] One h1 per page
- [ ] Heading hierarchy is logical (h1 → h2 → h3)
- [ ] Google Search Console verified (if domain ready)
- [ ] Google Rich Results Test passes

---

### 8. Environment Setup

#### Development
- [ ] `.env.local` configured with all variables
- [ ] Development email service working
- [ ] Development analytics working (optional)

#### Production
- [ ] Production environment variables documented
- [ ] Vercel project created
- [ ] Environment variables added to Vercel:
  - [ ] `EMAIL_SERVICE_API_KEY`
  - [ ] `EMAIL_RECIPIENT`
  - [ ] `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
  - [ ] `NEXT_PUBLIC_SENTRY_DSN`
  - [ ] `SITE_URL`
- [ ] All environment variables marked as "Encrypted"
- [ ] Environment variables verified in Vercel dashboard

---

### 9. Domain & SSL

- [ ] Custom domain decided (if applicable)
- [ ] Domain purchased (if needed)
- [ ] Domain added to Vercel
- [ ] DNS records configured
- [ ] DNS propagation complete
- [ ] SSL certificate issued
- [ ] HTTPS redirect enabled
- [ ] www redirect configured (if needed)

---

### 10. Deployment

- [ ] Code pushed to main branch
- [ ] Vercel deployment triggered
- [ ] Deployment succeeded
- [ ] Production URL accessible
- [ ] Production site displays correctly

---

### 11. Post-Deployment Verification

#### Functionality
- [ ] All sections load correctly
- [ ] Navigation works
- [ ] Pricing calculator works
- [ ] Demo form submits
- [ ] Email notification received
- [ ] No console errors
- [ ] No 404 errors

#### Performance
- [ ] Lighthouse audit run on production URL
- [ ] Performance score > 90
- [ ] Accessibility score > 90
- [ ] Best Practices score > 90
- [ ] SEO score > 90
- [ ] Core Web Vitals met:
  - [ ] LCP < 2.5s
  - [ ] FID < 100ms
  - [ ] CLS < 0.1

#### Analytics
- [ ] GA4 receiving pageviews
- [ ] Demo form conversion tracked
- [ ] Event tracking functional
- [ ] Sentry capturing errors (test intentional error)

#### Mobile Testing
- [ ] Test on real iPhone
- [ ] Test on real Android phone
- [ ] Test on real iPad
- [ ] Touch interactions work correctly
- [ ] Forms are usable on mobile keyboard

#### Cross-Browser (Production)
- [ ] Chrome (desktop)
- [ ] Safari (desktop)
- [ ] Firefox (desktop)
- [ ] Edge (desktop)
- [ ] Safari (iOS)
- [ ] Chrome (Android)

---

### 12. Launch Preparation

- [ ] Team notified of launch
- [ ] Documentation shared with team
- [ ] Access credentials shared (if needed)
- [ ] Analytics dashboard access shared
- [ ] Monitoring alerts configured
- [ ] Rollback plan documented
- [ ] Support email monitored
- [ ] Launch announcement ready (optional)

---

### 13. Monitoring Setup

- [ ] Vercel Analytics enabled
- [ ] Sentry alerts configured
- [ ] GA4 real-time reports monitored
- [ ] Uptime monitoring configured (optional)
- [ ] Error notification emails configured
- [ ] Team knows how to check logs

---

## Post-Launch Checklist (First 24 Hours)

- [ ] Monitor GA4 for traffic
- [ ] Monitor Sentry for errors
- [ ] Check demo form submissions
- [ ] Verify email notifications arriving
- [ ] Monitor Core Web Vitals in real users
- [ ] Check for any 500 errors in Vercel logs
- [ ] Respond to any user feedback
- [ ] Fix any critical bugs immediately

---

## Post-Launch Checklist (First Week)

- [ ] Review GA4 analytics data
- [ ] Analyze user behavior (scroll depth, CTR)
- [ ] Review demo form submission quality
- [ ] Identify and fix any issues
- [ ] Optimize based on real user data
- [ ] Run A/B tests (if planned)
- [ ] Gather stakeholder feedback

---

## Emergency Contacts

**Deployment Issues:**
- Vercel Support: https://vercel.com/help
- GitHub Support: https://support.github.com

**Service Issues:**
- Email Service Support: [Insert contact]
- GA4 Support: https://support.google.com/analytics
- Sentry Support: https://sentry.io/support

**Development Team:**
- [Insert team contact information]

---

## Rollback Procedure

If critical issues are found in production:

1. **Immediate Action**:
   - Go to Vercel dashboard
   - Navigate to Deployments
   - Click on previous successful deployment
   - Click "Promote to Production"

2. **Investigation**:
   - Check Sentry for error details
   - Review Vercel logs
   - Identify root cause
   - Fix issue locally
   - Test thoroughly
   - Deploy fix

3. **Communication**:
   - Notify team of rollback
   - Document issue and resolution
   - Update this checklist if needed

---

## Sign-Off

**Completed By**: _________________
**Date**: _________________
**Production URL**: _________________
**Launch Status**: ☐ Go / ☐ No-Go

**Notes**:
_________________
_________________
_________________

---

**Last Updated**: 2025-11-15
