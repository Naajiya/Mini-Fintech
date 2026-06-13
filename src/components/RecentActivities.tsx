import type { Transaction } from "../@types/FineTechItems";

type PropItems = {
    transactionList: Transaction[]
}
function RecentActivities({ transactionList }: PropItems) {
    return (
        <div className="bg-white rounded-2xl h-full border border-slate-200 p-4">
            <h3 className="text-sm font-semibold text-slate-600 mt-1 mb-4">
                Recent Activities
            </h3>

            <div className="space-y-3">
                {
                    transactionList?.length > 0 ?
                        transactionList.slice().reverse().slice(0, 5).map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-100 transition"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-6 h-6 rounded-full ${item.type == 'expense' ? 'bg-red-600' : 'bg-green-600'} flex items-center justify-center text-xs text-white font-bold`}
                                    >
                                        ₹
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium text-slate-700">
                                            {item.amount}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {item.type}
                                        </p>
                                    </div>
                                </div>

                                <span className="text-xs text-slate-400">
                                    {new Date(item?.date).toISOString().split("T")[0]}
                                </span>
                            </div>
                        )
                        )
                        :
                        <div className="flex justify-center items-center h-87.5 text-slate-500">
                            <p className="text-xs">  No active recents are there</p>
                        </div>
                }
            </div>
        </div>
    );
}

export default RecentActivities;