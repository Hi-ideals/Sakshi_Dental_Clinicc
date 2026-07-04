const fs = require('fs');
const steps = [101, 110, 111, 112, 113, 116, 117, 118, 119];
const map = {
  101: 'root-canal-treatment',
  110: 'dental-crowns',
  111: 'laser-dentistry',
  112: 'clear-aligners',
  113: 'dental-fillings',
  116: 'wisdom-teeth-removal',
  117: 'teeth-whitening',
  118: 'dental-implants-teeth-implants',
  119: 'gum-diseases'
};
const results = {};
steps.forEach(s => {
  const file = `C:\\Users\\win10\\.gemini\\antigravity-ide\\brain\\26d29233-a909-454d-8572-009fdbe5ab6a\\.system_generated\\steps\\${s}\\content.md`;
  if (!fs.existsSync(file)) return;
  const data = fs.readFileSync(file, 'utf8');
  
  let match = data.match(/<h3 class="item-title title-bar-primary5">(.*?)<\/h3>([\s\S]*?)<div id="nav_menu/);
  if(!match) {
    match = data.match(/<h3 class="item-title title-bar-primary5">(.*?)<\/h3>([\s\S]*?)<div class="col-sm-6/);
  }
  
  if (match) {
    let title = match[1];
    let body = match[2].trim();
    results[map[s]] = { title, html: body };
  } else {
    results[map[s]] = { error: 'Not found' };
  }
});
fs.writeFileSync('C:\\Users\\win10\\Documents\\Sakshi_DentalClinic\\extracted_services.json', JSON.stringify(results, null, 2));
