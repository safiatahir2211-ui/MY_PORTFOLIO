---
name: portfolio-skill
description: Build modern, responsive Next.js portfolio websites with Tailwind CSS. Use this skill when users ask to create a portfolio, personal website, or showcase site for themselves. Handles full portfolio development including Hero, About, Skills, Projects, Experience, and Contact sections. Frontend-only (no backend). Supports dark/light modes, animations, and responsive design. Use when user requests portfolio creation, personal branding sites, or developer showcase websites.
---

# Portfolio Builder Skill

Build production-ready Next.js portfolio websites with modern design, responsive layouts, and professional aesthetics.

## Quick Start Workflow

### 1. Gather Information

Ask user for:
- **Name** and professional title
- **Top skills** (5-7 technical skills)
- **Projects** to showcase (3-5 projects with descriptions)
- **Design preference**: Professional/Creative/Minimal/Dark theme
- **Color preference**: Blue/Purple/Green/Custom
- **Mode**: Dark/Light/Both

### 2. Select Design System

Based on user preference, choose aesthetic direction:

**Professional**: Navy/gray palette, clean typography, subtle animations
**Creative**: Bold colors, gradient accents, playful micro-interactions
**Minimal**: Monochrome, generous whitespace, refined typography
**Dark**: Dark backgrounds, neon accents, cyberpunk-inspired

### 3. Build Portfolio Structure

Create Next.js 14+ project with:

```
portfolio/
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   └── favicon.ico
├── components/
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx (optional)
│   ├── Contact.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
├── lib/
│   └── data.js
├── public/
│   └── images/
├── tailwind.config.js
├── next.config.js
└── package.json
```

## Core Sections to Implement

### Hero Section
- Name, tagline, professional title
- CTA buttons (View Projects, Contact)
- Avatar/photo placeholder
- Animated entrance (fade-in, slide-up)
- Background effects (gradient, particles, or subtle patterns)

### About Section
- Brief bio (2-3 paragraphs)
- Professional highlights
- Personal interests (optional)
- Download CV button (optional)

### Skills Section
- Technical skills grid with icons
- Skill categories (Frontend, Backend, Tools, etc.)
- Progress bars or visual indicators (optional)
- Hover effects on skill cards

### Projects Section
- Project cards with:
  - Project image/screenshot
  - Title and description
  - Tech stack badges
  - Live demo link
  - GitHub repository link
- Grid or masonry layout
- Hover animations (lift, glow, tilt)

### Experience Section (Optional)
- Work history timeline
- Education background
- Certifications

### Contact Section
- Contact form with EmailJS integration
- Social media links (GitHub, LinkedIn, Twitter, etc.)
- Email address
- Form validation

### Navigation & Footer
- Smooth scroll navigation
- Mobile-responsive hamburger menu
- Dark/light mode toggle
- Footer with copyright and social links

## Technical Implementation

