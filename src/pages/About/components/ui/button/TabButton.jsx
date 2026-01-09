export function TabButton({ label, isActive, ...props }) {
  return (
    <button
      className={`tab-btn ${
        isActive ? "tab-btn--active" : "tab-btn--inactive"
      }`}
      {...props}
    >
      {label}
    </button>
  );
}
