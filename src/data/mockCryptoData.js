import btcIcon from '../assets/b.png';
import ethIcon from '../assets/e.png';
import usdtIcon from '../assets/t.png';
import bnbIcon from '../assets/bn.png';
import xrIcon from '../assets/xr.png';
import usdcIcon from '../assets/9d67b728b6c8f457717154b3a35f9ddc702eae7e76c4684ee39302c4d7fd0bb8.png';
import cardanoIcon from '../assets/a55046bc53c5de686bf82a2d9d280b006bd8d2aa1f3bbb4eba28f0c69c7597da.png';
import solIcon from '../assets/4113b082d21cc5fab17fc8f2d19fb996165bcce635e6900f7fc2d57c4ef33ae9.png';
import trxIcon from '../assets/3c5b36c70a05bad40eee4f711aeefbb1809169a17db047bf91f1ef45828349e5.png';
import shibIcon from '../assets/1c5430509f726d6f8bf7d112b663199c2effcff95fec87b4c23b763e57106619.png';
import dogeIcon from '../assets/1597d628dd19b7885433a2ac2d7de6ad196c519aeab4bfe679706aacbf1df78a.png';
import jupiterIcon from '../assets/5d6ff9739df73322f2ce9938a299a319e555c6c21653209e23decbee853a2808.png';
import chartBtc from '../assets/coinbase.com-4.svg';
import chartEth from '../assets/coinbase.com-5.svg';
import chartUsdt from '../assets/coinbase.com-6.svg';
import chartBnb from '../assets/coinbase.com-7.svg';
import chartXr from '../assets/coinbase.com-8.svg';
import chartUsdc from '../assets/coinbase.com-9.svg';
import chartSol from '../assets/coinbase.com-10.svg';
import chartTrx from '../assets/coinbase.com-11.svg';
import chartDoge from '../assets/coinbase.com-12.svg';
import chartCardano from '../assets/coinbase.com-13.svg';

export const mockCryptoData = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 728721.14,
    change: -1.00,
    marketCap: 14.6,
    volume: 250.1,
    chartColor: '#F7931A',
    iconUrl: btcIcon,
    chartUrl: chartBtc
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 21264.25,
    change: -0.42,
    marketCap: 2.6,
    volume: 111.8,
    chartColor: '#627EEA',
    iconUrl: ethIcon,
    chartUrl: chartEth
  },
  {
    id: 'tether',
    name: 'Tether',
    symbol: 'USDT',
    price: 10.77,
    change: 0.01,
    marketCap: 2.0,
    volume: 511.9,
    chartColor: '#26A17B',
    iconUrl: usdtIcon,
    chartUrl: chartUsdt
  },
  {
    id: 'bnb',
    name: 'BNB',
    symbol: 'BNB',
    price: 6706.71,
    change: -1.28,
    marketCap: 913.9,
    volume: 11.0,
    chartColor: '#F3BA2F',
    iconUrl: bnbIcon,
    chartUrl: chartBnb
  },
  {
    id: 'xrp',
    name: 'XRP',
    symbol: 'XRP',
    price: 14.62,
    change: -0.06,
    marketCap: 894.8,
    volume: 13.1,
    chartColor: '#23292F',
    iconUrl: xrIcon,
    chartUrl: chartXr
  },
  {
    id: 'usdc',
    name: 'USDC',
    symbol: 'USDC',
    earn: 'Earn 3.35% APY',
    price: 10.77,
    change: 0.00,
    marketCap: 832.5,
    volume: 52.3,
    chartColor: '#2775CA',
    iconUrl: usdcIcon,
    chartUrl: chartUsdc
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 898.74,
    change: -1.80,
    marketCap: 512.5,
    volume: 21.0,
    chartColor: '#9945FF',
    iconUrl: solIcon,
    chartUrl: chartSol
  },
  {
    id: 'tron',
    name: 'TRON',
    symbol: 'TRX',
    price: 3.08,
    change: 0.14,
    marketCap: 291.6,
    volume: 3.4,
    chartColor: '#FF0013',
    iconUrl: trxIcon,
    chartUrl: chartTrx
  },
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    price: 0.97,
    change: -0.79,
    marketCap: 148.7,
    volume: 6.0,
    chartColor: '#C2A633',
    iconUrl: dogeIcon,
    chartUrl: chartDoge
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    price: 2.76,
    change: -1.29,
    marketCap: 99.5,
    volume: 3.6,
    chartColor: '#0033AD',
    iconUrl: cardanoIcon,
    chartUrl: chartCardano
  }
];

