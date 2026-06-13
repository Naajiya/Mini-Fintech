export type TotalViews = {
    title: string,
    amount: number | string,
    icon: string,
    iconColor: string
}

export type Transaction = {
    amount: number,
    category: string,
    type: 'income' | 'expense',
    date: Date,
    note: string
}