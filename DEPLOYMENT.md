# Deployment Guide - Fixing 404 Errors on Refresh

This guide explains how to fix the 404 error that occurs when refreshing pages in your React SPA (Single Page Application).

## The Problem

When you refresh a page like `/dashboard/sentiment` on your server, you get a 404 error because the server doesn't know about these client-side routes. The server tries to find a physical file at that path, but it doesn't exist.

## The Solution

We need to configure the server to serve the `index.html` file for all routes, letting React Router handle the routing on the client side.

## Deployment Configurations

### 1. Netlify

- **File**: `netlify.toml` (already created)
- **File**: `public/_redirects` (already created)
- **Deploy**: Just push to your repository, Netlify will automatically use these files

### 2. Vercel

- **File**: `vercel.json` (already created)
- **Deploy**: Push to your repository, Vercel will automatically use this configuration

### 3. cPanel/Apache Server

- **File**: `public/.htaccess` (already created)
- **Deploy**: Upload your `dist` folder contents to your cPanel's `public_html` directory
- **Steps**:
  1. Build your app: `npm run build`
  2. Upload all contents from the `dist` folder to your cPanel's `public_html` directory
  3. The `.htaccess` file will automatically handle the routing

### 4. Nginx Server

Add this to your Nginx configuration:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### 5. Node.js/Express Server

- **File**: `server.js` (already created)
- **Commands**:
  ```bash
  npm run build
  npm start
  ```

### 6. GitHub Pages

Create a `404.html` file in your `public` folder:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Redirecting...</title>
    <script>
      sessionStorage.redirect = location.href;
    </script>
    <meta http-equiv="refresh" content="0;URL='/index.html'" />
  </head>
  <body></body>
</html>
```

## cPanel Deployment (Step-by-Step)

### 1. Build Your Application

```bash
npm run build
```

### 2. Access Your cPanel

- Log into your cPanel account
- Go to **File Manager**

### 3. Navigate to public_html

- Open the `public_html` folder
- This is your website's root directory

### 4. Upload Files

- **Option A**: Upload the entire `dist` folder contents
  - Select all files from your local `dist` folder
  - Upload them to `public_html`
- **Option B**: Use File Manager's upload feature
  - Create a zip file of your `dist` folder contents
  - Upload the zip file to `public_html`
  - Extract it in cPanel

### 5. Verify .htaccess File

- Make sure the `.htaccess` file is in your `public_html` directory
- If it's not there, create it with this content:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### 6. Test Your Site

- Visit your domain
- Navigate to any route (e.g., `/dashboard/sentiment`)
- Refresh the page - it should work without 404 errors

## Build and Deploy Commands

### For Development

```bash
npm run dev
```

### For Production Build

```bash
npm run build
```

### For Preview (Local Testing)

```bash
npm run preview
```

### For Node.js Server

```bash
npm run build
npm start
```

## Testing the Fix

1. Build your application: `npm run build`
2. Deploy to your server
3. Navigate to any route (e.g., `/dashboard/sentiment`)
4. Refresh the page - it should work without 404 errors

## Common Issues

### Issue: Still getting 404 errors

**Solution**: Make sure the redirect files are in the correct location:

- For Netlify: `netlify.toml` in root, `_redirects` in `public/`
- For Vercel: `vercel.json` in root
- For cPanel/Apache: `.htaccess` in `public_html/` (root directory)

### Issue: .htaccess not working on cPanel

**Solutions**:

1. **Check if mod_rewrite is enabled**: Contact your hosting provider
2. **File permissions**: Make sure `.htaccess` has proper permissions (644)
3. **File location**: Ensure `.htaccess` is in the root `public_html` directory
4. **Hidden files**: Make sure you can see hidden files in cPanel File Manager

### Issue: Logo not loading

**Solution**: Make sure your logo file is in the `public/` folder and use the correct import path:

```tsx
import logo from "/logo.svg";
```

### Issue: Assets not loading

**Solution**: Make sure all static assets are in the `public/` folder and referenced with absolute paths starting with `/`.

### Issue: cPanel File Manager not showing .htaccess

**Solution**:

1. In cPanel File Manager, click **Settings** (gear icon)
2. Check **"Show Hidden Files"**
3. Click **Save**
4. You should now see the `.htaccess` file

## File Structure After Build

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
├── logo.svg
├── _redirects (for Netlify)
└── .htaccess (for Apache)
```

## Environment Variables

If you're using environment variables, make sure to prefix them with `VITE_`:

```env
VITE_API_URL=https://your-api.com
VITE_FIREBASE_API_KEY=your-key
```

Then use them in your code:

```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

Your application should now work correctly on all hosting platforms without 404 errors on refresh! 🚀
