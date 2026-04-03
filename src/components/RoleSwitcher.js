// components/RoleSwitcher.js
import { useFinance } from "../context/FinanceContext";

export default function RoleSwitcher() {
  const { role, setRole } = useFinance();

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/50">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
            role === 'admin' ? 'bg-purple-500 shadow-purple-300 shadow-lg' : 'bg-green-500 shadow-green-300 shadow-lg'
          }`}></div>
          <span className="text-sm font-semibold text-gray-700">Current Role:</span>
        </div>

        <select
          className="bg-gradient-to-r from-white to-gray-50 border-2 border-gray-200 rounded-xl px-6 py-3 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800 font-medium cursor-pointer"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer" className="bg-white text-gray-800 py-2">👁️ Viewer Mode</option>
          <option value="admin" className="bg-white text-gray-800 py-2">⚙️ Admin Mode</option>
        </select>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        {role === 'viewer' ? 'View-only access to financial data' : 'Full access to manage transactions'}
      </div>
    </div>
  );
}