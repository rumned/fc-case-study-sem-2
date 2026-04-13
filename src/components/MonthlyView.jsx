import { useState } from "react";
import "../app.css";

function getWeekKey(dateStr) {
  const date = new Date(dateStr);
  // Find Monday of that week
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(date);
  monday.setDate(date.getDate() + diff);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const fmt = (d) =>
    d.toLocaleDateString("default", { month: "short", day: "numeric" });
  return {
    key: monday.toISOString().slice(0, 10),
    label: `${fmt(monday)} – ${fmt(sunday)}`,
  };
}

function getMonthKey(dateStr) {
  const [year, month] = dateStr.slice(0, 7).split("-").map(Number);
  const label = new Date(year, month - 1, 1).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
  return { key: dateStr.slice(0, 7), label };
}

export default function MonthlyView({ expenses }) {
  const [filter, setFilter] = useState("all");

  if (!expenses || expenses.length === 0) {
    return <p className="empty-state">No expenses yet.</p>;
  }

  // Sort all expenses newest first
  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date));

  // Group by period depending on filter
  const grouped = sorted.reduce((acc, exp) => {
    let key, label;

    if (filter === "week") {
      ({ key, label } = getWeekKey(exp.date));
    } else if (filter === "month") {
      ({ key, label } = getMonthKey(exp.date));
    } else {
      key = "all";
      label = "All expenses";
    }

    if (!acc[key]) acc[key] = { label, items: [] };
    acc[key].items.push(exp);
    return acc;
  }, {});

  const groups = Object.entries(grouped).sort(([a], [b]) => b.localeCompare(a));

  return (
    <div>
      <div className="monthly-filter-bar">
        <span>
          {expenses.length} expense{expenses.length !== 1 ? "s" : ""}
        </span>
        <div className="filter-pills">
          {["all", "week", "month"].map((f) => (
            <button
              key={f}
              className={`filter-pill ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All" : f === "week" ? "Weekly" : "Monthly"}
            </button>
          ))}
        </div>
      </div>

      {groups.map(([key, { label, items }]) => {
        const total = items.reduce((sum, e) => sum + e.amount, 0);

        const byCategory = items.reduce((acc, exp) => {
          const k = exp.category.label;
          if (!acc[k]) acc[k] = { icon: exp.category.icon, total: 0 };
          acc[k].total += exp.amount;
          return acc;
        }, {});

        return (
          <div key={key} className="card">
            <div className="month-group-header">
              <span className="month-group-title">{label}</span>
              <span className="month-group-total">${total.toFixed(2)}</span>
            </div>

            {filter === "all" ? (
              // Show individual expenses when no grouping
              <ul className="expense-list">
                {items.map((exp) => (
                  <li key={exp.id} className="expense-item">
                    <div className="expense-info">
                      <span className="expense-description">
                        {exp.category.icon} {exp.description}
                      </span>
                      <span className="expense-date">{exp.date}</span>
                    </div>
                    <span className="expense-amount">
                      ${exp.amount.toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              // Show category breakdown when grouped
              Object.entries(byCategory).map(
                ([catLabel, { icon, total: catTotal }]) => (
                  <div key={catLabel} className="category-row">
                    <span className="category-row-label">
                      <span>{icon}</span>
                      {catLabel}
                    </span>
                    <span className="category-row-amount">
                      ${catTotal.toFixed(2)}
                    </span>
                  </div>
                ),
              )
            )}
          </div>
        );
      })}
    </div>
  );
}
