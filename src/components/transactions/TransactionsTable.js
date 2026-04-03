// components/transactions/TransactionsTable.js
import { useState } from "react";
import { useFinance } from "../../context/FinanceContext";

export default function TransactionsTable() {
  const { filteredTransactions, setSearch, role, addTransaction, updateTransaction } = useFinance();
  const [sortKey, setSortKey] = useState("date");
  const [newTx, setNewTx] = useState({ date: "", amount: "", category: "", type: "expense" });
  const [editingId, setEditingId] = useState(null);
  const [editTx, setEditTx] = useState({});

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortKey === "amount") return b.amount - a.amount;
    return a.date.localeCompare(b.date);
  });

  const handleAdd = () => {
    if (!newTx.date || !newTx.category || !newTx.amount) return;
    addTransaction({
      ...newTx,
      amount: Number(newTx.amount),
    });
    setNewTx({ date: "", amount: "", category: "", type: "expense" });
  };

  const handleSaveEdit = () => {
    updateTransaction({
      ...editTx,
      amount: Number(editTx.amount),
    });
    setEditingId(null);
    setEditTx({});
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 p-8 border border-white/50">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-lg">📋</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Transactions</h3>
            <p className="text-gray-600 text-sm mt-1">Manage your financial records</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <input
            placeholder="🔍 Search transactions..."
            className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-6 py-3 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800 placeholder-gray-500"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 ${
            sortKey === "date"
              ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
              : "bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white/90 border border-gray-200"
          }`}
          onClick={() => setSortKey("date")}
        >
          📅 Sort by Date
        </button>
        <button
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 ${
            sortKey === "amount"
              ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
              : "bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white/90 border border-gray-200"
          }`}
          onClick={() => setSortKey("amount")}
        >
          💰 Sort by Amount
        </button>
      </div>

      {role === "admin" && (
        <div className="mb-8 bg-gradient-to-br from-blue-50/80 via-indigo-50/80 to-purple-50/80 backdrop-blur-sm p-8 rounded-3xl border border-white/50 shadow-xl">
          <h4 className="font-bold mb-6 text-gray-900 flex items-center gap-3 text-xl">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white text-sm">➕</span>
            </div>
            Add New Transaction
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">📅 Date</label>
              <input
                value={newTx.date}
                type="date"
                onChange={(e) => setNewTx(prev => ({ ...prev, date: e.target.value }))}
                className="w-full bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-3 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800"
                placeholder="Select date"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">🏷️ Category</label>
              <input
                value={newTx.category}
                onChange={(e) => setNewTx(prev => ({ ...prev, category: e.target.value }))}
                className="w-full bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-3 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800"
                placeholder="Enter category"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">💰 Amount</label>
              <input
                value={newTx.amount}
                type="number"
                onChange={(e) => setNewTx(prev => ({ ...prev, amount: e.target.value }))}
                className="w-full bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-3 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800"
                placeholder="Enter amount"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">📊 Type</label>
              <select
                value={newTx.type}
                onChange={(e) => setNewTx(prev => ({ ...prev, type: e.target.value }))}
                className="w-full bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-3 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800"
              >
                <option value="expense">💳 Expense</option>
                <option value="income">💰 Income</option>
              </select>
            </div>
          </div>
          <button
            onClick={handleAdd}
            className="mt-6 bg-gradient-to-r from-green-500 to-teal-600 text-white px-8 py-4 rounded-xl font-bold hover:from-green-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2"
          >
            <span>➕</span>
            Add Transaction
          </button>
        </div>
      )}

      {sortedTransactions.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-br from-gray-50/80 to-blue-50/80 backdrop-blur-sm rounded-3xl border border-white/50">
          <div className="w-24 h-24 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center shadow-xl mx-auto mb-6">
            <span className="text-4xl">📭</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No Transactions Found</h3>
          <p className="text-gray-600 text-lg mb-1">Your transaction history is empty</p>
          <p className="text-gray-500 text-sm">Try adjusting your search or add some transactions to get started</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white/90 backdrop-blur-sm rounded-2xl border border-white/50 shadow-lg">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-gray-50 to-blue-50/50">
              <tr className="text-gray-800 text-left border-b-2 border-gray-200/50">
                <th className="px-6 py-5 font-bold text-base">📅 Date</th>
                <th className="px-6 py-5 font-bold text-base">🏷️ Category</th>
                <th className="px-6 py-5 font-bold text-base">💰 Amount</th>
                <th className="px-6 py-5 font-bold text-base">📊 Type</th>
                {role === "admin" && <th className="px-6 py-5 font-bold text-base">⚙️ Actions</th>}
              </tr>
            </thead>
            <tbody>
              {sortedTransactions.map(t => (
                <tr key={t.id} className="border-b border-gray-100/50 hover:bg-gradient-to-r hover:from-blue-50/30 hover:to-indigo-50/30 transition-all duration-300 group">
                  <td className="px-6 py-5">
                    {editingId === t.id ? (
                      <input
                        type="date"
                        value={editTx.date}
                        onChange={(e) => setEditTx(prev => ({ ...prev, date: e.target.value }))}
                        className="bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-2 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800 w-full"
                      />
                    ) : (
                      <span className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors duration-200">
                        {new Date(t.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    {editingId === t.id ? (
                      <input
                        value={editTx.category}
                        onChange={(e) => setEditTx(prev => ({ ...prev, category: e.target.value }))}
                        className="bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-2 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800 w-full"
                      />
                    ) : (
                      <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 shadow-sm group-hover:from-blue-100 group-hover:to-indigo-100 group-hover:text-blue-800 transition-all duration-300">
                        {t.category}
                      </span>
                    )}
                  </td>
                  <td className={`px-6 py-5 font-bold text-lg ${t.type === "income" ? "text-green-600" : "text-red-500"}`}>
                    {editingId === t.id ? (
                      <input
                        type="number"
                        value={editTx.amount}
                        onChange={(e) => setEditTx(prev => ({ ...prev, amount: e.target.value }))}
                        className="bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-2 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800 w-full"
                      />
                    ) : (
                      <span className="group-hover:scale-105 transition-transform duration-200 inline-block">
                        ₹{t.amount.toLocaleString('en-IN')}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    {editingId === t.id ? (
                      <select
                        value={editTx.type}
                        onChange={(e) => setEditTx(prev => ({ ...prev, type: e.target.value }))}
                        className="bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl px-4 py-2 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-300 hover:border-gray-300 text-gray-800 w-full"
                      >
                        <option value="expense">💳 Expense</option>
                        <option value="income">💰 Income</option>
                      </select>
                    ) : (
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm transition-all duration-300 ${
                        t.type === "income"
                          ? "bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 group-hover:from-green-200 group-hover:to-emerald-200"
                          : "bg-gradient-to-r from-red-100 to-rose-100 text-red-800 group-hover:from-red-200 group-hover:to-rose-200"
                      }`}>
                        {t.type === "income" ? "💰 Income" : "💳 Expense"}
                      </span>
                    )}
                  </td>
                  {role === "admin" && (
                    <td className="px-6 py-5">
                      {editingId === t.id ? (
                        <div className="flex gap-3">
                          <button
                            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                            onClick={handleSaveEdit}
                          >
                            Save
                          </button>
                          <button
                            className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:from-gray-600 hover:to-gray-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                          onClick={() => {
                            setEditingId(t.id);
                            setEditTx({ ...t });
                          }}
                        >
                          Edit
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}