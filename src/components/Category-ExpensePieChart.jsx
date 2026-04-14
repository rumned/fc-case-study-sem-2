import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "../app.css";

const CATEGORIES = [
  { id: "food", label: "Food & Dining", icon: "🍜", color: "#D85A30" },
  { id: "transport", label: "Transport", icon: "🚌", color: "#378ADD" },
  { id: "entertainment", label: "Entertainment", icon: "🎬", color: "#888780" },
  { id: "shopping", label: "Shopping", icon: "🛍️", color: "#c3d453" },
  { id: "other", label: "Other", icon: "📦", color: "#555458" },
];

export default function ExpensePieChart({ expenses = [] }) {
  const chartData = CATEGORIES.map((cat) => ({
    name: cat.label,
    value: expenses
      .filter((e) => e.category.id === cat.id)
      .reduce((sum, e) => sum + e.amount, 0),
    color: cat.color,
    icon: cat.icon,
  })).filter((entry) => entry.value > 0);

  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  if (chartData.length === 0) {
    return (
      <div className="pie-card empty-state">
        No expenses yet. Add some to see a breakdown.
      </div>
    );
  }

  return (
    <div className="pie-card">
      <div className="pie-card-header">
        <span className="pie-card-label">Expense breakdown</span>
        <span className="pie-card-total">
          Total: <strong>${total.toFixed(2)}</strong>
        </span>
      </div>

      <div className="pie-chart-wrapper">
        <PieChart width={360} height={300}>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={90}
            paddingAngle={0}
            dataKey="value"
            label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
            labelLine={true}
            isAnimationActive={false}
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => {
              const cat = CATEGORIES.find((c) => c.label === name);
              return [`$${value.toFixed(2)}`, `${cat?.icon ?? ""} ${name}`];
            }}
          />
          <Legend
            formatter={(value, entry) => `${entry.payload.icon} ${value}`}
          />
        </PieChart>
      </div>
    </div>
  );
}
