import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Crypto form state
  const [cryptoForm, setCryptoForm] = useState({
    name: '',
    symbol: '',
    price: '',
    image: '',
    change24h: ''
  });
  const [cryptoLoading, setCryptoLoading] = useState(false);
  const [cryptoSuccess, setCryptoSuccess] = useState('');
  const [cryptoError, setCryptoError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      console.log('No token found in localStorage, redirecting...');
      navigate('/signin');
      return;
    }

    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/user/profile');
        setUser(data);
      } catch (err) {
        console.error('Profile fetch failed:', err);
        // If API fails, clear local storage and redirect
        localStorage.removeItem('token');
        navigate('/signin');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await api.post('/logout');
      localStorage.removeItem('token');
      navigate('/signin');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const handleCryptoChange = (e) => {
    setCryptoForm({
      ...cryptoForm,
      [e.target.name]: e.target.value
    });
  };

  const handleAddCrypto = async (e) => {
    e.preventDefault();
    setCryptoLoading(true);
    setCryptoSuccess('');
    setCryptoError('');

    try {
      const payload = {
        name: cryptoForm.name,
        symbol: cryptoForm.symbol,
        price: Number(cryptoForm.price),
        image: cryptoForm.image,
        change24h: Number(cryptoForm.change24h)
      };

      const { data } = await api.post('/crypto', payload);
      setCryptoSuccess(data.message || 'Cryptocurrency added successfully!');
      setCryptoForm({
        name: '',
        symbol: '',
        price: '',
        image: '',
        change24h: ''
      });
    } catch (err) {
      setCryptoError(err.response?.data?.message || 'Failed to add cryptocurrency.');
    } finally {
      setCryptoLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coinbase-blue"></div>
      </div>
    );
  }

  // If not loading and no user, don't show anything (redirect should have happened)
  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 pt-24 font-sans text-coinbase-dark">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Profile Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">User Dashboard</h1>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              Sign Out
            </button>
          </div>
          
          {user && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-16 h-16 bg-coinbase-blue text-white rounded-full flex items-center justify-center text-xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-bold">{user.name}</h2>
                  <p className="text-coinbase-gray">{user.email}</p>
                  {user.createdAt && (
                    <p className="text-sm text-gray-500 mt-1">
                      Member since: {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Add Crypto Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-xl font-bold mb-6">Add New Cryptocurrency</h2>
          
          {cryptoSuccess && (
            <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200">
              {cryptoSuccess}
            </div>
          )}
          
          {cryptoError && (
            <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">
              {cryptoError}
            </div>
          )}

          <form onSubmit={handleAddCrypto} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={cryptoForm.name} 
                  onChange={handleCryptoChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coinbase-blue focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Bitcoin"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Symbol</label>
                <input 
                  type="text" 
                  name="symbol" 
                  value={cryptoForm.symbol} 
                  onChange={handleCryptoChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coinbase-blue focus:border-transparent outline-none transition-all"
                  placeholder="e.g. BTC"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (USD)</label>
                <input 
                  type="number" 
                  name="price" 
                  step="any"
                  value={cryptoForm.price} 
                  onChange={handleCryptoChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coinbase-blue focus:border-transparent outline-none transition-all"
                  placeholder="e.g. 50000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">24h Change (%)</label>
                <input 
                  type="number" 
                  name="change24h" 
                  step="any"
                  value={cryptoForm.change24h} 
                  onChange={handleCryptoChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coinbase-blue focus:border-transparent outline-none transition-all"
                  placeholder="e.g. 2.5"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input 
                  type="url" 
                  name="image" 
                  value={cryptoForm.image} 
                  onChange={handleCryptoChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coinbase-blue focus:border-transparent outline-none transition-all"
                  placeholder="e.g. https://example.com/icon.png"
                />
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={cryptoLoading}
              className="w-full bg-coinbase-blue text-white font-bold py-3 px-4 rounded-full hover:bg-blue-700 transition-colors disabled:opacity-70 mt-4"
            >
              {cryptoLoading ? 'Adding...' : 'Add Cryptocurrency'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
