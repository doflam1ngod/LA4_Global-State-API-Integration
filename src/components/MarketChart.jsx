
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useCrypto } from '../context/CryptoContext';

const MarketChart = () => {
  const { coins, currency } = useCrypto();
  const currencySymbol = currency === 'PHP' ? '₱' : currency === 'EUR' ? '€' : '$';

  return (
    <div className="h-64 w-full bg-gray-800 p-4 rounded-xl mb-8 shadow-2xl">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={coins}>
          <XAxis dataKey="symbol" tick={{fill: '#94a3b8'}} />
          <YAxis hide />
             <Tooltip 
             contentStyle={{backgroundColor: '#1e293b', border: 'none', color: '#fff'}} 
             formatter={(value) => [`${currencySymbol}${value.toLocaleString()}`, "Price"]}
             />
          <Bar dataKey="current_price">
            {coins.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.price_change_percentage_24h > 0 ? '#10b981' : '#ef4444'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;