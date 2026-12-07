export interface Expense {
    id: number;
    descrition: string;
    value: number;
}

export function calculateTotal(expenses: Expense[]): number {
    return expenses.reduce((total, expense) => total + expense.value, 0)
}