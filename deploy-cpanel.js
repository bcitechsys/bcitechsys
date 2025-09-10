#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

console.log("🚀 cPanel Deployment Helper");
console.log("============================\n");

// Check if dist folder exists
const distPath = path.join(__dirname, "dist");
if (!fs.existsSync(distPath)) {
  console.log("❌ Error: dist folder not found!");
  console.log('Please run "npm run build" first.\n');
  process.exit(1);
}

// List files in dist folder
console.log("📁 Files in dist folder:");
const files = fs.readdirSync(distPath);
files.forEach((file) => {
  const filePath = path.join(distPath, file);
  const stats = fs.statSync(filePath);
  const size = stats.isDirectory()
    ? "[DIR]"
    : `${(stats.size / 1024).toFixed(1)}KB`;
  console.log(`   ${file} (${size})`);
});

// Check for .htaccess
const htaccessPath = path.join(distPath, ".htaccess");
if (fs.existsSync(htaccessPath)) {
  console.log("\n✅ .htaccess file found!");
} else {
  console.log("\n⚠️  .htaccess file not found!");
  console.log("Creating .htaccess file...");

  const htaccessContent = `Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]`;

  fs.writeFileSync(htaccessPath, htaccessContent);
  console.log("✅ .htaccess file created!");
}

console.log("\n📋 Deployment Instructions:");
console.log("1. Log into your cPanel account");
console.log("2. Open File Manager");
console.log("3. Navigate to public_html folder");
console.log("4. Upload ALL contents from the dist folder");
console.log("5. Make sure .htaccess file is in the root directory");
console.log("6. Test your website by visiting any route and refreshing");

console.log("\n🎯 Your app is ready for cPanel deployment!");
console.log(
  "Upload the contents of the dist folder to your public_html directory."
);
