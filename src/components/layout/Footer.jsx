import coinbaseLogo from "../../assets/coinbaseLogoNavigation-4.svg";
import twitter from "../../assets/twitter (1).png";
import linkedIn from "../../assets/linkedin.png";
import insgt from "../../assets/instagram (2).png";
import tiktok from "../../assets/tik-tok.png";
import world from "../../assets/earth.png";
import { Link } from 'react-router-dom';

// Each top-level entry is one column; subSections stack below in the same column
const columns = [
  {
    sections: [
      {
        title: "Company",
        links: [
          "About","Careers","Affiliates","Blog","Press","Security",
          "Investors","Vendors","Legal & privacy",
          "Cookie policy","Cookie preferences","Digital Asset Disclosures",
        ],
      },
      {
        title: "Learn",
        links: [
          "Explore","Market statistics","Coinbase Bytes newsletter",
          "Crypto basics","Tips & tutorials","Crypto glossary",
          "Market updates","What is Bitcoin?","What is crypto?",
          "What is a blockchain?","How to set up a crypto wallet?",
          "How to send crypto?","Taxes",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Individuals",
        links: ["Buy & sell","Earn free crypto","Base App","Coinbase One","Debit Card"],
      },
      {
        title: "Businesses",
        links: ["Asset Listings","Coinbase Business","Payments","Commerce","Token Manager"],
      },
      {
        title: "Institutions",
        links: ["Prime","Staking","Exchange","International Exchange","Derivatives Exchange","Verified Pools"],
      },
    ],
  },
  {
    sections: [
      {
        title: "Developers",
        links: [
          "Developer Platform","Base","Server Wallets","Embedded Wallets",
          "Base Accounts (Smart Wallets)","Onramp & Offramp","x402","Trade API",
          "Discover","Orchid(d)","Data API","Verifications","Node","AgentKit",
          "stabliliq","Faucet","Exchange API","Derivatives Exchange API",
          "Prime API","Derivatives API",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Support",
        links: [
          "Help center","Contact us","Create account","ID verification",
          "Account information","Payment methods","Account access","Supported crypto","Status",
        ],
      },
      {
        title: "Asset prices",
        links: ["Bitcoin price","Ethereum price","Solana price","XRP price"],
      },
      {
        title: "Stock prices",
        links: ["NVIDIA price","Apple price","Microsoft price","Amazon price"],
      },
    ],
  },
];

function FooterSection({ title, links }) {
  return (
    <div>
      <h3 className="text-[12px] font-semibold text-[#0A0B0E] mb-3 tracking-wide">{title}</h3>
      <ul className="space-y-[7px]">
        {links.map((link) => {
          if (link === "Explore") {
            return (
              <li key={link}>
                <Link to="/explore" className="text-[12px] text-[#5B616E] hover:text-[#0A0B0E] transition-colors leading-tight block">
                  {link}
                </Link>
              </li>
            );
          }
          if (link === "Bitcoin price") {
            return (
              <li key={link}>
                <Link to="/asset/bitcoin" className="text-[12px] text-[#5B616E] hover:text-[#0A0B0E] transition-colors leading-tight block">
                  {link}
                </Link>
              </li>
            );
          }
          return (
            <li key={link}>
              <a href="#" className="text-[12px] text-[#5B616E] hover:text-[#0A0B0E] transition-colors leading-tight block">
                {link}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#EAECEF] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">

        {/* Top: Logo + columns */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Logo — full width on mobile, narrow on desktop */}
          <div className="shrink-0 lg:w-[48px]">
            <img src={coinbaseLogo} alt="Coinbase" className="w-8 h-8" />
          </div>

          {/* Grid of columns */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8 flex-1">
            {columns.map((col, ci) => (
              <div key={ci} className="flex flex-col gap-8">
                {col.sections.map((sec) => (
                  <FooterSection key={sec.title} title={sec.title} links={sec.links} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#C8CDD6] mt-10 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

            {/* Left: socials + copyright */}
            <div className="flex flex-col gap-4">
              {/* Social icons */}
              <div className="flex items-center gap-4">
                <a href="#" aria-label="X / Twitter" className="opacity-50 hover:opacity-100 transition-opacity">
                  <img src={twitter} alt="X" className="w-[18px] h-[18px] object-contain" />
                </a>
                <a href="#" aria-label="LinkedIn" className="opacity-50 hover:opacity-100 transition-opacity">
                  <img src={linkedIn} alt="LinkedIn" className="w-[18px] h-[18px] object-contain" />
                </a>
                <a href="#" aria-label="Instagram" className="opacity-50 hover:opacity-100 transition-opacity">
                  <img src={insgt} alt="Instagram" className="w-[18px] h-[18px] object-contain" />
                </a>
                <a href="#" aria-label="TikTok" className="opacity-50 hover:opacity-100 transition-opacity">
                  <img src={tiktok} alt="TikTok" className="w-[18px] h-[18px] object-contain" />
                </a>
              </div>

              {/* Copyright */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#5B616E]">
                <span>© 2026 Coinbase</span>
                <span className="text-[#9CA3AF]">·</span>
                <a href="#" className="hover:text-[#0A0B0E] transition-colors">Privacy</a>
                <span className="text-[#9CA3AF]">·</span>
                <a href="#" className="hover:text-[#0A0B0E] transition-colors">Terms &amp; Conditions</a>
              </div>
            </div>

            {/* Right: Global / Language */}
            <button className="flex items-center gap-1.5 text-[12px] text-[#5B616E] hover:text-[#0A0B0E] transition-colors self-start sm:self-auto">
              <img src={world} alt="Globe" className="w-[14px] h-[14px] object-contain opacity-60" />
              <span>Global</span>
              <span className="text-[#9CA3AF]">·</span>
              <span>English</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}