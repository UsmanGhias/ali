# 🚀 Portfolio Deployment Guide

## Vercel Deployment

### 1. Environment Variables

Add these environment variables in your Vercel dashboard:

```bash
EMAIL_USER=iusmanghias@gmail.com
EMAIL_PASS=your-app-password
NEXT_PUBLIC_API_URL=https://your-domain.vercel.app/api
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app

# Alternative SMTP Configuration (same values)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=iusmanghias@gmail.com
SMTP_PASS=your-app-password

# Email Recipients
EMAIL_FROM=iusmanghias@gmail.com
EMAIL_TO=iusmanghias@gmail.com
```

### 2. Gmail App Password Setup

1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Go to "App passwords" section
4. Generate a new app password for "Mail"
5. Use this app password in the `EMAIL_PASS` environment variable

### 3. Deployment Steps

1. **Connect GitHub Repository:**
   ```bash
   # Your repository is already connected at:
   # https://github.com/UsmanGhias/Latest_Portfolio
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables
   - Deploy!

3. **Custom Domain (Optional):**
   - Add your custom domain in Vercel dashboard
   - Update `NEXT_PUBLIC_SITE_URL` to your custom domain

### 4. Features Available After Deployment

✅ **Dynamic Project Management**
- Add/Edit/Delete projects from `/admin` page
- Real-time updates without redeployment

✅ **Contact Form**
- Professional email notifications
- Auto-reply to visitors
- Gmail integration

✅ **Image Upload**
- Upload project images via admin panel
- Automatic image optimization
- Fallback to placeholder images

✅ **Zero Database Dependencies**
- All data stored in JSON files
- No external database required
- Perfect for Vercel deployment

### 5. Admin Panel Access

- Visit: `https://your-domain.vercel.app/admin`
- Default password: `admin123` (change in environment variables)

### 6. File Structure

```
Portfolio/
├── data/
│   ├── projects.json      # Dynamic project data
│   └── settings.json      # Site configuration
├── public/images/         # Static images
│   ├── projects/          # Project images
│   └── ...
└── src/app/api/           # API routes
    ├── admin/             # Admin APIs
    ├── contact/           # Contact form API
    └── ...
```

### 7. Post-Deployment Checklist

- [ ] Test contact form functionality
- [ ] Verify admin panel access
- [ ] Check image upload feature
- [ ] Test project CRUD operations
- [ ] Verify email notifications
- [ ] Test responsive design
- [ ] Check all project links

### 8. Troubleshooting

**Email not sending?**
- Check Gmail app password
- Verify environment variables
- Check Vercel function logs

**Images not loading?**
- Check file paths in projects.json
- Verify image upload functionality
- Ensure placeholder images exist

**Admin panel not working?**
- Check admin password in environment variables
- Verify API routes are deployed

### 9. Performance Optimizations

- ✅ Image optimization with Next.js
- ✅ Static generation for better performance
- ✅ Lazy loading for images
- ✅ Efficient API routes
- ✅ Minimal bundle size

### 10. Security Features

- ✅ Environment variable protection
- ✅ File type validation for uploads
- ✅ Email validation
- ✅ Secure admin authentication
- ✅ HTTPS by default on Vercel

---

## 🎉 Your portfolio is now ready for production!

Visit your deployed site and start managing your projects dynamically. The admin panel allows you to add, edit, and delete projects without touching the code.

**Need help?** Contact: iusmanghias@gmail.com 