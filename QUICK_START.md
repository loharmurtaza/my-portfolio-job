# Quick Start Checklist ⚡

Complete this checklist to get your portfolio live in 30 minutes.

## Pre-Setup (5 minutes)

- [ ] Node.js 18+ installed (`node --version`)
- [ ] GitHub account created
- [ ] Vercel account created (sign up via GitHub)
- [ ] Code editor open (VS Code recommended)

## Step 1: Install Dependencies (5 minutes)

```bash
npm install
```

Wait for completion.

- [ ] No errors during installation
- [ ] `node_modules` folder created
- [ ] `package-lock.json` created

## Step 2: Get Your API Keys (5 minutes each)

### Resend Email Service

- [ ] Go to https://resend.com
- [ ] Sign up with email
- [ ] Verify email
- [ ] Create API Key
- [ ] Copy key (starts with `re_`)
- [ ] Save it somewhere safe

### Google Analytics

- [ ] Go to https://analytics.google.com
- [ ] Sign in with Google account
- [ ] Create property or use existing
- [ ] Get Measurement ID (starts with `G-`)
- [ ] Copy to notepad

## Step 3: Configure Environment (2 minutes)

- [ ] Open `.env.local` file
- [ ] Add `NEXT_PUBLIC_RESEND_API_KEY=re_YOUR_KEY`
- [ ] Add `NEXT_PUBLIC_GA_ID=G-YOUR_ID`
- [ ] Add `NEXT_PUBLIC_CONTACT_EMAIL=your-email@example.com`
- [ ] Save file

## Step 4: Update Your Information (5 minutes)

### Edit Your Details
- [ ] `src/data/constants.json` - Update name, email, contact
- [ ] `src/data/skills.json` - Add your skills
- [ ] `src/data/experience.json` - Add your jobs
- [ ] `src/data/projects.json` - Add your projects
- [ ] `src/data/education.json` - Add your education

## Step 5: Test Locally (5 minutes)

```bash
npm run dev
```

- [ ] Server starts on http://localhost:3000
- [ ] Portfolio loads without errors
- [ ] Can scroll through all sections
- [ ] Theme toggle works (sun/moon icon)
- [ ] Theme persists on refresh

## Step 6: Test Contact Form (2 minutes)

- [ ] Fill in contact form with test data
- [ ] Click "Send Message"
- [ ] Check your email inbox
- [ ] Verify email received
- [ ] Form success message appears

## Step 7: Build for Production (3 minutes)

```bash
npm run build
```

- [ ] Build completes with no errors
- [ ] `.next` folder created
- [ ] No TypeScript errors

```bash
npm start
```

- [ ] Production server starts
- [ ] Portfolio works correctly at localhost:3000
- [ ] Press Ctrl+C to stop

## Step 8: Push to GitHub (3 minutes)

```bash
git init
git add .
git commit -m "Initial commit: Portfolio setup"
```

- [ ] Create new GitHub repository at https://github.com/new
- [ ] Copy HTTPS URL
- [ ] Run:

```bash
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

- [ ] All files pushed to GitHub
- [ ] Can see files at github.com/yourname/portfolio

## Step 9: Deploy to Vercel (5 minutes)

- [ ] Go to https://vercel.com
- [ ] Sign in with GitHub
- [ ] Click "New Project"
- [ ] Import your portfolio repository
- [ ] Add environment variables:
  - [ ] `NEXT_PUBLIC_RESEND_API_KEY`
  - [ ] `NEXT_PUBLIC_GA_ID`
  - [ ] `NEXT_PUBLIC_CONTACT_EMAIL`
- [ ] Click "Deploy"
- [ ] Wait for deployment (3-5 minutes)
- [ ] Visit your live URL

## Final Verification (2 minutes)

Visit your live portfolio URL and verify:

- [ ] Site loads completely
- [ ] All sections visible
- [ ] Images load properly
- [ ] Theme toggle works
- [ ] Contact form works
- [ ] Responsive on mobile (test in browser dev tools)
- [ ] No console errors (F12 → Console)

## Optional: Custom Domain (Optional)

- [ ] Purchase domain (GoDaddy, Namecheap, etc.)
- [ ] In Vercel: Settings → Domains
- [ ] Add your domain
- [ ] Update DNS records at registrar
- [ ] Wait 24-48 hours for propagation

## You're Done! 🎉

Your portfolio is now live and deployed!

### Next Steps

1. **Share It**
   - [ ] Add URL to LinkedIn
   - [ ] Add to resume
   - [ ] Email to contacts
   - [ ] Share on social media

2. **Keep It Updated**
   - [ ] Update skills quarterly
   - [ ] Add new projects
   - [ ] Update job status

3. **Monitor**
   - [ ] Check Google Analytics monthly
   - [ ] Monitor contact form submissions
   - [ ] Watch Vercel performance dashboard

## Quick Reference Commands

```bash
# Development
npm run dev                  # Start dev server on :3000

# Testing
npm run build              # Build for production
npm start                  # Run production build
npm run type-check         # Check TypeScript errors

# Git
git add .                  # Stage all changes
git commit -m "message"    # Create commit
git push origin main       # Push to GitHub

# Clean up
rm -rf node_modules        # Remove dependencies
npm install                # Reinstall dependencies
```

## Troubleshooting Quick Fixes

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
```

**Dependencies won't install?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Changes not appearing?**
1. Stop dev server (Ctrl+C)
2. Clear browser cache (Ctrl+Shift+Delete)
3. Restart dev server
4. Refresh page (Ctrl+R)

**Email not sending?**
1. Verify API key in `.env.local`
2. Check Resend account is active
3. Confirm contact email is set
4. Check browser console for errors

**Build errors?**
```bash
npm run type-check   # Check TypeScript
npm run build        # Full build test
```

## Key File Locations

| What | File |
|------|------|
| Your info | `src/data/constants.json` |
| Your skills | `src/data/skills.json` |
| Your jobs | `src/data/experience.json` |
| Your projects | `src/data/projects.json` |
| Your education | `src/data/education.json` |
| API keys | `.env.local` |
| Colors/Theme | `tailwind.config.ts` |

## Important Notes

⚠️ **Never share `.env.local` publicly!**
- Contains your API keys
- Add to `.gitignore` (already done)
- Keep safe and private

✅ **Commit often**
- Save progress with git
- Easy to revert if needed
- Good version control practice

✅ **Test before pushing**
- Always test locally first
- Run `npm run build` before pushing
- Verify on production after deploy

## Total Time Breakdown

| Task | Time |
|------|------|
| Installation | 5 min |
| API Setup | 10 min |
| Content Update | 5 min |
| Local Testing | 5 min |
| GitHub Setup | 3 min |
| Vercel Deploy | 5 min |
| **Total** | **33 min** |

## Need Help?

- **Getting started?** → `GETTING_STARTED.md`
- **How to update?** → `UPDATING.md`
- **Technical info?** → `ARCHITECTURE.md`
- **Setup help?** → `SETUP_GUIDE.md`

---

**Your portfolio is ready! Good luck! 🚀**
