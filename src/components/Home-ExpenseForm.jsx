import React, { useState } from "react";

export default function ExpenseForm({ selectedCategory, onAddExpense }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]); // defaults to today

  const handleSubmit = () => {
    if (!selectedCategory || !amount) return;
    onAddExpense({
      category: selectedCategory,
      description,
      amount: parseFloat(amount),
      date, // use the selected date instead of hardcoded today
    });
    setDescription("");
    setAmount("");
    setDate(new Date().toISOString().split("T")[0]);
  };

  return (
    <div className="expenseform">
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        min="0"
        onChange={(e) => setAmount(Math.abs(e.target.value))}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />{" "}
      <button
        className="formbutton"
        onClick={handleSubmit}
        disabled={!selectedCategory || !amount}
        style={{
          backgroundColor: selectedCategory?.color || "#ccc",
          border: `solid 4px ${selectedCategory?.color || "#ccc"}`,
          cursor: !selectedCategory || !amount ? "not-allowed" : "pointer",
        }}
      >
        {selectedCategory
          ? `Add to ${selectedCategory.label}`
          : "Select a category first"}
      </button>
    </div>
  );
}
