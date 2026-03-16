# LuxeHomes - Deployment & Maintenance Guide

## 🚀 Deployment Guides

### Option 1: Vercel (Recommended - Easiest)

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Deploy
```bash
cd d:\MyReactjs\vibe_code
vercel
```

#### Step 3: Follow Prompts
- Link to GitHub account (optional)
- Confirm project settings
- Deploy

**URL**: Your app will be live at a `.vercel.app` domain

**Advantages**:
- ✅ One-click deployment
- ✅ Automatic HTTPS
- ✅ CDN included
- ✅ Preview URLs for PRs
- ✅ Environment variables support

---

### Option 2: Netlify

#### Step 1: Build the Project
```bash
npm run build
```

#### Step 2: Go to Netlify
- Visit [netlify.com](https://netlify.com)
- Sign up / Log in

#### Step 3: Deploy
- Drag and drop `dist/` folder to Netlify
- Or connect GitHub repo for auto-deployment

**Advantages**:
- ✅ Drag & drop deployment
- ✅ Custom domain support
- ✅ Free HTTPS
- ✅ Form submissions
- ✅ Function support

---

### Option 3: GitHub Pages

#### Step 1: Build the Project
```bash
npm run build
```

#### Step 2: Set Up GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/luxe-homes.git
git push -u origin main
```

#### Step 3: Configure GitHub Pages
- Go to Settings → Pages
- Set Source to `dist` folder
- Choose domain settings

**Advantages**:
- ✅ Free hosting
- ✅ GitHub integration
- ✅ Easy updates

---

### Option 4: Traditional Hosting (Apache/Nginx)

#### Step 1: Build
```bash
npm run build
```

#### Step 2: Upload Files
- Upload contents of `dist/` folder to your server

#### Step 3: Configure Web Server
**Apache (.htaccess)**:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx**:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/dist;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 📊 Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] No console errors in development
- [ ] All routes working correctly
- [ ] Images loading properly
- [ ] Forms submitting correctly
- [ ] Responsive on all devices
- [ ] SEO meta tags configured
- [ ] Analytics tracking set up (optional)
- [ ] Environment variables configured
- [ ] Performance optimized
- [ ] Security headers added
- [ ] HTTPS enabled

---

## 🔒 Security Best Practices

### Environment Variables
Never commit sensitive data. Create `.env.local`:
```env
VITE_API_URL=https://api.example.com
VITE_API_KEY=your_key_here
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

### HTTPS
- Always use HTTPS in production
- All deployment platforms provide free HTTPS

### Content Security Policy
Add to `index.html` `<head>`:
```html
<meta 
  http-equiv="Content-Security-Policy" 
  content="default-src 'self'; script-src 'self' 'unsafe-inline'"
/>
```

### X-Frame-Options
Prevent clickjacking (configure on server):
```
X-Frame-Options: SAMEORIGIN
```

---

## 📈 Performance Optimization

### Image Optimization
1. Use WebP format for images
2. Compress images with tools like:
   - TinyPNG
   - ImageOptim
   - Squoosh

3. Update image URLs:
```javascript
// Before
image: "https://example.com/image.jpg?w=800&q=80",

// After (WebP)
image: "https://example.com/image.webp?w=800&q=80",
```

### Code Splitting
Already handled by React Router. Each route loads separately.

### Caching
- Static assets: Cache for 1 year
- HTML: Cache for 5 minutes
- CSS/JS: Cache busting via Vite

### Monitoring
Add analytics:
```javascript
// In src/App.jsx
if (window.location.hostname !== 'localhost') {
  // Add Google Analytics, Sentry, etc.
  import('your-analytics-library');
}
```

---

## 🛠️ Maintenance Guide

### Regular Updates

#### Monthly
- Check npm for package updates:
```bash
npm outdated
npm update
```

- Remove deprecated packages

#### Quarterly
- Review security advisories:
```bash
npm audit
npm audit fix
```

- Update Tailwind CSS and dependencies

#### Annually
- Major version updates (with testing)
- Refactor old code
- Performance review

### Bug Fixes

#### Identify Issues
1. Check browser console for errors
2. Review error logs from deployment
3. Test all features

#### Fix Process
```bash
# Create feature branch
git checkout -b fix/issue-name

# Make changes
# Test thoroughly
npm run dev

# Commit and push
git add .
git commit -m "Fix: description"
git push origin fix/issue-name

# Create PR and merge
```

---

## 📊 Monitoring & Analytics

### Key Metrics to Track
- Page load time
- Bounce rate
- Conversion rate (contact form submissions)
- User device breakdown
- Top pages visited

### Analytics Implementation

#### Google Analytics
```javascript
// In src/App.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function App() {
  const location = useLocation();
  
  useEffect(() => {
    // Track page views
    if (window.gtag) {
      window.gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: location.pathname,
      });
    }
  }, [location]);
}
```

#### Error Tracking with Sentry
```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: process.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
});
```

---

## 🔄 Continuous Integration/Deployment (CI/CD)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## 📱 Mobile & Tablet Testing

### Browser Testing
Test on:
- Chrome (desktop & mobile)
- Safari (desktop & mobile)
- Firefox
- Edge

### Device Testing
- iPhone 12/13/14
- iPad
- Android phones
- Tablets

### Testing Tools
- Chrome DevTools (F12)
- ngrok for mobile testing
- Device labs

---

## 🎯 SEO Optimization

### Meta Tags in index.html
```html
<meta name="description" content="Find luxury homes worldwide">
<meta name="keywords" content="real estate, luxury homes, properties">
<meta property="og:title" content="LuxeHomes">
<meta property="og:description" content="Premium real estate listings">
<meta property="og:image" content="https://...">
```

### Sitemap
Create `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://luxehomes.com/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://luxehomes.com/listings</loc>
    <priority>0.8</priority>
  </url>
</urlset>
```

### robots.txt
Create `public/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://luxehomes.com/sitemap.xml
```

---

## 💰 Cost Estimation

### Free Tier Options
- **Vercel**: Free tier available
- **Netlify**: Free tier available
- **GitHub Pages**: Always free
- **Cloudflare**: Free tier available

### Paid Services (Optional)
| Service | Cost | Purpose |
|---------|------|---------|
| Custom Domain | $10-15/year | Brand identity |
| Email Service | $20-50/month | Contact form emails |
| Email Marketing | $20+/month | Newsletter campaigns |
| CDN Premium | $20+/month | Faster global delivery |
| Monitoring | $50+/month | Error tracking, analytics |

---

## 🚨 Troubleshooting Common Issues

### Issue: Build Fails
**Solution**:
```bash
# Clear cache
rm -rf node_modules .next dist
npm install
npm run build
```

### Issue: Routes Not Working After Deploy
**Solution**: 
Configure server to redirect all routes to index.html (see Nginx/Apache configs above)

### Issue: Images Not Loading
**Solution**:
- Check image URLs are absolute (start with http/https)
- Verify CORS headers if cross-origin
- Use `vite.config.js` to handle image paths

### Issue: Styles Not Applied
**Solution**:
```bash
# Rebuild Tailwind
npm run build

# Clear browser cache
# Hard refresh: Ctrl+Shift+R or Cmd+Shift+R
```

### Issue: Forms Not Submitting
**Solution**:
- Check console for JavaScript errors
- Verify form field names
- Test locally first: `npm run dev`

---

## 📞 Support & Resources

### Documentation
- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)
- [React Router Docs](https://reactrouter.com)
- [Tailwind CSS Docs](https://tailwindcss.com)

### Community
- Stack Overflow
- React Discord
- GitHub Discussions

### Tools
- Chrome DevTools
- React DevTools Extension
- Vercel Analytics
- Sentry Error Tracking

---

## 🎓 Scaling for Production

When ready to scale:

### 1. Add Backend API
```javascript
// src/api/client.js
const API_URL = import.meta.env.VITE_API_URL;

export const fetchProperties = async () => {
  const res = await fetch(`${API_URL}/properties`);
  return res.json();
};
```

### 2. Add Authentication
- Firebase Auth
- Auth0
- Custom JWT

### 3. Add Real Database
- PostgreSQL
- MongoDB
- Firebase

### 4. Add Payment Processing
- Stripe
- PayPal
- Square

### 5. Add Admin Dashboard
- Property management
- Agent management
- Analytics

---

## 📋 Maintenance Checklist

### Monthly
- [ ] Check npm updates
- [ ] Review analytics
- [ ] Test all forms
- [ ] Check links for 404s

### Quarterly
- [ ] Run security audit
- [ ] Update dependencies
- [ ] Performance review
- [ ] Backup database (if applicable)

### Annually
- [ ] Major version updates
- [ ] Code refactoring
- [ ] Performance optimization
- [ ] Security review

---

**Last Updated**: March 16, 2026
**Status**: Production Ready ✅
**Next Review**: Quarterly
