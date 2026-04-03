// context/FinanceContext.js
import { createContext, useContext, useMemo, useState } from "react";
import { initialTransactions } from "../data/data";

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  // Derived values (optimized using useMemo)
  const summary = useMemo(() => {
    let income = 0, expense = 0;

    transactions.forEach(t => {
      t.type === "income" ? (income += t.amount) : (expense += t.amount);
    });

    return {
      income,
      expense,
      balance: income - expense
    };
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t =>
        t.category.toLowerCase().includes(search.toLowerCase()) ||
        t.type.toLowerCase().includes(search.toLowerCase()) ||
        t.date.toLowerCase().includes(search.toLowerCase())
      );
  }, [transactions, search]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [
      ...prev,
      {
        id: Date.now(),
        ...transaction,
      },
    ]);
  };

  const updateTransaction = (updatedTransaction) => {
    setTransactions(prev =>
      prev.map(tx => (tx.id === updatedTransaction.id ? updatedTransaction : tx))
    );
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      setTransactions,
      addTransaction,
      updateTransaction,
      role,
      setRole,
      search,
      setSearch,
      summary,
      filteredTransactions
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);