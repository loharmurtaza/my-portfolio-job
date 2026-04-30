# Architecture & Component Guide

## Project Architecture

This portfolio follows a **modular, component-based architecture** with **separation of concerns**:

### File Organization

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout (metadata, providers)
│   └── page.tsx           # Home page (component composition)
├── components/            # Reusable React components
├── data/                  # Static JSON data files
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities & helpers
├── styles/                # Global CSS
└── types/                 # TypeScript type definitions
```

## Component Architecture

### Page Flow (page.tsx)

```
Page
├── Navigation          # Sticky header with theme toggle
├── Container (max-width wrapper)
│   ├── Hero            # Introduction & CTA buttons
│   ├── Stats           # Key metrics
│   ├── Skills          # Categorized skills with progress bars
│   ├── Experience      # Timeline of work history
│   ├── Projects        # Projects grouped by category
│   ├── Education       # Education credentials
│   └── Contact         # Contact form & information
└── Footer              # Copyright & attribution
```

## Component Breakdown

### Navigation.tsx
- **Purpose**: Sticky header with navigation links and theme toggle
- **Features**:
  - Smooth scrolling to sections
  - Dark/Light mode toggle
  - Responsive (hidden on mobile)
  - Scroll detection for styling
- **Props**: None (uses hooks for theme)
- **Data Source**: Hardcoded navigation links

### Hero.tsx
- **Purpose**: Landing section with introduction
- **Features**:
  - Animated title with gradient text
  - Meta information (location, experience, openness)
  - CTA buttons
  - Framer Motion animations
- **Data Source**: `src/data/constants.json`

### Stats.tsx
- **Purpose**: Display key statistics
- **Features**:
  - Grid layout with cards
  - Hover animations
  - Staggered animations
- **Data Source**: `src/data/constants.json`

### Skills.tsx
- **Purpose**: Show technical skills by category
- **Features**:
  - Categorized skill groups
  - Animated progress bars
  - Icon display
  - Responsive grid
- **Data Source**: `src/data/skills.json`
- **Animations**:
  - Staggered category appearance
  - Animated progress bar fill on scroll

### Experience.tsx
- **Purpose**: Timeline of professional experience
- **Features**:
  - Timeline line (responsive)
  - Timeline dots
  - Alternating layout (desktop)
  - Hover effects
- **Data Source**: `src/data/experience.json`
- **Key Element**: Custom timeline styling with CSS

### Projects.tsx
- **Purpose**: Showcase featured projects
- **Features**:
  - Grouped by category
  - Tech stack chips
  - Icon display
  - Hover lift animation
- **Data Source**: `src/data/projects.json`
- **Accessibility**: Links are clickable but currently point to "#"

### Education.tsx
- **Purpose**: Display education credentials
- **Features**:
  - Card layout
  - Highlight badges
  - Coursework & thesis display
  - Icon indicators
- **Data Source**: `src/data/education.json`

### Contact.tsx
- **Purpose**: Contact information & form
- **Features**:
  - Contact form with validation
  - Contact methods (email, phone, location)
  - Social media links
  - Form state management (loading, success, error)
  - Resend integration
- **Data Source**: `src/data/constants.json`
- **API Integration**: POST to `/api/contact`

### Footer.tsx
- **Purpose**: Footer with copyright
- **Features**:
  - Attribution text
  - Tech stack mention
- **Data Source**: `src/data/constants.json`

## Data Flow

### JSON Data Files

All content is stored in JSON files for easy updates:

```
src/data/
├── skills.json         # Skills by category
├── experience.json     # Work history
├── projects.json       # Projects by category
├── education.json      # Education history
└── constants.json      # Site config, contact info, stats
```

**Why JSON?**
- Easy to edit without touching components
- Type-safe with TypeScript interfaces
- Version control friendly
- No database needed
- Fast loading

### Type Safety

All data files have corresponding TypeScript interfaces in `src/types/index.ts`:

```typescript
// skills.json
interface SkillCategory {
  id: string;
  category: string;
  icon: string;
  skills: SkillItem[];
}

// experience.json
interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  // ...
}
```

## Styling Architecture

### Three-Layer Approach

1. **Tailwind CSS** (Base styling)
   - Utility classes for responsive design
   - Theme colors defined in `tailwind.config.ts`
   - Dark mode support with `dark:` prefix

2. **Custom CSS** (`src/styles/globals.css`)
   - Animations
   - Keyframes
   - Typography defaults
   - Utility classes

3. **Framer Motion** (Animations)
   - Component-level animations
   - Scroll-triggered animations
   - Gesture-based interactions

### Theme System

Located in `src/hooks/useTheme.ts`:

```typescript
- Reads saved preference from localStorage
- Falls back to system preference
- Updates `document.documentElement` with `dark` class
- Provides `toggleTheme()` function
```

### Color Palette

```javascript
// primary (Main brand color)
primary-500: #10b981   // Teal/Green
primary-600: #059669   // Darker shade

