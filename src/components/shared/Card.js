// components/shared/Card.js
export default function Card({ title, value, type = "default" }) {
  const getCardStyles = () => {
    switch (type) {
      case "balance":
        return value >= 0
          ? "bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 shadow-emerald-200"
          : "bg-gradient-to-br from-red-500 via-rose-500 to-pink-600 shadow-rose-200";
      case "income":
        return "bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-blue-200";
      case "expense":
        return "bg-gradient-to-br from-orange-500 via-red-500 to-rose-600 shadow-orange-200";
      default:
        return "bg-gradient-to-br from-slate-100 via-gray-50 to-zinc-100 border border-slate-200 shadow-slate-100";
    }
  };

  const formatValue = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className={`${getCardStyles()} rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 p-8 transform hover:-translate-y-2 hover:scale-105 border border-white/20 backdrop-blur-sm`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className={`text-sm font-semibold uppercase tracking-wider ${type === 'default' ? 'text-slate-600' : 'text-white/90'} mb-1`}>
            {title}
          </p>
        </div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${type === 'default' ? 'bg-slate-200/80' : 'bg-white/20'} backdrop-blur-sm shadow-lg`}>
          {type === "balance" && (
            <span className="text-2xl">{value >= 0 ? "💰" : "📉"}</span>
          )}
          {type === "income" && (
            <span className="text-2xl">💸</span>
          )}
          {type === "expense" && (
            <span className="text-2xl">💳</span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <h2 className={`text-4xl font-bold ${type === 'default' ? 'text-slate-900' : 'text-white'} leading-none`}>
          {formatValue(value)}
        </h2>
        <div className={`h-1 rounded-full ${type === 'default' ? 'bg-slate-300' : 'bg-white/30'} mt-4`}>
          <div className={`h-full rounded-full transition-all duration-1000 ${
            type === 'balance' ? (value >= 0 ? 'bg-emerald-300' : 'bg-red-300') :
            type === 'income' ? 'bg-blue-300' :
            type === 'expense' ? 'bg-orange-300' : 'bg-slate-400'
          }`} style={{width: '100%'}}></div>
        </div>
      </div>
    </div>
  );
}