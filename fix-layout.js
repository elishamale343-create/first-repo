const fs = require('fs');
const file = 'c:/Users/user/Desktop/coinbase-clone-lotteniels/src/Pages/AssetDetail.jsx';
let content = fs.readFileSync(file, 'utf8');

// Replace main container and Row 1 Left sidebar
content = content.replace(
  /<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">\s*\{\/\* ROW 1: Sidebar \+ Main Chart \/ Top Stats \*\/\}\s*<div className="flex flex-col lg:flex-row gap-10 xl:gap-16 mb-12">\s*\{\/\* LEFT SIDEBAR \*\/\}\s*<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 space-y-8">/m,
  `<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        
        {/* ROW 1: Sidebar + Main Chart / Top Stats */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 space-y-8 lg:pr-10 lg:border-r border-gray-200 py-8 md:py-12">`
);

// Replace Row 1 Right main area top
content = content.replace(
  /\{\/\* RIGHT MAIN AREA \*\/\}\s*<div className="flex-1 min-w-0">/m,
  `{/* RIGHT MAIN AREA */}
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="lg:pl-10 py-8 md:py-12">`
);

// Replace Stats Grid in Row 1
content = content.replace(
  /\{\/\* X-axis labels \*\/\}\s*<div className="flex justify-between text-xs font-semibold text-gray-400 border-b border-gray-200 pb-8 mb-8 px-2 tracking-wide">([\s\S]*?)<\/div>\s*\{\/\* Stats Grid \*\/\}\s*<div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12 pb-10">/m,
  `{/* X-axis labels */}
            <div className="flex justify-between text-xs font-semibold text-gray-400 pb-2 px-2 tracking-wide">
$1</div>
            </div>

            <div className="w-full border-t border-gray-200"></div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 flex-1">`
);

content = content.replace(
  /\{\/\* Trading Insights \*\/\}\s*<div className="space-y-6">/m,
  `{/* Trading Insights */}
              <div className="p-6 md:p-8 lg:pl-10 border-b md:border-b-0 md:border-r border-gray-200 space-y-6">`
);

content = content.replace(
  /\{\/\* Market Stats \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8 space-y-6">/m,
  `{/* Market Stats */}
              <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200 space-y-6">`
);

content = content.replace(
  /\{\/\* Performance \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8 space-y-6">/m,
  `{/* Performance */}
              <div className="p-6 md:p-8 space-y-6">`
);

content = content.replace(
  /<\/div>\s*<\/div>\s*<\/div>\s*\{\/\* Separator \*\/\}\s*<div className="w-full border-t border-gray-200"><\/div>\s*\{\/\* ROW 2/m,
  `              </div>
            </div>
          </div>
        </div>

        {/* ROW 2`
);

// Row 2 Additional Details
content = content.replace(
  /<div className="flex flex-col lg:flex-row mt-10 mb-10 border-b border-gray-200 pb-16">\s*<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 mb-8 lg:mb-0">/m,
  `<div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 mb-8 lg:mb-0 lg:pr-10 lg:border-r border-gray-200 py-8 md:py-12">`
);

content = content.replace(
  /<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12">\s*\{\/\* Market details \*\/\}\s*<div>/m,
  `<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3">
            {/* Market details */}
            <div className="p-6 md:p-8 lg:pl-10 border-b md:border-b-0 md:border-r border-gray-200">`
);

content = content.replace(
  /\{\/\* Network & Addresses \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8">/m,
  `{/* Network & Addresses */}
            <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200 overflow-hidden">`
);

content = content.replace(
  /\{\/\* Price history \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8">/m,
  `{/* Price history */}
            <div className="p-6 md:p-8">`
);

// Row 3 Coinbase Insights
content = content.replace(
  /<div className="flex flex-col lg:flex-row mt-10 mb-10 border-b border-gray-200 pb-16">\s*<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 mb-8 lg:mb-0">/m,
  `<div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 mb-8 lg:mb-0 lg:pr-10 lg:border-r border-gray-200 py-8 md:py-12">`
);

content = content.replace(
  /<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-12">\s*\{\/\* Left side \*\/\}\s*<div>/m,
  `<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2">
            
            {/* Left side */}
            <div className="p-6 md:p-8 lg:pl-10 border-b md:border-b-0 md:border-r border-gray-200">`
);

content = content.replace(
  /\{\/\* Right side \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-10">/m,
  `{/* Right side */}
            <div className="p-6 md:p-8">`
);

// Row 4 FAQ
content = content.replace(
  /<div className="flex flex-col lg:flex-row mt-10 mb-10 border-b border-gray-200 pb-16">\s*<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 mb-8 lg:mb-0">/m,
  `<div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 mb-8 lg:mb-0 lg:pr-10 lg:border-r border-gray-200 py-8 md:py-12">`
);

content = content.replace(
  /<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-x-12">\s*\{\/\* Left Col FAQs \*\/\}\s*<div className="space-y-0">/m,
  `<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2">
            
            {/* Left Col FAQs */}
            <div className="p-6 md:p-8 lg:pl-10 border-b md:border-b-0 md:border-r border-gray-200 space-y-0">`
);

content = content.replace(
  /\{\/\* Right Col FAQs \*\/\}\s*<div className="space-y-0 mt-6 md:mt-0">/m,
  `{/* Right Col FAQs */}
            <div className="p-6 md:p-8 space-y-0">`
);

// Row 5 News + Social
content = content.replace(
  /<div className="mt-10 mb-10 pb-16 border-b border-gray-200">\s*\{\/\* Top part: News \*\/\}\s*<div className="flex flex-col lg:flex-row mb-12">\s*<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 mb-8 lg:mb-0">/m,
  `<div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 mb-8 lg:mb-0 lg:pr-10 lg:border-r border-gray-200 py-8 md:py-12 flex flex-col gap-12">
            <div>`
);

content = content.replace(
  /<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 mb-12 lg:mb-0 pr-12">/m,
  `<div>`
);

content = content.replace(
  /\{\/\* Internal Divider \*\/\}\s*<div className="w-full border-t border-gray-100 mb-12"><\/div>\s*\{\/\* Bottom part: Social & Highlights \*\/\}\s*<div className="flex flex-col lg:flex-row">/m,
  `` // remove internal divider and flex wrapper for Social as it's now in left col
);

content = content.replace(
  /<\/h2>\s*<\/div>\s*<div className="flex-1 min-w-0">/m,
  `</h2>
            </div>`
);

// We need to move the article section into the right side
// Look, currently the file looks like:
// <div> (left side News label)
// <div className="flex-1 min-w-0">
// <h3 ...>Trending articles</h3>
// ... articles ...
// </div>
// </div>
// -----
// <div> (left side social stats label + content)
// </div>
//
// We want:
// <div className="flex flex-col lg:flex-row border-b border-gray-200">
//   <div className="...">
//      <div><h2...Bitcoin news</h2></div>
//      <div><h3...Social stats</h3>...</div>
//   </div>
//   <div className="flex-1 p-6 md:p-8 lg:pl-10">
//      <h3...Trending articles</h3>...
//   </div>
// </div>

fs.writeFileSync(file, content);
console.log('done');
