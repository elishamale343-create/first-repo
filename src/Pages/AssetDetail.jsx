import React, { useState, useRef, useEffect } from 'react';
import { Star, Share, ChevronDown, ChevronRight, ChevronLeft, Search, ExternalLink, ArrowRight, FileText, Globe } from 'lucide-react';
import dSvg from '../assets/d.svg';
import mSvg from '../assets/m.svg';
import lSvg from '../assets/l.svg';
import reviewAndAdd3 from '../assets/reviewAndAdd-3.svg';
import btcWebp from '../assets/btc.webp';
import marketBytesAvif from '../assets/Market_bytes (1).avif';
import btcAthImg from '../assets/0_4mVyVaU6yLa--GR_.png';
import coinbaseLogo from '../assets/coinbase_logo@2x.png';
import twitterIcon from '../assets/twitter (1).png';
import marketBytesImg from '../assets/Market_bytes (1).avif';
import buyGuideImg from '../assets/Learn_Illustration_Ultimate_Guide_Bitcoin.png';
import stakeGuideImg from '../assets/Learn_Illustration_How_to_Send_Crypto.png';

// Asset icons for pills
import bIcon from '../assets/b.png';
import eIcon from '../assets/e.png';
import tIcon from '../assets/t.png';
import bnIcon from '../assets/bn.png';
import xrIcon from '../assets/xr.png';
import aaveIcon from '../assets/0eeb884df3a20690207d74a9e1c05228355b68f8793e70a2337c030a053207e3.png';
import adaIcon from '../assets/a55046bc53c5de686bf82a2d9d280b006bd8d2aa1f3bbb4eba28f0c69c7597da.png';
import solIcon from '../assets/4113b082d21cc5fab17fc8f2d19fb996165bcce635e6900f7fc2d57c4ef33ae9.png';
import ltcIcon from '../assets/687800c9d9146b0fc48c910cea5c63f4190f77cefbedf886839e5e0f45d2d5c4.png';
import uniIcon from '../assets/3894326987e36bfc2e526be325db0f8569025ff18df0c1fb4f1beed348d5fa91.png';
import usdcIcon from '../assets/9d67b728b6c8f457717154b3a35f9ddc702eae7e76c4684ee39302c4d7fd0bb8.png';
import trophyIcon from '../assets/da33673f_sportsTrophyCup.png';
import tennisIcon from '../assets/6b6b9c05_Tennis.png';
import basketballIcon from '../assets/c7cadd16_sportsBasketball.png';
import shibIcon from '../assets/1c5430509f726d6f8bf7d112b663199c2effcff95fec87b4c23b763e57106619.png';
import mentionIcon from '../assets/a34e4353_Mentions.png';

// Additional specific icons identified from assets folder
import bittensorIcon from '../assets/3894326987e36bfc2e526be325db0f8569025ff18df0c1fb4f1beed348d5fa91.png';
import flareIcon from '../assets/00570af87d094ef3dac580a7db5ae9af34d5f35991a9b64f7011e6b5b275dca2.png';
import renderIcon from '../assets/01b0e5e4800f5e58f30cac99cc5471b934b83241d8698e382187dc76d2889b02.png';
import tezosIcon from '../assets/f786d2f3573f77db841b406bf607ac7ddfe70d533acc6d05f2cb3cb3eab11925.png';
import polygonIcon from '../assets/7c4343e24d95794b31afd31bcce0d485b65e407452107f510f275a29399c75fc.png';
import vechainIcon from '../assets/6a8c816c50549afbdb1a73933132c71d7aa26ba900d285e624d5a24ce9b068c4.png';
import tonIcon from '../assets/3d3e66e46320e87db67f0ee3b5e71fe89a271ecdfef5f2738d9526774ab51288.png';
import suiIcon from '../assets/80782fe2d690f299e7f5bb9b89af87e1db75769e59c14fa0257054c962401805.png';
import xautIcon from '../assets/acf561ece7dec38f3f5bdba4098ca00ba09dd4f9546c669e6054af6b646e927e.png';
import polymarketIcon from '../assets/0c985c71c38dc9739f2b140999854f2c945d8382f0490caea544dbda22822817.png';
import remittixIcon from '../assets/3af4b33bde3012fd29dd1366b0ad737660f24acc91750ee30a034a0679256d0b.png';
import beastIcon from '../assets/eba955ec5255c6f3f309265c4018cbb6ba8531bce5fc1195b0ff02fc3b63ad25.jpeg';
import democratIcon from '../assets/802101f71965dc841caff70954991c80507a3da502c1841c15c821684b693511.jpeg';
import fedIcon from '../assets/eba955ec5255c6f3f309265c4018cbb6ba8531bce5fc1195b0ff02fc3b63ad25.jpeg'; // Reusing small jpeg
import irrIcon from '../assets/9c760bf25bca9823f9ef8d651681b779aadc71a2f543f931070034e59ef10120.png';
import uniIconV2 from '../assets/12e431339222c11eb7c3ecdb8d5439673bd643ecd34721c5aa3c4d06be083606.png';
import usIcon from '../assets/us.png';

const BTC_CHART_D = "M2,102.99L5.526,121.671L9.052,128.714L12.578,133.644L16.104,134.458L19.63,160.209L23.156,167.989L26.683,188.968L30.209,188.604L33.735,160.49L37.261,189.7L40.787,196.854L42.55,227.041L44.313,227.142L47.839,215.479L51.365,197.224L54.891,194.182L58.417,183.602L61.943,182.519L65.469,181L68.995,181.509L72.522,178.767L76.048,157.215L79.574,154.404L83.1,162.784L86.626,151.188L90.152,154.573L93.678,151.08L97.204,146.247L100.73,153.55L104.256,154.914L107.782,145.699L111.308,142.901L114.834,150.575L118.361,167.303L121.887,159.442L125.413,161.117L127.176,158.187L128.939,158.177L132.465,142.558L135.991,147.821L139.517,156.243L143.043,168.05L146.569,163.044L150.095,167.562L153.621,178.464L157.147,187.086L160.674,177.5L164.2,183.907L167.726,179.476L171.252,179.532L174.778,175.384L178.304,165.28L181.83,166.801L185.356,165.787L188.882,168.974L192.408,155.645L195.934,159.726L199.46,162.745L202.986,170.038L206.513,163.734L210.039,181.505L211.802,177.148L213.565,177.134L217.091,181L220.617,157.398L224.143,152.385L227.669,151.759L231.195,152.857L234.721,160.207L238.247,164.898L241.773,167.306L245.299,169.743L248.825,168.322L252.352,191.648L255.878,192.762L259.404,193.168L262.93,198.073L266.456,176.752L269.982,178.02L273.508,179.513L277.034,181.891L280.56,187.875L284.086,213.447L287.612,185.671L291.138,171.845L294.664,168.02L296.428,165.287L298.191,165.278L301.717,174.753L305.243,180.651L308.769,186.789L312.295,170.129L315.821,181.507L319.347,176.114L322.873,189.41L326.399,194.054L329.925,194.419L333.451,156.404L336.977,217.172L340.503,231.199L344.03,244.797L347.556,247.423L351.082,246.822L354.608,237.338L358.134,226.349L361.66,224.637L365.186,231.507L368.712,231.686L372.238,233.583L375.764,230.693L379.29,233.734L381.053,230.196L382.816,230.184L386.342,230.738L389.869,227.142L393.395,224.772L396.921,226.438L400.447,218.288L403.973,223.398L407.499,229.469L411.025,232.213L414.551,234.297L418.077,239.933L421.603,256.046L425.129,318L428.655,302.19L432.182,275.318L435.708,247.924L439.234,235.454L442.76,227.144L446.286,203.818L449.812,205.846L453.338,211.588L456.864,197.226L460.39,195.502L463.916,188.122L465.679,187.714L467.442,187.713L470.968,202.908L474.494,189.113L478.021,192.662L481.547,212.437L485.073,214.467L488.599,206.354L492.125,221.728L495.651,223.592L499.177,207.082L502.703,208.237L506.229,208.887L509.755,206.354L513.281,199.812L516.807,180.007L520.333,159.264L523.86,158.271L527.386,154.919L530.912,167.335L534.438,162.236L537.964,164.533L541.49,163.959L545.016,171.371L548.542,179.897L550.305,178.469L552.068,178.464L555.594,170.602L559.12,170.822L562.646,176.69L566.172,184.964L569.699,177.905L573.225,174.915L576.751,178.373L580.277,171.976L583.803,168.454L587.329,137.101L590.855,143.067L594.381,130.407L597.907,129.275L601.433,133.788L604.959,131.579L608.485,85.664L612.011,83.09L615.538,81.824L619.064,68.174L622.59,84.747L626.116,83.64L629.642,87.695L633.168,92.455L634.931,98.189L636.694,98.208L640.22,98.021L643.746,73.248L647.272,76.032L650.798,63.069L654.324,51.692L657.851,2L661.377,31.916L664.903,25.049L668.429,44.503L671.955,43.581L675.481,58.084L679.007,54L682.533,60.819L686.059,88.774L689.585,124.712L693.111,123.636L696.637,113.556L700.163,94.827L703.69,101.284L707.216,118.049L710.742,122.71L714.268,135.364L717.794,130.611L719.557,124.228L721.32,124.206L724.846,131.93L728.372,111.287L731.898,170.156L735.424,220.552L738.95,203.009L742.476,174.728L746.002,152.855L749.529,171.363L753.055,168.321L756.581,152.58L760.107,166.514L763.633,164.158L767.159,170.239L770.685,174.407L774.211,177.943L777.737,234.497L781.263,217L784.789,228.663L788.315,201.456L791.841,230.836L795.368,219.538L798.894,220.743L802.42,200.52L804.183,199.183L805.946,199.178L809.472,186.329L812.998,175.013L816.524,173.897L820.05,174.154L823.576,162.988L827.102,156.372L830.628,180.919L834.154,184.726L837.68,180.811L841.207,205.85L844.733,204.634L848.259,176.434L851.785,167.306L855.311,171.2L858.837,163.252L862.363,162.212L865.889,166.552L869.415,188.881L872.941,199.29L876.467,207.637L879.993,201.452L883.519,199.761L887.046,195.581L888.809,197.893L890.572,197.901L894.098,192.298L897.624,193.925L901.15,195.086L904.676,214.274L908.202,210.915L911.728,206.411L915.254,215.226L918.78,246.712L922.306,244.126L925.832,233.012L929.359,247.144L932.885,249.174L936.411,255.156L939.937,205.538L943.463,204.634L946.989,205.146L950.515,202.804L954.041,208.86L957.567,218.201L961.093,231.108L964.619,220.878L968.145,222.071L971.671,218.519L973.434,226.81L975.198,226.837L978.724,216.828L982.25,233.227L985.776,243.13L989.302,248.648L992.828,268.106L996.354,240.837L999.88,247.425L1003.406,245.861L1006.932,254.599L1010.458,268.215L1013.984,277.929";
const BTC_FILL_D = BTC_CHART_D + "L1013.984,320L2,320Z";

