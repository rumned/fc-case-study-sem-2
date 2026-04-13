import React, { useState } from "react";
import CategoryList from "./Home-CategoryList.jsx";
import ExpenseForm from "./Home-ExpenseForm.jsx";

export default function Home({ onAddExpense }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <>
      <CategoryList
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <ExpenseForm
        selectedCategory={selectedCategory}
        onAddExpense={onAddExpense}
      />
    </>
  );
}
