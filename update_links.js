const fs = require('fs');

let content = fs.readFileSync('c:\\Users\\win10\\Documents\\Sakshi_DentalClinic\\content.js', 'utf8');

const mapping = {
  'Root Canal Treatment': 'root-canal-treatment.html',
  'Dental Crowns': 'dental-crowns.html',
  'Laser Dentistry': 'laser-dentistry.html',
  'Clear Aligners / Invisible Braces': 'clear-aligners.html',
  'Dental Fillings / Teeth Fillings': 'dental-fillings.html',
  'Wisdom Teeth Removal': 'wisdom-teeth-removal.html',
  'Teeth Whitening': 'teeth-whitening.html',
  'Dental Implants / Teeth Implants': 'dental-implants-teeth-implants.html',
  'Gum Diseases': 'gum-diseases.html'
};

for (const [title, link] of Object.entries(mapping)) {
  const safeTitle = title.replace(/\//g, '\\/');
  const regex = new RegExp(`(label|title):\\s*"${safeTitle}",\\s*(?:description:\\s*"[^"]*",\\s*)?link:\\s*"services.html"`, 'g');
  
  content = content.replace(regex, (match) => {
    return match.replace(/link:\s*"services.html"/, `link: "${link}"`);
  });
}

fs.writeFileSync('c:\\Users\\win10\\Documents\\Sakshi_DentalClinic\\content.js', content);
console.log('Updated links in content.js');

// Now re-generate pages with correct sidebar JS
const data = JSON.parse(fs.readFileSync('C:\\Users\\win10\\Documents\\Sakshi_DentalClinic\\extracted_services.json', 'utf8'));

// Clean up HTML
for (let key in data) {
  if (data[key].html) {
    data[key].html = data[key].html.split('</div>')[0].trim();
  }
}

const template = `<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Sakshi Super Speciality Dental Clinic Bidar">
  <title>__TITLE__ - Sakshi Super Speciality Dental Clinic Bidar</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700;800;900&family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script src="content.js"></script>
  <script src="shared.js"></script>
</head>
<body>
<div id="preloader"><div class="preloader-spinner"></div></div>
<div class="top-bar" id="top-bar"></div>
<header class="site-header" id="site-header"></header>
<section class="inner-banner" id="inner-banner"></section>

<section class="py-16 lg:py-20 bg-gray-50">
  <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
    <!-- Main Content -->
    <div class="lg:col-span-2 bg-white p-8 rounded shadow-sm">
      <img src="Images/Services/__IMG__" alt="__TITLE__" class="w-full h-auto rounded mb-6">
      <h2 class="text-3xl font-bold mb-6 text-gray-800 font-heading">__TITLE__</h2>
      <div class="prose max-w-none text-gray-600 service-content">
        __HTML__
      </div>
    </div>
    
    <!-- Sidebar -->
    <div class="lg:col-span-1">
      <div class="bg-gray-100 p-6 rounded shadow-sm mb-8">
        <h3 class="text-xl font-bold mb-4 border-l-4 border-blue-600 pl-3">Our Dental Services</h3>
        <ul class="space-y-3" id="service-sidebar-menu">
          <!-- Will be injected by JS -->
        </ul>
      </div>
      
      <div class="bg-blue-600 text-white p-8 rounded shadow-sm text-center">
        <i class="fas fa-phone-alt text-4xl mb-4"></i>
        <h3 class="text-2xl font-bold mb-2">Emergency Case</h3>
        <p class="mb-4">Contact us for any dental emergencies.</p>
        <a href="tel:+919483615068" class="inline-block bg-white text-blue-600 font-bold py-2 px-6 rounded hover:bg-gray-100 transition duration-300">
          +91 9483615068
        </a>
      </div>
    </div>
  </div>
</section>

<footer class="site-footer" id="site-footer"></footer>
<button class="scroll-to-top" id="scrollToTop"><i class="fa fa-angle-double-up"></i></button>
<a href="https://wa.me/919483615068" target="_blank" class="whatsapp-btn"><i class="fab fa-whatsapp"></i></a>

<script>
document.addEventListener('DOMContentLoaded', () => {
  initPage('__KEY__.html');
  
  // Inject banner title
  const banner = document.getElementById('inner-banner');
  if (banner) {
     banner.innerHTML = \`<div class="max-w-7xl mx-auto px-4 relative z-10 text-center">
       <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-4">\${'__TITLE__'}</h1>
       <div class="text-white/80 font-medium">
         <a href="index.html" class="hover:text-white transition-colors">Home</a>
         <span class="mx-2">&gt;</span>
         <span>Departments</span>
         <span class="mx-2">&gt;</span>
         <span class="text-white">\${'__TITLE__'}</span>
       </div>
     </div>\`;
  }
  
  // Render sidebar
  const sidebar = document.getElementById('service-sidebar-menu');
  if (sidebar && window.siteContent && window.siteContent.servicesPage && window.siteContent.servicesPage.items) {
    const services = window.siteContent.servicesPage.items;
    services.forEach(service => {
       const li = document.createElement('li');
       const a = document.createElement('a');
       const link = service.link;
       a.href = link;
       a.className = "block px-4 py-3 bg-white hover:bg-blue-600 hover:text-white rounded transition duration-300 shadow-sm border border-gray-100";
       a.innerHTML = '<i class="fas fa-angle-right mr-2"></i>' + service.title;
       
       if ('__KEY__.html' === link) {
         a.classList.add('bg-blue-600', 'text-white');
         a.classList.remove('bg-white', 'text-gray-600');
       } else {
         a.classList.add('text-gray-600');
       }
       
       li.appendChild(a);
       sidebar.appendChild(li);
    });
  }
});
</script>
</body>
</html>`;

const imgMap = {
  'root-canal-treatment': 'Sidebare-2.webp',
  'dental-crowns': 'Sidebare-3.webp',
  'laser-dentistry': 'Sidebare-6.webp',
  'clear-aligners': 'Sidebare-4.webp',
  'dental-fillings': 'Sidebare-5.webp',
  'wisdom-teeth-removal': 'Sidebare-1.webp',
  'teeth-whitening': 'Sidebare-8.webp',
  'dental-implants-teeth-implants': 'Sidebare-7.webp',
  'gum-diseases': 'figure13.webp'
};

for (let key in data) {
  if (data[key].html) {
    let html = template
      .replace(/__TITLE__/g, data[key].title)
      .replace(/__HTML__/g, data[key].html)
      .replace(/__KEY__/g, key)
      .replace(/__IMG__/g, imgMap[key] || 'Sidebare-1.webp');
    fs.writeFileSync('C:\\Users\\win10\\Documents\\Sakshi_DentalClinic\\' + key + '.html', html);
  }
}
console.log("Re-generated HTML files successfully.");
