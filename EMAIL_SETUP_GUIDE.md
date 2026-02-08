# 📧 Email Setup Guide for Portfolio

## 🚀 Quick Setup (5 minutes)

### Step 1: Create Environment File
Create a file named `.env.local` in your project root with:

```env
# Email Configuration for Contact Form
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Alternative SMTP Configuration (same values)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Email Recipients
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com

# Next.js Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Step 2: Gmail App Password Setup

#### Enable 2-Factor Authentication
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click **Security** in the left sidebar
3. Under "Signing in to Google", click **2-Step Verification**
4. Follow the setup process to enable 2FA

#### Generate App Password
1. After enabling 2FA, go back to **Security**
2. Under "Signing in to Google", click **App passwords**
3. Select app: **Mail**
4. Select device: **Other (Custom name)**
5. Enter name: **Portfolio Contact Form**
6. Click **Generate**
7. Copy the 16-character password (spaces don't matter)

#### Update Environment File
Replace `your-app-password` with the generated app password:
```env
EMAIL_PASS=abcd efgh ijkl mnop
```

### Step 3: Test the Setup
1. Start your development server: `npm run dev`
2. Go to your contact form
3. Submit a test message
4. Check your email for both:
   - Admin notification (to you)
   - Auto-reply confirmation (to the sender)

## 🔧 Troubleshooting

### Common Issues

#### "Email service is not configured"
- ✅ Check `.env.local` file exists in project root
- ✅ Verify Gmail app password is correct (16 characters)
- ✅ Ensure 2FA is enabled on Gmail account
- ✅ Restart development server after changing `.env.local`

#### "SMTP verification failed"
- ✅ Double-check Gmail email address
- ✅ Regenerate app password if needed
- ✅ Try using the same email for both `EMAIL_USER` and `EMAIL_TO`

#### Emails not sending but no errors
- ✅ Check Gmail "Sent" folder
- ✅ Check spam folder of recipient
- ✅ Verify email addresses are correct
- ✅ Check browser console for errors

#### Development vs Production
- **Development**: Detailed error messages shown
- **Production**: Generic error messages for security
- **Both**: Check server logs for detailed errors

### Testing Commands

```bash
# Check if environment variables are loaded
node -e "console.log(process.env.EMAIL_USER)"

# Test SMTP connection (create test.js)
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password'
  }
});
transporter.verify().then(console.log).catch(console.error);
```

## 🚀 Deployment Setup

### Vercel Deployment
1. Go to your Vercel dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add each variable from your `.env.local`:
   - `EMAIL_USER`: your-email@gmail.com
   - `EMAIL_PASS`: your-app-password
   - `EMAIL_FROM`: your-email@gmail.com
   - `EMAIL_TO`: your-email@gmail.com
   - `NEXT_PUBLIC_SITE_URL`: https://your-domain.vercel.app

### Other Hosting Providers
- **Netlify**: Site settings → Environment variables
- **Railway**: Project settings → Variables
- **Heroku**: Settings → Config Vars

## 📋 Email Features

### Contact Form Features
✅ **Admin Notifications**: Get notified of new messages
✅ **Auto-Reply**: Professional response to visitors
✅ **HTML Templates**: Beautiful email formatting
✅ **Error Handling**: Graceful failure with user feedback
✅ **Validation**: Email format and required field validation

### Quote Request Features
✅ **Detailed Notifications**: Complete project information
✅ **Client Confirmation**: Professional quote acknowledgment
✅ **24-48 hour response commitment**
✅ **Project Summary**: Clear breakdown of requirements
✅ **Contact Options**: Multiple ways to follow up

## 🔐 Security Best Practices

### Environment Variables
- ✅ Never commit `.env.local` to git
- ✅ Use different passwords for different environments
- ✅ Regularly rotate app passwords
- ✅ Use specific app passwords (not main Gmail password)

### Email Security
- ✅ App passwords are more secure than regular passwords
- ✅ 2FA provides additional security layer
- ✅ Gmail's SMTP is encrypted by default
- ✅ Error messages don't expose sensitive information

## 📞 Support

If you're still having issues:

1. **Check the browser console** for JavaScript errors
2. **Check server logs** for detailed error messages
3. **Try a different email provider** (if Gmail doesn't work)
4. **Contact support** with specific error messages

### Alternative Email Providers

If Gmail doesn't work, you can use:

#### Outlook/Hotmail
```env
EMAIL_USER=your-email@outlook.com
EMAIL_PASS=your-password
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

#### Yahoo
```env
EMAIL_USER=your-email@yahoo.com
EMAIL_PASS=your-app-password
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
```

## 🎉 Success!

Once configured correctly, your portfolio will have:
- ✅ Working contact form with email notifications
- ✅ Professional quote request system
- ✅ Automatic email responses
- ✅ Reliable email delivery

Your visitors can now reach out to you easily, and you'll never miss a potential client or collaboration opportunity! 