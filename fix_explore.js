const fs = require('fs');
const content = fs.readFileSync('src/Pages/Explore.jsx', 'utf8');

// Replace from line ~336 onward - find the marker and fix the closing divs
const marker = `            </div>{/* end right sidebar straight-line container */}`;
const idx = content.lastIndexOf(marker);
if (idx === -1) {
  console.log('Marker not found');
  process.exit(1);
}

const newEnd = `            </div>{/* end right sidebar straight-line container */}
          </div>{/* end right column */}
        </div>{/* end two-column flex */}
      </div>{/* end max-w container */}
    </div>{/* end page */}
  );
}
`;

const fixed = content.slice(0, idx) + newEnd;
fs.writeFileSync('src/Pages/Explore.jsx', fixed, 'utf8');
console.log('Fixed! Last 200 chars:', JSON.stringify(fixed.slice(-200)));
