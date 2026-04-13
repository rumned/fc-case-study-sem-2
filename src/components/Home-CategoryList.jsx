const CATEGORIES = [
  { id: "food", label: "Food & Dining", icon: "🍜", color: "#D85A30" },
  { id: "transport", label: "Transport", icon: "🚌", color: "#378ADD" },
  { id: "entertainment", label: "Entertainment", icon: "🎬", color: "#888780" },
  { id: "shopping", label: "Shopping", icon: "🛍️", color: "#c3d453" },
  { id: "other", label: "Other", icon: "📦", color: "#555458" },
];

export default function CategoryList({
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <div>
      {CATEGORIES.map((cat) => (
        <div
          key={cat.id}
          className="categorylist"
          onClick={() => setSelectedCategory(cat)}
          style={{
            backgroundColor: cat.color,
            border: `solid 4px ${selectedCategory?.id === cat.id ? "lightblue" : cat.color}`,
            cursor: "pointer",
            justifyContent: "center",
          }}
        >
          <span style={{ backgroundColor: "white", borderRadius: "4px" }}>
            {cat.icon}
          </span>
          <span style={{ textAlign: "center" }}>{cat.label}</span>
        </div>
      ))}
    </div>
  );
}
