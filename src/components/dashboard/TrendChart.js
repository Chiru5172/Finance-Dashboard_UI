// components/dashboard/TrendChart.js
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useFinance } from "../../context/FinanceContext";

export default function TrendChart() {
  const { transactions } = useFinance();

  // Calculate cumulative balance over time
  const balanceData = transactions
    .sort((a, b) => a.date.localeCompare(b.date))
    .reduce((acc, tx) => {
      const lastBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0;
      const newBalance = lastBalance + (tx.type === 'income' ? tx.amount : -tx.amount);
      acc.push({
        date: tx.date,
        balance: newBalance,
        amount: tx.amount,
        type: tx.type
      });
      return acc;
    }, []);

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 p-8 border border-white/50">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-lg">📈</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Balance Trend</h3>
            <p className="text-gray-600 text-sm mt-1">Track your financial journey over time</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">
            ₹{balanceData[balanceData.length - 1]?.balance?.toLocaleString('en-IN') || '0'}
          </div>
          <div className="text-sm text-gray-500">Current Balance</div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 border border-slate-200/50">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={balanceData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickFormatter={(date) => new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={{ stroke: '#e2e8f0' }}
              tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                backdropFilter: 'blur(10px)'
              }}
              formatter={(value, name) => [
                `₹${value?.toLocaleString('en-IN')}`,
                name === 'balance' ? 'Balance' : 'Amount'
              ]}
              labelFormatter={(date) => new Date(date).toLocaleDateString('en-IN', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#3b82f6"
              strokeWidth={4}
              dot={{ fill: '#3b82f6', strokeWidth: 3, r: 6, stroke: '#ffffff' }}
              activeDot={{ r: 8, stroke: '#3b82f6', strokeWidth: 3, fill: '#ffffff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}