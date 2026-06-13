import {type Dispatch, type SetStateAction } from 'react'
import type { Transaction } from '../@types/FineTechItems';

interface AddFormProps {
  transaction: Partial<Transaction>;
  setTransaction: Dispatch<SetStateAction<Partial<Transaction>>>;
  addTransaction: () => void;
}

function AddForm({ transaction,setTransaction,addTransaction}:AddFormProps) {
    return (
        <div className='w-full h-full border border-slate-200 rounded-2xl bg-white p-3'>
            <form>
                <h1 className='my-2 font-semibold text-slate-600 text-sm'>Add a transaction</h1>
                <div className='mb-3 text-slate-600'>
                    <label className="block mb-1.5 text-xs text-heading">Amount</label>
                    <input value={transaction?.amount ?? ''} onChange={(e) => setTransaction({ ...transaction, amount: Number(e.target.value) })} type="number" id="number" className="bg-neutral-secondary-medium border border-slate-400 text-heading text-xs rounded focus:ring-brand focus:border-brand block w-full px-3 py-1 shadow-xs placeholder:text-body" placeholder="eg: 9000" required />
                </div>
                <div className='mb-3 text-slate-600'>
                    <label className="block mb-1.5 text-xs text-heading">Category</label>
                    {/* <input type="text" id="category" className="bg-neutral-secondary-medium border border-slate-400 text-heading text-xs rounded focus:ring-brand focus:border-brand block w-full px-3 py-1 shadow-xs placeholder:text-body" placeholder="Food" required /> */}
                    <select  value={transaction.category ?? ""}
                        onChange={(e) =>
                            setTransaction({
                                ...transaction,
                                category: e.target.value,
                            })
                        } id="categories" className="block w-full px-3 py-1 bg-neutral-secondary-medium border border-slate-400 text-slate-600 text-xs rounded focus:ring-brand focus:border-brand shadow-xs placeholder:text-body">
                        <option hidden>Select category</option>
                        <option value="food">Food and dining</option>
                        <option value="shopping">Shopping</option>
                        <option value="transport">Transport</option>
                        <option value="salary">Salary</option>
                        <option value="income">Other Icome</option>
                    </select>
                </div>
                <div className="mb-3 text-slate-600">
                    <label className="block mb-1.5 text-xs text-heading">
                        Type
                    </label>
                    <select
                        id="types"
                        value={transaction.type ?? ""}
                        onChange={(e) =>
                            setTransaction({
                                ...transaction,
                                 type: e.target.value as "income" | "expense",
                            })
                        }
                        className="block w-full px-3 py-1 bg-neutral-secondary-medium border border-slate-400 text-slate-600 text-xs rounded focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
                    >
                        <option value="" disabled>
                            Select type
                        </option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </div>
                <div className='mb-3 text-slate-600'>
                    <label className="block mb-1.5 text-xs text-heading">Date</label>
                    <input
                        type="date"
                        className="bg-neutral-secondary-medium border border-slate-400 text-heading text-xs rounded focus:ring-brand focus:border-brand block w-full px-3 py-1 shadow-xs placeholder:text-body"
                        value={
                            transaction.date
                                ? new Date(transaction.date).toISOString().split("T")[0]
                                : ""
                        }
                        onChange={(e) =>
                            setTransaction({
                                ...transaction,
                                date: new Date(e.target.value),
                            })
                        }
                    />
                </div>
                <div className='mb-3 text-slate-600'>
                    <label className="block mb-1.5 text-xs text-heading">Note (optional)</label>
                    <textarea value={transaction?.note ?? ''} onChange={(e) => setTransaction({ ...transaction, note: e.target.value })} id="note" className="bg-neutral-secondary-medium border border-slate-400 text-heading text-xs rounded focus:ring-brand focus:border-brand block w-full px-3 py-1 shadow-xs placeholder:text-body" placeholder="" required />
                </div>
                <div className='text-end'>
                    <button onClick={addTransaction} className='px-2 rounded p-1 bg-green-600 text-white text-xs'>Add</button>
                </div>
            </form>
        </div>
    )
}

export default AddForm