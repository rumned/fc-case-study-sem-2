import ExpenseLog from "./Category-ExpenseLog.jsx";
import ExpensePieChart from "./Category-ExpensePieChart.jsx";

export default function CategoryView({ expenses, onDeleteExpense }) {
  return (
    <>
      <ExpensePieChart expenses={expenses} />
      <ExpenseLog expenses={expenses} onDeleteExpense={onDeleteExpense} />
    </>
  );
}
