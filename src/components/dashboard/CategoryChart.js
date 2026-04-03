// components/dashboard/CategoryChart.js
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import { useFinance } from "../../context/FinanceContext";

export default function CategoryChart() {
  const { transactions = [] } = useFinance() || {};

  const data = Object.values(
    (transactions || [])
      .filter(t => t?.type === "expense")
      .reduce((acc, curr) => {
        const category = curr?.category || "Unknown";
        const amount = Number(curr?.amount) || 0;

        if (!category || amount <= 0) return acc;

        acc[category] = acc[category] || { category, value: 0 };
        acc[category].value += amount;
        return acc;
      }, {})
  );

  if (data.length === 0) {
    return (
      <div className="bg-white p-4 rounded-2xl shadow">
        <h3 className="mb-3 font-semibold">Spending Breakdown</h3>
        <p className="text-sm text-gray-500">No expense data available yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 p-8 border border-white/50">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-lg">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Spending Breakdown</h3>
            <p className="text-gray-600 text-sm mt-1">Where your money goes</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">
            {data.length}
          </div>
          <div className="text-sm text-gray-500">Categories</div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-purple-50 rounded-2xl p-6 border border-slate-200/50">
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
              labelLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                backdropFilter: 'blur(10px)'
              }}
              formatter={(value) => [`₹${value?.toLocaleString('en-IN')}`, 'Amount']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        {data.slice(0, 4).map((item, index) => (
          <div key={item.category} className="flex items-center gap-3 p-3 bg-white/60 rounded-xl border border-white/50">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: `hsl(${index * 90}, 70%, 50%)` }}
            ></div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-900 truncate">{item.category}</div>
              <div className="text-xs text-gray-500">₹{item.value.toLocaleString('en-IN')}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}