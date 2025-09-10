# 🚀 cPanel Deployment Quick Guide

## Quick Steps

### 1. Build Your App

```bash
npm run build
```

### 2. Check Deployment Files

```bash
npm run deploy:cpanel
```

### 3. Upload to cPanel

1. **Login** to your cPanel account
2. **Open** File Manager
3. **Navigate** to `public_html` folder
4. **Upload** ALL contents from your local `dist` folder
5. **Verify** `.htaccess` file is in the root directory

## File Structure in public_html

```
public_html/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
├── logo.svg
└── .htaccess  ← This is crucial!
```

## Important Notes

### ✅ What to Upload

- Upload **ALL contents** from the `dist` folder
- Make sure `.htaccess` file is included
- Don't upload the `dist` folder itself, just its contents

### ⚠️ Common Issues

1. **404 errors on refresh**: Make sure `.htaccess` is in `public_html` root
2. **Can't see .htaccess**: Enable "Show Hidden Files" in cPanel File Manager
3. **mod_rewrite not working**: Contact your hosting provider

### 🔧 .htaccess Content

If you need to create the `.htaccess` file manually:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

## Testing

1. Visit your domain
2. Navigate to `/dashboard/sentiment`
3. Refresh the page
4. Should work without 404 errors! ✅

## Support

If you still get 404 errors:

1. Check if `.htaccess` is in the correct location
2. Verify file permissions (644)
3. Contact your hosting provider about mod_rewrite
4. Make sure you uploaded all files from the `dist` folder

---

**Your React SPA is now ready for cPanel! 🎉**
