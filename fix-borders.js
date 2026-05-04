const fs = require('fs');
const file = 'c:/Users/user/Desktop/coinbase-clone-lotteniels/src/Pages/AssetDetail.jsx';
let content = fs.readFileSync(file, 'utf8');

// The logic replaces the grid layouts but using string replacement carefully:

content = content.replace(
  /\{\/\* Stats Grid \*\/\}\s*<div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12 pb-10">/g,
  `{/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 flex-1">`
);

content = content.replace(
  /<div className="md:border-l border-gray-200 md:pl-8 space-y-6">/g,
  `<div className="p-6 md:p-8 border-t md:border-t-0 md:border-l border-gray-200 space-y-6">`
);

content = content.replace(
  /<div className="md:border-l border-gray-200 md:pl-8">/g,
  `<div className="p-6 md:p-8 border-t md:border-t-0 md:border-l border-gray-200">`
);

content = content.replace(
  /<div className="md:border-l border-gray-200 md:pl-10">/g,
  `<div className="p-6 md:p-8 border-t md:border-t-0 md:border-l border-gray-200">`
);

fs.writeFileSync(file, content);
console.log('done fixing borders');
