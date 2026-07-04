const fs = require('fs');
const path = require('path');

const dir = 'C:\\Users\\win10\\Documents\\Sakshi_DentalClinic';
const formAction = 'action="https://formsubmit.co/sakshidentalclinic16@gmail.com" method="POST"';
const faviconTag = '<link rel="icon" href="Images/Home/Screenshot 2026-07-04 125533.png" type="image/png">';

const files = fs.readdirSync(dir);

files.forEach(file => {
  const filePath = path.join(dir, file);
  const ext = path.extname(file);

  if (ext === '.html') {
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Add Favicon if not present
    if (!content.includes('rel="icon"')) {
      content = content.replace('</head>', `  ${faviconTag}\n</head>`);
    }

    // 2. Update Form action
    content = content.replace(/<form[^>]*onsubmit="event\.preventDefault\(\);[^>]*">/g, `<form class="contact-form" ${formAction}>`);

    // 3. Clean URLs
    content = content.replace(/href="index\.html"/g, 'href="/"');
    content = content.replace(/href="([a-zA-Z0-9-]+)\.html"/g, 'href="$1"');

    // Some JS routing checks in HTML files (like initPage('contact.html'))
    content = content.replace(/initPage\('([a-zA-Z0-9-]+)\.html'\)/g, "initPage('$1')");

    fs.writeFileSync(filePath, content, 'utf8');
  }
  else if (file === 'content.js' || file === 'shared.js') {
    let content = fs.readFileSync(filePath, 'utf8');

    // Clean URLs in JS
    content = content.replace(/"index\.html"/g, '"/"');
    content = content.replace(/"([a-zA-Z0-9-]+)\.html"/g, '"$1"');

    // In shared.js currentPage check
    content = content.replace(/\|\| 'index\.html'/g, "|| '/'");
    content = content.replace(/=== 'index\.html'/g, "=== '/'");

    fs.writeFileSync(filePath, content, 'utf8');
  }
});

console.log('Updates applied successfully.');
