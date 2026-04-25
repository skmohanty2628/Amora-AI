# 🚀 Deployment Guide

## Quick Deployment Options

### Option 1: Netlify (Easiest - Recommended)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://www.netlify.com/)
   - Sign up/login
   - Drag & drop the `dist` folder
   - Done! Your app is live!

**Custom Domain (Optional)**
- In Netlify dashboard → Domain Settings
- Add your custom domain
- Follow DNS instructions

---

### Option 2: Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   npm run build
   vercel --prod
   ```

3. **Follow prompts**
   - Choose project settings
   - Get instant deployment

---

### Option 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/luxury-romance-app",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

---

### Option 4: Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login**
   ```bash
   firebase login
   ```

3. **Initialize**
   ```bash
   firebase init hosting
   ```
   - Choose `dist` as public directory
   - Configure as single-page app: Yes
   - Don't overwrite index.html

4. **Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

---

## Environment Variables

If you need to add API keys or config:

1. **Create `.env` file**
   ```
   VITE_API_KEY=your_key_here
   VITE_APP_NAME=Luxury Romance App
   ```

2. **Use in code**
   ```javascript
   const apiKey = import.meta.env.VITE_API_KEY;
   ```

3. **Add to deployment platform**
   - Netlify: Site Settings → Environment Variables
   - Vercel: Project Settings → Environment Variables
   - Firebase: Use Firebase Config

---

## Custom Domain Setup

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Update DNS:
   - Type: A
   - Name: @
   - Value: 75.2.60.5

### Vercel
1. Project Settings → Domains
2. Add domain
3. Follow DNS instructions

### GitHub Pages
1. Settings → Pages
2. Custom domain section
3. Add CNAME record to your DNS

---

## Performance Optimization

### Before Deployment:

1. **Optimize Images** (if you add any)
   ```bash
   npm install --save-dev vite-plugin-imagemin
   ```

2. **Enable Compression**
   - Most platforms do this automatically
   - Netlify/Vercel handle it by default

3. **Check Build Size**
   ```bash
   npm run build
   # Check dist/ folder size
   ```

---

## Troubleshooting

### Build fails?
```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build
```

### Deployment issues?
- Check build logs
- Verify `dist` folder exists
- Ensure all dependencies are in package.json

### API not working in production?
- Check CORS settings
- Verify API endpoints
- Check browser console for errors

---

## SSL/HTTPS

All recommended platforms provide **free SSL** automatically:
- ✅ Netlify - Auto SSL
- ✅ Vercel - Auto SSL
- ✅ GitHub Pages - Auto SSL
- ✅ Firebase - Auto SSL

No configuration needed!

---

## Cost

**All options are FREE for this app:**
- Netlify: Free tier is perfect
- Vercel: Free for personal projects
- GitHub Pages: Completely free
- Firebase: Free tier works great

---

## Monitoring

### Netlify Analytics
- Built-in analytics available
- Track page views, visitors

### Google Analytics (Optional)
1. Create GA4 property
2. Add tracking code to `index.html`
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   ```

---

## Need Help?

- 📧 Check platform documentation
- 💬 Community forums
- 🐛 GitHub issues
- 📖 README.md for basics

---

**Ready to share your love with the world! 💕**
