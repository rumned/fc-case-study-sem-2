import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router";
import Home from "./components/Home.jsx";
import MonthlyView from "./components/MonthlyView.jsx";
import CategoryView from "./components/CategoryView.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./app.css";

function NavBar() {
  const location = useLocation();

  const links = [
    { to: "/", label: "Add Expense", icon: "bi-plus-circle" },
    { to: "/category", label: "By Category", icon: "bi-pie-chart" },
    { to: "/month", label: "By Period", icon: "bi-calendar3" },
  ];

  return (
    <nav className="app-nav">
      {links.map(({ to, label, icon }) => {
        const active = location.pathname === to;
        return (
          <Link
            key={to}
            to={to}
            className={`nav-pill ${active ? "active" : ""}`}
          >
            <i className={`bi ${icon}`} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    const stored = localStorage.getItem("expenses");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, { ...expense, id: Date.now() }]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <header className="app-header">
          <h1>Expense Tracker</h1>
          <p>Track and manage your spending</p>
        </header>

        <Router>
          <NavBar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home onAddExpense={addExpense} />} />
              <Route
                path="/category"
                element={
                  <CategoryView
                    expenses={expenses}
                    onDeleteExpense={deleteExpense}
                  />
                }
              />
              <Route
                path="/month"
                element={<MonthlyView expenses={expenses} />}
              />
            </Routes>
          </main>
        </Router>
      </div>
    </div>
  );
}