export default function AssetDetail() {
  const [activeTime, setActiveTime] = useState('1D');
  const [showMoreFaqs, setShowMoreFaqs] = useState(false);
  const [showMoreArticles, setShowMoreArticles] = useState(false);
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [byteIndex, setByteIndex] = useState(0);
  const [hoverData, setHoverData] = useState(null);
  const chartRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!chartRef.current) return;
    const rect = chartRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(1, x / rect.width));
    
    const basePrice = 723433.76;
    // Simulate sinusoidal variance for demo
    const variance = (Math.sin(percent * 10) * 5000) + (percent * 8000) - (Math.cos(percent * 5) * 2000);
    const price = basePrice + variance;
    const change = Math.abs(variance);
    const isPositive = variance >= 0;

    const date = new Date(2026, 2, 8, 20, 10);
    date.setMinutes(date.getMinutes() + percent * 1440);
    const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    const fullDate = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

    setHoverData({
      x: percent * 100,
      price: price.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      change: change.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      percent: (Math.abs(variance) / basePrice * 100).toFixed(2),
      isPositive,
      time: `${fullDate}, ${timeStr}`
    });
  };

  const handleMouseLeave = () => setHoverData(null);

  const tabs = ['About', 'Info', 'Insights', 'FAQ', 'News', 'Social', 'Guides', 'Calculator', 'Bytes', 'Related', 'Legal'];

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction === 'left' ? -200 : 200, behavior: 'smooth' });
    }
  };

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(Math.ceil(scrollLeft) < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 border-t border-gray-100">
      
      {/* Sticky Top Navigation */}
      <div className="sticky top-[64px] md:top-[80px] bg-white z-30 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full flex items-center justify-center shadow-sm shrink-0 overflow-hidden">
              <img src={bIcon} alt="Bitcoin" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-xl md:text-[22px] font-bold tracking-tight">Bitcoin Price (BTC)</h1>
            <div className="flex items-center gap-2">
              <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
                <Star className="w-4 h-4 text-gray-500" />
              </button>
              <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
                <Share className="w-4 h-4 text-gray-500" />
              </button>
              <button className="ml-2 flex items-center gap-1.5 border border-gray-200 rounded-full px-4 py-1.5 hover:bg-gray-50 transition-colors">
                <span className="text-sm font-semibold">GHS</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
          <div className="flex items-center overflow-hidden flex-1 justify-end ml-4 md:ml-12 min-w-0">
            <div className="relative flex items-center overflow-hidden w-full max-w-lg justify-end">
              {showLeftArrow && (
                <div className="absolute left-0 z-10 h-full flex items-center bg-gradient-to-r from-white via-white to-transparent pr-8 pb-2 md:pb-0">
                  <button onClick={() => handleScroll('left')} className="p-1.5 bg-gray-50 rounded-full hover:bg-gray-200 transition-colors shadow-sm cursor-pointer ml-1">
                    <ChevronLeft className="w-4 h-4 text-gray-700" />
                  </button>
                </div>
              )}

              <div 
                ref={scrollRef} 
                onScroll={checkScroll}
                className="flex items-center gap-2 overflow-x-auto scroll-smooth pb-2 md:pb-0 w-full mask-edges [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              >
                {tabs.map((tab, i) => (
                  <button key={tab} className={`whitespace-nowrap px-4 py-2 rounded-full text-[14px] font-semibold transition-colors ${i === 0 ? 'bg-gray-900 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}>
                    {tab}
                  </button>
                ))}
              </div>

              {showRightArrow && (
                <div className="absolute right-0 z-10 h-full flex items-center bg-gradient-to-l from-white via-white to-transparent pl-8 pb-2 md:pb-0">
                  <button onClick={() => handleScroll('right')} className="p-1.5 bg-gray-50 rounded-full hover:bg-gray-200 transition-colors shadow-sm cursor-pointer mr-1">
                    <ChevronRight className="w-4 h-4 text-gray-700" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto md:border-l md:border-r border-gray-200">
        
        {/* ROW 1: Sidebar + Main Chart / Top Stats */}
        <div className="flex flex-col-reverse lg:flex-row border-b border-gray-200">
          
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 space-y-8 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10 border-t lg:border-t-0 border-gray-200">
            
            {/* About Section */}
            <div>
              <h2 className="text-xl font-bold mb-4">About Bitcoin</h2>
              <p className="text-[#5B616E] text-[15px] leading-relaxed mb-6">
                The world's first cryptocurrency, Bitcoin is stored and exchanged securely on the internet through a digital ledger known as a blockchain. Bitcoins are divisible into smaller units known as satoshis — each satoshi is worth 0.00000001 bitcoin.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors">
                  <FileText className="w-3.5 h-3.5 text-gray-400" /> Whitepaper
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors">
                  <Globe className="w-3.5 h-3.5 text-gray-500" /> Official website
                </button>
              </div>
              <button className="w-full bg-[#0052FF] text-white rounded-full py-3.5 px-6 font-bold flex justify-between items-center hover:bg-blue-700 transition-colors">
                <span>Buy Bitcoin</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Happening Now Mini */}
            <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100/50">
              <h3 className="font-bold text-gray-900 mb-3">Happening now</h3>
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-1.5 h-1.5 bg-[#0052FF] rounded-sm"></div>
                <span className="text-[11px] font-bold text-[#5B616E] tracking-wider uppercase">AI generated 1m ago</span>
              </div>
              <p className="text-[15px] text-gray-800 leading-snug mb-4">
                BTC price up ↗2% this week, outperforming both ETH and SOL.
              </p>
              <button className="w-full py-2 bg-white border border-gray-200 rounded-full text-[13px] font-bold hover:bg-gray-50 transition-colors">
                See more
              </button>
            </div>

            {/* Keep Exploring Panel */}
            <div className="bg-[#FFD100] rounded-2xl p-6 relative overflow-hidden h-[200px]">
              <h3 className="font-bold text-gray-900 text-[18px] mb-2 z-10 relative">Keep exploring</h3>
              <p className="text-gray-900/90 text-[15px] leading-snug w-[75%] mb-6 z-10 relative font-medium">
                View assets on the same network and more with search
              </p>
              <button className="bg-[#0052FF] text-white px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-1.5 hover:bg-blue-700 w-fit z-10 relative mt-auto">
                Explore <ArrowRight className="w-4 h-4" />
              </button>
              
              <div className="absolute bottom-4 right-4 z-0">
                <img src={reviewAndAdd3} alt="Explore" className="w-[80px] h-[80px] object-contain opacity-90" />
              </div>
            </div>

          </div>

          {/* RIGHT MAIN AREA */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Top section with Chart */}
            <div className="px-4 sm:px-6 lg:px-8 py-8 md:py-10 border-b border-gray-200">
              {/* Price Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
                <div>
                <h2 className="text-[32px] sm:text-[44px] font-bold tracking-tight leading-none mb-2">
                  GHS {hoverData ? hoverData.price : '723,433.76'}
                </h2>
                <div className={`${(hoverData ? hoverData.isPositive : false) ? 'text-[#098551]' : 'text-[#CF202E]'} font-medium text-[17px] flex items-center gap-1`}>
                  {hoverData ? (hoverData.isPositive ? '↗' : '↘') : '↘'} GHS {hoverData ? hoverData.change : '724,527.89'} ({hoverData ? hoverData.percent : '0.18'}%)
                </div>
              </div>
              <div className="flex gap-1 mt-6 sm:mt-0 p-1 rounded-xl">
                {['1H', '1D', '1W', '1M', '1Y', 'ALL'].map((time) => (
                  <button 
                    key={time} 
                    onClick={() => setActiveTime(time)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                      activeTime === time 
                      ? 'bg-orange-50 text-orange-600' 
                      : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart Area */}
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
                      <rect x="0" y="0" width={hoverData ? `${hoverData.x}%` : "100%"} height="320" />
                    </clipPath>
                    {hoverData && (
                      <clipPath id="inactiveClip">
                        <rect x={`${hoverData.x}%`} y="0" width={`${100 - hoverData.x}%`} height="320" />
                      </clipPath>
                    )}
                  </defs>
                  <g transform="translate(0, 2)">
                    {/* Active parts */}
                    <g clipPath="url(#activeClip)">
                    <path fill="transparent" stroke="#F7931A" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2,102.99L5.526,121.671L9.052,128.714L12.578,133.644L16.104,134.458L19.63,160.209L23.156,167.989L26.683,188.968L30.209,188.604L33.735,160.49L37.261,189.7L40.787,196.854L42.55,227.041L44.313,227.142L47.839,215.479L51.365,197.224L54.891,194.182L58.417,183.602L61.943,182.519L65.469,181L68.995,181.509L72.522,178.767L76.048,157.215L79.574,154.404L83.1,162.784L86.626,151.188L90.152,154.573L93.678,151.08L97.204,146.247L100.73,153.55L104.256,154.914L107.782,145.699L111.308,142.901L114.834,150.575L118.361,167.303L121.887,159.442L125.413,161.117L127.176,158.187L128.939,158.177L132.465,142.558L135.991,147.821L139.517,156.243L143.043,168.05L146.569,163.044L150.095,167.562L153.621,178.464L157.147,187.086L160.674,177.5L164.2,183.907L167.726,179.476L171.252,179.532L174.778,175.384L178.304,165.28L181.83,166.801L185.356,165.787L188.882,168.974L192.408,155.645L195.934,159.726L199.46,162.745L202.986,170.038L206.513,163.734L210.039,181.505L211.802,177.148L213.565,177.134L217.091,181L220.617,157.398L224.143,152.385L227.669,151.759L231.195,152.857L234.721,160.207L238.247,164.898L241.773,167.306L245.299,169.743L248.825,168.322L252.352,191.648L255.878,192.762L259.404,193.168L262.93,198.073L266.456,176.752L269.982,178.02L273.508,179.513L277.034,181.891L280.56,187.875L284.086,213.447L287.612,185.671L291.138,171.845L294.664,168.02L296.428,165.287L298.191,165.278L301.717,174.753L305.243,180.651L308.769,186.789L312.295,170.129L315.821,181.507L319.347,176.114L322.873,189.41L326.399,194.054L329.925,194.419L333.451,156.404L336.977,217.172L340.503,231.199L344.03,244.797L347.556,247.423L351.082,246.822L354.608,237.338L358.134,226.349L361.66,224.637L365.186,231.507L368.712,231.686L372.238,233.583L375.764,230.693L379.29,233.734L381.053,230.196L382.816,230.184L386.342,230.738L389.869,227.142L393.395,224.772L396.921,226.438L400.447,218.288L403.973,223.398L407.499,229.469L411.025,232.213L414.551,234.297L418.077,239.933L421.603,256.046L425.129,318L428.655,302.19L432.182,275.318L435.708,247.924L439.234,235.454L442.76,227.144L446.286,203.818L449.812,205.846L453.338,211.588L456.864,197.226L460.39,195.502L463.916,188.122L465.679,187.714L467.442,187.713L470.968,202.908L474.494,189.113L478.021,192.662L481.547,212.437L485.073,214.467L488.599,206.354L492.125,221.728L495.651,223.592L499.177,207.082L502.703,208.237L506.229,208.887L509.755,206.354L513.281,199.812L516.807,180.007L520.333,159.264L523.86,158.271L527.386,154.919L530.912,167.335L534.438,162.236L537.964,164.533L541.49,163.959L545.016,171.371L548.542,179.897L550.305,178.469L552.068,178.464L555.594,170.602L559.12,170.822L562.646,176.69L566.172,184.964L569.699,177.905L573.225,174.915L576.751,178.373L580.277,171.976L583.803,168.454L587.329,137.101L590.855,143.067L594.381,130.407L597.907,129.275L601.433,133.788L604.959,131.579L608.485,85.664L612.011,83.09L615.538,81.824L619.064,68.174L622.59,84.747L626.116,83.64L629.642,87.695L633.168,92.455L634.931,98.189L636.694,98.208L640.22,98.021L643.746,73.248L647.272,76.032L650.798,63.069L654.324,51.692L657.851,2L661.377,31.916L664.903,25.049L668.429,44.503L671.955,43.581L675.481,58.084L679.007,54L682.533,60.819L686.059,88.774L689.585,124.712L693.111,123.636L696.637,113.556L700.163,94.827L703.69,101.284L707.216,118.049L710.742,122.71L714.268,135.364L717.794,130.611L719.557,124.228L721.32,124.206L724.846,131.93L728.372,111.287L731.898,170.156L735.424,220.552L738.95,203.009L742.476,174.728L746.002,152.855L749.529,171.363L753.055,168.321L756.581,152.58L760.107,166.514L763.633,164.158L767.159,170.239L770.685,174.407L774.211,177.943L777.737,234.497L781.263,217L784.789,228.663L788.315,201.456L791.841,230.836L795.368,219.538L798.894,220.743L802.42,200.52L804.183,199.183L805.946,199.178L809.472,186.329L812.998,175.013L816.524,173.897L820.05,174.154L823.576,162.988L827.102,156.372L830.628,180.919L834.154,184.726L837.68,180.811L841.207,205.85L844.733,204.634L848.259,176.434L851.785,167.306L855.311,171.2L858.837,163.252L862.363,162.212L865.889,166.552L869.415,188.881L872.941,199.29L876.467,207.637L879.993,201.452L883.519,199.761L887.046,195.581L888.809,197.893L890.572,197.901L894.098,192.298L897.624,193.925L901.15,195.086L904.676,214.274L908.202,210.915L911.728,206.411L915.254,215.226L918.78,246.712L922.306,244.126L925.832,233.012L929.359,247.144L932.885,249.174L936.411,255.156L939.937,205.538L943.463,204.634L946.989,205.146L950.515,202.804L954.041,208.86L957.567,218.201L961.093,231.108L964.619,220.878L968.145,222.071L971.671,218.519L973.434,226.81L975.198,226.837L978.724,216.828L982.25,233.227L985.776,243.13L989.302,248.648L992.828,268.106L996.354,240.837L999.88,247.425L1003.406,245.861L1006.932,254.599L1010.458,268.215L1013.984,277.929"></path>
                    <path fill="url(#chartGradient)" d="M2,102.99L5.526,121.671L9.052,128.714L12.578,133.644L16.104,134.458L19.63,160.209L23.156,167.989L26.683,188.968L30.209,188.604L33.735,160.49L37.261,189.7L40.787,196.854L42.55,227.041L44.313,227.142L47.839,215.479L51.365,197.224L54.891,194.182L58.417,183.602L61.943,182.519L65.469,181L68.995,181.509L72.522,178.767L76.048,157.215L79.574,154.404L83.1,162.784L86.626,151.188L90.152,154.573L93.678,151.08L97.204,146.247L100.73,153.55L104.256,154.914L107.782,145.699L111.308,142.901L114.834,150.575L118.361,167.303L121.887,159.442L125.413,161.117L127.176,158.187L128.939,158.177L132.465,142.558L135.991,147.821L139.517,156.243L143.043,168.05L146.569,163.044L150.095,167.562L153.621,178.464L157.147,187.086L160.674,177.5L164.2,183.907L167.726,179.476L171.252,179.532L174.778,175.384L178.304,165.28L181.83,166.801L185.356,165.787L188.882,168.974L192.408,155.645L195.934,159.726L199.46,162.745L202.986,170.038L206.513,163.734L210.039,181.505L211.802,177.148L213.565,177.134L217.091,181L220.617,157.398L224.143,152.385L227.669,151.759L231.195,152.857L234.721,160.207L238.247,164.898L241.773,167.306L245.299,169.743L248.825,168.322L252.352,191.648L255.878,192.762L259.404,193.168L262.93,198.073L266.456,176.752L269.982,178.02L273.508,179.513L277.034,181.891L280.56,187.875L284.086,213.447L287.612,185.671L291.138,171.845L294.664,168.02L296.428,165.287L298.191,165.278L301.717,174.753L305.243,180.651L308.769,186.789L312.295,170.129L315.821,181.507L319.347,176.114L322.873,189.41L326.399,194.054L329.925,194.419L333.451,156.404L336.977,217.172L340.503,231.199L344.03,244.797L347.556,247.423L351.082,246.822L354.608,237.338L358.134,226.349L361.66,224.637L365.186,231.507L368.712,231.686L372.238,233.583L375.764,230.693L379.29,233.734L381.053,230.196L382.816,230.184L386.342,230.738L389.869,227.142L393.395,224.772L396.921,226.438L400.447,218.288L403.973,223.398L407.499,229.469L411.025,232.213L414.551,234.297L418.077,239.933L421.603,256.046L425.129,318L428.655,302.19L432.182,275.318L435.708,247.924L439.234,235.454L442.76,227.144L446.286,203.818L449.812,205.846L453.338,211.588L456.864,197.226L460.39,195.502L463.916,188.122L465.679,187.714L467.442,187.713L470.968,202.908L474.494,189.113L478.021,192.662L481.547,212.437L485.073,214.467L488.599,206.354L492.125,221.728L495.651,223.592L499.177,207.082L502.703,208.237L506.229,208.887L509.755,206.354L513.281,199.812L516.807,180.007L520.333,159.264L523.86,158.271L527.386,154.919L530.912,167.335L534.438,162.236L537.964,164.533L541.49,163.959L545.016,171.371L548.542,179.897L550.305,178.469L552.068,178.464L555.594,170.602L559.12,170.822L562.646,176.69L566.172,184.964L569.699,177.905L573.225,174.915L576.751,178.373L580.277,171.976L583.803,168.454L587.329,137.101L590.855,143.067L594.381,130.407L597.907,129.275L601.433,133.788L604.959,131.579L608.485,85.664L612.011,83.09L615.538,81.824L619.064,68.174L622.59,84.747L626.116,83.64L629.642,87.695L633.168,92.455L634.931,98.189L636.694,98.208L640.22,98.021L643.746,73.248L647.272,76.032L650.798,63.069L654.324,51.692L657.851,2L661.377,31.916L664.903,25.049L668.429,44.503L671.955,43.581L675.481,58.084L679.007,54L682.533,60.819L686.059,88.774L689.585,124.712L693.111,123.636L696.637,113.556L700.163,94.827L703.69,101.284L707.216,118.049L710.742,122.71L714.268,135.364L717.794,130.611L719.557,124.228L721.32,124.206L724.846,131.93L728.372,111.287L731.898,170.156L735.424,220.552L738.95,203.009L742.476,174.728L746.002,152.855L749.529,171.363L753.055,168.321L756.581,152.58L760.107,166.514L763.633,164.158L767.159,170.239L770.685,174.407L774.211,177.943L777.737,234.497L781.263,217L784.789,228.663L788.315,201.456L791.841,230.836L795.368,219.538L798.894,220.743L802.42,200.52L804.183,199.183L805.946,199.178L809.472,186.329L812.998,175.013L816.524,173.897L820.05,174.154L823.576,162.988L827.102,156.372L830.628,180.919L834.154,184.726L837.68,180.811L841.207,205.85L844.733,204.634L848.259,176.434L851.785,167.306L855.311,171.2L858.837,163.252L862.363,162.212L865.889,166.552L869.415,188.881L872.941,199.29L876.467,207.637L879.993,201.452L883.519,199.761L887.046,195.581L888.809,197.893L890.572,197.901L894.098,192.298L897.624,193.925L901.15,195.086L904.676,214.274L908.202,210.915L911.728,206.411L915.254,215.226L918.78,246.712L922.306,244.126L925.832,233.012L929.359,247.144L932.885,249.174L936.411,255.156L939.937,205.538L943.463,204.634L946.989,205.146L950.515,202.804L954.041,208.86L957.567,218.201L961.093,231.108L964.619,220.878L968.145,222.071L971.671,218.519L973.434,226.81L975.198,226.837L978.724,216.828L982.25,233.227L985.776,243.13L989.302,248.648L992.828,268.106L996.354,240.837L999.88,247.425L1003.406,245.861L1006.932,254.599L1010.458,268.215L1013.984,277.929L1013.984,320L1010.458,320L1006.932,320L1003.406,320L999.88,320L996.354,320L992.828,320L989.302,320L985.776,320L982.25,320L978.724,320L975.198,320L973.434,320L971.671,320L968.145,320L964.619,320L961.093,320L957.567,320L954.041,320L950.515,320L946.989,320L943.463,320L939.937,320L936.411,320L932.885,320L929.359,320L925.832,320L922.306,320L918.78,320L915.254,320L911.728,320L908.202,320L904.676,320L901.15,320L897.624,320L894.098,320L890.572,320L888.809,320L887.046,320L883.519,320L879.993,320L876.467,320L872.941,320L869.415,320L865.889,320L862.363,320L858.837,320L855.311,320L851.785,320L848.259,320L844.733,320L841.207,320L837.68,320L834.154,320L830.628,320L827.102,320L823.576,320L820.05,320L816.524,320L812.998,320L809.472,320L805.946,320L804.183,320L802.42,320L798.894,320L795.368,320L791.841,320L788.315,320L784.789,320L781.263,320L777.737,320L774.211,320L770.685,320L767.159,320L763.633,320L760.107,320L756.581,320L753.055,320L749.529,320L746.002,320L742.476,320L738.95,320L735.424,320L731.898,320L728.372,320L724.846,320L721.32,320L719.557,320L717.794,320L714.268,320L710.742,320L707.216,320L703.69,320L700.163,320L696.637,320L693.111,320L689.585,320L686.059,320L682.533,320L679.007,320L675.481,320L671.955,320L668.429,320L664.903,320L661.377,320L657.851,320L654.324,320L650.798,320L647.272,320L643.746,320L640.22,320L636.694,320L634.931,320L633.168,320L629.642,320L626.116,320L622.59,320L619.064,320L615.538,320L612.011,320L608.485,320L604.959,320L601.433,320L597.907,320L594.381,320L590.855,320L587.329,320L583.803,320L580.277,320L576.751,320L573.225,320L569.699,320L566.172,320L562.646,320L559.12,320L555.594,320L552.068,320L550.305,320L548.542,320L545.016,320L541.49,320L537.964,320L534.438,320L530.912,320L527.386,320L523.86,320L520.333,320L516.807,320L513.281,320L509.755,320L506.229,320L502.703,320L499.177,320L495.651,320L492.125,320L488.599,320L485.073,320L481.547,320L478.021,320L474.494,320L470.968,320L467.442,320L465.679,320L463.916,320L460.39,320L456.864,320L453.338,320L449.812,320L446.286,320L442.76,320L439.234,320L435.708,320L432.182,320L428.655,320L425.129,320L421.603,320L418.077,320L414.551,320L411.025,320L407.499,320L403.973,320L400.447,320L396.921,320L393.395,320L389.869,320L386.342,320L382.816,320L381.053,320L379.29,320L375.764,320L372.238,320L368.712,320L365.186,320L361.66,320L358.134,320L354.608,320L351.082,320L347.556,320L344.03,320L340.503,320L336.977,320L333.451,320L329.925,320L326.399,320L322.873,320L319.347,320L315.821,320L312.295,320L308.769,320L305.243,320L301.717,320L298.191,320L296.428,320L294.664,320L291.138,320L287.612,320L284.086,320L280.56,320L277.034,320L273.508,320L269.982,320L266.456,320L262.93,320L259.404,320L255.878,320L252.352,320L248.825,320L245.299,320L241.773,320L238.247,320L234.721,320L231.195,320L227.669,320L224.143,320L220.617,320L217.091,320L213.565,320L211.802,320L210.039,320L206.513,320L202.986,320L199.46,320L195.934,320L192.408,320L188.882,320L185.356,320L181.83,320L178.304,320L174.778,320L171.252,320L167.726,320L164.2,320L160.674,320L157.147,320L153.621,320L150.095,320L146.569,320L143.043,320L139.517,320L135.991,320L132.465,320L128.939,320L127.176,320L125.413,320L121.887,320L118.361,320L114.834,320L111.308,320L107.782,320L104.256,320L100.73,320L97.204,320L93.678,320L90.152,320L86.626,320L83.1,320L79.574,320L76.048,320L72.522,320L68.995,320L65.469,320L61.943,320L58.417,320L54.891,320L51.365,320L47.839,320L44.313,320L42.55,320L40.787,320L37.261,320L33.735,320L30.209,320L26.683,320L23.156,320L19.63,320L16.104,320L12.578,320L9.052,320L5.526,320L2,320Z"></path>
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
                  style={{ left: `${hoverData.x}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="bg-white/90 text-gray-800 text-xs font-semibold px-2 py-1 rounded whitespace-nowrap mb-1">
                    {hoverData.time}
                  </div>
                  <div className="w-px h-full border-l-2 border-dashed border-[#F7931A] opacity-50"></div>
                </div>
              )}
            </div>

            {/* X-axis labels */}
            <div className="flex justify-between text-[9px] sm:text-xs font-semibold text-gray-400 pb-2 px-1 sm:px-2 tracking-tighter sm:tracking-wide">
              <span>8:10 PM</span>
              <span className="hidden sm:block">11:20 PM</span>
              <span>2:30 AM</span>
              <span className="hidden sm:block">5:40 AM</span>
              <span>8:50 AM</span>
              <span className="hidden sm:block">12:00 PM</span>
              <span>3:10 PM</span>
              <span className="hidden sm:block">6:20 PM</span>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 pb-0 flex-1">
              {/* Trading Insights */}
              <div className="px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
                <h3 className="text-[17px] font-bold">Trading Insights</h3>
                <div className="grid grid-cols-2 gap-x-6 gap-y-7">
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-3">Buyer ratio</div>
                    <div className="w-[60px] h-[60px] mt-1 shrink-0">
                      <svg aria-hidden="true" viewBox="0 0 72 72">
                        <circle stroke="#F2F4F7" cx="36" cy="36" r="34" stroke-width="4" fill="none"></circle>
                        <circle data-testid="cds-progress-circle-inner" stroke-dasharray="213.62830044410595" stroke-linecap="round" stroke="#0052FF" cx="36" cy="36" r="34" stroke-width="4" fill="none" stroke-dashoffset="53.36812696307541" transform-origin="36px 36px" style={{ transform: 'rotate(-90deg)', transformOrigin: '36px 36px' }}></circle>
                        <text x="36" y="36" textAnchor="middle" dominantBaseline="central" className="text-[14px] font-bold fill-gray-900" style={{ transform: 'rotate(0deg)' }}>75%</text>
                      </svg>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Buyers</div>
                      <div className="text-[15px] font-medium">35K <span className="text-[#098551] text-[13px] ml-1">↗ 15.96%</span></div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Sellers</div>
                      <div className="text-[15px] font-medium">13K <span className="text-[#098551] text-[13px] ml-1">↗ 9.9%</span></div>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">Traders</div>
                    <div className="text-[15px] font-medium">47K <span className="text-[#098551] text-[13px] ml-1">↗ 14.35%</span></div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">Searched</div>
                    <div className="text-[15px] font-medium">8.5K</div>
                  </div>
                </div>
              </div>

              {/* Market Stats */}
              <div className="md:border-l border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
                <h3 className="text-[17px] font-bold">Market Stats</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-7">
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Market cap</div>
                    <div className="text-[15px] font-medium">GHS 14.46T</div>
                    <div className="text-[#5B616E] text-[13px] mt-0.5">↘ 0%</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">FDV</div>
                    <div className="text-[15px] font-medium">GHS 15.19T</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Circ. supply</div>
                    <div className="text-[15px] font-medium">20M BTC</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Max supply</div>
                    <div className="text-[15px] font-medium">21M BTC</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">Total supply</div>
                    <div className="text-[15px] font-medium">20M BTC</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Diluted valuation</div>
                    <div className="text-[15px] font-medium">GHS 14.48T</div>
                  </div>
                </div>
              </div>

              {/* Performance */}
              <div className="md:border-l border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
                <h3 className="text-[17px] font-bold">Performance</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-7">
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">Popularity</div>
                    <div className="text-[15px] font-medium">#1</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">Dominance</div>
                    <div className="text-[15px] font-medium">59.95%</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Volume (24h)</div>
                    <div className="text-[15px] font-medium">GHS 306.90B</div>
                    <div className="text-[#098551] text-[13px] mt-0.5">↗ 18.52%</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">Volume (7d)</div>
                    <div className="text-[15px] font-medium">GHS 2.32T</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Volume (30d)</div>
                    <div className="text-[15px] font-medium">GHS 8.30T</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">All time high</div>
                    <div className="text-[15px] font-medium">GHS 1.36M</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase border-b border-dashed border-gray-300 pb-0.5 inline-block mb-1">Price change (1Y)</div>
                    <div className="text-[15px] font-medium text-gray-400">Not enough data <span className="text-[#CF202E] ml-1">↘ 16.84%</span></div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        </div>

        {/* ROW 2: Additional Details Grid */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[20px] font-bold mb-8 lg:mb-0">Additional details</h2>
          </div>
          
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-3">
            {/* Market details */}
            <div className="px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[17px] font-bold mb-6">Market details</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">BTC vs markets</div>
                  <div className="text-[#098551] text-[15px] font-semibold">↗ 1.88%</div>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-1">BTC vs ETH</div>
                  <div className="text-[#CF202E] text-[15px] font-semibold">↘ 14.14%</div>
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-gray-500 tracking-wider uppercase mb-3">Tags</div>
                <div className="flex flex-wrap gap-2">
                  {['mineable','pow','sha-256','store-of-value'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 rounded-full text-[13px] font-semibold text-gray-700">{tag}</span>
                  ))}
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-[13px] font-semibold text-gray-700">+6</span>
                </div>
              </div>
            </div>

            {/* Network & Addresses */}
            <div className="md:border-l border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[17px] font-bold mb-6">Network & Addresses</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="font-medium text-gray-500 pb-3 text-[14px]">Network</th>
                      <th className="font-medium text-gray-500 pb-3 text-[14px]">Address</th>
                    </tr>
                  </thead>
                  <tbody className="text-[14px]">
                    {[
                      { net: 'Arbitrum', addr: '0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf' },
                      { net: 'Solana', addr: 'cbbtcf3aa214zXHbiAZQwf4122FBYbraNdFqgw4iMij' },
                      { net: 'Ethereum', addr: '0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf' },
                      { net: 'Base', addr: '0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf' },
                      { net: 'Lightning', addr: 'NA' },
                      { net: 'Bitcoin', addr: 'NA' }
                    ].map(row => (
                      <tr key={row.net}>
                        <td className="py-2.5 text-gray-600">{row.net}</td>
                        <td className="py-2.5 font-mono text-gray-800 tabular-nums truncate max-w-[120px]" title={row.addr}>
                          {row.addr.length > 20 ? `${row.addr.slice(0, 10)}...${row.addr.slice(-6)}` : row.addr}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-[13px] font-bold mt-4 hover:bg-gray-100 transition-colors">
                See all
              </button>
            </div>

            {/* Price history */}
            <div className="md:border-l border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[17px] font-bold mb-6">Price history</h3>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="font-medium text-gray-500 pb-3 text-[14px]">Time</th>
                    <th className="font-medium text-gray-500 pb-3 text-[14px] text-right">Price</th>
                    <th className="font-medium text-gray-500 pb-3 text-[14px] text-right pl-2">Change</th>
                  </tr>
                </thead>
                <tbody className="text-[14px]">
                  {[
                    { time: 'Today', price: '723,433.76', change: '-0.18%', cClass: 'text-[#CF202E]', icon: '↘' },
                    { time: '1 Day', price: '724,527.89', change: '-0.18%', cClass: 'text-[#CF202E]', icon: '↘' },
                    { time: '1 Week', price: '695,103.27', change: '+1.77%', cClass: 'text-[#098551]', icon: '↗' },
                    { time: '1 Month', price: '782,171.54', change: '-5.96%', cClass: 'text-[#CF202E]', icon: '↘' },
                    { time: '1 Year', price: '1,252,623.06', change: '-16.84%', cClass: 'text-[#CF202E]', icon: '↘' },
                  ].map(row => (
                    <tr key={row.time} className="border-b border-gray-50 last:border-0">
                      <td className="py-3 text-gray-600 font-medium">{row.time}</td>
                      <td className="py-3 text-right">GHS {row.price}</td>
                      <td className={`py-3 text-right font-medium ${row.cClass}`}>{row.icon} {row.change}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>

        {/* ROW 3: Coinbase Insights */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[20px] font-bold mb-8 lg:mb-0">Coinbase insights</h2>
          </div>
          
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2">
            
            {/* Left side */}
            <div className="px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[17px] font-bold">Happening now</h3>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-[#0052FF] rounded-sm"></div>
                  <span className="text-[11px] font-bold text-[#5B616E] tracking-wider uppercase">AI generated 1m ago</span>
                </div>
              </div>
              <p className="text-[20px] leading-relaxed mb-6 font-bold text-gray-900">
                BTC price up ↗2% this week, outperforming both ETH and SOL.
              </p>
              
              <h4 className="font-bold text-[15px] mb-3">Market Position</h4>
              <ul className="list-disc pl-5 space-y-2 text-[14px] text-gray-800 mb-6 font-medium">
                <li>Volume surged ↗27% today, exceeding market average ↗24% increase</li>
                <li>Represents roughly 60% of total cryptocurrency market cap</li>
                <li>Monthly losses limited to ↘6%, outperforming Bitcoin ecosystem peers</li>
              </ul>
              
              <h4 className="font-bold text-[15px] mb-3">Latest Stories</h4>
              <ul className="list-disc pl-5 space-y-2 text-[14px] text-gray-800 font-medium">
                <li>Strike receives NYDFS BitLicense approval for New York bitcoin services. <a href="#" className="text-blue-600 hover:underline">Source↗</a></li>
              </ul>
            </div>

            {/* Right side */}
            <div className="md:border-l border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[17px] font-bold mb-4">Recent trends</h3>
              <div className="space-y-4 text-[15px] text-gray-600 leading-relaxed">
                <p>
                  Price of BTC is GHS 724,450.54 right now. Looking at Bitcoin's historical prices, it's 2% up from the previous week's price of GHS 695,103.27, and observed a -0% decrease since yesterday's price of GHS 724,527.89. The peak price of Bitcoin, recorded at GHS 1,359,826.12 on October 6, 2025, is -47% of its current price.
                </p>
                <p>
                  The current circulating supply for Bitcoin is 19,999,640, or 95% of its maximum supply of 21,000,000 BTC and 100% of its total supply (19,999,640). The market capitalization is GHS 14.46T, which results from Bitcoin's present price of GHS 724,450.54 multiplied by its total supply (19,999,640 BTC).
                </p>
                <p className="pb-4">
                  The fully diluted valuation for Bitcoin amounts to GHS 15.19T. Bitcoin has a diluted market valuation of GHS 15.19T. Bitcoin market activity: -16% change in buyers and -10% change in sellers, with a total of 46,675 trades. Weekly search volume: 83,436 queries.
                </p>
              </div>
              <button className="px-5 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-[13px] font-bold hover:bg-gray-100 transition-colors">
                See all
              </button>
            </div>

          </div>
        </div>




        {/* ROW 4: FAQ */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[20px] font-bold mb-8 lg:mb-0">FAQ</h2>
          </div>
          
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2">
            
            {/* Left Col FAQs */}
            <div className="space-y-0 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <details className="group border-b border-gray-200" open>
                <summary className="flex justify-between items-center font-bold text-[15px] cursor-pointer list-none py-4 transition-colors hover:text-blue-600">
                  <span>What is Bitcoin?</span>
                  <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="text-[14px] text-gray-600 leading-relaxed pb-6 space-y-4 font-medium">
                  <p>
                    Bitcoin (BTC) is a decentralized digital asset introduced in 2008 through a whitepaper by an anonymous creator or group known as Satoshi Nakamoto and officially launched in January 2009. Bitcoin is designed as a peer‑to‑peer payment system, enabling people to send, receive, and store value without traditional banks or central authorities.
                  </p>
                  <p>
                    All transactions are recorded on a public blockchain, a secure, transparent, and decentralized ledger maintained by thousands of independent computers worldwide. The total supply is capped at 21 million BTC, which cannot be increased, making Bitcoin scarce. Each Bitcoin can be divided into 100 million satoshis (0.00000001 BTC), allowing both microtransactions and large transfers.
                  </p>
                  <p>
                    Bitcoin trades globally against the U.S. dollar in the BTC/USD market. The Bitcoin price today changes in real time depending on global demand and supply across cryptocurrency exchanges.
                  </p>
                </div>
              </details>
              {[
                { q: 'What are the potential use cases for Bitcoin?', a: 'Bitcoin can be used in a variety of ways depending on the needs of the user. It is frequently compared to commodities like gold because of its fixed supply of 21 million BTC, although it functions as a digital asset rather than a physical one.' },
                { q: 'How can I buy Bitcoin?', a: 'Bitcoin can be purchased by creating an account on Coinbase or an increasing number of other reputable financial technology companies. To buy BTC, you typically need to create an account, complete identity verification, and deposit funds in your local currency.' },
                { q: 'Who are the founders of Bitcoin?', a: 'Bitcoin was introduced in 2008 by an anonymous person or group under the pseudonym Satoshi Nakamoto. In their whitepaper, Nakamoto proposed a peer-to-peer electronic cash system.' },
                { q: 'How much will I get if I put $1 in Bitcoin?', a: 'The amount of Bitcoin you can purchase for $1 depends entirely on the live BTC/USD exchange rate at the time of the transaction. For instance, if the Bitcoin price today is $40,000 USD, $1 would be equivalent to 0.000025 BTC.' },
                { q: 'Who owns the most Bitcoin?', a: 'The largest known Bitcoin holdings belong to Satoshi Nakamoto, the anonymous creator of Bitcoin, who is estimated to have mined roughly 1 million BTC.' }
              ].map(item => (
                <details key={item.q} className="group border-b border-gray-200">
                  <summary className="flex justify-between items-center font-bold text-[15px] cursor-pointer list-none py-5 hover:text-blue-600 transition-colors">
                    <span>{item.q}</span>
                    <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="text-[14px] text-gray-600 leading-relaxed pb-6 font-medium">
                    {item.a}
                  </div>
                </details>
              ))}

              {showMoreFaqs && [
                { q: 'How long does it take to mine 1 Bitcoin?', a: 'The time required to mine 1 BTC depends on the mining hardware, network difficulty, and electricity costs involved. Bitcoin mining is structured so that a new block is added to the blockchain approximately every 10 minutes.' },
                { q: 'What are Bitcoin ETFs?', a: 'A Bitcoin ETF (Exchange-Traded Fund) is a regulated investment product that allows investors to gain exposure to Bitcoin’s price movements without directly buying or storing BTC.' },
                { q: 'Who are the largest corporate holders of Bitcoin?', a: 'As of 2025, several major corporations have acquired Bitcoin as part of their corporate treasury strategies. MicroStrategy is the largest known corporate holder.' },
                { q: 'What is the current price of Bitcoin?', a: 'We update our Bitcoin to GHS currency in real-time. Get the live price of Bitcoin on Coinbase.' },
                { q: 'What is the all time high of Bitcoin?', a: 'The all-time high of Bitcoin is GHS 1,359,826.12. This all-time high is highest price paid for Bitcoin since it was launched.' },
                { q: 'What other assets are similar to Bitcoin?', a: 'Assets that have a similar market cap to Bitcoin include Ethereum, Tether, BNB, and many others.' },
                { q: 'What is the relative popularity of Bitcoin?', a: 'Bitcoin ranks 1 among tradable assets on Coinbase. Popularity is currently based on relative market cap.' },
                { q: 'Can I buy Bitcoin on Coinbase?', a: 'Yes, Bitcoin is currently available on Coinbase’s centralized exchange.' }
              ].map(item => (
                <details key={item.q} className="group border-b border-gray-200">
                  <summary className="flex justify-between items-center font-bold text-[15px] cursor-pointer list-none py-5 hover:text-blue-600 transition-colors">
                    <span>{item.q}</span>
                    <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="text-[14px] text-gray-600 leading-relaxed pb-6 font-medium">
                    {item.a}
                  </div>
                </details>
              ))}
              
              <div className="pt-8">
                 <button 
                  onClick={() => setShowMoreFaqs(!showMoreFaqs)}
                  className="px-5 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-[13px] font-bold hover:bg-gray-100 transition-colors"
                 >
                  {showMoreFaqs ? 'See less' : 'See all'}
                 </button>
              </div>
            </div>

            {/* Right Col FAQs */}
            <div className="space-y-0 md:border-l border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10 md:mt-0">
              <details className="group border-b border-gray-200" open>
                <summary className="flex justify-between items-center font-bold text-[15px] cursor-pointer list-none py-4 transition-colors hover:text-blue-600">
                  <span>How does Bitcoin work?</span>
                  <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="text-[14px] text-gray-600 leading-relaxed pb-6 space-y-4 font-medium">
                  <p>
                    Bitcoin operates through a decentralized peer‑to‑peer network in which participants can transfer BTC directly to each other without relying on intermediaries. The history of all transactions is stored on the Bitcoin blockchain, a public ledger secured and updated by a distributed network of computers called nodes.
                  </p>
                  <p>
                    The process of adding new transactions to the blockchain is called mining. Miners use specialized hardware to solve mathematical problems that confirm transaction validity. When a block of transactions is successfully verified, the miner receives a block reward in newly issued BTC along with transaction fees.
                  </p>
                  <p>
                    The BTC/USD price changes continuously in response to market activity. Individuals can buy, sell, and store Bitcoin using wallets that are secured by cryptographic keys, giving them control over their holdings.
                  </p>
                </div>
              </details>
              {[
                { q: 'What is the history of Bitcoin?', a: 'Bitcoin was first launched in January 2009 when its creator, Satoshi Nakamoto, mined the genesis block (Block 0). The first documented exchange of Bitcoin for goods occurred on May 22, 2010.' },
                { q: 'What is Bitcoin mining?', a: 'Bitcoin mining is the process by which new Bitcoin enters circulation and transactions are added to the blockchain. Miners use specialized hardware.' },
                { q: 'Why is the Bitcoin price so volatile?', a: 'The Bitcoin price in USD is known for experiencing notable short‑term fluctuations. Factors include market liquidity, speculative trading, news events, and regulatory updates.' },
                { q: 'What was the price of 1 Bitcoin in 2009?', a: 'In 2009, Bitcoin essentially had no established market price.' },
                { q: 'How much Bitcoin is in circulation?', a: 'In 2025, there are approximately 20 million BTC in circulation out of the total maximum supply of 21 million BTC.' }
              ].map(item => (
                <details key={item.q} className="group border-b border-gray-200">
                  <summary className="flex justify-between items-center font-bold text-[15px] cursor-pointer list-none py-5 hover:text-blue-600 transition-colors">
                    <span>{item.q}</span>
                    <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="text-[14px] text-gray-600 leading-relaxed pb-6 font-medium">
                    {item.a}
                  </div>
                </details>
              ))}

              {showMoreFaqs && [
                { q: 'What year was Bitcoin worth $1?', a: 'Bitcoin first reached parity with the U.S. dollar in February 2011.' },
                { q: 'Is it better to buy Bitcoin or Bitcoin ETF?', a: 'The decision between buying Bitcoin directly or investing in a Bitcoin ETF depends on your personal goals, level of experience, and tolerance for risk.' },
                { q: 'What\'s the maximum amount of Bitcoin?', a: 'The maximum supply of Bitcoin is 21 million BTC, a hard-coded limit in the Bitcoin protocol that cannot be changed without unanimous network consensus.' },
                { q: 'What is the market cap of Bitcoin?', a: 'The current market cap of Bitcoin is GHS 14.463T. A high market cap implies that the asset is highly valued by the market.' },
                { q: 'What is the 24 hour trading volume of Bitcoin?', a: 'Over the last 24 hours, the trading volume of Bitcoin is GHS 306.904B.' },
                { q: 'How many Bitcoin are there?', a: 'The current circulating supply of Bitcoin is 20 million.' },
                { q: 'What is the current trading activity of Bitcoin?', a: 'Currently, 99% of Coinbase users are buying Bitcoin.' }
              ].map(item => (
                <details key={item.q} className="group border-b border-gray-200">
                  <summary className="flex justify-between items-center font-bold text-[15px] cursor-pointer list-none py-5 hover:text-blue-600 transition-colors">
                    <span>{item.q}</span>
                    <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="text-[14px] text-gray-600 leading-relaxed pb-6 font-medium">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>

          </div>
        </div>
        
        {/* ROW 5: News */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
            <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h2 className="text-[20px] font-bold mb-8 lg:mb-0">Bitcoin news</h2>
            </div>
            
            <div className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[17px] font-bold mb-6">Trending articles</h3>
              <div className="space-y-8">
                {[
                  { source: 'CoinDesk', date: 'Mar 8, 2026 05:00PM', title: 'Bitcoin is still a great way to diversify portfolio even if it trades like a tech stock, analyst says', desc: 'The central debate has shifted from whether bitcoin can survive to if it can function as a sovereign reserve asset, as critics assess it by institutional standards.' },
                  { source: 'CoinDesk', date: 'Mar 8, 2026 02:41PM', title: 'Oil leaving Middle East trades over $100 a barrel. Here\'s how it could affect bitcoin', desc: 'Murban crude, a key benchmark for barrels that can bypass the Strait of Hormuz, now trades at $103 per barrel.' },
                  { source: 'DL News', date: 'Mar 8, 2026 10:11AM', title: 'Bitcoin recovers from $66,000 shock as experts predict volatility — and silver linings', desc: 'Bitcoin prices are climbing back towards $70,000 after a gradual March 7 slide resulted in a dramatic but short-lived drop to $66,000.' },
                  { source: 'CoinDesk', date: 'Mar 7, 2026 07:15AM', title: 'Bitcoin slips below $68,000 as dollar posts steepest weekly gain in a year', desc: 'Most majors gave back Friday\'s gains, with solana down 4%, ether falling 4.4%, and 43% of bitcoin\'s supply now sitting at a loss according to Glassnode data.' }
                ].map(article => (
                  <div key={article.title} className="group cursor-pointer">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[14px] font-bold text-gray-900">{article.source}</span>
                      <span className="group-hover:text-blue-600 transition-colors flex items-center gap-2 text-[13px] text-gray-500">{article.date} <ChevronRight className="w-4 h-4" /></span>
                    </div>
                    <p className="text-[14px] text-gray-500 leading-relaxed font-medium">
                      <span className="text-gray-900 font-medium">{article.title} — </span>
                      {article.desc}
                    </p>
                  </div>
                ))}

                {showMoreArticles && [
                  { source: 'Messari', date: 'Mar 6, 2026 09:30PM', title: 'Crypto Venture Weekly: March 2-6, 2026', desc: '20 projects raised $202 million this week, led by ARQ ($60M) and Crossover Markets ($31M), while Strategy, Bitmine, and ProCap Financial announced $333 million in digital asset treasury purchases.' },
                  { source: 'CoinDesk', date: 'Mar 6, 2026 09:17PM', title: 'Why bitcoin couldn\'t hold $70,000 despite its best week of Wall Street news in months', desc: 'Institutional interest continues to grow, but a stronger dollar and shifting interest rate expectations are keeping a lid on the latest rally.' },
                  { source: 'DL News', date: 'Mar 6, 2026 08:57PM', title: '‘Serious investor base’ helps Solana ETFs defy Bitcoin amid slouching price', desc: 'The future bodes well for Solana, said ETF expert Eric Balchunas.' },
                  { source: 'DL News', date: 'Mar 6, 2026 05:41PM', title: 'When will Bitcoin’s price rally? It’s complicated', desc: 'Will the Middle Eastern conflict shake Bitcoin and the rest of the cryptocurrency market out of their funk and catapult them back to prices seen in October?' },
                  { source: 'DL News', date: 'Mar 6, 2026 06:09PM', title: 'How Paraguay is using outlaw mining rigs to stack Bitcoin', desc: 'Paraguay\'s government has said it will mine Bitcoin with confiscated machines.' },
                  { source: 'CoinDesk', date: 'Mar 6, 2026 04:24PM', title: 'Bitcoin buyers are cashing out fast after short-lived jump to $74,000', desc: 'The sharp move higher triggered heavy profit-taking from short-term holders, data shows.' },
                  { source: 'The Defiant', date: 'Mar 6, 2026 04:02PM', title: 'Bitcoin Fintech Strike Secures BitLicense to Operate in New York', desc: 'Strike\'s parent firm has received a BitLicense from the New York Department of Financial Services (NYDFS).' },
                  { source: 'CoinDesk', date: 'Mar 6, 2026 02:33PM', title: 'U.S. unexpectedly lost 92,000 jobs in February, unemployment rate rose to 4.4%', desc: 'Bitcoin remained under pressure even as the data likely puts back in play the chances of Fed rate cuts.' },
                  { source: 'The Block', date: 'Mar 6, 2026 02:23PM', title: 'Jack Mallers’ Strike scores BitLicense to offer New Yorkers bitcoin services', desc: 'The approval places Strike among a small group of firms authorized to operate in the state.' },
                  { source: 'Decrypt', date: 'Mar 6, 2026 01:52PM', title: 'Bitcoin ETFs Shed $228M, But Longer-Term Flows Stabilize', desc: 'Bitcoin ETFs saw their worst outflows in three weeks, with experts highlighting early re-accumulation.' },
                  { source: 'CoinDesk', date: 'Mar 6, 2026 01:20PM', title: 'Bitcoin hit by short-termism as rally fades ahead of U.S. jobs data', desc: 'Your day-ahead look for March 6, 2026' },
                  { source: 'CoinDesk', date: 'Mar 6, 2026 12:29PM', title: 'Bitcoin extends decline from $74,000, derivatives data point to cautious positioning', desc: 'BTC traded just above $70,000 as Middle East tensions drove oil higher and traders reassessed inflation.' },
                  { source: 'The Block', date: 'Mar 6, 2026 07:01AM', title: 'Bitcoin not an ‘allowable asset’: Vancouver city staff asks council to drop BTC reserve motion', desc: 'Vancouver city staff concluded that bitcoin is not an allowable asset for municipal investment under local law.' },
                  { source: 'Decrypt', date: 'Mar 6, 2026 04:40AM', title: 'Vancouver Moves to Close Bitcoin Reserve Proposal After Legal Review', desc: 'Over a year after Vancouver explored becoming a “Bitcoin-friendly city,” staff say municipal law bars holding Bitcoin in city reserves.' },
                  { source: 'The Block', date: 'Mar 5, 2026 10:04PM', title: 'Bitcoin rebound appears a ‘relief rally,’ not the start of a new bullish cycle, says CryptoQuant', desc: '"Bitcoin is still inside a bear market, despite the recent price rally," Julio Moreno, head of research at CryptoQuant, said.' },
                  { source: 'Decrypt', date: 'Mar 5, 2026 10:12PM', title: 'Dogecoin Down Bad as Bitcoin Gives Up Latest Gains', desc: 'After a strong bounce on Wednesday, Dogecoin is leading the top 100 tokens in losses on Thursday as Bitcoin falls.' }
                ].map(article => (
                  <div key={article.title} className="group cursor-pointer">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[14px] font-bold text-gray-900">{article.source}</span>
                      <span className="group-hover:text-blue-600 transition-colors flex items-center gap-2 text-[13px] text-gray-500">{article.date} <ChevronRight className="w-4 h-4" /></span>
                    </div>
                    <p className="text-[14px] text-gray-500 leading-relaxed font-medium">
                      <span className="text-gray-900 font-medium">{article.title} — </span>
                      {article.desc}
                    </p>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setShowMoreArticles(!showMoreArticles)}
                className="px-5 py-2 bg-gray-100/50 border border-gray-200 rounded-full text-[13px] font-bold mt-10 hover:bg-gray-200 transition-colors"
               >
                 {showMoreArticles ? 'See less' : 'See all'}
               </button>
            </div>
        </div>

        {/* ROW 6: Social & Highlights */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
            <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[20px] font-bold mb-8">Social stats</h3>
              <div className="space-y-4">
                 {[
                   { label: 'Popularity in posts', val: '#1' },
                   { label: 'Contributors', val: '83,381' },
                   { label: 'Posts', val: '440,435' },
                   { label: '% About Bitcoin', val: '35.159%' },
                   { label: 'Articles', val: '1382' },
                   { label: 'X (Twitter)', val: '50.92% bullish' },
                   { label: 'Sentiment', val: '4.1 ★' }
                 ].map(stat => (
                  <div key={stat.label} className="flex justify-between items-center text-[12px] font-bold text-gray-500 uppercase tracking-widest border-b border-dashed border-gray-200 pb-2.5">
                    <span className="border-b border-dotted border-gray-400 cursor-help">{stat.label}</span>
                    <span className="text-gray-900">{stat.val}</span>
                  </div>
                 ))}
              </div>
            </div>

            <div className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[20px] font-bold mb-8">Highlights</h3>
              <div className="space-y-6 text-[15px] font-medium text-gray-900 leading-relaxed max-w-4xl">
                <p>
                  83,381 unique individuals are talking about Bitcoin and it is ranked #1 in most mentions and activity from collected posts. In the last 24 hours, across all social media platforms, Bitcoin has an average sentiment score of 4.1 out of 5. Finally, Bitcoin is becoming less newsworthy, with 1382 news articles published about Bitcoin.
                </p>
                <p>
                  On Twitter, people are mostly bullish about Bitcoin. There were 56.34% of tweets with bullish sentiment compared to 10.64% of tweets with a bearish sentiment about Bitcoin. 43.66% of tweets were neutral about Bitcoin. These sentiments are based on 283316 tweets.
                </p>
                <p>
                  On Reddit, Bitcoin was mentioned in 98754 Reddit posts and there were 18444339 comments about Bitcoin. On average, there were less upvotes compared to downvotes on Reddit posts and more upvotes compared to downvotes on Reddit comments.
                </p>
                <div className="pt-4 text-[12px] text-gray-400 font-medium">
                  Powered by <span className="text-gray-500">LunarCrush</span>
                </div>
              </div>
            </div>
        </div>

        {/* ROW 7: Analysis */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[22px] font-bold mb-8 lg:mb-0">Analysts</h2>
          </div>
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2">
            <div className="px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[#098551] font-bold text-[17px] mb-4">Bulls say</h3>
              <p className="text-[15px] text-gray-900 leading-relaxed font-medium mb-4">
                Bitcoin, as the original blockchain and cryptocurrency, has achieved an unparalleled level of recognition and trust.
              </p>
              <button className="text-black font-bold text-[14px] hover:underline">Read more</button>
            </div>
            <div className="md:border-l border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <h3 className="text-[#CF202E] font-bold text-[17px] mb-4">Bears say</h3>
              <p className="text-[15px] text-gray-900 leading-relaxed font-medium mb-4">
                While Bitcoin pioneered blockchain technology, it now faces challenges from newer digital currencies prioritizing faster and cheaper transactions.
              </p>
              <button className="text-black font-bold text-[14px] hover:underline">Read more</button>
            </div>
          </div>
        </div>

        {/* ROW 8: Guides */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[22px] font-bold mb-8 lg:mb-0">Guides</h2>
          </div>
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2">
            <div className="flex items-center gap-6 group cursor-pointer px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <div className="flex-1">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1 block">Coinbase</span>
                <h3 className="text-[17px] font-bold mb-3 group-hover:text-blue-600 transition-colors">How to Buy Bitcoin</h3>
                <p className="text-[14px] text-gray-600 leading-relaxed font-medium mb-4 line-clamp-3">Good news! You can buy Bitcoin on Coinbase's centralized exchange. We've included detailed instructions to make it easier for y...</p>
                <button className="text-black font-bold text-[14px] hover:underline">Read more</button>
              </div>
              <div className="w-24 h-24 rounded-full flex items-center justify-center shrink-0 shadow-lg overflow-hidden">
                <img src={bIcon} alt="BTC" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex items-center gap-6 group cursor-pointer md:border-l border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
              <div className="flex-1">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1 block">Coinbase</span>
                <h3 className="text-[17px] font-bold mb-3 group-hover:text-blue-600 transition-colors">How to Stake Bitcoin</h3>
                <p className="text-[14px] text-gray-600 leading-relaxed font-medium mb-4 line-clamp-3">You can earn rewards for Bitcoin through DeFi yield. DeFi yield lets eligible customers earn yield by lending their crypto to third-party...</p>
                <button className="text-black font-bold text-[14px] hover:underline">Read more</button>
              </div>
              <div className="w-24 h-24 rounded-full flex items-center justify-center shrink-0 shadow-lg overflow-hidden">
                <img src={bIcon} alt="BTC" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        {/* ROW 9: Bitcoin calculator */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[22px] font-bold mb-8 lg:mb-0">Bitcoin calculator</h2>
          </div>
          <div className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mb-10">
              {[
                { label: '1 Bitcoin (BTC) to United States Dollar (USD)', val: '$66,875.62' },
                { label: '1 Bitcoin (BTC) to Canadian Dollar (CAD)', val: 'CA$91,119.80' },
                { label: '1 Bitcoin (BTC) to British Pound (GBP)', val: '£50,087.48' },
                { label: '1 Bitcoin (BTC) to Japanese Yen (JPY)', val: '¥35,600,000.00' },
                { label: '1 Bitcoin (BTC) to Indian Rupee (INR)', val: '₹6,146,169.61' },
                { label: '1 Bitcoin (BTC) to Real (BRL)', val: 'R$350,920.50' },
                { label: '1 Bitcoin (BTC) to Euro (EUR)', val: '€57,917.54' },
                { label: '1 Bitcoin (BTC) to Nigerian Naira (NGN)', val: 'NGN 92,803,991.30' },
                { label: '1 Bitcoin (BTC) to South Korean Won (KRW)', val: '₩99,154,786.39' },
                { label: '1 Bitcoin (BTC) to Singapore Dollar (SGD)', val: 'S$85,608.73' }
              ].map((calc, i) => (
                <div key={i} className="flex justify-between items-center py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors px-2 rounded-lg group cursor-pointer">
                  <span className="text-[14px] font-medium text-gray-500 group-hover:text-gray-900">{calc.label}</span>
                  <span className="text-[14px] font-bold text-gray-900">{calc.val}</span>
                </div>
              ))}
            </div>
            <button className="px-5 py-2.5 bg-gray-100/80 border border-gray-200 rounded-lg text-[14px] font-bold hover:bg-gray-200 transition-colors">
              Try calculator
            </button>
          </div>
        </div>



        {/* ROW 10: Coinbase Bytes */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[20px] font-bold mb-8 lg:mb-0">Coinbase Bytes</h2>
          </div>
          <div className="flex-1 min-w-0 flex flex-col px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            {(() => {
              const bytesData = [
                {
                  image: marketBytesAvif,
                  avatar: coinbaseLogo,
                  date: 'Jul 16, 2025',
                  title: 'Market Bytes: Bitcoin hit a new all-time high above $123,000',
                  content: (
                    <>
                      <p className="text-[14px] text-gray-800 leading-relaxed font-medium mb-6">
                        As it has over and over in 2025, <a href="#" className="text-blue-600 hover:underline">bitcoin</a> just hit a new all-time high, spiking from around $108,000 last week to above $123,000 on Monday. The rally pushed BTC's market capitalization past $2.4 trillion, making bitcoin <a href="#" className="text-blue-600 hover:underline">the fifth-largest asset by market cap</a> (behind only gold, NVIDIA, Microsoft, and Apple).
                      </p>
                      <ul className="space-y-5 mb-8">
                        <li className="flex items-start gap-2.5">
                          <ArrowRight className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                          <p className="text-[14px] text-gray-800 leading-relaxed font-medium">
                            Driving the surge was a <a href="#" className="text-blue-600 hover:underline">combination of factors</a>, including optimism over Congress tackling a suite of crypto rules this week; a wave of institutional investment via crypto exchange-traded funds (ETFs), and analysts' belief that the Federal Reserve will <a href="#" className="text-blue-600 hover:underline">resume cutting interest rates</a> this year.
                          </p>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <ArrowRight className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                          <p className="text-[14px] text-gray-800 leading-relaxed font-medium">
                            By Tuesday, BTC settled to around $117,000 as some traders <a href="#" className="text-blue-600 hover:underline">sold to lock in profits</a> and U.S. inflation figures <a href="#" className="text-blue-600 hover:underline">began to rise</a> (although <a href="#" className="text-blue-600 hover:underline">by less</a> than many market watchers expected). Prices ticked back upward towards $120,000 on Wednesday. Speaking to Bloomberg, one analyst <a href="#" className="text-blue-600 hover:underline">described the dip</a> as a "standard pullback" that often follows a rapid increase in prices.
                          </p>
                        </li>
                      </ul>
                    </>
                  )
                },
                {
                  image: btcWebp,
                  avatar: coinbaseLogo,
                  date: 'Jun 25, 2025',
                  title: 'Market Bytes: Texas plans to purchase $10 million in BTC for new strategic reserve',
                  content: (
                    <>
                      <p className="text-[14px] text-gray-800 leading-relaxed font-medium mb-6">
                        Texas has become the latest state to <a href="#" className="text-blue-600 hover:underline">establish a strategic crypto reserve</a>, following similar laws passed in New Hampshire and Arizona earlier this year. But unlike those states, the Texas law creates a stand-alone fund outside of the state treasury and includes a provision to launch the reserve with a purchase of $10 million in BTC.
                      </p>
                      <ul className="space-y-5 mb-8">
                        <li className="flex items-start gap-2.5">
                          <ArrowRight className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                          <p className="text-[14px] text-gray-800 leading-relaxed font-medium">
                            “[The purchase] represents just 0.0004% of the state's budget but could create an outsized impact by sending the signal to investors and entrepreneurs alike that Texas understands that the future of finance is digital," Lee Bratcher, president of the Texas Blockchain Council, <a href="#" className="text-blue-600 hover:underline">told CoinDesk</a>.
                          </p>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <ArrowRight className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                          <p className="text-[14px] text-gray-800 leading-relaxed font-medium">
                            The law, which was signed by Gov. Greg Abbott last Friday, is designed to be a "hedge against inflation and economic volatility.” It specifies that the state will only purchase cryptocurrencies that maintain “an average market capitalization of at least $500 billion for the 24-month period" prior to acquisition. (At this time, only bitcoin qualifies.)
                          </p>
                        </li>
                      </ul>
                    </>
                  )
                }
              ];
              const currByte = bytesData[byteIndex];
              return (
                <>
                  <div className="bg-white rounded-2xl flex flex-col xl:flex-row gap-8">
                    <div className="w-full xl:w-[380px] shrink-0">
                      <img src={currByte.image} alt="Market Bytes" className="w-full h-auto rounded-3xl object-cover border border-gray-100" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <img src={currByte.avatar} alt="Coinbase Bytes" className="w-5 h-5 rounded-full object-cover" />
                        <span className="text-[14px] font-bold text-gray-900 leading-tight">Coinbase Bytes</span>
                        <span className="text-[14px] font-medium text-gray-500 leading-tight">{currByte.date}</span>
                      </div>
                      
                      <h3 className="text-[22px] font-bold mb-4 leading-normal text-gray-900">{currByte.title}</h3>
                      
                      {currByte.content}
                      
                      <div>
                        <button className="px-5 py-2.5 bg-gray-100/80 border border-gray-100 rounded-full text-[13px] font-bold hover:bg-gray-200 transition-colors inline-block text-gray-900">
                          Full story
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Arrows */}
                  <div className="flex gap-2.5 mt-8">
                    <button 
                      onClick={() => setByteIndex(0)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${byteIndex === 0 ? 'bg-gray-100 opacity-50 cursor-not-allowed' : 'bg-gray-100 hover:bg-gray-200 cursor-pointer'}`}
                    >
                      <ChevronLeft className="w-4 h-4 text-gray-500" />
                    </button>
                    <button 
                      onClick={() => setByteIndex(1)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${byteIndex === 1 ? 'bg-gray-100 opacity-50 cursor-not-allowed' : 'bg-gray-100 hover:bg-gray-200 cursor-pointer'}`}
                    >
                      <ChevronRight className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>

        {/* ROW 11: Related assets */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[20px] font-bold mb-8 lg:mb-0">Related assets</h2>
          </div>
          <div className="flex-1 min-w-0 flex flex-col space-y-12 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            {(() => {
              const iconMap = {
                // Popular
                'Aave': aaveIcon,
                'Bittensor': bittensorIcon,
                'Cardano': adaIcon,
                'Flare': flareIcon,
                'Litecoin': ltcIcon,
                'Polygon Ecosystem Token': polygonIcon,
                'Render': renderIcon,
                'Tezos': tezosIcon,
                'Uniswap': uniIconV2,
                'U.S. Oil Reserve (USOR)': usIcon,
                'vechain': vechainIcon,
                'XRP': xrIcon,
                // Buy guides
                'How to buy BEAST SELLER': beastIcon,
                'How to buy Bitcoin USD': bIcon,
                'How to buy Polymarket': polymarketIcon,
                'How to buy Remittix': remittixIcon,
                'How to buy XAUt': xautIcon,
                'How to buy Cardano': adaIcon,
                'How to buy Flare': flareIcon,
                'How to buy Stargate Finance': remittixIcon,
                'How to buy SUI': suiIcon,
                'How to buy U.S. Oil Reserve (USOR)': usIcon,
                'How to buy USDC': usdcIcon,
                // Conversions
                'usd - Tether': tIcon,
                'SHIBA INU - usd': shibIcon,
                'Solana - usd': solIcon,
                'IRR - usd': irrIcon,
                'XRP - eur': xrIcon,
                'USDC - usd': usdcIcon,
                'Toncoin - usd': tonIcon,
                'Ethereum - usd': eIcon,
                // Predictions
                'Arnold Palmer Invitational Winner?': trophyIcon,
                'Schwaerzler vs Napolitano': tennisIcon,
                'T20 World Cup Final: India vs New Zealand': trophyIcon,
                'Men\'s College Basketball Champion': basketballIcon,
                'What will Ryan Gosling say during his SNL opening monologue?': mentionIcon,
                '2028 Democratic nominee for President?': democratIcon,
                'Puerto Rico Open Winner?': trophyIcon,
                'Fed decision in Mar 2026?': fedIcon,
                'Boston at Cleveland': basketballIcon,
                'Pro Basketball Champion?': trophyIcon,
                // Similar Cap
                'Ethereum': eIcon,
                'Tether': tIcon,
                'BNB': bnIcon,
                'XRP': xrIcon,
              };

              const sections = [
                {
                  title: "Popular cryptocurrencies",
                  items: ["Aave", "Bittensor", "Cardano", "Flare", "Litecoin", "Polygon Ecosystem Token", "Render", "Tezos", "Uniswap", "U.S. Oil Reserve (USOR)", "vechain", "XRP"]
                },
                {
                  title: "Learn how to buy popular cryptocurrencies",
                  items: ["How to buy BEAST SELLER", "How to buy Bitcoin USD", "How to buy Polymarket", "How to buy Remittix", "How to buy XAUt", "How to buy Cardano", "How to buy Flare", "How to buy PayPal USD", "How to buy Stargate Finance", "How to buy SUI", "How to buy U.S. Oil Reserve (USOR)", "How to buy USDC"]
                },
                {
                  title: "Most popular conversions",
                  items: ["usd - Tether", "SHIBA INU - usd", "Gram Silver - pkr", "Solana - usd", "IRR - usd", "XRP - eur", "USDC - usd", "Toncoin - usd", "Francs - usd", "Ethereum - usd", "Monero - usd", "RBX - php"]
                },
                {
                  title: "Popular prediction markets",
                  items: ["Arnold Palmer Invitational Winner?", "Schwaerzler vs Napolitano", "T20 World Cup Final: India vs New Zealand", "Men's College Basketball Champion", "What will Ryan Gosling say during his SNL opening monologue?", "2028 Democratic nominee for President?", "Puerto Rico Open Winner?", "Fed decision in Mar 2026?", "Boston at Cleveland", "Pro Basketball Champion?"]
                },
                {
                  title: "Popular price predictions",
                  items: ["aBTC", "sidra coin", "Cardano", "Cronos", "Ethereum Classic", "Hedera", "Litecoin", "Monero", "NEAR Protocol", "NVIDIA", "Origin", "XRP"]
                },
                {
                  title: "Cryptocurrencies with similar market cap",
                  items: ["Ethereum", "Tether", "BNB", "XRP", "USDC", "Solana", "TRON", "Dogecoin", "Cardano", "Bitcoin Cash", "UNUS SED LEO", "Hyperliquid"]
                },
                {
                  title: "Discover more assets",
                  items: ["AmberVibe", "CoinMarketCap 20 Index DTF", "Housecoin", "JellfFishCoin", "mStable USD", "MultiVAC", "Orca", "Perpetual Wallet", "Suppoman", "USA Oil", "Verus", "Western Asset Reserves"]
                }
              ];

              return sections.map((section, idx) => (
                <div key={idx} className={`${idx !== 6 ? 'border-b border-gray-100 pb-12' : ''}`}>
                  <h3 className="text-[14px] font-bold text-gray-900 mb-5">{section.title}</h3>
                  <div className="flex flex-wrap gap-x-2 gap-y-3">
                    {section.items.map((item, i) => {
                      const icon = iconMap[item];
                      const colors = [
                        'bg-blue-100 text-blue-600',
                        'bg-purple-100 text-purple-600',
                        'bg-green-100 text-green-600',
                        'bg-orange-100 text-orange-600',
                        'bg-red-100 text-red-600',
                        'bg-indigo-100 text-indigo-600',
                        'bg-pink-100 text-pink-600',
                        'bg-teal-100 text-teal-600',
                        'bg-yellow-100 text-yellow-600',
                      ];
                      const colorClass = colors[(i + idx) % colors.length];

                      return (
                        <div key={item} className="flex items-center gap-2 px-3 py-1.5 bg-[#EDF0F3] rounded-full hover:bg-[#E2E6EA] cursor-pointer transition-colors border border-transparent">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 overflow-hidden ${!icon ? colorClass : ''}`}>
                            {icon ? (
                              <img src={icon} alt="" className="w-full h-full object-contain" />
                            ) : (
                              item.charAt(0).toUpperCase()
                            )}
                          </div>
                          <span className="text-[14px] font-bold text-gray-900 leading-none">{item}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>

        {/* ROW 12: Legal */}
        <div className="flex flex-col lg:flex-row border-b border-gray-200">
          <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:border-r border-gray-200 px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <h2 className="text-[20px] font-bold mb-8 lg:mb-0">Legal</h2>
          </div>
          <div className="flex-1 min-w-0 flex flex-col space-y-4 text-[13px] text-gray-500 leading-relaxed font-medium px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <p>
              Information is provided for informational purposes only and is not investment advice. This is not a recommendation to buy or sell a particular digital asset or to employ a particular investment strategy. Coinbase makes no representation on the accuracy, suitability, or validity of any information provided or for a particular asset.
            </p>
            <p>
              Certain content has been prepared by third parties not affiliated with Coinbase Inc. or any of its affiliates and Coinbase is not responsible for such content. Coinbase is not liable for any errors or delays in content, or for any actions taken in reliance on any content. Information is provided for informational purposes only and is not investment advice. This is not a recommendation to buy or sell a particular digital asset or to employ a particular investment strategy. Coinbase makes no representation on the accuracy, suitability, or validity of any information provided or for a particular asset. Prices shown are for illustrative purposes only. Actual cryptocurrency prices and associated stats may vary. Data presented may reflect assets traded on Coinbase's exchange and select other cryptocurrency exchanges.
            </p>
          </div>
        </div>

        {/* SECTION PADDING REMOVED */}
      </div>
    </div>
  );
}