const fs = require('fs');
const file = 'c:/Users/user/Desktop/coinbase-clone-lotteniels/src/Pages/AssetDetail.jsx';
let content = fs.readFileSync(file, 'utf8');

const replacement = `            {/* Chart Area */}
            <div 
              ref={chartRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full h-[320px] mb-4 group cursor-crosshair border-b border-gray-100"
            >
              <div className="absolute inset-0">
                <svg viewBox="0 0 1015.984375 320" className="w-full h-full preserve-aspect-none" preserveAspectRatio="none">
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" id="chartGradient" x1="0" x2="0" y1="2" y2="318">
                      <stop offset="0%" stopColor="#F7931A" stopOpacity="0.3"></stop>
                      <stop offset="100%" stopColor="#F7931A" stopOpacity="0"></stop>
                    </linearGradient>
                    <clipPath id="activeClip">
                      <rect x="0" y="0" width={hoverData ? \`\${hoverData.x}%\` : "100%"} height="320" />
                    </clipPath>
                    {hoverData && (
                      <clipPath id="inactiveClip">
                        <rect x={\`\${hoverData.x}%\`} y="0" width={\`\${100 - hoverData.x}%\`} height="320" />
                      </clipPath>
                    )}
                  </defs>
                  <g transform="translate(0, 2)">
                    {/* Active parts */}
                    <g clipPath="url(#activeClip)">
                      <path fill="transparent" stroke="#F7931A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={BTC_CHART_D}></path>
                      <path fill="url(#chartGradient)" d={BTC_FILL_D}></path>
                    </g>

                    {/* Inactive parts */}
                    {hoverData && (
                      <g clipPath="url(#inactiveClip)" className="opacity-30">
                        <path fill="transparent" stroke="#F7931A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={BTC_CHART_D}></path>
                        <path fill="url(#chartGradient)" d={BTC_FILL_D}></path>
                      </g>
                    )}
                  </g>
                </svg>
              </div>
              
              {hoverData && (
                <div 
                  className="absolute top-0 h-full pointer-events-none flex flex-col items-center"
                  style={{ left: \`\${hoverData.x}%\`, transform: 'translateX(-50%)' }}
                >
                  <div className="bg-white/90 text-gray-800 text-xs font-semibold px-2 py-1 rounded whitespace-nowrap mb-1">
                    {hoverData.time}
                  </div>
                  <div className="w-px h-full border-l-2 border-dashed border-[#F7931A] opacity-50"></div>
                </div>
              )}
            </div>`;

const startStr = "            {/* Chart Area */}";
const endStr = "            {/* X-axis labels */}";
const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);
if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + replacement + "\n\n" + content.substring(endIndex);
  fs.writeFileSync(file, content, 'utf8');
  console.log("Successfully replaced chart area");
} else {
  console.log("Could not find start or end index");
}
