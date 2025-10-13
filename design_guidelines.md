# MRVC-IITB Project Website Design Guidelines

## Design Approach: Professional Institutional with Modern Impact

**Selected Framework:** Modern Professional System inspired by Material Design with institutional credibility
**Rationale:** Government-academic collaboration requires trust, clarity, and accessibility while showcasing Mumbai's transformative infrastructure

## Core Design Elements

### A. Color Palette

**Primary Colors (Dark Mode):**
- Background: 220 15% 12% (deep charcoal)
- Surface: 220 12% 18% (elevated surfaces)
- Primary Brand: 200 85% 45% (Mumbai Metro teal-blue)
- Secondary: 210 70% 55% (lighter complementary blue)

**Primary Colors (Light Mode):**
- Background: 0 0% 100% (clean white)
- Surface: 220 15% 96% (subtle gray)
- Primary Brand: 200 95% 35% (rich teal-blue)
- Secondary: 210 80% 45% (vibrant blue)

**Accent & Supporting:**
- Success/Metro: 160 75% 40% (metro green)
- Railway Orange: 25 85% 55% (suburban railway accent)
- Text Primary: 220 10% 95% (dark) / 220 20% 15% (light)
- Text Secondary: 220 8% 65% (dark) / 220 15% 45% (light)

### B. Typography

**Font Stack:**
- Headings: 'Inter', sans-serif (600-700 weight) - modern, professional
- Body: 'Inter', sans-serif (400-500 weight) - excellent readability
- Technical/Data: 'JetBrains Mono', monospace - for specs and metrics

**Scale:**
- Hero H1: text-5xl md:text-6xl lg:text-7xl (bold, 700)
- Section H2: text-3xl md:text-4xl lg:text-5xl (semibold, 600)
- Card H3: text-xl md:text-2xl (semibold, 600)
- Body: text-base md:text-lg (regular, 400)
- Small/Caption: text-sm (medium, 500)

### C. Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, gap-6, my-8, py-12, etc.)

**Container Strategy:**
- Full-width sections: w-full with max-w-7xl mx-auto px-6 lg:px-8
- Content sections: max-w-6xl
- Text content: max-w-4xl for optimal reading

**Grid Patterns:**
- Features: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Team: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8
- Updates/News: grid-cols-1 md:grid-cols-2 gap-8

### D. Component Library

**Navigation:**
- Fixed top navigation with backdrop blur
- Logo left, nav items center/right
- Mobile: Hamburger menu with slide-in drawer
- Subtle bottom border with primary color accent

**Hero Section:**
- Full-width image slider (80vh height on desktop, 60vh mobile)
- Overlay gradient: from-transparent via-black/50 to-black/70
- Centered content with large heading, subtitle, dual CTAs
- Autoplay slider with manual controls and indicators

**Feature Cards:**
- Elevated cards with hover lift effect (shadow-lg to shadow-xl)
- Icon/image top, title, description, optional link
- Border-l-4 with primary color accent
- Grid layout with consistent heights

**Team Profiles:**
- Card-based layout with circular profile images
- Name, role, institution clearly displayed
- LinkedIn/email contact icons
- Hover state reveals brief bio or expertise

**Updates/News Section:**
- Timeline layout with date markers
- Card-based entries with image thumbnails
- Category tags (Milestone, Publication, Event)
- "Load More" or pagination for extensive content

**Contact Form:**
- Two-column layout (form left, info/map right on desktop)
- Input fields with proper labels and validation states
- Textarea for message, submit button prominent
- Contact details with icons (phone, email, location)

**Footer:**
- Three-column layout (Quick Links | Social Media | Logos & Credits)
- IIT Bombay and MRVC logos prominently displayed
- Social media icons with hover effects
- Copyright, disclaimer, and additional links

### E. Interactive Elements

**Animations:** Subtle and purposeful only
- Hero slider: Smooth 5s crossfade transitions
- Scroll reveals: Fade-in-up on section entry (once)
- Card hovers: Scale 1.02 with shadow elevation
- Button hovers: Slight brightness increase, no transform

**Transitions:**
- Duration: 200-300ms for UI interactions
- Easing: ease-in-out for smooth feel
- Page transitions: None (instant navigation)

## Images

**Hero Section:**
- Full-width image slider (minimum 3 images)
- Image 1: Mumbai Suburban Railway - crowded platform, trains in motion
- Image 2: Mumbai Metro - modern interior, sleek train design
- Image 3: Infrastructure - elevated tracks, station architecture
- Dimensions: 1920x1080 minimum, optimized for web
- Overlay gradient for text readability

**Additional Images:**
- Project Features: Technical diagrams, station layouts (800x600)
- Team Section: Professional headshots, circular crop (300x300)
- Updates/News: Thumbnail images for articles (600x400)
- Gallery: High-res project photos in masonry grid

**Image Treatment:**
- All images with subtle border-radius (rounded-lg or rounded-xl)
- Lazy loading for performance
- Alt text for accessibility

## Page-Specific Guidelines

**Homepage:** Hero slider + Brief overview + Key features grid (3 columns) + CTA section + Latest updates preview

**Project Features:** Section hero + Detailed feature cards + Interactive timeline/map + Technical specifications table

**Objectives:** Clean typography-focused layout + Numbered/bulleted goals + Visual metrics/stats + Expected outcomes

**Team:** Grid of profile cards + Filter by role/department + Modal for detailed bios

**Contact:** Form + Info sidebar + Embedded map + Office hours + Response expectations

**Updates:** Timeline/card feed + Category filters + Search functionality + Archive access

## Accessibility & Performance

- WCAG 2.1 AA contrast ratios throughout
- Focus indicators on all interactive elements
- Semantic HTML5 structure
- Image optimization and lazy loading
- Responsive breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)