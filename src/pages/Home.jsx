import { useState, useRef, useEffect } from 'react';
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import { useCrypto } from '../context/CryptoContext';
import MarketChart from '../components/MarketChart';
import { useLocalStorage } from '../hooks/useLocalStorage';


const Home = () => {
  const { loading, error } = useFetchCrypto();
  const { coins, currency } = useCrypto();
  const [search, setSearch] = useLocalStorage('cryptoSearch', '');
  const searchRef = useRef(null);

  // Focus the "Laser Pointer" on load
  useEffect(() => {
    searchRef.current?.focus();
  }, []);
  // Controlled form filtering
  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="text-cyan-400 text-2xl mt-20 text-center animate-pulse">Scanning Blockchain...</div>;
  if (error) return <div className="text-red-500 text-xl mt-20 text-center">Error: {error}</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <input
        ref={searchRef}
        type="text"
        placeholder="Search for a crypto..."
        className="w-full p-4 mb-8 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-cyan-400 shadow-lg"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCoins.map(coin => (
          <div key={coin.id} className="p-5 bg-gray-800 rounded-xl shadow-lg border border-gray-700">
            <h2 className="text-xl font-bold text-white">{coin.name} <span className="text-gray-400 text-sm">({coin.symbol.toUpperCase()})</span></h2>
            <p className="text-2xl text-white mt-2">
              {currency === 'PHP' ? '₱' : currency === 'EUR' ? '€' : '$'}{coin.current_price.toLocaleString()}
            </p>
            {/* State-Based Styling: Green for positive, Red for negative */}
            <p className={`mt-1 font-semibold ${coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {coin.price_change_percentage_24h >= 0 ? '▲' : '▼'} {coin.price_change_percentage_24h?.toFixed(2)}%
            </p>
          </div>
        ))}
      </div>

      <MarketChart />
    </div>
  );
};

export default Home;