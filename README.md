# Ghulam Murtaza - Developer Portfolio

A modern, production-ready portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Font Awesome Icons**.

## 🚀 Features

- ✨ **Modern Design** with smooth animations and transitions
- 🌙 **Dark/Light Mode** with persistent storage
- 📱 **Fully Responsive** design (mobile-first approach)
- ⚡ **High Performance** optimized images and code splitting
- 📧 **Contact Form** with Resend email integration
- 📊 **Dynamic Content** stored in JSON files for easy updates
- 🎯 **Google Analytics** integrated for tracking
- 🔒 **Type-Safe** with TypeScript throughout
- 🎨 **Beautiful UI** with Tailwind CSS custom theme
- ♿ **Accessible** with proper semantic HTML and ARIA labels

## 📋 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons (Font Awesome)
- **Email**: Resend
- **Analytics**: Google Analytics
- **Deployment**: Vercel

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── contact/route.ts          # Contact form API endpoint
│   ├── layout.tsx                     # Root layout with metadata
│   └── page.tsx                       # Home page
├── components/
│   ├── Navigation.tsx                 # Header with theme toggle
│   ├── Hero.tsx                       # Hero section
│   ├── Stats.tsx                      # Statistics cards
│   ├── Skills.tsx                     # Skills grid
│   ├── Experience.tsx                 # Experience timeline
│   ├── Projects.tsx                   # Projects showcase
│   ├── Education.tsx                  # Education cards
│   ├── Contact.tsx                    # Contact form & info
│   └── Footer.tsx                     # Footer
├── data/
│   ├── skills.json                    # Skills data
│   ├── experience.json                # Experience timeline
│   ├── projects.json                  # Projects
│   ├── education.json                 # Education
│   └── constants.json                 # Site config & constants
├── hooks/
│   └── useTheme.ts                    # Theme management hook
├── lib/
│   ├── icons.tsx                      # Icon mapping
│   ├── email.ts                       # Email utilities
│   ├── gtag.ts                        # Google Analytics setup
├── styles/
│   └── globals.css                    # Global styles
└── types/
    └── index.ts                       # TypeScript types
```

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Email Service (get from https://resend.com)
NEXT_PUBLIC_RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxx

# Google Analytics (get from https://analytics.google.com)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Contact Email
NEXT_PUBLIC_CONTACT_EMAIL=your-email@example.com
```

### 4. Update Content

All content is stored in JSON files. Update these files to customize your portfolio:

- `src/data/constants.json` - Site title, author, contact info
- `src/data/skills.json` - Technical skills
- `src/data/experience.json` - Work experience
- `src/data/projects.json` - Featured projects
- `src/data/education.json` - Education credentials

### 5. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Updating Content

### Add a New Skill

Edit `src/data/skills.json`:

```json
{
  "id": "new-category",
  "category": "Category Name",
  "icon": "SiPython",
  "skills": [
    {
      "name": "Skill Name",
      "percentage": 85
    }
  ]
}
```

### Add a New Project

Edit `src/data/projects.json`:

```json
{
  "category": "Category Name",
  "projects": [
    {
      "id": "project-id",
      "title": "Project Title",
      "description": "Project description",
      "icon": "FaRobot",
      "technologies": ["Tech1", "Tech2"],
      "link": "#"
    }
  ]
}
```

### Available Icons

Font Awesome icons are available as `Fa*` (e.g., `FaGithub`, `FaLinkedin`)
Simple Icons are available as `Si*` (e.g., `SiPython`, `SiDjango`)

See `src/lib/icons.tsx` for the complete icon map.

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.ts` to customize colors:

```typescript
colors: {
  primary: {
    500: '#10b981',    // Main color (currently green)
  },
  secondary: {
    500: '#f59e0b',    // Accent color (currently amber)
  },
}
```

### Fonts

Fonts are configured in `tailwind.config.ts`. Default system fonts are used for optimal performance.

### Custom Animations

Add custom animations in `src/styles/globals.css` or `tailwind.config.ts`.

## 📧 Email Configuration

### Using Resend

1. Sign up at [resend.com](https://resend.com)
2. Create a new API key
3. Add the API key to `.env.local`
4. Update `NEXT_PUBLIC_CONTACT_EMAIL` with your email

The contact form will automatically send emails to your configured email address.

## 📊 Google Analytics

1. Create a property at [google.com/analytics](https://google.com/analytics)
2. Get your Measurement ID (starts with `G-`)
3. Add to `.env.local` as `NEXT_PUBLIC_GA_ID`

## 🚀 Deployment on Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Add environment variables:
   - `NEXT_PUBLIC_RESEND_API_KEY`
   - `NEXT_PUBLIC_GA_ID`
   - `NEXT_PUBLIC_CONTACT_EMAIL`
5. Click "Deploy"

Your portfolio will be live at `your-name.vercel.app`

### 3. Custom Domain (Optional)

1. In Vercel dashboard, go to Settings → Domains
2. Add your custom domain
3. Update DNS records at your domain registrar

## 🔍 Performance

- **Lighthouse Score**: 95+
- **Page Speed**: Optimized with Next.js Image component
- **Bundle Size**: Minimal with tree-shaking
- **SEO**: Optimized meta tags and structured data

## 🛡️ Best Practices

- ✅ Type-safe with TypeScript
- ✅ Accessible HTML markup
- ✅ Mobile-first responsive design
- ✅ Smooth animations with Framer Motion
- ✅ Dark mode support
- ✅ Progressive enhancement
- ✅ Performance optimized

## 🐛 Troubleshooting

### Contact Form Not Sending?

- Check if `NEXT_PUBLIC_RESEND_API_KEY` is set correctly
- Verify the API key is valid at [resend.com](https://resend.com)
- Check browser console for error messages

### Dark Mode Not Working?

- Clear browser cache and localStorage
- Ensure JavaScript is enabled
- Check if theme preference is saved in localStorage

### Build Errors?

```bash
npm run type-check   # Check TypeScript errors
npm run build        # Full build test
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues or questions:
- Check existing GitHub issues
- Create a new issue with detailed information
- Contact: loharmurtaza788@gmail.com

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [Resend Documentation](https://resend.com/docs)

---

**Built with ❤️ by Ghulam Murtaza**
