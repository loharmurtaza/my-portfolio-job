# Quick Setup Guide

Follow these steps to get your portfolio up and running:

## Prerequisites

- Node.js 18+ (check with `node --version`)
- npm or yarn
- Git account
- GitHub account
- Vercel account (free)

## Step 1: Local Development

### 1.1 Install Dependencies
```bash
npm install
```

### 1.2 Start Development Server
```bash
npm run dev
```

Visit http://localhost:3000

### 1.3 Update Your Information

Edit these files to personalize your portfolio:

- **`src/data/constants.json`** - Site title, description, contact info
- **`src/data/skills.json`** - Your technical skills
- **`src/data/experience.json`** - Work experience
- **`src/data/projects.json`** - Your projects
- **`src/data/education.json`** - Education details

## Step 2: Setup Email Service (Resend)

### 2.1 Create Resend Account
1. Go to https://resend.com
2. Sign up with your email
3. Verify your email
4. Go to API Keys section

### 2.2 Create API Key
1. Click "Create API Key"
2. Name it "Portfolio"
3. Copy the API key (starts with `re_`)

### 2.3 Add to Environment
Create/edit `.env.local` in project root:

```env
NEXT_PUBLIC_RESEND_API_KEY=re_YOUR_API_KEY_HERE
NEXT_PUBLIC_GA_ID=G-YOUR_GA_ID
NEXT_PUBLIC_CONTACT_EMAIL=your-email@example.com
```

## Step 3: Setup Google Analytics

### 3.1 Create Google Analytics Property
1. Go to https://analytics.google.com
2. Sign in with your Google account
3. Click "Create" or use existing property
4. Select "Web"
5. Enter your portfolio URL
6. Accept terms and create property

### 3.2 Get Measurement ID
1. In left sidebar, go to "Admin"
2. Select your property
3. Under "Data Streams", click your web stream
4. Copy the Measurement ID (starts with `G-`)

### 3.3 Add to Environment
Update `.env.local`:

```env
NEXT_PUBLIC_GA_ID=G-YOUR_MEASUREMENT_ID
```

## Step 4: GitHub Setup

### 4.1 Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Portfolio setup"
```

### 4.2 Create GitHub Repository
1. Go to https://github.com/new
2. Name it `portfolio` or similar
3. Don't add README, .gitignore, or license
4. Click "Create repository"

### 4.3 Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

## Step 5: Deploy to Vercel

### 5.1 Connect Vercel to GitHub
1. Go to https://vercel.com
2. Sign up/login with GitHub
3. Click "New Project"
4. Find your portfolio repository
5. Click "Import"

### 5.2 Add Environment Variables
Before deploying:
1. Scroll to "Environment Variables"
2. Add these variables:
   - `NEXT_PUBLIC_RESEND_API_KEY`
   - `NEXT_PUBLIC_GA_ID`
   - `NEXT_PUBLIC_CONTACT_EMAIL`
3. Click "Deploy"

### 5.3 Wait for Deployment
- Vercel will automatically build and deploy
- You'll get a URL like `portfolio.vercel.app`
- Check the deployment status in the dashboard

## Step 6: Test Your Portfolio

### 6.1 Test Local Development
```bash
npm run dev
# Test at http://localhost:3000
```

### 6.2 Test Build
```bash
npm run build
npm start
# Visit http://localhost:3000
```

### 6.3 Test Contact Form
1. Fill in the contact form
2. Click "Send Message"
3. You should receive an email

### 6.4 Test Theme Toggle
- Click the sun/moon icon in header
- Theme should persist on refresh

## Step 7: Configure Custom Domain (Optional)

### 7.1 Add Domain in Vercel
1. In Vercel dashboard, go to "Settings" → "Domains"
2. Click "Add Domain"
3. Enter your domain name
4. Click "Add"

### 7.2 Update DNS Records
Update your domain registrar's DNS settings:

**For Vercel nameservers (recommended):**
- Use Vercel's provided nameservers
- Point your domain registrar to these

**For CNAME records:**
- Create CNAME record pointing to `cname.vercel-dns.com`

### 7.3 Verify Domain
Wait 24-48 hours for DNS propagation. Your portfolio will be at `yourdomain.com`

## Troubleshooting

### Dependencies Won't Install
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Build Errors
```bash
npm run type-check
npm run build
```

### Contact Form Not Working
- Check API key in `.env.local`
- Verify Resend account is active
- Check browser console for errors

## Common Customizations

### Change Color Scheme
Edit `tailwind.config.ts`:
```typescript
primary: { 500: '#YOUR_COLOR' },
secondary: { 500: '#YOUR_COLOR' },
```

### Add More Skills
Edit `src/data/skills.json` and add to the array

### Update Social Links
Edit `src/data/constants.json` contact section

### Change Font
Edit `tailwind.config.ts` fontFamily section

## Next Steps

1. ✅ Personalize all content files
2. ✅ Test contact form with Resend
3. ✅ Verify Google Analytics tracking
4. ✅ Setup custom domain
5. ✅ Share your portfolio!

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Resend Docs](https://resend.com/docs)
- [Framer Motion](https://www.framer.com/motion)

## Support

Email: loharmurtaza788@gmail.com

---

**Your portfolio is ready to impress! 🚀**