// secondary (Accent color)
secondary-500: #f59e0b // Amber/Orange
secondary-600: #d97706 // Darker shade
```

## Animation Strategy

### Framer Motion Patterns

1. **Container Variants** (for staggering)
```typescript
containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}
```

2. **Item Variants** (for individual elements)
```typescript
itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}
```

3. **Viewport-Triggered** (for scroll animations)
```typescript
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-100px' }}
/>
```

## Hooks

### useTheme.ts
- Manages dark/light mode
- Persists preference to localStorage
- Updates DOM class on change
- Returns: `{ theme, mounted, toggleTheme }`

## Utilities

### Icons (src/lib/icons.tsx)
- Icon mapping object for all used icons
- Consistent sizing and styling
- Supports Font Awesome and Simple Icons
- Usage: `getIcon('FaGithub')`

### Email (src/lib/email.ts)
- Resend integration
- Email template generation
- Error handling
- Type-safe contact form data

### Google Analytics (src/lib/gtag.ts)
- Analytics event tracking
- Page view tracking
- Utility functions: `pageview()`, `event()`

## API Routes

### /api/contact (POST)
- Receives contact form data
- Validates input
- Sends email via Resend
- Returns JSON response
- Error handling with HTTP status codes

```typescript
// Request
{
  name: string
  email: string
  subject: string
  message: string
}

// Response
{
  success: boolean
  message?: string
  error?: string
}
```

## Performance Optimizations

1. **Code Splitting**
   - Dynamic imports for heavy components
   - Lazy loading with React.lazy()

2. **Image Optimization**
   - Next.js Image component (when images added)
   - Automatic format conversion
   - Responsive sizing

3. **Bundle Size**
   - Tree-shaking enabled
   - React Icons (lightweight, tree-shakeable)
   - Framer Motion (only animation code used)

4. **Caching**
   - Static generation (JSON data)
   - Browser caching headers
   - Vercel edge caching

## Accessibility

- ✅ Semantic HTML (`<section>`, `<nav>`, `<button>`)
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Focus states on buttons and links
- ✅ Color contrast ratios meet WCAG AA
- ✅ Reduced motion support (`prefers-reduced-motion`)

## SEO

- ✅ Meta tags in `layout.tsx`
- ✅ Open Graph tags for social sharing
- ✅ Twitter card meta tags
- ✅ Semantic HTML structure
- ✅ Mobile viewport meta tag
- ✅ Google Analytics integration

## Environment Variables

Required:
```env
NEXT_PUBLIC_RESEND_API_KEY=re_xxxxx
NEXT_PUBLIC_GA_ID=G-xxxxx
NEXT_PUBLIC_CONTACT_EMAIL=email@example.com
```

**Note**: `NEXT_PUBLIC_` prefix means these are sent to browser. Never put secrets here.

## Deployment

### Build Process
```bash
npm run build
```

Outputs optimized Next.js build to `.next/` directory.

### Production Optimizations
- Automatic minification
- Code splitting per route
- Image optimization
- CSS purging (unused Tailwind)

### Vercel Deployment
- Automatic builds on git push
- Environment variables from Vercel dashboard
- Zero-config deployment
- Automatic preview deployments

## Maintenance Guidelines

### Adding New Content

**New Skill:**
1. Edit `src/data/skills.json`
2. Add to existing category or create new one
3. Import icon in `src/lib/icons.tsx`

**New Project:**
1. Edit `src/data/projects.json`
2. Add to category array
3. Icon must exist in `src/lib/icons.tsx`

**New Section:**
1. Create component in `src/components/`
2. Add to `src/app/page.tsx`
3. Create data file in `src/data/` if needed
4. Add types in `src/types/index.ts`

### Updating Dependencies

```bash
npm update              # Update to latest compatible
npm outdated          # Check for updates
npm audit             # Check for security issues
npm run type-check    # Verify TypeScript
```

## Best Practices

1. ✅ Keep components small and focused
2. ✅ Use TypeScript interfaces for all data
3. ✅ Prefer composition over inheritance
4. ✅ Use custom hooks for logic reuse
5. ✅ Keep animations performant
6. ✅ Test responsive design on real devices
7. ✅ Monitor performance metrics
8. ✅ Keep dependencies updated
9. ✅ Write semantic HTML
10. ✅ Optimize images before use

---

This architecture is designed for **maintainability**, **scalability**, and **performance**. Each component has a single responsibility, making it easy to update or extend.