### Required Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.263.1",
    "react-icons": "^4.11.0",
    "emailjs-com": "^3.2.0"
  }
}
```

### Tailwind Configuration

Include:
- Custom colors matching design system
- Dark mode support: `darkMode: 'class'`
- Custom animations for fade-in, slide-up, etc.
- Responsive breakpoints

### Next.js Metadata (SEO)

Add to `layout.js`:
```javascript
export const metadata = {
  title: '{User Name} - {Professional Title}',
  description: 'Portfolio website showcasing {skills}',
  openGraph: {
    title: '{User Name} Portfolio',
    description: '{Brief bio}',
    type: 'website',
  }
}
```

### Dark Mode Implementation

Use `next-themes` or custom implementation:
- Toggle button in navbar
- Persist preference in localStorage
- Smooth transition between modes

### Animation Guidelines

Use framer-motion for:
- Section entrance animations (on scroll)
- Staggered children animations
- Hover interactions
- Page transitions

Keep animations subtle and professional - avoid overdoing effects.

### Responsive Design

Ensure mobile-first approach:
- Breakpoints: mobile (< 640px), tablet (640-1024px), desktop (> 1024px)
- Mobile hamburger menu
- Stacked layouts on mobile
- Touch-friendly button sizes (min 44x44px)

## Design System Guidelines

### Typography
- **Heading font**: Choose distinctive display font (avoid Inter, Roboto)
  - Examples: Playfair Display, Montserrat, Raleway, Space Mono
- **Body font**: Clean, readable
  - Examples: Outfit, DM Sans, Nunito
- **Sizes**: 
  - H1: 3xl-6xl
  - H2: 2xl-4xl
  - H3: xl-2xl
  - Body: base-lg

### Color Palettes

**Professional**:
- Primary: #1e40af (blue)
- Secondary: #64748b (slate)
- Accent: #3b82f6 (light blue)
- Background: #ffffff / #0f172a (dark)

**Creative**:
- Primary: #8b5cf6 (purple)
- Secondary: #ec4899 (pink)
- Accent: #f59e0b (amber)
- Background: #fafafa / #1f2937 (dark)

**Minimal**:
- Primary: #000000
- Secondary: #6b7280
- Accent: #10b981 (green)
- Background: #ffffff / #111827 (dark)

### Spacing & Layout
- Container max-width: 1280px
- Section padding: py-16 to py-24
- Element spacing: space-y-8 to space-y-12
- Grid gaps: gap-6 to gap-8

## Contact Form Integration

### EmailJS Setup

1. User signs up at https://emailjs.com
2. Create email service and template
3. Add credentials to Contact component:

```javascript
emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  formData,
  'YOUR_PUBLIC_KEY'
)
```

4. Include placeholder values with instructions for user

### Form Fields
- Name (required)
- Email (required, with validation)
- Message (required, textarea)
- Submit button with loading state

## Data Structure

Create `/lib/data.js`:

```javascript
export const personalInfo = {
  name: "User Name",
  title: "Professional Title",
  email: "email@example.com",
  location: "City, Country",
  bio: "Brief bio text...",
  social: {
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username",
    twitter: "https://twitter.com/username"
  }
}

export const skills = [
  { name: "React", level: "Expert", icon: "⚛️" },
  // ... more skills
]

export const projects = [
  {
    title: "Project Name",
    description: "Project description...",
    tech: ["Next.js", "Tailwind", "API"],
    liveUrl: "https://...",
    githubUrl: "https://github.com/..."
  },
  // ... more projects
]

export const experience = [
  {
    company: "Company Name",
    role: "Job Title",
    duration: "Jan 2023 - Present",
    description: "Job description..."
  },
  // ... more experience
]
```

## Performance Optimization

- Use `next/image` for all images (automatic optimization)
- Implement lazy loading for below-fold content
- Minimize animation overhead
- Use CSS animations where possible instead of JS
- Code split with dynamic imports for heavy components

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all interactive elements
- Color contrast ratio > 4.5:1
- Alt text for images

## Deployment Instructions

Include README.md with:

### Development
```bash
npm install
npm run dev
```

### Build
```bash
npm run build
npm start
```

### Deploy
- **Vercel**: Connect GitHub repo, auto-deploy
- **Netlify**: Drag and drop `.next` folder or connect GitHub
- **Other**: Build then deploy `.next` folder

## Customization Guide

Provide clear comments in code explaining:
- Where to update personal information (`lib/data.js`)
- How to change colors (`tailwind.config.js`)
- How to add new sections (component pattern)
- EmailJS setup steps

## Final Checklist

Before delivery, ensure:
- [ ] All sections implemented and responsive
- [ ] Dark/light mode working
- [ ] Smooth animations without performance issues
- [ ] Contact form integrated (with EmailJS instructions)
- [ ] Navigation working (smooth scroll)
- [ ] Mobile menu functioning
- [ ] All images optimized
- [ ] SEO metadata added
- [ ] No console errors
- [ ] Code commented for easy customization
- [ ] README with setup instructions included
- [ ] Deployment guide provided

## Output Format

Deliver as complete Next.js project:
1. All files in proper structure
2. README.md with setup instructions
3. Comments for easy customization
4. EmailJS integration instructions
5. Deployment guide

Present files using present_files tool for user to download and use.

## Limitations

This skill builds **frontend only**:
- ✅ Static Next.js application
- ✅ Client-side interactions
- ✅ EmailJS for contact forms (no backend needed)
- ❌ No database
- ❌ No authentication
- ❌ No server-side APIs
- ❌ No backend logic

## Communication Style

- Ask minimal questions upfront (name, skills, projects, design preference)
- Provide options clearly (color schemes, layouts)
- Deliver complete, working code
- Include helpful comments
- Give clear setup instructions in Urdu/English mix for Pakistani users

