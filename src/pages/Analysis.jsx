import { useCrypto } from '../context/CryptoContext';

const Analysis = () => {
  const { currency, setCurrency } = useCrypto();

  return (
    <div className="p-8 max-w-4xl mx-auto text-white">
      <h2 className="text-3xl font-bold mb-6">Market Analysis & Settings</h2>
      
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
        <h3 className="text-xl mb-4 font-semibold text-cyan-400">Global Currency Preferences</h3>
        <p className="mb-4 text-gray-400">Select your preferred fiat currency. This broadcasts to the global CryptoContext.</p>
        
        <select 
          className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="USD">USD - US Dollar ($)</option>
          <option value="EUR">EUR - Euro (€)</option>
          <option value="PHP">PHP - Philippine Peso (₱)</option>
        </select>
      </div>
    </div>
  );
};

export default Analysis;