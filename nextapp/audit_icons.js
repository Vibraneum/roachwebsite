const icons = require('./node_modules/lucide-react');
const validNames = new Set(Object.keys(icons));
const fs = require('fs');
const path = require('path');

function readDir(dir) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  let files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files = files.concat(readDir(full));
    else if (e.name.endsWith('.tsx') || e.name.endsWith('.ts')) files.push(full);
  }
  return files;
}

const files = readDir('./src');
// Match specifically the lucide-react import line(s)
const lucideImportRegex = /import\s*\{([^}]+)\}\s*from\s*['"]lucide-react['"]/g;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = lucideImportRegex.exec(content)) !== null) {
    const imports = match[1].split(',').map(s => s.trim().split(/\s+as\s+/)[0].trim()).filter(Boolean);
    const invalid = imports.filter(i => i && !validNames.has(i));
    if (invalid.length) {
      console.log(path.relative(process.cwd(), file) + ': INVALID: ' + invalid.join(', '));
    }
  }
  lucideImportRegex.lastIndex = 0;
}
console.log('Audit complete.');
