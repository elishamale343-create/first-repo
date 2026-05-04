const fs = require('fs');

const path = 'c:/Users/user/Desktop/coinbase-clone-lotteniels/src/Pages/AssetDetail.jsx';
let content = fs.readFileSync(path, 'utf8');

// The user wants vertical and horizontal lines exactly like the screenshot. 
// We will replace grid definitions and add borders.

// First Grid (Trading Insights / Market Stats / Performance)
content = content.replace(
  /\{\/\* Stats Grid \*\/\}\s*<div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12 pb-10">/g,
  `{/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 w-full border-t border-b border-gray-200">`
);

content = content.replace(
  /\{\/\* Trading Insights \*\/\}\s*<div className="space-y-6">/g,
  `{/* Trading Insights */}
              <div className="space-y-6 py-10 md:pr-10 md:border-r border-gray-200">`
);

content = content.replace(
  /\{\/\* Market Stats \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8 space-y-6">/g,
  `{/* Market Stats */}
              <div className="space-y-6 md:px-10 py-10 border-t md:border-t-0 md:border-r border-gray-200">`
);

content = content.replace(
  /\{\/\* Performance \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8 space-y-6">/g,
  `{/* Performance */}
              <div className="space-y-6 md:pl-10 py-10 border-t md:border-t-0 border-gray-200">`
);

// Remove the separator
content = content.replace(
  /\{?\/\*\s*Separator\s*\*\/\s*\}?\s*<div className="w-full border-t border-gray-200"><\/div>/g,
  ``
);

// Second Grid (Additional Details)
content = content.replace(
  /\{\/\* ROW 2: Additional Details Grid \*\/\}\s*<div className="flex flex-col lg:flex-row mt-10 mb-10 border-b border-gray-200 pb-16">/g,
  `{/* ROW 2: Additional Details Grid */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">`
);

content = content.replace(
  /<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 mb-8 lg:mb-0">/g,
  `<div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 py-10">`
);

content = content.replace(
  /<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12">/g,
  `<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3">`
);

content = content.replace(
  /\{\/\* Market details \*\/\}\s*<div>/g,
  `{/* Market details */}
            <div className="border-b md:border-b-0 md:border-r border-gray-200 py-10 lg:pl-10 md:pr-10">`
);

content = content.replace(
  /\{\/\* Network & Addresses \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8">/g,
  `{/* Network & Addresses */}
            <div className="border-b md:border-b-0 md:border-r border-gray-200 py-10 md:px-10 overflow-hidden">`
);

content = content.replace(
  /\{\/\* Price history \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-8">/g,
  `{/* Price history */}
            <div className="py-10 md:pl-10">`
);

// Third Grid (Coinbase insights)
content = content.replace(
  /\{\/\* ROW 3: Coinbase Insights \*\/\}\s*<div className="flex flex-col lg:flex-row mt-10 mb-10 border-b border-gray-200 pb-16">/g,
  `{/* ROW 3: Coinbase Insights */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">`
);

content = content.replace(
  /<div className="w-full lg:w-\[300px\] xl:w-\[340px\] shrink-0 mb-8 lg:mb-0">/g, // Replaced in Row 2, but Row 3 might have this exact class
  `<div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 py-10">`
);

content = content.replace(
  /<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-12">/g,
  `<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2">`
);

content = content.replace(
  /\{\/\* Left side \*\/\}\s*<div>/g,
  `{/* Left side */}
            <div className="border-b md:border-b-0 md:border-r border-gray-200 py-10 lg:pl-10 md:pr-10">`
);

content = content.replace(
  /\{\/\* Right side \*\/\}\s*<div className="md:border-l border-gray-200 md:pl-10">/g,
  `{/* Right side */}
            <div className="py-10 md:pl-10">`
);

// Move the News left side content (which is now in a flex-row with social stats)
// Actually we only need to convert row 4 currently:
content = content.replace(
  /\{\/\* ROW 4: FAQ \*\/\}\s*<div className="flex flex-col lg:flex-row mt-10 mb-10 border-b border-gray-200 pb-16">/g,
  `{/* ROW 4: FAQ */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">`
);

content = content.replace(
  /<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-x-12">/g,
  `<div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2">`
);

content = content.replace(
  /\{\/\* Left Col FAQs \*\/\}\s*<div className="space-y-0">/g,
  `{/* Left Col FAQs */}
            <div className="border-b md:border-b-0 md:border-r border-gray-200 py-10 lg:pl-10 md:pr-10 space-y-0">`
);

content = content.replace(
  /\{\/\* Right Col FAQs \*\/\}\s*<div className="space-y-0 mt-6 md:mt-0">/g,
  `{/* Right Col FAQs */}
            <div className="py-10 md:pl-10 space-y-0">`
);

// Remove the separator within FAQ that might have been matched already, using safe approach
content = content.replace(/mb-10 lg:mb-0/g, ""); // strip margins

console.log('Writing final borders script');
fs.writeFileSync(path, content, 'utf8');
