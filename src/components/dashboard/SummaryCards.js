// components/dashboard/SummaryCards.js
import { useFinance } from "../../context/FinanceContext";
import Card from "../shared/Card";

export default function SummaryCards() {
  const { summary } = useFinance();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
          <span className="text-white text-sm font-bold">📊</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Financial Overview</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Total Balance" value={summary.balance} type="balance" />
        <Card title="Total Income" value={summary.income} type="income" />
        <Card title="Total Expenses" value={summary.expense} type="expense" />
      </div>
    </div>
  );
}