import btc from '../assets/b.png';
import eth from '../assets/e.png';
import usdt from '../assets/t.png';
import bnb from '../assets/bn.png';
import xrp from '../assets/xr.png';
import usdc from '../assets/us.png';
import hype from '../assets/svg/6a8c816c50549afbdb1a73933132c71d7aa26ba900d285e624d5a24ce9b068c4.png';
import jupiter from '../assets/5d6ff9739df73322f2ce9938a299a319e555c6c21653209e23decbee853a2808.png';
import lighter from '../assets/svg/e0948a308872e982d7978d44c4f3e7b11436b02436b095072272050e92acfa14.png';
import parcl from '../assets/svg/88c32c0bbde5675faad60979e1c7040479ab2f5b9f4c02abe4672dbb836329a4.png';
import farm from '../assets/svg/9032d7dac7a5aa21179031e21c1cd7f1e1dcd1b6fa3ae4521345e9fbf8c071db.png';
import perp from '../assets/svg/97ddecb727794000ea38893d10c33efc60798e6b7a01424a9c0ac4cdb8ec8b5b.png';
import fai from '../assets/svg/ef405dd9819f0f4f47cefc8b67bd9eee5e41f68f9d32df27712568cbe5aa99ce.png';
import lmts from '../assets/svg/aadaa507ca7d852248ced8fbe3d29a846a1ef2ddd4ddf00d382bb7ff15912f27.png';

export const cryptoData = {
  tradable: [
    { name: 'Bitcoin', price: '722,332.52', change: '+1.53', changeColor: 'text-green-500', logo: btc },
    { name: 'Ethereum', price: '20,851.34', change: '+2.80', changeColor: 'text-green-500', logo: eth },
    { name: 'Tether', price: '10.77', change: '+0.00', changeColor: 'text-green-500', logo: usdt },
    { name: 'BNB', price: '6,655.43', change: '+1.67', changeColor: 'text-green-500', logo: bnb },
    { name: 'XRP', price: '14.51', change: '+1.59', changeColor: 'text-green-500', logo: xrp },
    { name: 'USDC', price: '10.77', change: '0.00', changeColor: 'text-gray-500', logo: usdc }
  ],
  topGainers: [
    { name: 'Parcl', price: '0.21', change: '+36.49', changeColor: 'text-green-500', logo: parcl },
    { name: 'FAI', price: '0.0146', change: '+29.51', changeColor: 'text-green-500', logo: fai },
    { name: 'FARM', price: '152.24', change: '+17.84', changeColor: 'text-green-500', logo: farm },
    { name: 'LMTS', price: '1.85', change: '+16.90', changeColor: 'text-green-500', logo: lmts },
    { name: 'PERP', price: '0.56', change: '+15.08', changeColor: 'text-green-500', logo: perp },
    { name: 'Plume', price: '0.13', change: '+4.82', changeColor: 'text-green-500', logo: '🪶' }
  ],
  newOnCoinbase: [
    { name: 'Hyperliquid', price: '324.90', change: '+2.32', changeColor: 'text-green-500', logo: hype },
    { name: 'Jupiter', price: '1.77', change: '+7.41', changeColor: 'text-green-500', logo: jupiter },
    { name: 'Lighter', price: '11.60', change: '+6.99', changeColor: 'text-green-500', logo: lighter },
    { name: 'Sentient', price: '0.25', change: '+2.39', changeColor: 'text-green-500', logo: '🧠' },
    { name: 'Walrus', price: '0.79', change: '+2.27', changeColor: 'text-green-500', logo: '🦭' },
    { name: 'Raydium', price: '6.24', change: '+0.30', changeColor: 'text-green-500', logo: 'Ⓡ' }
  ]
};

export const assets = [
  { name: 'Crypto', value: '$14,186.12', icon: '₿' },
  { name: 'Stocks', value: '$8,133.98', icon: '📈' },
  { name: 'Derivatives', value: '$148.84', icon: '📊' },
  { name: 'Predictions', value: '$42.69', icon: '🎯' },
  { name: 'Cash', value: '$10,124.22', icon: '💵' }
];
