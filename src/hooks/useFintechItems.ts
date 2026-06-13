import { useEffect, useState } from "react";
import type { TotalViews, Transaction } from "../@types/FineTechItems";

export default function useFintechItems() {
  const [transaction, setTransaction] = useState<Partial<Transaction>>({});

  const [transactionList, setTransactionList] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem("transactionList");
    return stored ? (JSON.parse(stored) as Transaction[]) : [];
  });

  // Save whenever transactionList changes
  useEffect(() => {
    localStorage.setItem(
      "transactionList",
      JSON.stringify(transactionList)
    );
  }, [transactionList]);

  const addTransaction = () => {
    const { amount, category, date, type } = transaction;

    if (!amount || !category || !date || !type) {
      alert("Please fill all required fields");
      return;
    }

    setTransactionList((prev) => [
      ...prev,
      transaction as Transaction,
    ]);

    setTransaction({});
  };

  // Calculations
  const totalIncome = transactionList
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const totalExpense = transactionList
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const netBalance = totalIncome - totalExpense;

  // Example: most frequently used category
  const categoryCount: Record<string, number> = {};

  transactionList.forEach((item) => {
    categoryCount[item.category] =
      (categoryCount[item.category] || 0) + 1;
  });

  const topCategory =
    Object.keys(categoryCount).length > 0
      ? Object.entries(categoryCount).sort(
          (a, b) => b[1] - a[1]
        )[0][0]
      : "N/A";

  const totalViews: TotalViews[] = [
    {
      title: "Total Income",
      amount: totalIncome,
      icon: "fa-regular fa-money-bill-1",
      iconColor: "text-green-600",
    },
    {
      title: "Total Expenses",
      amount: totalExpense,
      icon: "fa-regular fa-money-bill-1",
      iconColor: "text-red-600",
    },
    {
      title: "Net Balance",
      amount: netBalance,
      icon: "fa-regular fa-money-bill-1",
      iconColor: "text-blue-600",
    },
    {
      title: "Top Category",
      amount: topCategory as any, // or change TotalViews.amount to string | number
      icon: "fa-regular fa-money-bill-1",
      iconColor: "text-orange-600",
    },
  ];

  return {
    transaction,
    setTransaction,
    transactionList,
    addTransaction,
    totalIncome,
    totalExpense,
    netBalance,
    totalViews,
  };
}