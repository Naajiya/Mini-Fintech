
import ReactApexChart from "react-apexcharts";
import type { Transaction } from "../@types/FineTechItems";

const Chart = (ReactApexChart as any).default ?? ReactApexChart;

type GraphProps = {
    transactionList: Transaction[];
};

function CategoryGraphView({ transactionList }: GraphProps) {
    const categoryTotals = transactionList.reduce<Record<string, number>>(
        (acc, item) => {
            acc[item.category] = (acc[item.category] || 0) + item.amount;
            return acc;
        },
        {}
    );
    console.log(categoryTotals, 'total category')

    const labels = Object.keys(categoryTotals);
    const series = Object.values(categoryTotals);

    const options = {
        chart: {
            type: "pie" as const,
        },
        labels,
        legend: {
            position: "bottom" as const,
        },
        dataLabels: {
            enabled: true,
        },
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 h-full p-3">
             <h3 className="text-sm font-semibold text-slate-600 my-2">Spending by Category</h3>
            {
                Object.keys(categoryTotals).length === 0 ? (
                    <div className="flex justify-center items-center h-87.5 text-slate-500">
                        <p className="text-xs"> Add transactions and see category chart</p>
                    </div>
                ) : (
                    <div className="">
                       
                        <Chart
                            options={options}
                            series={series}
                            type="pie"
                            width="100%"
                            height={350}
                        />
                    </div>

                )
            }
        </div>
    );
}

export default CategoryGraphView;