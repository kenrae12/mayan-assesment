const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "inactive", label: "Inactive" },
  { key: "completed", label: "Completed" },
];

export default function FilterTabs({ value, onChange }) {
  return (
    <div className="filter-tabs">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          className={f.key === value ? "filter-tab active" : "filter-tab"}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
