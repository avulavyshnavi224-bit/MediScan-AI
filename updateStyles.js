const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir(path.join(__dirname, 'src'), function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // replace bg-black to bg-white
    content = content.replace(/bg-black\/(\d+)/g, 'bg-white/$1');
    content = content.replace(/bg-black/g, 'bg-white');
    
    // replace text-white to text-purple-900
    content = content.replace(/text-white/g, 'text-purple-900');
    
    // replace border-white to border-purple-200
    content = content.replace(/border-white\/10/g, 'border-purple-200');
    content = content.replace(/border-white\/20/g, 'border-purple-300');
    content = content.replace(/text-gray-200/g, 'text-purple-800');
    content = content.replace(/text-gray-400/g, 'text-purple-600');
    content = content.replace(/border-gray-700/g, 'border-purple-200');

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log('Updated', filePath);
    }
  }
});
