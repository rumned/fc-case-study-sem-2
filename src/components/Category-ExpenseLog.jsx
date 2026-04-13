import "../App.css";

export default function ExpenseLog({ expenses, onDeleteExpense }) {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="empty-state">
        No expenses yet. Add one to get started.
      </div>
    );
  }

  const grouped = expenses.reduce((acc, exp) => {
    const key = exp.category.label;
    if (!acc[key]) acc[key] = [];
    acc[key].push(exp);
    return acc;
  }, {});

  return (
    <div>
      {Object.entries(grouped).map(([label, items]) => {
        const total = items.reduce((sum, e) => sum + e.amount, 0);
        return (
          <div key={label} className="card">
            <div className="card-header">
              <div className="card-title">
                <span className="category-icon">{items[0].category.icon}</span>
                {label}
              </div>
              <span className="card-badge">${total.toFixed(2)}</span>
            </div>

            <ul className="expense-list">
              {items.map((exp) => (
                <li key={exp.id} className="expense-item">
                  <div className="expense-info">
                    <span className="expense-description">
                      {exp.description}
                    </span>
                    <span className="expense-date">{exp.date}</span>
                  </div>
                  <div className="expense-right">
                    <span className="expense-amount">
                      ${exp.amount.toFixed(2)}
                    </span>
                    <button
                      className="delete-btn"
                      onClick={() => onDeleteExpense(exp.id)}
                    >
                      <i className="bi bi-trash" />
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
