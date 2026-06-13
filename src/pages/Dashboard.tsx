import type { Transaction } from "../@types/FineTechItems"
import AddForm from "../components/AddForm"
import CategoryGraphVIew from "../components/CategoryGraphVIew"
import Header from "../components/Header"
import RecentActivities from "../components/RecentActivities"
import ViewTransactions from "../components/ViewTransactions"
import useFintechItems from "../hooks/useFintechItems"


function Dashboard() {
    const {
        totalViews,
        transactionList,
        transaction,
        setTransaction,
        addTransaction
    } = useFintechItems()

    const updatedList = localStorage.getItem("transactionList");

    const finalUpdatedList: Transaction[] = updatedList
        ? JSON.parse(updatedList)
        : [];
    console.log(finalUpdatedList, "finalupdate")

    return (
        <div className="h-full bg-lime-100">
            <Header />
            <div className="m-3">
                <div className="flex flex-wrap gap-3 justify-between">
                    {totalViews?.map((item, index) => (
                        <div
                            key={index}
                            className="w-full sm:w-[48%] lg:w-[24%] p-3 px-4 border rounded-xl border-slate-300 bg-white"
                        >
                            <div className="flex justify-between items-center">
                                <p className="text-xs font-medium">{item.title} :</p>
                                <i className={`${item.icon} ${item.iconColor}`}></i>
                            </div>

                            <h3 className={`text-xl ${item.iconColor} font-semibold mt-2`}>
                                {item.amount}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-2 w-full mt-3 p-3">
                {/* Category Graph */}
                <div className="w-full lg:w-4/12">
                    <CategoryGraphVIew transactionList={transactionList} />
                </div>

                {/* Recent Activities */}
                <div className="w-full lg:w-3/12">
                    <RecentActivities transactionList={transactionList} />
                </div>

                {/* Add Form */}
                <div className="w-full lg:w-5/12">
                    <AddForm
                        transaction={transaction}
                        setTransaction={setTransaction}
                        addTransaction={addTransaction}
                    />
                </div>
            </div>
            <div className="tableview w-full mb-3">
                <ViewTransactions finalUpdatedList={transactionList} />
            </div>
        </div>
    )
}

export default Dashboard