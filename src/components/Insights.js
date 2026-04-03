// components/Insights.js
import { useFinance } from "../context/FinanceContext";

export default function Insights() {
  const { transactions } = useFinance();

  const categoryMap = {};
  const monthMap = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      const month = t.date ? t.date.slice(0, 7) : "Unknown";
      monthMap[month] = (monthMap[month] || 0) + t.amount;
    }
  });

  const highest = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0];

  const sortedMonths = Object.entries(monthMap).sort((a, b) => a[0].localeCompare(b[0]));
  const latestMonth = sortedMonths[sortedMonths.length - 1];
  const previousMonth = sortedMonths[sortedMonths.length - 2];

  const monthlyComparison = latestMonth && previousMonth
    ? {
      thisMonth: latestMonth,
      lastMonth: previousMonth,
      delta: latestMonth[1] - previousMonth[1],
    }
    : null;

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 p-8 border border-white/50">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-white text-lg">💡</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Financial Insights</h3>
          <p className="text-gray-600 text-sm mt-1">Key observations from your spending patterns</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border border-blue-100/50 shadow-inner">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-sm">🎯</span>
            </div>
            <h4 className="text-xl font-bold text-gray-900">Top Spending Category</h4>
          </div>

          {highest ? (
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-600 mb-2">{highest[0]}</div>
                <div className="text-2xl text-gray-700 font-semibold">₹{highest[1].toLocaleString('en-IN')}</div>
              </div>
              <div className="bg-white/60 rounded-xl p-4 border border-white/50">
                <div className="text-sm text-gray-600 text-center">
                  This category represents your highest expense area
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">📭</div>
              <p className="text-gray-500 font-medium">No spending data available</p>
              <p className="text-gray-400 text-sm mt-1">Add some expenses to see insights</p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 rounded-2xl border border-green-100/50 shadow-inner">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-sm">📊</span>
            </div>
            <h4 className="text-xl font-bold text-gray-900">Monthly Comparison</h4>
          </div>

          {monthlyComparison ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/70 rounded-xl p-4 border border-white/50 text-center">
                  <div className="text-sm text-gray-600 mb-1">This Month</div>
                  <div className="text-lg font-bold text-green-600">
                    {monthlyComparison.thisMonth[0]}
                  </div>
                  <div className="text-xl font-bold text-gray-900">
                    ₹{monthlyComparison.thisMonth[1].toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="bg-white/70 rounded-xl p-4 border border-white/50 text-center">
                  <div className="text-sm text-gray-600 mb-1">Last Month</div>
                  <div className="text-lg font-bold text-gray-600">
                    {monthlyComparison.lastMonth[0]}
                  </div>
                  <div className="text-xl font-bold text-gray-900">
                    ₹{monthlyComparison.lastMonth[1].toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div className="bg-white/60 rounded-xl p-4 border border-white/50">
                <div className="text-center">
                  <div className={`text-lg font-bold mb-1 ${
                    monthlyComparison.delta > 0 ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {monthlyComparison.delta > 0 ? '↗️ Increased' : '↘️ Decreased'} by
                  </div>
                  <div className={`text-2xl font-bold ${
                    monthlyComparison.delta > 0 ? 'text-red-600' : 'text-green-600'
                  }`}>
                    ₹{Math.abs(monthlyComparison.delta).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">📅</div>
              <p className="text-gray-500 font-medium">Need more data</p>
              <p className="text-gray-400 text-sm mt-1">Add expenses from at least 2 months</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}