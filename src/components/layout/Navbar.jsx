import React, { useState } from 'react';
import { Menu, X, ChevronRight, Briefcase, CreditCard, Layers, RefreshCw, BarChart2, Shield, Coins, Wallet, Globe, TrendingUp, Database, ArrowRightLeft, CircleDollarSign, Landmark, Building2, Rocket, Info, UserPlus, Newspaper, MessageSquareText, ShieldCheck, UserCheck, Link2, BookOpen } from 'lucide-react';
import logo from "../../assets/coinbaseLogoNavigation-4.svg";
import exploreIcon from "../../assets/magnifying-glass.png";
import translatingicon from "../../assets/earth.png";
import navigationUpsellImg from "../../assets/navigation-upsell.png";
import institutionsUpsellImg from "../../assets/institutions_upsell.png";
import developersUpsellImg from "../../assets/developers_upsell_cdxv2_2.jpg";
import companyUpsellImg from "../../assets/company_upsell.png";
import businessUpsellImg from "../../assets/onchain_payment_protocol.png";
import { Link } from 'react-router-dom';

export default function Navbar() {
  console.log("NAVBAR_V1.3_ALL_MENUS");
  const [isOpen, setIsOpen] = useState(false);

  const individualItems = [
    { title: "Buy and sell", desc: "Buy, sell, and use crypto", href: "/buy-sell" },
    { title: "Advanced", desc: "Professional-grade trading tools", href: "/advanced" },
    { title: "Base App", desc: "Post, earn, trade, and chat, all in one place", href: "/base-app" },
    { title: "Earn", desc: "Stake your crypto and earn rewards", href: "/earn" },
    { title: "Coinbase One", desc: "Get zero trading fees and more", href: "/coinbase-one" },
    { title: "Coinbase Wealth", desc: "Institutional-grade services for UHNW", href: "/wealth" },
    { title: "Private Client", desc: "For trusts, family offices, UHNWIs", href: "/private-client" },
    { title: "Credit Card", desc: "Earn up to 4% bitcoin back", href: "/credit-card" },
    { title: "Onchain", desc: "Dive into the world of onchain apps", href: "/onchain" },
    { title: "Debit Card", desc: "Spend crypto, get crypto back", href: "/debit-card" },
    { title: "Learn", desc: "Crypto tips and guides", href: "/learn" },
  ];

  const businessItems = [
    { title: "Institutional", desc: "Prime brokerage for institutions", href: "/institutional" },
    { title: "Prime", desc: "The future of institutional finance", href: "/prime" },
    { title: "Commerce", desc: "Accept crypto payments", href: "/commerce" },
    { title: "Asset Hub", desc: "List your asset on Coinbase", href: "/asset-hub" },
    { title: "Exchange", desc: "Spot markets for high-frequency trading", href: "/exchange" },
    { title: "Derivatives", desc: "Trade institutional futures", href: "/derivatives-business" },
  ];

  const developerItems = [
    { title: "Cloud", desc: "Web3 infrastructure and APIs", href: "/cloud" },
    { title: "Base", desc: "Build on the L2 for everyone", href: "/base" },
    { title: "Wallet SDK", desc: "Connect users to your DApp", href: "/wallet-sdk" },
    { title: "Coinbase Pay", desc: "Fiat-to-crypto checkout", href: "/pay-sdk" },
    { title: "Rosetta", desc: "Blockchain integration standard", href: "/rosetta" },
    { title: "Documentation", desc: "Guides and API references", href: "/docs" },
  ];

  const companyItems = [
    { title: "About", desc: "Learn about our mission", href: "/about" },
    { title: "Careers", desc: "Join the team building the future", href: "/careers" },
    { title: "Press", desc: "Company news and media kit", href: "/press" },
    { title: "Affiliates", desc: "Earn rewards for referrals", href: "/affiliates" },
    { title: "Security", desc: "How we protect your assets", href: "/security" },
    { title: "Social Impact", desc: "Giving back to the community", href: "/impact" },
  ];

  const institutionItems = {
    prime: [
      { title: "Trading and Financing", desc: "Professional prime brokerage services", href: "/prime/trading" },
      { title: "Custody", desc: "Securely store all your digital assets", href: "/prime/custody" },
      { title: "Staking", desc: "Explore staking across our products", href: "/prime/staking" },
      { title: "Onchain Wallet", desc: "Institutional-grade wallet to get onchain", href: "/prime/wallet" },
    ],
    markets: [
      { title: "Exchange", desc: "Spot markets for high-frequency trading", href: "/exchange" },
      { title: "International Exchange", desc: "Access perpetual futures markets", href: "/international-exchange" },
      { title: "Derivatives Exchange", desc: "Trade an accessible futures market", href: "/derivatives" },
      { title: "Verified Pools", desc: "Transparent, verified liquidity pools", href: "/verified-pools" },
    ]
  };

  const navItems = [
    { name: 'Cryptocurrencies', href: '/cryptocurrencies' },
    { name: 'Individuals', href: '/individuals', hasMenu: true, items: individualItems },
    { name: 'Businesses', href: '/businesses', hasMenu: true, items: businessItems },
    { name: 'Institutions', href: '/institutions', hasMenu: true },
    { name: 'Developers', href: '/developers', hasMenu: true, items: developerItems },
    { name: 'Company', href: '/company', hasMenu: true, items: companyItems }
  ];

  return (
    <nav className="bg-white text-black border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Left section: Logo and Desktop Nav */}
          <div className="flex items-center h-full">
            <Link to="/" className="flex-shrink-0 flex items-center transition-opacity hover:opacity-80">
              <img src={logo} alt="Coinbase" className="h-6 md:h-8 lg:h-9 w-auto" />
            </Link>
            
            {/* Desktop Navigation Items */}
            <div className="hidden lg:flex items-center ml-10 space-x-7 h-full">
              {navItems.map((item) => (
                <div key={item.name} className="nav-item-container group">
                  <Link
                    to={item.href}
                    className="text-[14px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 py-2"
                  >
                    {item.name}
                  </Link>
                  
                  {item.hasMenu && (
                    <div className="nav-mega-menu">
                      <div className="mega-menu-content">
                        {item.name === 'Institutions' ? (
                          <>
                            <div className="flex gap-[40px] flex-1">
                              <div className="flex flex-col gap-4 flex-1">
                                <h4 className="text-[14px] font-bold text-gray-400 mb-1 flex items-center gap-1 uppercase tracking-wide">
                                  Prime <ChevronRight size={14} className="text-gray-300" />
                                </h4>
                                <Link to="/prime/trading" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <BarChart2 className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Trading and Financing</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Professional prime brokerage services</p>
                                  </div>
                                </Link>
                                <Link to="/prime/custody" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Shield className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Custody</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Securely store all your digital assets</p>
                                  </div>
                                </Link>
                                <Link to="/prime/staking" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Coins className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Staking</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Explore staking across our products</p>
                                  </div>
                                </Link>
                                <Link to="/prime/wallet" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Wallet className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Onchain Wallet</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Institutional-grade wallet to get onchain</p>
                                  </div>
                                </Link>
                              </div>
                              <div className="flex flex-col gap-4 flex-1">
                                <h4 className="text-[14px] font-bold text-gray-400 mb-1 uppercase tracking-wide">Markets</h4>
                                <Link to="/exchange" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <RefreshCw className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Exchange</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Spot markets for high-frequency trading</p>
                                  </div>
                                </Link>
                                <Link to="/international-exchange" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Globe className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">International Exchange</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Access perpetual futures markets</p>
                                  </div>
                                </Link>
                                <Link to="/derivatives" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <TrendingUp className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Derivatives Exchange</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Trade an accessible futures market</p>
                                  </div>
                                </Link>
                                <Link to="/verified-pools" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Database className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Verified Pools</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Transparent, verified liquidity pools</p>
                                  </div>
                                </Link>
                              </div>
                            </div>

                            <div className="flex gap-5 items-start w-[380px] pl-6 ml-6 border-l border-gray-100 border-opacity-50">
                              <img src={institutionsUpsellImg} alt="Institutions" className="w-[150px] rounded-xl object-contain shadow-sm" />
                              <div className="flex flex-col gap-2">
                                <div>
                                  <h4 className="text-[17px] font-bold text-gray-900 leading-snug">Our clients</h4>
                                  <p className="text-[15px] text-[#5B616E] leading-snug font-medium mt-1">Trusted by institutions and government.</p>
                                </div>
                                <Link to="/institutions/clients" className="text-black font-bold text-[15px] mt-1 group-hover/item:underline flex items-center gap-1 hover:underline w-fit">
                                  Learn more
                                </Link>
                              </div>
                            </div>
                          </>
                        ) : item.name === 'Businesses' ? (
                          <>
                            <div className="flex gap-[40px] flex-1">
                              <div className="flex flex-col gap-6 flex-1">
                                <Link to="/business" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Briefcase className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Business</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Crypto trading and payments for<br/>startups and SMBs</p>
                                  </div>
                                </Link>
                                <Link to="/asset-listings" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Layers className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Asset Listings</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">List your asset on Coinbase</p>
                                  </div>
                                </Link>
                              </div>
                              <div className="flex flex-col gap-6 flex-1">
                                <Link to="/payments" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <CreditCard className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Payments</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">The stablecoin payments stack for<br/>commerce platforms</p>
                                  </div>
                                </Link>
                                <Link to="/token-manager" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <RefreshCw className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Token Manager</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">The platform for token distributions,<br/>vesting, and lockups</p>
                                  </div>
                                </Link>
                              </div>
                            </div>

                            <div className="flex gap-5 items-start w-[380px] pl-6 ml-6 border-l border-gray-100 border-opacity-50">
                              <img src={businessUpsellImg} alt="Payments" className="w-[110px] rounded-xl object-contain" />
                              <div className="flex flex-col gap-2">
                                <div>
                                  <h4 className="text-[17px] font-bold text-gray-900 leading-snug">Commerce Payments Protocol</h4>
                                  <p className="text-[15px] text-[#5B616E] leading-snug font-medium mt-1">A new standard for onchain payments.</p>
                                </div>
                                <Link to="/payments-protocol" className="text-black font-bold text-[15px] mt-1 group-hover/item:underline flex items-center gap-1 hover:underline w-fit">
                                  Go to Payments
                                </Link>
                              </div>
                            </div>
                          </>
                        ) : item.name === 'Developers' ? (
                          <>
                            <div className="flex gap-[40px] flex-1">
                              <div className="flex flex-col gap-4 flex-1">
                                <h4 className="text-[14px] font-bold text-gray-400 mb-1 flex items-center gap-1">
                                  Coinbase Developer Platform <ChevronRight size={14} className="text-gray-300" />
                                </h4>
                                <Link to="/developer-payments" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <CreditCard className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Payments</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Fast and global stablecoin payments<br/>with a single integration</p>
                                  </div>
                                </Link>
                                <Link to="/developer-trading" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <ArrowRightLeft className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Trading</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Launch crypto trading and custody for<br/>your users</p>
                                  </div>
                                </Link>
                                <Link to="/developer-wallets" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Wallet className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Wallets</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Deploy customizable and scalable<br/>wallets for your business</p>
                                  </div>
                                </Link>
                                <Link to="/developer-stablecoins" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <CircleDollarSign className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Stablecoins</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Access USDC and Coinbase Custom<br/>Stablecoins</p>
                                  </div>
                                </Link>
                              </div>
                              
                              <div className="flex flex-col gap-4 flex-1">
                                <h4 className="text-[14px] font-bold text-gray-400 mb-1">
                                  Solutions for any company
                                </h4>
                                <Link to="/developer-banks" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Landmark className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Banks & Brokerages</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Secure, regulated offerings for retail,<br/>private banking, & institutional clients</p>
                                  </div>
                                </Link>
                                <Link to="/developer-payment-firms" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Building2 className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Payment Firms</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Near-instant, low-cost, global<br/>payment rails for modern providers</p>
                                  </div>
                                </Link>
                                <Link to="/developer-startups" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Rocket className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Startups</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Launch your business with the world's<br/>leader in crypto</p>
                                  </div>
                                </Link>
                              </div>
                            </div>

                            <div className="flex gap-5 items-start w-[380px] pl-6 ml-6 border-l border-gray-100 border-opacity-50">
                              <img src={developersUpsellImg} alt="Developers Upsell" className="w-[150px] rounded-xl object-cover shadow-sm" />
                              <div className="flex flex-col gap-2">
                                <div>
                                  <h4 className="text-[17px] font-bold text-gray-900 leading-snug">World class crypto infrastructure.</h4>
                                  <p className="text-[14px] text-[#5B616E] leading-snug font-medium mt-1">Discover Coinbase's complete crypto-as-a-service platform.</p>
                                </div>
                                <Link to="/developer-platform" className="text-black font-bold text-[15px] mt-1 group-hover/item:underline flex items-center gap-1 hover:underline w-fit">
                                  Learn more
                                </Link>
                              </div>
                            </div>
                          </>
                        ) : item.name === 'Company' ? (
                          <>
                            <div className="flex gap-[40px] flex-1">
                              <div className="flex flex-col gap-6 flex-1">
                                <Link to="/about" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Info className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">About</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Powering the crypto economy</p>
                                  </div>
                                </Link>
                                <Link to="/affiliates" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <UserPlus className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Affiliates</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Help introduce the world to crypto</p>
                                  </div>
                                </Link>
                                <Link to="/blog" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Newspaper className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Blog</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Read the latest from Coinbase</p>
                                  </div>
                                </Link>
                              </div>
                              <div className="flex flex-col gap-6 flex-1">
                                <Link to="/careers" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Briefcase className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Careers</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Work with us</p>
                                  </div>
                                </Link>
                                <Link to="/support" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <MessageSquareText className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Support</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Find answers to your questions</p>
                                  </div>
                                </Link>
                                <Link to="/security" className="flex gap-4 group/item hover:bg-transparent transition-colors py-2">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <ShieldCheck className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Security</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">The most trusted & secure</p>
                                  </div>
                                </Link>
                              </div>
                            </div>

                            <div className="flex gap-5 items-start w-[380px] pl-6 ml-6 border-l border-gray-100 border-opacity-50">
                              <img src={companyUpsellImg} alt="Company Upsell" className="w-[110px] rounded-xl object-contain shadow-sm" />
                              <div className="flex flex-col gap-2">
                                <div>
                                  <h4 className="text-[14px] font-bold text-gray-500 leading-snug mb-1">Learn all about Coinbase:</h4>
                                  <p className="text-[17px] font-bold text-gray-900 leading-snug">We're building the open financial system.</p>
                                </div>
                                <Link to="/signup" className="text-black font-bold text-[15px] mt-1 group-hover/item:underline flex items-center gap-1 hover:underline w-fit">
                                  Create your account
                                </Link>
                              </div>
                            </div>
                          </>
                        ) : item.name === 'Individuals' ? (
                          <>
                            <div className="flex gap-[40px] flex-1">
                              <div className="flex flex-col gap-3 flex-1">
                                <Link to="/buy-sell" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <ArrowRightLeft className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Buy and sell</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Buy, sell, and use crypto</p>
                                  </div>
                                </Link>
                                <Link to="/advanced" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <TrendingUp className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Advanced</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Professional-grade trading tools</p>
                                  </div>
                                </Link>
                                <Link to="/base-app" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Globe className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Base App</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Post, earn, trade, and chat</p>
                                  </div>
                                </Link>
                                <Link to="/earn" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Coins className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Earn</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Stake your crypto and earn rewards</p>
                                  </div>
                                </Link>
                                <Link to="/coinbase-one" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <ShieldCheck className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Coinbase One</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Get zero trading fees and more</p>
                                  </div>
                                </Link>
                                <Link to="/wealth" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Landmark className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Coinbase Wealth</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Institutional-grade services for UHNW</p>
                                  </div>
                                </Link>
                              </div>
                              <div className="flex flex-col gap-3 flex-1">
                                <Link to="/private-client" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <UserCheck className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Private Client</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">For trusts, family offices, UHNWIs</p>
                                  </div>
                                </Link>
                                <Link to="/credit-card" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <CreditCard className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Credit Card</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Earn up to 4% bitcoin back</p>
                                  </div>
                                </Link>
                                <Link to="/onchain" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Link2 className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Onchain</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Dive into the world of onchain apps</p>
                                  </div>
                                </Link>
                                <Link to="/debit-card" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <Wallet className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Debit Card</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Spend crypto, get crypto back</p>
                                  </div>
                                </Link>
                                <Link to="/learn" className="flex gap-4 group/item hover:bg-transparent transition-colors py-1">
                                  <div className="mt-1 shrink-0 p-2 bg-gray-50 rounded-lg group-hover/item:bg-blue-50 transition-colors">
                                    <BookOpen className="text-gray-400 w-5 h-5 group-hover/item:text-blue-600 transition-colors" />
                                  </div>
                                  <div>
                                    <h3 className="group-hover/item:text-blue-600 transition-colors font-bold text-[15px] text-gray-900 mb-1">Learn</h3>
                                    <p className="text-[#5B616E] text-[14px] leading-snug font-medium">Crypto tips and guides</p>
                                  </div>
                                </Link>
                              </div>
                            </div>

                            <div className="flex gap-5 items-start w-[380px] pl-6 ml-6 border-l border-gray-100 border-opacity-50">
                              <img src={navigationUpsellImg} alt="Individuals" className="w-[140px] rounded-xl object-contain shadow-sm" />
                              <div className="flex flex-col gap-2">
                                <div>
                                  <span className="text-[12px] font-bold text-gray-500 uppercase tracking-widest mb-1 block">System Update 2025</span>
                                  <h4 className="text-[16px] font-bold text-gray-900 leading-snug">The next chapter of Coinbase.</h4>
                                  <p className="text-[14px] text-[#5B616E] leading-snug font-medium mt-1">Building the future of the global financial system.</p>
                                </div>
                                <Link to="/update" className="text-black font-bold text-[15px] mt-1 flex items-center gap-1 hover:underline w-fit">
                                  Learn more
                                </Link>
                              </div>
                            </div>
                          </>
                        ) : (
                          <></>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right section items */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="hidden sm:flex items-center space-x-2 md:space-x-4">
              <Link to="/explore" className="w-10 h-10 flex items-center justify-center rounded-full text-gray-700 bg-[rgba(240,243,250,0.8)] hover:bg-[#F0F3FA] transition-colors duration-200">
                <img src={exploreIcon} alt="Explore" className="h-[18px] w-[18px]" />
              </Link>
              <Link to="/learn" className="w-10 h-10 flex items-center justify-center rounded-full text-gray-700 bg-[rgba(240,243,250,0.8)] hover:bg-[#F0F3FA] transition-colors duration-200">
                <img src={translatingicon} alt="Language" className="h-[18px] w-[18px]" />
              </Link>
              <Link to="/dashboard" className="px-5 py-2.5 text-[14px] font-bold text-gray-900 bg-[rgba(240,243,250,0.8)] hover:bg-[#F0F3FA] rounded-full transition-colors duration-200">
                Dashboard
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-2 md:space-x-3">
              <Link to="/signin" className="px-5 py-2.5 text-[14px] font-bold text-gray-900 bg-[#F0F3FA] hover:bg-[#e8ebf5] rounded-full transition-colors duration-200">
                Sign in
              </Link>
            </div>
            
            <div className="hidden min-[450px]:block">
              <Link to="/signup" className="px-5 py-2.5 text-[14px] font-bold rounded-full bg-[#0052FF] text-white hover:bg-[#0047e0] transition-colors duration-200 whitespace-nowrap">
                Sign up
              </Link>
            </div>

            <button 
              className="lg:hidden p-1 sm:p-2 text-gray-900 hover:bg-gray-50 rounded-full transition-colors duration-200 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 top-[64px] md:top-[80px] bg-white z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-[calc(100vh-64px)] md:h-[calc(100vh-80px)] px-6 py-8 overflow-y-auto">
          <div className="flex-grow space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="flex items-center justify-between text-[22px] font-bold text-gray-900 hover:text-blue-600 transition-colors py-4 border-b border-gray-50"
                onClick={() => setIsOpen(false)}
              >
                <span>{item.name}</span>
                <span className="text-gray-300">→</span>
              </Link>
            ))}
          </div>
          
          <div className="mt-auto space-y-6 pt-8">
            <div className="grid grid-cols-2 gap-4">
              <Link to="/explore" className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors" onClick={() => setIsOpen(false)}>
                <img src={exploreIcon} alt="Explore" className="h-6 w-6 mb-2" />
                <span className="text-[13px] font-bold text-gray-900">Explore</span>
              </Link>
              <Link to="/learn" className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors" onClick={() => setIsOpen(false)}>
                <img src={translatingicon} alt="Language" className="h-6 w-6 mb-2" />
                <span className="text-[13px] font-bold text-gray-900">Language</span>
              </Link>
            </div>
            <div className="flex flex-col space-y-3">
              <Link to="/signin" className="block w-full text-center py-4 text-[16px] font-bold text-gray-900 bg-[#F0F3FA] rounded-full hover:bg-[#e8ebf5] transition-colors" onClick={() => setIsOpen(false)}>Sign in</Link>
              <Link to="/signup" className="block w-full text-center py-4 text-[16px] font-bold text-white bg-[#0052FF] rounded-full hover:bg-[#0047e0] transition-colors" onClick={() => setIsOpen(false)}>Sign up</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
