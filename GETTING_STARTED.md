# Getting Started - Complete Installation Guide

Welcome! This guide will walk you through every step to get your Next.js portfolio running.

## ⏱️ Estimated Time: 30 minutes

## Prerequisites

Before starting, make sure you have:

- **Node.js 18+** - Download from https://nodejs.org
  - Verify: `node --version` and `npm --version` in terminal
- **Git** - Download from https://git-scm.com
- **Code Editor** - VS Code recommended (https://code.visualstudio.com)
- **GitHub Account** - Sign up at https://github.com (free)
- **Vercel Account** - Sign up at https://vercel.com (free, via GitHub)

## Step 1: Prepare Your Environment

### 1.1 Open Terminal/Command Prompt

**Windows**: Press `Win + R`, type `cmd`, press Enter  
**Mac**: Press `Cmd + Space`, type `terminal`, press Enter  
**Linux**: Open Terminal from applications menu

### 1.2 Navigate to Project Directory

```bash
cd d:\Projects\my-portfolios\my-portfolio-job
```

(Or wherever your project folder is located)

### 1.3 Verify Node Installation

```bash
node --version
# Should show v18.0.0 or higher

npm --version
# Should show 8.0.0 or higher
```

## Step 2: Install Dependencies

```bash
npm install
```

This will:
- Create `node_modules` folder
- Install all required packages
- Create `package-lock.json`

⏳ Wait 2-5 minutes for installation to complete.

## Step 3: Configure Environment Variables

### 3.1 Update `.env.local`

Open the `.env.local` file in your code editor and update it with your credentials:

```env
# Email Service - Get from https://resend.com
NEXT_PUBLIC_RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxx

# Analytics - Get from https://analytics.google.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Contact Email
NEXT_PUBLIC_CONTACT_EMAIL=loharmurtaza788@gmail.com
```

### 3.2 Get Resend API Key (5 minutes)

1. Go to https://resend.com
2. Click "Sign Up"
3. Enter your email and password
4. Verify your email
5. In dashboard, go to "API Keys"
6. Click "Create New API Key"
7. Name it "Portfolio"
8. Copy the key (starts with `re_`)
9. Paste into `.env.local`

### 3.3 Get Google Analytics ID (5 minutes)

1. Go to https://analytics.google.com
2. Sign in with your Google account
3. Click "Create Property" or use existing
4. Select "Web" as platform
5. Enter your portfolio URL (can be temporary)
6. Accept terms and create
7. In Admin → Data Streams, click your web stream
8. Copy the Measurement ID (starts with `G-`)
9. Paste into `.env.local`

## Step 4: Update Your Content

Before testing, update the portfolio with your information:

### 4.1 Open the Project in VS Code

```bash
code .
```

### 4.2 Edit Your Information

Update these files with your details:

**`src/data/constants.json`** (Site info, contact details)
- Change name, email, phone
- Update hero section text
- Update statistics
- Update social media links

**`src/data/skills.json`** (Your skills)
- Update skill categories
- Add your skills
- Update percentages

**`src/data/experience.json`** (Work history)
- Add your job positions
- Update company names, dates
- Describe your responsibilities

**`src/data/projects.json`** (Your projects)
- Add your completed projects
- Organize by category
- Include tech stack

**`src/data/education.json`** (Education)
- Update degrees and institutions
- Add graduation dates
- Include relevant coursework

For detailed instructions, see `UPDATING.md`

## Step 5: Test Locally

### 5.1 Start Development Server

```bash
npm run dev
```

You should see:
```
> murtaza-portfolio@1.0.0 dev
> next dev

  ▲ Next.js 14.0.0
  - Local: http://localhost:3000
```

### 5.2 View Your Portfolio

Open your browser and go to:
```
http://localhost:3000
```

You should see your portfolio website!

### 5.3 Test Features

- ✅ Click navigation links - sections should scroll smoothly
- ✅ Click theme toggle (sun/moon icon) - colors should change
- ✅ Refresh page - theme should persist
- ✅ Test contact form - fill in and click "Send Message"
- ✅ Check browser console for errors (F12)

### 5.4 Check Email

After testing contact form:
1. Check your email inbox
2. You should receive the test message
3. If not received, check spam folder
4. Verify Resend API key in `.env.local`

## Step 6: Build & Test Production

### 6.1 Build for Production

```bash
npm run build
```

Verify no errors appear. You should see:
```
✓ Compiled successfully
Generated public/sitemap.xml
```

### 6.2 Test Production Build

```bash
npm start
```

Visit http://localhost:3000 again to verify everything works.

Press `Ctrl + C` to stop the server.

## Step 7: Push to GitHub

### 7.1 Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Portfolio setup"
```

### 7.2 Create GitHub Repository

1. Go to https://github.com/new
2. Name it `portfolio` (or preferred name)
3. Leave other options as default
4. Click "Create repository"
5. Copy the HTTPS URL (looks like `https://github.com/yourname/portfolio.git`)

### 7.3 Connect and Push

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 8: Deploy to Vercel

### 8.1 Connect Vercel to GitHub

1. Go to https://vercel.com
2. Click "Sign Up" (use GitHub login)
3. Authorize Vercel to access your GitHub
4. Select your portfolio repository
5. Click "Import"

### 8.2 Configure Environment Variables

Before clicking "Deploy":

1. Scroll to "Environment Variables"
2. Add each variable:
   - Name: `NEXT_PUBLIC_RESEND_API_KEY`, Value: your Resend key
   - Name: `NEXT_PUBLIC_GA_ID`, Value: your GA ID
   - Name: `NEXT_PUBLIC_CONTACT_EMAIL`, Value: your email

3. Click "Deploy"

### 8.3 Wait for Deployment

Vercel will:
- Clone your repository
- Install dependencies
- Build your project
- Deploy to CDN
- Provide a URL (like `portfolio-chi-seven.vercel.app`)

⏳ Takes 3-5 minutes usually.

### 8.4 Visit Your Live Portfolio

Once deployment completes:
1. Click "Visit" button or go to the provided URL
2. Verify everything looks correct
3. Test contact form
4. Check theme toggle works
5. Test on mobile device

## Step 9: Optional - Custom Domain

### 9.1 Add Domain in Vercel

1. In Vercel dashboard, go to "Settings" → "Domains"
2. Click "Add Domain"
3. Enter your domain name
4. Click "Add"

### 9.2 Update DNS Records

Get DNS records from Vercel and update your domain registrar.

⏳ Wait 24-48 hours for DNS to propagate.

## Complete! 🎉

Your portfolio is now live and deployed!

### Next Steps

1. **Share your portfolio**
   - Email the link to contacts
   - Add to LinkedIn, resume, applications
   - Share on social media

2. **Keep it updated**
   - Update `src/data/*.json` files
   - Commit changes to GitHub
   - Vercel auto-deploys on push

3. **Monitor performance**
   - Check Google Analytics
   - Monitor Vercel performance
   - Fix any issues that arise

4. **Continue improving**
   - Add more projects
   - Update skills regularly
   - Keep experience up-to-date

## Troubleshooting

### Dependencies won't install
```bash
rm -rf node_modules package-lock.json
npm install
```

### Can't start dev server
```bash
# Check if port 3000 is in use
# Try different port:
npm run dev -- -p 3001
```

### Environment variables not working
1. Verify `.env.local` file exists
2. Check variable names are correct
3. Restart dev server after changes
4. Verify no spaces around `=` sign

### Contact form not sending
1. Verify Resend API key is valid
2. Check Resend account is active
3. Verify email in `.env.local` is correct
4. Check browser console for errors

### Theme not persisting
1. Ensure JavaScript is enabled
2. Clear browser cache (Ctrl+Shift+Delete)
3. Check localStorage in DevTools

### Deployment failed
1. Check Vercel build logs
2. Verify all JSON files are valid
3. Run `npm run build` locally to debug
4. Check error messages carefully

### Port 3000 already in use
```bash
# Find process using port 3000 and kill it
# Or use different port:
npm run dev -- -p 3001
```

## Need Help?

### Documentation
- `SETUP_GUIDE.md` - Quick setup reference
- `UPDATING.md` - How to update content
- `ARCHITECTURE.md` - Technical details
- `README.md` - Project overview

### Resources
- Next.js: https://nextjs.org/docs
- Tailwind: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion
- Resend: https://resend.com/docs

### Contact
Email: loharmurtaza788@gmail.com

---

**You've successfully created and deployed your portfolio! 🚀**

The hardest part is done. Now just maintain it and watch opportunities come your way!
