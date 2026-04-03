// App.js
import { FinanceProvider } from "./context/FinanceContext";
import SummaryCards from "./components/dashboard/SummaryCards";
import TrendChart from "./components/dashboard/TrendChart";
import CategoryChart from "./components/dashboard/CategoryChart";
import TransactionsTable from "./components/transactions/TransactionsTable";
import RoleSwitcher from "./components/RoleSwitcher";
import Insights from "./components/Insights";

export default function App() {
  return (
    <FinanceProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-indigo-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 md:px-8 md:py-12">
          {/* Header Section */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-white/50 shadow-sm">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700">Live Dashboard</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
                  Finance Dashboard
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl">
                  Track your income, expenses, and financial insights with real-time analytics and beautiful visualizations
                </p>
              </div>
              <div className="flex-shrink-0">
                <RoleSwitcher />
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="mb-12">
            <SummaryCards />
          </div>

          {/* Charts Section */}
          <div className="mb-12">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <TrendChart />
              <CategoryChart />
            </div>
          </div>

          {/* Insights Section */}
          <div className="mb-12">
            <Insights />
          </div>

          {/* Transactions Section */}
          <div className="mb-8">
            <TransactionsTable />
          </div>
        </div>
      </div>
    </FinanceProvider>
  );
}