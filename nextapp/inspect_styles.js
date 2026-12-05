const fs = require('fs');
const content = fs.readFileSync('index_styles.css', 'utf8');

const lines = content.split('\n');
const printBlock = (selector) => {
  console.log(`=== SEARCH FOR: ${selector} ===`);
  let braceCount = 0;
  let print = false;
  lines.forEach((line) => {
    if (line.includes(selector)) {
      print = true;
    }
    if (print) {
      console.log(line);
      if (line.includes('{')) braceCount++;
      if (line.includes('}')) {
        braceCount--;
        if (braceCount <= 0) {
          print = false;
          braceCount = 0;
        }
      }
    }
  });
};

printBlock('.pie-chart');
printBlock('.pyramid');
printBlock('.investment-card');
printBlock('.founder');
printBlock('.hero');
