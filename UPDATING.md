# How to Update Your Portfolio

This guide explains how to modify content in your portfolio without touching any code.

## Table of Contents

1. [Updating Personal Information](#updating-personal-information)
2. [Updating Skills](#updating-skills)
3. [Updating Experience](#updating-experience)
4. [Updating Projects](#updating-projects)
5. [Updating Education](#updating-education)
6. [Customizing Design](#customizing-design)
7. [Adding Icons](#adding-icons)
8. [Deploying Changes](#deploying-changes)

---

## Updating Personal Information

**File**: `src/data/constants.json`

This file contains your name, contact info, and site configuration.

### Update Site Title & Description
```json
{
  "site": {
    "title": "Your Name - Your Title",
    "description": "Your professional description",
    "author": "Your Name",
    "location": "City, Country",
    "email": "your-email@example.com",
    "phone": "+1 234 567 8900"
  }
}
```

### Update Hero Section
```json
{
  "hero": {
    "title": "Your Job Title",
    "subtitle": "Your professional summary. This appears below your name.",
    "experience": "X years professional",
    "openTo": "Your job preferences"
  }
}
```

### Update Statistics
```json
{
  "stats": [
    {
      "id": "unique-id",
      "number": "3+",
      "label": "Completed Projects"
    }
  ]
}
```

### Update Contact Methods
```json
{
  "contact": {
    "email": "your-email@example.com",
    "phone": "+1 234 567 8900",
    "location": "City, Country",
    "social": [
      {
        "id": "github",
        "label": "GitHub",
        "url": "https://github.com/yourusername",
        "icon": "FaGithub"
      }
    ]
  }
}
```

### Update Footer Text
```json
{
  "footer": "© 2025 Your Name. Your custom footer text here."
}
```

---

## Updating Skills

**File**: `src/data/skills.json`

This file contains all your technical skills grouped by category.

### Add a Skill to Existing Category

```json
{
  "id": "backend",
  "category": "Backend & Frameworks",
  "icon": "SiDjango",
  "skills": [
    {
      "name": "Django & DRF",
      "percentage": 95
    },
    {
      "name": "Your New Skill",
      "percentage": 85
    }
  ]
}
```

### Create a New Skill Category

```json
{
  "id": "frontend",
  "category": "Frontend Development",
  "icon": "SiReact",
  "skills": [
    {
      "name": "React",
      "percentage": 90
    },
    {
      "name": "Next.js",
      "percentage": 88
    }
  ]
}
```

### Available Icons for Skills

Use these icon names (from Simple Icons and Font Awesome):
- `SiPython` - Python
- `SiDjango` - Django
- `SiPostgresql` - PostgreSQL
- `SiDocker` - Docker
- `SiReact` - React
- `SiTypescript` - TypeScript
- `SiTailwindcss` - Tailwind CSS
- `SiGit` - Git
- And many more...

---

## Updating Experience

**File**: `src/data/experience.json`

This file contains your work history as a timeline.

### Add New Experience Entry

```json
{
  "id": "unique-id",
  "position": "Senior Developer",
  "company": "Company Name",
  "location": "City, Country",
  "period": "Month Year – Present",
  "description": "Detailed description of your role and responsibilities. What did you do? What technologies did you use? What impact did you make?"
}
```

### Example

```json
{
  "id": "current-role",
  "position": "Python Developer",
  "company": "Tech Startup Inc",
  "location": "Remote, USA",
  "period": "June 2024 – Present",
  "description": "Leading backend architecture for scalable applications. Designed microservices using FastAPI and Docker. Implemented CI/CD pipelines with GitHub Actions. Mentored 3 junior developers."
}
```

### Date Format

Use readable format: `Month Year – Present` or `Month Year – Month Year`

Examples:
- `January 2024 – Present`
- `June 2023 – December 2023`
- `March 2022 – May 2023`

---

## Updating Projects

**File**: `src/data/projects.json`

This file organizes projects by category.

### Add Project to Existing Category

```json
{
  "category": "Healthcare & Telemedicine",
  "projects": [
    {
      "id": "unique-project-id",
      "title": "Project Name",
      "description": "What does this project do? What problem does it solve? What technologies did you use?",
      "icon": "FaHospital",
      "technologies": ["Tech1", "Tech2", "Tech3"],
      "link": "https://github.com/link-to-project"
    }
  ]
}
```

### Create New Category

```json
{
  "category": "Mobile Applications",
  "projects": [
    {
      "id": "mobile-app-1",
      "title": "iOS Weather App",
      "description": "Beautiful weather app with real-time updates.",
      "icon": "FaPhone",
      "technologies": ["Swift", "WeatherAPI"],
      "link": "#"
    }
  ]
}
```

### Available Project Icons

- `FaHospital` - Healthcare
- `FaRobot` - AI/Automation
- `FaGavel` - Legal/Business
- `FaBrain` - Machine Learning
- `FaEye` - Vision/Design
- `FaMicroscope` - Science/Research
- `FaCode` - Development
- `FaShoppingCart` - E-commerce
- `FaGamepad` - Gaming
- And many more Font Awesome icons...

### Best Practices for Projects

1. **Clear Titles**: Use descriptive, action-oriented titles
2. **Detailed Descriptions**: Explain what you built and why (2-3 sentences)
3. **Tech Stack**: List 3-5 key technologies used
4. **Links**: Add GitHub or live demo links
5. **Order**: Put most impressive projects first

---

## Updating Education

**File**: `src/data/education.json`

This file lists your educational background.

### Add Education Entry

```json
{
  "id": "unique-id",
  "degree": "Master of Science in Computer Science",
  "institution": "University Name",
  "location": "City, Country",
  "period": "September 2020 — June 2023",
  "highlight": "GPA: 3.9/4.0 • Honors Graduate",
  "coursework": "Machine Learning, Data Science, Web Development, Algorithms",
  "thesis": "Your thesis title or main project"
}
```

### Example

```json
{
  "id": "msc",
  "degree": "MSc Data Science",
  "institution": "Stanford University",
  "location": "California, USA",
  "period": "September 2022 — June 2024",
  "highlight": "Perfect GPA: 4.0/4.0",
  "coursework": "Machine Learning, Deep Learning, NLP, Computer Vision, Statistics",
  "thesis": "Optimizing Neural Networks for Edge Devices Using Quantization"
}
```

### Highlight Ideas

- GPA achievements
- Latin honors (Summa Cum Laude, Magna Cum Laude)
- Scholarships or awards
- Dean's List recognition

---

## Customizing Design

### Change Colors

**File**: `tailwind.config.ts`

```typescript
colors: {
  primary: {
    500: '#YOUR_COLOR_HEX',    // Main brand color
  },
  secondary: {
    500: '#YOUR_COLOR_HEX',    // Accent color
  },
}
```

### Color Ideas

- Green: `#10b981` (current)
- Blue: `#3b82f6`
- Purple: `#a855f7`
- Red: `#ef4444`
- Orange: `#f59e0b` (current secondary)
- Teal: `#06b6d4`

### Change Fonts

**File**: `tailwind.config.ts`

```typescript
fontFamily: {
  sans: [
    'Your Font Name',
    'Fallback Font',
    'sans-serif',
  ],
}
```

### Change Spacing/Layout

**File**: `tailwind.config.ts`

Edit theme extensions for custom values.

### Change Animations

**File**: `src/styles/globals.css`

Modify `@keyframes` sections or update component animation properties.

---

## Adding Icons

Icons are imported from `react-icons` package.

### Available Icon Sets

- **Font Awesome**: `FaXxx` (most comprehensive)
- **Simple Icons**: `SiXxx` (tech logos)
- **Feather**: `FeXxx` (minimalist)
- **Heroicons**: `HiXxx` (modern)

### Find Icons

Visit these sites to find icon names:
- https://react-icons.github.io/react-icons
- https://fontawesome.com/icons
- https://simpleicons.org

### Add New Icon

1. Find icon name (e.g., `FaLinkedin`)
2. Add to mapping in `src/lib/icons.tsx`:

```typescript
// In iconMap object
FaLinkedin: <FaLinkedin className="w-5 h-5" />,
```

3. Use in your JSON files with that name

---

## Deploying Changes

### Local Testing

After making changes, test locally:

```bash
npm run dev
# Visit http://localhost:3000
```

### Build Testing

```bash
npm run build
npm start
```

### Deploy to Vercel

1. **Commit changes**
```bash
git add .
git commit -m "Update portfolio content"
git push origin main
```

2. **Vercel Auto-Deploy**
   - Vercel automatically builds and deploys on push
   - View deployment status in Vercel dashboard
   - Takes 2-5 minutes typically

3. **Custom Domain**
   - Your domain will update automatically
   - No DNS changes needed

### Troubleshooting Deployment

**Changes not showing up?**
1. Check Vercel deployment status
2. Clear browser cache (Ctrl+Shift+Delete)
3. Wait 2-5 minutes for CDN cache

**Build failed?**
1. Check error message in Vercel dashboard
2. Verify JSON file syntax
3. Run `npm run build` locally to debug

**Icon not showing?**
1. Verify icon name is correct
2. Check if icon is added to `src/lib/icons.tsx`
3. Ensure JSON file uses correct icon name

---

## Common Update Scenarios

### "I got a new job"

1. Open `src/data/experience.json`
2. Move current job to previous entry (update period)
3. Add new job at the top
4. Update `src/data/constants.json` hero section

### "I completed a project"

1. Open `src/data/projects.json`
2. Add project to appropriate category
3. Include all details and tech stack
4. Add links (GitHub, live demo)

### "I want to change colors"

1. Open `tailwind.config.ts`
2. Update `primary.500` and `secondary.500` values
3. Run `npm run dev` to preview
4. Commit and push

### "Add new skill category"

1. Open `src/data/skills.json`
2. Add new category object at the end
3. Include icon name, category title, and skills
4. Icon must exist in `src/lib/icons.tsx`

---

## Quick Tips

✅ **JSON Syntax**
- Use double quotes, not single
- Commas between properties
- No trailing commas

✅ **Percentage Values**
- Skills use 0-100 percentage scale
- 50% = half full skill bar
- 90%+ for expert level

✅ **Dates**
- Use consistent format
- "Month Year" or "Month Year – Present"
- Example: "January 2024 – Present"

✅ **Descriptions**
- Be concise but informative
- 1-3 sentences for most fields
- Use active voice (I did, I built)
- Include specific achievements

✅ **Links**
- GitHub: https://github.com/username
- LinkedIn: https://linkedin.com/in/username
- Portfolio: Your deployed URL
- Projects: Links to GitHub repos or live demos

---

## Need Help?

Common issues and solutions:

**Q: JSON file won't save**
- A: Use a code editor (VS Code), not Notepad
- Check for syntax errors (missing commas, quotes)

**Q: Icon not displaying**
- A: Icon name is case-sensitive
- Must be added to `src/lib/icons.tsx` first

**Q: Changes not appearing**
- A: Clear browser cache
- Wait for Vercel deployment to complete
- Verify changes are pushed to GitHub

**Q: Can't remember icon names**
- A: Visit react-icons.github.io and search

---

Happy updating! Your portfolio is now easy to maintain! 🚀
