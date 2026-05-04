import React, { useState, useMemo, useRef, useEffect } from 'react';
import CryptoTable from '../components/explore/CryptoTable';
import api from '../api';
import getStartedImg from '../assets/navigation-upsell.png';
import searchIcon from '../assets/magnifying-glass.png';
import getStartedGraphic from '../assets/nuxPopularAssets-5.svg';
// Sidebar asset icons from svg folder (visually verified per user request)
import parclIcon from '../assets/svg/88c32c0bbde5675faad60979e1c7040479ab2f5b9f4c02abe4672dbb836329a4.png';
import alcxIcon from '../assets/svg/0c985c71c38dc9739f2b140999854f2c945d8382f0490caea544dbda22822817.png';
import faiIcon from '../assets/svg/ef405dd9819f0f4f47cefc8b67bd9eee5e41f68f9d32df27712568cbe5aa99ce.png';
import farmIcon from '../assets/svg/9032d7dac7a5aa21179031e21c1cd7f1e1dcd1b6fa3ae4521345e9fbf8c071db.png';
import lmtsIcon from '../assets/svg/aadaa507ca7d852248ced8fbe3d29a846a1ef2ddd4ddf00d382bb7ff15912f27.png';
import perpIcon from '../assets/svg/97ddecb727794000ea38893d10c33efc60798e6b7a01424a9c0ac4cdb8ec8b5b.png';
import hypeIcon from '../assets/svg/6a8c816c50549afbdb1a73933132c71d7aa26ba900d285e624d5a24ce9b068c4.png';
import jupiterIcon from '../assets/5d6ff9739df73322f2ce9938a299a319e555c6c21653209e23decbee853a2808.png';
import lighterIcon from '../assets/svg/e0948a308872e982d7978d44c4f3e7b11436b02436b095072272050e92acfa14.png';

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All assets');
  const [activeTimeframe, setActiveTimeframe] = useState('1D');
  const [activeCurrency, setActiveCurrency] = useState('GHS');
  const [activeRows, setActiveRows] = useState('10 rows');
  const [openDropdown, setOpenDropdown] = useState(null);
  const moversRef = useRef(null);
  const newOnRef = useRef(null);
  const scrollBy = (ref, dir) => {
    if (ref.current) ref.current.scrollBy({ left: dir * 150, behavior: 'smooth' });
  };

  const [cryptos, setCryptos] = useState([]);
  const [topGainers, setTopGainers] = useState([]);
  const [newListings, setNewListings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allRes, gainersRes, newRes] = await Promise.all([
          api.get('/crypto'),
          api.get('/crypto/gainers'),
          api.get('/crypto/new')
        ]);
        
        const mapData = (item) => ({
          id: item._id,
          name: item.name,
          symbol: item.symbol,
          price: item.price,
          iconUrl: item.image,
          change: item.change24h,
          marketCap: item.price * 1000000,
          volume: item.price * 100000,
        });

        setCryptos(allRes.data.map(mapData));
        setTopGainers(gainersRes.data);
        setNewListings(newRes.data);
      } catch (err) {
        console.error('Failed to fetch crypto data', err);
      }
    };
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    let data = cryptos;
    if (activeTab === 'Gainers') {
      data = data.filter(a => a.change > 0).sort((a, b) => b.change - a.change);
    } else if (activeTab === 'Losers') {
      data = data.filter(a => a.change < 0).sort((a, b) => a.change - b.change);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter(a => a.name.toLowerCase().includes(q) || a.symbol.toLowerCase().includes(q));
    }
    return data;
  }, [searchQuery, activeTab, cryptos]);

  // High-fidelity chart path data (exact Coinbase SVG paths)
  const statCharts = [
    {
      id: 'stat-chart-0',
      stroke: 'M2,22.29L2.492,24.124C2.983,25.959,3.967,29.627,4.95,33.052C5.933,36.477,6.917,39.659,7.9,36.237C8.883,32.815,9.867,22.791,10.85,20.052C11.833,17.313,12.817,21.86,13.8,24.738C14.783,27.615,15.767,28.822,16.75,27.867C17.733,26.912,18.717,23.795,19.7,23.949C20.683,24.103,21.667,27.527,22.65,27.81C23.633,28.093,24.617,25.235,25.6,25.349C26.583,25.463,27.567,28.551,28.55,26.369C29.533,24.186,30.517,16.734,31.5,15.98C32.483,15.226,33.467,21.17,34.45,24.818C35.433,28.466,36.417,29.819,37.4,29.195C38.383,28.57,39.367,25.969,40.35,25.904C41.333,25.84,42.317,28.314,43.3,27.321C44.283,26.328,45.267,21.869,46.25,21.551C47.233,21.233,48.217,25.056,49.2,28.55C50.183,32.044,51.167,35.208,52.15,34.13C53.133,33.052,54.117,27.731,55.1,28.271C56.083,28.811,57.067,35.213,58.05,33.878C59.033,32.542,60.017,23.47,61,16.868C61.983,10.265,62.967,6.133,63.95,7.558C64.933,8.983,65.917,15.967,66.9,20.599C67.883,25.231,68.867,27.512,69.85,29.736C70.833,31.961,71.817,34.128,72.8,32.486C73.783,30.844,74.767,25.393,75.75,23.482C76.733,21.571,77.717,23.2,78.7,23.463C79.683,23.725,80.667,22.621,81.65,23.337C82.633,24.052,83.617,26.587,84.6,26.101C85.583,25.614,86.567,22.107,87.55,20.192C88.533,18.277,89.517,17.953,90.5,19.005C91.483,20.057,92.467,22.485,93.45,26.165C94.433,29.844,95.417,34.774,96.4,33.692C97.383,32.609,98.367,25.514,99.35,24.917C100.333,24.321,101.317,30.224,102.3,31.326C103.283,32.429,104.267,28.731,105.25,27.006C106.233,25.28,107.217,25.526,108.2,30.385C109.183,35.244,110.167,44.715,111.15,49.864C112.133,55.014,113.117,55.842,114.1,50.857C115.083,45.872,116.067,35.074,117.05,32.346C118.033,29.617,119.017,34.958,120,35.295C120.983,35.632,121.967,30.965,122.95,30.457C123.933,29.948,124.917,33.598,125.9,33.942C126.883,34.287,127.867,31.326,128.85,32.246C129.833,33.165,130.817,37.963,131.8,37.302C132.783,36.64,133.767,30.519,134.75,29.869C135.733,29.219,136.717,34.041,137.7,34.343C138.683,34.645,139.667,30.428,140.65,30.846C141.633,31.264,142.617,36.317,143.6,35.567C144.583,34.816,145.567,28.262,146.55,27.402C147.533,26.542,148.517,31.377,149.5,34.612C150.483,37.847,151.467,39.482,152.45,38.322C153.433,37.162,154.417,33.207,155.4,34.183C156.383,35.16,157.367,41.067,158.35,41.832C159.333,42.596,160.317,38.218,161.3,36.955C162.283,35.691,163.267,37.542,164.25,36.959C165.233,36.376,166.217,33.36,167.2,35.708C168.183,38.055,169.167,45.767,170.15,45.892C171.133,46.017,172.117,38.556,173.1,33.767C174.083,28.978,175.067,26.861,176.05,29.333C177.033,31.806,178.017,38.868,179,44.015C179.983,49.161,180.967,52.393,181.95,48.778C182.933,45.164,183.917,34.703,184.9,31.435C185.883,28.167,186.867,32.092,187.85,33.159C188.833,34.227,189.817,32.437,190.8,33.017C191.783,33.598,192.767,36.549,193.75,36.268C194.733,35.988,195.717,32.475,196.7,32.346C197.683,32.216,198.667,35.47,199.65,40.31C200.633,45.149,201.617,51.575,202.6,48.507C203.583,45.439,204.567,32.877,205.55,28.855C206.533,24.832,207.517,29.349,208.5,30.142C209.483,30.935,210.467,28.005,211.45,27.94C212.433,27.875,213.417,30.676,214.4,30.161C215.383,29.647,216.367,25.818,217.35,21.335C218.333,16.852,219.317,11.715,220.3,13.667C221.283,15.62,222.267,24.66,223.25,27.4C224.233,30.14,225.217,26.58,226.2,26.18C227.183,25.78,228.167,28.542,229.15,31.916C230.133,35.29,231.117,39.277,232.1,39.01C233.083,38.744,234.067,34.224,234.558,31.965L235.05,29.705',
    },
    {
      id: 'stat-chart-1',
      stroke: 'M2,2.799L2.492,2.868C2.983,2.938,3.967,3.077,4.95,3.05C5.933,3.023,6.917,2.83,7.9,2.758C8.883,2.685,9.867,2.733,10.85,2.717C11.833,2.701,12.817,2.62,13.8,2.605C14.783,2.591,15.767,2.641,16.75,2.551C17.733,2.461,18.717,2.231,19.7,2.177C20.683,2.123,21.667,2.245,22.65,2.259C23.633,2.272,24.617,2.176,25.6,2.124C26.583,2.073,27.567,2.067,28.55,2.318C29.533,2.569,30.517,3.077,31.5,3.268C32.483,3.459,33.467,3.333,34.45,3.366C35.433,3.399,36.417,3.592,37.4,3.57C38.383,3.548,39.367,3.311,40.35,3.564C41.333,3.818,42.317,4.562,43.3,4.819C44.283,5.076,45.267,4.845,46.25,4.964C47.233,5.083,48.217,5.553,49.2,5.907C50.183,6.261,51.167,6.5,52.15,6.374C53.133,6.248,54.117,5.757,55.1,5.606C56.083,5.455,57.067,5.644,58.05,5.748C59.033,5.852,60.017,5.872,61,5.975C61.983,6.078,62.967,6.265,63.95,6.333C64.933,6.4,65.917,6.347,66.9,6.909C67.883,7.472,68.867,8.65,69.85,9.608C70.833,10.567,71.817,11.306,72.8,11.679C73.783,12.052,74.767,12.059,75.75,12.462C76.733,12.866,77.717,13.666,78.7,14.002C79.683,14.339,80.667,14.213,81.65,14.303C82.633,14.393,83.617,14.7,84.6,15.245C85.583,15.79,86.567,16.574,87.55,16.852C88.533,17.13,89.517,16.902,90.5,17.171C91.483,17.44,92.467,18.207,93.45,18.55C94.433,18.894,95.417,18.816,96.4,19.047C97.383,19.279,98.367,19.821,99.35,20.676C100.333,21.531,101.317,22.7,102.3,23.24C103.283,23.78,104.267,23.691,105.25,23.638C106.233,23.585,107.217,23.568,108.2,24.27C109.183,24.971,110.167,26.39,111.15,27.386C112.133,28.381,113.117,28.953,114.1,29.141C115.083,29.329,116.067,29.134,117.05,29.49C118.033,29.846,119.017,30.754,120,31.09C120.983,31.425,121.967,31.19,122.95,31.415C123.933,31.639,124.917,32.324,125.9,32.466C126.883,32.608,127.867,32.207,128.85,32.064C129.833,31.921,130.817,32.037,131.8,32.578C132.783,33.12,133.767,34.087,134.75,34.316C135.733,34.546,136.717,34.039,137.7,34.206C138.683,34.372,139.667,35.213,140.65,35.537C141.633,35.861,142.617,35.668,143.6,35.9C144.583,36.132,145.567,36.789,146.55,37.374C147.533,37.959,148.517,38.472,149.5,38.351C150.483,38.23,151.467,37.475,152.45,37.327C153.433,37.179,154.417,37.638,155.4,37.625C156.383,37.613,157.367,37.129,158.35,36.941C159.333,36.752,160.317,36.859,161.3,37.343C162.283,37.826,163.267,38.688,164.25,38.882C165.233,39.076,166.217,38.602,167.2,38.626C168.183,38.65,169.167,39.172,170.15,39.351C171.133,39.531,172.117,39.368,173.1,39.414C174.083,39.46,175.067,39.715,176.05,40.237C177.033,40.759,178.017,41.548,179,41.893C179.983,42.239,180.967,42.14,181.95,42.322C182.933,42.504,183.917,42.967,184.9,42.988C185.883,43.009,186.867,42.587,187.85,42.555C188.833,42.523,189.817,42.88,190.8,43.204C191.783,43.528,192.767,43.819,193.75,43.742C194.733,43.665,195.717,43.219,196.7,43.532C197.683,43.844,198.667,44.915,199.65,45.36C200.633,45.805,201.617,45.624,202.6,45.86C203.583,46.096,204.567,46.749,205.55,47.373C206.533,47.998,207.517,48.593,208.5,49.088C209.483,49.584,210.467,49.981,211.45,50.523C212.433,51.066,213.417,51.755,214.4,52.418C215.383,53.081,216.367,53.717,217.35,54.025C218.333,54.332,219.317,54.31,220.3,54.569C221.283,54.828,222.267,55.368,223.25,55.638C224.233,55.907,225.217,55.905,226.2,56.067C227.183,56.229,228.167,56.554,229.15,56.904C230.133,57.253,231.117,57.627,232.1,57.177C233.083,56.727,234.067,55.454,234.558,54.817L235.05,54.181',
    },
    {
      id: 'stat-chart-2',
      stroke: 'M2,2L2.492,2.012C2.983,2.024,3.967,2.049,4.95,2.13C5.933,2.212,6.917,2.35,7.9,2.666C8.883,2.982,9.867,3.475,10.85,3.957C11.833,4.438,12.817,4.909,13.8,5.242C14.783,5.575,15.767,5.771,16.75,6.058C17.733,6.345,18.717,6.722,19.7,6.869C20.683,7.015,21.667,6.932,22.65,7.034C23.633,7.137,24.617,7.426,25.6,7.808C26.583,8.189,27.567,8.663,28.55,8.843C29.533,9.022,30.517,8.907,31.5,8.85C32.483,8.793,33.467,8.794,34.45,8.902C35.433,9.011,36.417,9.226,37.4,10.042C38.383,10.858,39.367,12.274,40.35,12.944C41.333,13.614,42.317,13.538,43.3,13.741C44.283,13.944,45.267,14.426,46.25,15.062C47.233,15.698,48.217,16.487,49.2,16.918C50.183,17.349,51.167,17.421,52.15,18.09C53.133,18.758,54.117,20.023,55.1,21.359C56.083,22.696,57.067,24.105,58.05,25.632C59.033,27.159,60.017,28.805,61,30.127C61.983,31.449,62.967,32.448,63.95,33.749C64.933,35.049,65.917,36.651,66.9,37.776C67.883,38.901,68.867,39.548,69.85,40.132C70.833,40.715,71.817,41.235,72.8,41.681C73.783,42.128,74.767,42.503,75.75,43.051C76.733,43.6,77.717,44.323,78.7,44.835C79.683,45.347,80.667,45.648,81.65,46.042C82.633,46.435,83.617,46.921,84.6,47.505C85.583,48.089,86.567,48.772,87.55,49.359C88.533,49.946,89.517,50.439,90.5,50.954C91.483,51.469,92.467,52.008,93.45,52.921C94.433,53.835,95.417,55.125,96.4,56.034C97.383,56.943,98.367,57.471,99.35,57.461C100.333,57.45,101.317,56.899,102.3,56.713C103.283,56.526,104.267,56.704,105.25,56.974C106.233,57.245,107.217,57.608,108.2,57.753C109.183,57.898,110.167,57.825,111.15,57.248C112.133,56.67,113.117,55.589,114.1,54.885C115.083,54.182,116.067,53.857,117.05,53.914C118.033,53.97,119.017,54.407,120,54.587C120.983,54.767,121.967,54.69,122.95,54.826C123.933,54.962,124.917,55.312,125.9,55.598C126.883,55.884,127.867,56.107,128.85,56.303C129.833,56.5,130.817,56.672,131.8,56.733C132.783,56.795,133.767,56.747,134.75,56.799C135.733,56.852,136.717,57.006,137.7,57.058C138.683,57.111,139.667,57.063,140.65,56.967C141.633,56.871,142.617,56.727,143.6,56.679C144.583,56.63,145.567,56.677,146.55,56.648C147.533,56.62,148.517,56.516,149.5,56.509C150.483,56.503,151.467,56.594,152.45,56.779C153.433,56.964,154.417,57.242,155.4,57.329C156.383,57.416,157.367,57.312,158.35,57.293C159.333,57.274,160.317,57.34,161.3,57.302C162.283,57.265,163.267,57.125,164.25,57.07C165.233,57.014,166.217,57.045,167.2,57.019C168.183,56.993,169.167,56.912,170.15,56.984C171.133,57.057,172.117,57.284,173.1,57.287C174.083,57.291,175.067,57.071,176.05,56.893C177.033,56.715,178.017,56.579,179,56.17C179.983,55.762,180.967,55.081,181.95,54.621C182.933,54.161,183.917,53.922,184.9,53.855C185.883,53.788,186.867,53.894,187.85,53.837C188.833,53.78,189.817,53.56,190.8,53.59C191.783,53.62,192.767,53.9,193.75,54.003C194.733,54.107,195.717,54.035,196.7,54.038C197.683,54.04,198.667,54.118,199.65,53.882C200.633,53.647,201.617,53.099,202.6,52.883C203.583,52.668,204.567,52.786,205.55,52.691C206.533,52.596,207.517,52.288,208.5,52.05C209.483,51.813,210.467,51.645,211.45,51.608C212.433,51.572,213.417,51.665,214.4,51.71C215.383,51.756,216.367,51.754,217.35,51.813C218.333,51.872,219.317,51.993,220.3,52.255C221.283,52.518,222.267,52.923,223.25,53.152C224.233,53.38,225.217,53.433,226.2,53.383C227.183,53.333,228.167,53.18,229.15,53.165C230.133,53.151,231.117,53.273,232.1,53.308C233.083,53.343,234.067,53.29,234.558,53.263L235.05,53.237',
    },
    {
      id: 'stat-chart-3',
      stroke: 'M2,7.194L2.492,7.55C2.983,7.905,3.967,8.617,4.95,10.129C5.933,11.64,6.917,13.953,7.9,13.554C8.883,13.155,9.867,10.046,10.85,8.85C11.833,7.655,12.817,8.374,13.8,8.531C14.783,8.689,15.767,8.284,16.75,7.638C17.733,6.992,18.717,6.104,19.7,6.423C20.683,6.741,21.667,8.266,22.65,8.719C23.633,9.172,24.617,8.555,25.6,8.752C26.583,8.949,27.567,9.961,28.55,8.971C29.533,7.982,30.517,4.991,31.5,4.01C32.483,3.028,33.467,4.057,34.45,4.506C35.433,4.955,36.417,4.824,37.4,5.251C38.383,5.677,39.367,6.661,40.35,6.98C41.333,7.299,42.317,6.955,43.3,7.354C44.283,7.754,45.267,8.897,46.25,8.992C47.233,9.088,48.217,8.137,49.2,8.357C50.183,8.576,51.167,9.967,52.15,10.537C53.133,11.107,54.117,10.855,55.1,12.572C56.083,14.29,57.067,17.975,58.05,18.916C59.033,19.857,60.017,18.054,61,15.69C61.983,13.327,62.967,10.404,63.95,8.918C64.933,7.431,65.917,7.381,66.9,7.641C67.883,7.901,68.867,8.472,69.85,9.939C70.833,11.405,71.817,13.768,72.8,14.414C73.783,15.061,74.767,13.992,75.75,13.857C76.733,13.722,77.717,14.521,78.7,15.105C79.683,15.69,80.667,16.061,81.65,16.531C82.633,17.001,83.617,17.571,84.6,17.265C85.583,16.96,86.567,15.779,87.55,14.744C88.533,13.708,89.517,12.818,90.5,12.479C91.483,12.14,92.467,12.352,93.45,14.237C94.433,16.121,95.417,19.678,96.4,21.021C97.383,22.364,98.367,21.494,99.35,21.81C100.333,22.126,101.317,23.628,102.3,23.923C103.283,24.219,104.267,23.308,105.25,23.317C106.233,23.327,107.217,24.255,108.2,26.413C109.183,28.571,110.167,31.957,111.15,34.664C112.133,37.37,113.117,39.397,114.1,39.022C115.083,38.647,116.067,35.872,117.05,34.814C118.033,33.756,119.017,34.416,120,33.837C120.983,33.258,121.967,31.44,122.95,30.719C123.933,29.998,124.917,30.374,125.9,29.903C126.883,29.432,127.867,28.113,128.85,28.403C129.833,28.693,130.817,30.593,131.8,30.776C132.783,30.96,133.767,29.428,134.75,29.431C135.733,29.433,136.717,30.97,137.7,32.32C138.683,33.67,139.667,34.835,140.65,35.366C141.633,35.897,142.617,35.796,143.6,35.01C144.583,34.224,145.567,32.754,146.55,31.751C147.533,30.749,148.517,30.216,149.5,30.499C150.483,30.783,151.467,31.884,152.45,31.455C153.433,31.027,154.417,29.069,155.4,27.889C156.383,26.71,157.367,26.309,158.35,27.333C159.333,28.356,160.317,30.804,161.3,32.442C162.283,34.08,163.267,34.908,164.25,34.792C165.233,34.676,166.217,33.615,167.2,34.085C168.183,34.554,169.167,36.554,170.15,36.289C171.133,36.024,172.117,33.495,173.1,32.34C174.083,31.185,175.067,31.404,176.05,32.287C177.033,33.171,178.017,34.719,179,37.32C179.983,39.92,180.967,43.572,181.95,45.689C182.933,47.806,183.917,48.387,184.9,48.098C185.883,47.81,186.867,46.652,187.85,45.903C188.833,45.154,189.817,44.815,190.8,44.995C191.783,45.176,192.767,45.875,193.75,45.732C194.733,45.589,195.717,44.604,196.7,44.812C197.683,45.019,198.667,46.42,199.65,48.817C200.633,51.214,201.617,54.607,202.6,53.547C203.583,52.487,204.567,46.973,205.55,43.994C206.533,41.014,207.517,40.569,208.5,40.196C209.483,39.823,210.467,39.523,211.45,40.077C212.433,40.632,213.417,42.041,214.4,42.92C215.383,43.798,216.367,44.146,217.35,43.795C218.333,43.445,219.317,42.395,220.3,40.438C221.283,38.48,222.267,35.614,223.25,34.424C224.233,33.235,225.217,33.722,226.2,34.336C227.183,34.95,228.167,35.691,229.15,35.663C230.133,35.634,231.117,34.836,232.1,34.779C233.083,34.722,234.067,35.405,234.558,35.746L235.05,36.088',
    },
  ];
  const stats = [
    { title: 'Total market cap', val: 'GHS 24.22T', change: '0.77%', isNegative: true },
    { title: 'Trade volume',     val: 'GHS 1.04T',  change: '46.76%', isNegative: true },
    { title: 'Buy-sell ratio',   val: 'GHS 0.77',   change: '7.24%', isNegative: true },
    { title: 'BTC dominance',    val: '60.16%',     change: '0.04%', isNegative: false },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-coinbase-dark pb-20">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex flex-col lg:flex-row gap-0 pt-8 items-start">
          {/* ── Left Column (70%) ── */}
          <div className="w-full lg:w-[70%] min-w-0">
            {/* Header section moved inside left column */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-coinbase-border mb-8">
              <div>
                <h1 className="text-[32px] md:text-[36px] font-medium tracking-tight leading-none mb-2">
                  Explore crypto
                </h1>
                <div className="text-[14px] text-coinbase-gray flex items-center gap-1">
                  Coinbase 50 Index is down
                  <span className="text-[#CF2030] flex items-center gap-0.5">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="rotate-45">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                    0.87% (24hrs)
                  </span>
                </div>
              </div>
              <div className="relative w-full md:w-[320px]">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <img src={searchIcon} alt="Search" className="h-[18px] w-[18px] opacity-70" />
                </div>
                <input
                  type="text"
                  className="w-full pl-11 pr-4 py-3 bg-[#F3F5F7] hover:bg-[#EAECEF] border border-transparent rounded-[40px] text-[15px] focus:outline-none focus:ring-1 focus:ring-coinbase-blue focus:bg-white transition-all font-medium text-[#5B616E] placeholder-[#5B616E]"
                  placeholder="Search for an asset"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* ── Straight left+right vertical lines containing all sections ── */}
            <div className="w-full border-l border-r border-t border-b border-coinbase-border bg-white mb-10">

            {/* Market stats section */}
            <div className="px-6 pt-6 pb-5 border-b border-coinbase-border">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[18px] font-bold">Market stats</h2>
                <div className="flex items-center gap-1">
                  <button className="text-gray-300 pointer-events-none p-1"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg></button>
                  <button className="text-gray-600 hover:bg-gray-100 rounded-full p-1 transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg></button>
                </div>
              </div>
              <div className="text-[13px] text-coinbase-gray leading-relaxed mb-5">
                The overall crypto market is growing this week. As of today, the total crypto market capitalization is 24.22 trillion, representing a 2.20% increase from last week.{' '}
                <a href="#" className="text-coinbase-blue hover:underline font-medium">Read more</a>
              </div>
              <div className="flex flex-row gap-3 overflow-x-auto pb-1 no-scrollbar">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-[#F3F5F7] rounded-[14px] p-4 relative overflow-hidden h-[110px] flex flex-col justify-between group cursor-pointer hover:bg-[#EAECEF] transition-colors flex-1 min-w-[155px]">
                    <div className="z-10 relative">
                      <h3 className="text-[12px] font-medium text-coinbase-gray">{stat.title}</h3>
                      <div className="flex items-baseline gap-1 mt-1 flex-wrap">
                        <span className="text-[14px] font-bold text-coinbase-dark">{stat.val}</span>
                        <span className={`text-[12px] font-bold ${stat.isNegative ? 'text-[#CF2030]' : 'text-[#098551]'} flex items-center gap-0.5 ml-0.5`}>
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className={stat.isNegative ? 'rotate-45' : '-rotate-45'}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[60px] z-0">
                      {(() => {
                        const c = statCharts[i];
                        const color = stat.isNegative ? '#CF202F' : '#098551';
                        const fillColor = stat.isNegative ? 'rgba(207,32,47,0.15)' : 'rgba(9,133,81,0.15)';
                        const fillD = c.stroke + ' L235.05,60 L2,60Z';
                        return (
                          <svg viewBox="0 0 240 60" width="100%" height="100%" preserveAspectRatio="none">
                            <defs>
                              <pattern height="4" id={c.id} patternUnits="userSpaceOnUse" width="4" x="0" y="0">
                                <g>
                                  <rect fill="transparent" height="4" width="4" />
                                  <circle cx="1" cy="1" fill={color} fillOpacity="0.2" r="1" />
                                </g>
                              </pattern>
                            </defs>
                            <g>
                              <path d={c.stroke} fill="transparent" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                              <path d={fillD} fill={`url(#${c.id})`} />
                            </g>
                          </svg>
                        );
                      })()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Crypto market prices section - inside same outer border */}
            <div>
              <div className="px-6 pt-6 pb-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-2">
                  <h2 className="text-[20px] font-bold">Crypto market prices</h2>
                  <span className="text-[13px] text-coinbase-gray font-medium">18,589 assets</span>
                </div>
                <div className="text-[13px] text-coinbase-gray font-medium leading-relaxed mb-5">
                  The overall crypto market is growing this week. As of today, the total crypto market capitalization is 24.22 trillion, representing a 2.20% increase from last week.{' '}
                  <a href="#" className="text-coinbase-blue hover:underline">Read more</a>
                </div>
                <div className="flex items-center gap-2 mb-6 overflow-visible flex-nowrap">
                  {/* Asset Categories Dropdown */}
                  <div className="relative">
                    <button onClick={() => setOpenDropdown(openDropdown === 'assets' ? null : 'assets')} className="flex items-center shrink-0 gap-2 bg-[#F3F5F7] hover:bg-[#EAECEF] px-4 py-2.5 rounded-full text-[14px] font-medium border border-transparent whitespace-nowrap transition-colors">
                      <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                      {activeTab}
                      <svg className={`w-3.5 h-3.5 opacity-60 transition-transform ${openDropdown === 'assets' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    {openDropdown === 'assets' && (
                      <div className="absolute top-full left-0 mt-1 w-[220px] bg-white border border-gray-100 rounded-[12px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] z-50 py-2">
                        {['All assets', 'Tradeable', 'New', 'Gainers', 'Losers'].map((id) => (
                          <button key={id} onClick={() => { setActiveTab(id); setOpenDropdown(null); }} className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-[#F3F5F7] transition-colors group">
                            <span className="text-[14px] font-medium text-coinbase-dark">{id}</span>
                            {activeTab === id && <svg className="w-4 h-4 text-coinbase-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* Other Dropdowns (Time, Currency, Rows) simplified for clarity */}
                  <button onClick={() => setOpenDropdown(openDropdown === 'time' ? null : 'time')} className="flex items-center shrink-0 gap-2 bg-[#F3F5F7] hover:bg-[#EAECEF] px-4 py-2.5 rounded-full text-[14px] font-medium transition-colors">
                    {activeTimeframe} <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  <button onClick={() => setOpenDropdown(openDropdown === 'currency' ? null : 'currency')} className="flex items-center shrink-0 gap-2 bg-[#F3F5F7] hover:bg-[#EAECEF] px-4 py-2.5 rounded-full text-[14px] font-medium transition-colors">
                    {activeCurrency} <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  <button onClick={() => setOpenDropdown(openDropdown === 'rows' ? null : 'rows')} className="flex items-center shrink-0 gap-2 bg-[#F3F5F7] hover:bg-[#EAECEF] px-4 py-2.5 rounded-full text-[14px] font-medium transition-colors">
                    {activeRows} <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M19 9l-7 7-7-7"/></svg>
                  </button>
                </div>
              </div>

              <div className="w-full overflow-hidden">
                <CryptoTable data={filteredData} />
              </div>

              {/* Pagination */}
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="flex items-center gap-1.5 mb-4">
                  <button className="w-9 h-9 flex items-center justify-center rounded-full bg-coinbase-blue text-white text-[14px] font-bold shadow-sm">1</button>
                  <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#F3F5F7] text-coinbase-dark text-[14px] font-medium transition-all duration-200">2</button>
                  <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#F3F5F7] text-coinbase-dark text-[14px] font-medium transition-all duration-200">3</button>
                  <span className="mx-1 text-coinbase-gray mb-1">...</span>
                  <button className="w-max h-9 px-3 flex items-center justify-center rounded-full hover:bg-[#F3F5F7] text-coinbase-dark text-[14px] font-medium transition-all duration-200">1,860</button>
                  <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#F3F5F7] text-coinbase-dark transition-all duration-200">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                  </button>
                </div>
                <div className="text-[12px] text-coinbase-gray font-medium tracking-wide">1-10 of 18,591 assets</div>
              </div>

              {/* Blue Account CTA */}
              <div className="w-full bg-[#0052FF] py-10 px-8 relative overflow-hidden group">
                <div className="flex flex-col xl:flex-row items-center justify-between gap-8 relative z-10 w-full">
                  <div className="max-w-md text-center xl:text-left">
                    <h2 className="text-[22px] md:text-[24px] font-bold text-white leading-tight mb-8 tracking-tight">
                      Create a Coinbase account to trade crypto. It's quick, easy, and secure.
                    </h2>
                    <div className="flex justify-center xl:justify-start">
                      <button className="bg-[#EBEDF0] hover:bg-white text-coinbase-dark px-8 py-4 rounded-full text-[15px] font-bold flex items-center gap-2 transition-all duration-200 shadow-md transform hover:-translate-y-0.5">
                        Start Trading
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                      </button>
                    </div>
                  </div>
                  <div className="relative w-[220px] shrink-0 hidden xl:block select-none transform hover:scale-105 transition-transform duration-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 240 120" className="w-full h-auto drop-shadow-2xl">
                      <path fill="#CED2DB" d="M240 64H0v56h240z"/><path fill="#0052FF" d="M192 64h-32v8h32z"/><path fill="#3CC28A" d="M136 32h-32v32h32zm-8-8h-16v8h16z"/><path fill="#0052FF" d="M128 96h-16v8h16z"/><path fill="#E13947" d="M80 48H48v16h32zm-8-8H56v8h16z"/><path fill="#0052FF" d="M72 112H56v8h16zm8-48H48v48h32zm56 0h-32v32h32z"/><path fill="#3CC28A" d="M192 8h-32v56h32zm-8-8h-16v8h16z"/><path fill="#0052FF" d="M184 72h-16v8h16z"/><path fill="#0A0B0E" fillRule="evenodd" d="M48 9H16V7h32zm8 8H16v-2h40zm-8 8H16v-2h32zm131.506-1.437-13.125-3.8.556-1.921 15.046 4.356-4.356 15.045-1.921-.556z" clipRule="evenodd"/><path fill="#0A0B0E" fillRule="evenodd" d="m39.544 103.209 140.85-81.32 1 1.732-140.85 81.32z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>{/* end crypto market prices inner */}
            </div>{/* end single outer border wrapper */}

          </div>{/* end l          {/* ── Right Column (30%) ── */}
          <div className="w-full lg:w-[30%] lg:pl-10 flex flex-col mt-10 lg:mt-0">

            {/* Single straight-lined container for all sidebar sections */}
            <div className="w-full border-l border-r border-t border-b border-coinbase-border bg-white">

              {/* Get Started */}
              <div className="bg-[#0052FF] p-6 relative overflow-hidden flex items-center justify-between border-b border-[#1a5fff] h-[135px]">
                <div className="z-10 relative flex flex-col justify-between h-full py-1">
                  <div>
                    <h3 className="text-[14px] font-bold text-white">Get started</h3>
                    <p className="text-[12px] font-medium text-white opacity-90 mt-0.5 whitespace-nowrap">Create your account today</p>
                  </div>
                  <button className="bg-white text-[#0052FF] px-5 py-2.5 rounded-full text-[13px] font-bold hover:bg-gray-100 transition-colors w-max shadow-sm mt-3">
                    Sign up
                  </button>
                </div>
                <div className="relative z-10 w-[95px] h-[95px] shrink-0 mr-[-5px]">
                  <img src={getStartedGraphic} alt="Graphic" className="w-full h-full object-contain drop-shadow-lg" />
                </div>
              </div>

              {/* Top Movers */}
              <div className="pt-5 pb-6 border-b border-coinbase-border">
                <div className="px-5 mb-4">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3 className="text-[14px] font-bold">Top movers</h3>
                    <div className="flex items-center gap-2">
                      <button onClick={() => scrollBy(moversRef, -1)} className="text-gray-400 hover:text-gray-600 p-1 transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg></button>
                      <button onClick={() => scrollBy(moversRef, 1)} className="text-gray-400 hover:text-gray-600 p-1 transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg></button>
                    </div>
                  </div>
                  <p className="text-[12px] text-coinbase-gray font-medium">24hr change</p>
                </div>
                <div ref={moversRef} className="flex items-stretch gap-3 overflow-x-auto px-5 no-scrollbar pb-1">
                  {topGainers.map((mover) => {
                    const isNegative = mover.change24h < 0;
                    return (
                    <div key={mover._id} className="bg-[#F3F5F7] rounded-[14px] p-4 min-w-[130px] flex flex-col h-[145px] transition-transform hover:scale-[1.02] cursor-pointer group shadow-sm border border-transparent hover:border-blue-100">
                      <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-gray-100 group-hover:scale-110 transition-transform overflow-hidden">
                        <img src={mover.image} alt={mover.symbol} className="w-7 h-7 object-contain" />
                      </div>
                      <div className="mt-auto">
                        <div className="text-[11px] font-bold text-coinbase-gray uppercase tracking-wider">{mover.symbol}</div>
                        <div className={`text-[13px] font-bold ${isNegative ? 'text-[#CF2030]' : 'text-[#098551]'} my-0.5 whitespace-nowrap`}>
                          {isNegative ? '↘' : '↗'} {Math.abs(mover.change24h)}%
                        </div>
                        <div className="text-[11px] text-coinbase-gray font-medium">GHS {mover.price}</div>
                      </div>
                    </div>
                  )})}
                </div>
              </div>

              {/* New on Coinbase */}
              <div className="pt-5 pb-6">
                <div className="px-5 mb-5 flex items-center justify-between">
                  <h3 className="text-[14px] font-bold">New on Coinbase</h3>
                  <div className="flex items-center gap-2">
                    <button onClick={() => scrollBy(newOnRef, -1)} className="text-gray-400 hover:text-gray-600 p-1 transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg></button>
                    <button onClick={() => scrollBy(newOnRef, 1)} className="text-gray-400 hover:text-gray-600 p-1 transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg></button>
                  </div>
                </div>
                <div ref={newOnRef} className="flex items-stretch gap-3 overflow-x-auto px-5 no-scrollbar pb-1">
                  {newListings.map((listing) => (
                    <div key={listing._id} className="bg-[#F3F5F7] rounded-[14px] p-4 min-w-[130px] flex flex-col h-[145px] transition-all hover:bg-[#EAECEF] cursor-pointer shadow-sm border border-transparent hover:border-gray-200">
                      <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm border border-gray-100 overflow-hidden">
                        <img src={listing.image} alt={listing.symbol} className="w-7 h-7 object-contain" />
                      </div>
                      <div className="mt-auto">
                        <div className="text-[10px] font-bold text-coinbase-gray uppercase mb-0.5">{listing.symbol}</div>
                        <div className="text-[13px] font-bold text-coinbase-dark leading-tight mb-1">{listing.name}</div>
                        <div className="text-[10px] text-coinbase-gray font-medium">Recently added</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}