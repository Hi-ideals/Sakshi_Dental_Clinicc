const fs = require('fs');
const path = require('path');

const dir = 'C:\\Users\\win10\\Documents\\Sakshi_DentalClinic';
const faviconTag = '<link rel="icon" href="Images/Home/Screenshot 2026-07-04 125533.png" type="image/png">';
const oldFavicon = '<link rel="icon" href="Images/Home/sakshi-logo1-1.png" type="image/png">';

const files = fs.readdirSync(dir);

const pages = [
  'about', 'services', 'gallery', 'testimonials', 'blog', 'faq', 'contact',
  'root-canal-treatment', 'dental-crowns', 'laser-dentistry', 'clear-aligners',
  'dental-fillings', 'wisdom-teeth-removal', 'teeth-whitening', 'dental-implants-teeth-implants',
  'gum-diseases'
];

files.forEach(file => {
  const filePath = path.join(dir, file);
  const ext = path.extname(file);
  
  if (ext === '.html') {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace old favicon with new one
    if (content.includes(oldFavicon)) {
      content = content.replace(oldFavicon, faviconTag);
    } else if (!content.includes('rel="icon"')) {
      content = content.replace('</head>', `  ${faviconTag}\n</head>`);
    }
    
    // Revert clean URLs in HTML
    pages.forEach(p => {
      // replace href="page" with href="page.html"
      const regex = new RegExp(`href="${p}"`, 'g');
      content = content.replace(regex, `href="${p}.html"`);
      
      const initRegex = new RegExp(`initPage\\('${p}'\\)`, 'g');
      content = content.replace(initRegex, `initPage('${p}.html')`);
    });
    content = content.replace(/href="\/"/g, 'href="index.html"');
    
    fs.writeFileSync(filePath, content, 'utf8');
  } 
  else if (file === 'content.js' || file === 'shared.js') {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Revert clean URLs in JS
    pages.forEach(p => {
      // Look for exactly "page" or link: "page"
      const regex1 = new RegExp(`link: "${p}"`, 'g');
      content = content.replace(regex1, `link: "${p}.html"`);
      
      const regex2 = new RegExp(`href: "${p}"`, 'g');
      content = content.replace(regex2, `href: "${p}.html"`);
      
      const regex3 = new RegExp(`btnLink: "${p}"`, 'g');
      content = content.replace(regex3, `btnLink: "${p}.html"`);
    });
    
    content = content.replace(/href: "\/"/g, 'href: "index.html"');
    content = content.replace(/\|\| '\/'/g, "|| 'index.html'");
    content = content.replace(/=== '\/'/g, "=== 'index.html'");
    
    fs.writeFileSync(filePath, content, 'utf8');
  }
});

console.log('Reverted to .html URLs and updated favicon.');
