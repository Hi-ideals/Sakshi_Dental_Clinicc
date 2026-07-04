const fs = require('fs');
const mapping = {
  'root-canal-treatment': 'Root1.webp',
  'dental-crowns': 'Dental.webp',
  'laser-dentistry': 'Laser-1.webp',
  'clear-aligners': 'Clear-2.webp',
  'dental-fillings': 'Dental-8-1.webp',
  'wisdom-teeth-removal': 'Wisdom-5.webp',
  'teeth-whitening': 'Teeth-11.webp',
  'dental-implants-teeth-implants': 'Teeth-4.webp',
  'gum-diseases': 'Gum-3.webp'
};

for (const [key, img] of Object.entries(mapping)) {
  const file = `c:\\Users\\win10\\Documents\\Sakshi_DentalClinic\\${key}.html`;
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/<img src="Images\/Services\/[^"]+"/, `<img src="Images/Services/${img}"`);
    fs.writeFileSync(file, content);
  }
}
console.log('Images updated successfully');
