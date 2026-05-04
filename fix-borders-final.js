const fs = require('fs');

const path = 'c:/Users/user/Desktop/coinbase-clone-lotteniels/src/Pages/AssetDetail.jsx';
let content = fs.readFileSync(path, 'utf8');

// The user wants lines that look like a table.
// In the current layout we have:
// <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12 pb-10">
//   <div className="space-y-6">
//      <h3>Trading Insights</h3> ...
//   </div>
//   <div className="md:border-l border-gray-200 md:pl-8 space-y-6">
//      <h3>Market Stats</h3> ...
//   </div>
//   <div className="md:border-l border-gray-200 md:pl-8 space-y-6">
//      <h3>Performance</h3> ...
//   </div>
// </div>

// We will change it to:
// <div className="grid grid-cols-1 md:grid-cols-3 w-full border-t border-gray-200 text-[#0a0b0d]">
//   <div className="space-y-6 md:border-r border-b border-gray-200 p-6 md:p-8">
//     <h3 ...>Trading Insights</h3>
//   ...
//   <div className="space-y-6 md:border-r border-b border-gray-200 p-6 md:p-8">
//     <h3 ...>Market stats</h3>
//   ...
//   <div className="space-y-6 border-b border-gray-200 p-6 md:p-8">
//     <h3 ...>Performance</h3>

content = content.replace(
  /\{\/\* X-axis labels \*\/\}\s*<div className="flex justify-between text-xs font-semibold text-gray-400 border-b border-gray-200 pb-8 mb-8 px-2 tracking-wide">([\s\S]*?)<\/div>\s*\{\/\* Stats Grid \*\/\}\s*<div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12 pb-10">/g,
  `{/* X-axis labels */}
            <div className="flex justify-between text-xs font-semibold text-gray-400 pb-8 px-2 tracking-wide">
$1</div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 w-full text-[#0a0b0d] border-t border-b border-gray-200 overflow-hidden">`
);

content = content.replace(
  /\{\/\* Trading Insights \*\/\}\s*<div className="space-y-6">/g,
  `{/* Trading Insights */}
              <div className="space-y-6 md:border-r border-b md:border-b-0 border-gray-200 pr-8 py-8 md:pl-2">` // Using md:pl-2 to align slightly right from the edge
);

content = content.replace(
  /\{\/\* Market Stats \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8 space-y-6">/g,
  `{/* Market Stats */}
              <div className="space-y-6 md:border-r border-b md:border-b-0 border-gray-200 px-8 py-8">`
);

content = content.replace(
  /\{\/\* Performance \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8 space-y-6">/g,
  `{/* Performance */}
              <div className="space-y-6 px-8 py-8">`
);

// We should also remove the separator because the grid now has a border-b
content = content.replace(
  /\{\/\* Separator \*\/\}\s*<div className="w-full border-t border-gray-200"><\/div>/g,
  `` // Remove the gap separator
);

// Let's also do the Additional details row!
// Currently: grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12
content = content.replace(
  /\{\/\* ROW 2: Additional Details Grid \*\/\}\s*<div className="flex flex-col lg:flex-row mt-10 mb-10 border-b border-gray-200 pb-16">/g,
  `{/* ROW 2: Additional Details Grid */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">`
);

content = content.replace(
  /<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 mb-8 lg:mb-0">/g,
  `<div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 mb-8 lg:mb-0 py-8 lg:pr-8 lg:border-r border-gray-200">`
);

content = content.replace(
  /<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12">/g,
  `<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3">`
);

content = content.replace(
  /\{\/\* Market details \*\/\}\s*<div>/g,
  `{/* Market details */}
            <div className="border-b md:border-b-0 md:border-r border-gray-200 py-8 px-8 lg:pl-10">`
);

content = content.replace(
  /\{\/\* Network & Addresses \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8">/g,
  `{/* Network & Addresses */}
            <div className="border-b md:border-b-0 md:border-r border-gray-200 py-8 px-8 overflow-hidden">`
);

content = content.replace(
  /\{\/\* Price history \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8">/g,
  `{/* Price history */}
            <div className="py-8 px-8">`
);

console.log("Writing to file");
fs.writeFileSync(path, content, 'utf8');
