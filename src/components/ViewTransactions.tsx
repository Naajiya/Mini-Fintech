
import { useMemo, useState } from "react";
import type { Transaction } from "../@types/FineTechItems";

interface ViewTransactionsProps {
  finalUpdatedList: Transaction[];
}

function ViewTransactions({
  finalUpdatedList,
}: ViewTransactionsProps) {
  const [search, setSearch] = useState("");

  // Filter transactions by category
  const filteredTransactions = useMemo(() => {
    return finalUpdatedList.filter((item) =>
      item.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, finalUpdatedList]);

  return (
    <div className="p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 p-4 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-600 mt-1 mb-4">
            Transactions
          </h2>

          <input
            type="text"
            placeholder="Filter by category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-72 border border-slate-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="px-6 py-2 text-sm text-left">Amount</th>
                <th className="px-6 py-2 text-left">Category</th>
                <th className="px-6 py-2 text-left">Type</th>
                <th className="px-6 py-2 text-left">Date</th>
                <th className="px-6 py-2 text-left">Note</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-slate-100 hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-2 font-semibold">
                      ₹{item.amount}
                    </td>

                    <td className="px-6 py-2">
                      {item.category}
                    </td>

                    <td className="px-6 py-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.type === "income"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>

                    <td className="px-6 py-2 text-slate-500">
                      {new Date(item.date)
                        .toISOString()
                        .split("T")[0]}
                    </td>

                    <td className="px-6 py-2 text-slate-500">
                      {item.note || "-"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-12 text-slate-400"
                  >
                    {finalUpdatedList.length === 0
                      ? "📄 No transactions added yet"
                      : "🔍 No matching category found"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-4 bg-slate-50 text-sm text-slate-600">
          <span className="text-xs">
            Total Transactions: {filteredTransactions.length}
          </span>

          {search && (
            <button
              onClick={() => setSearch("")}
              className="px-2 text-xs font-medium py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewTransactions
