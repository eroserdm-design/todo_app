function FilterButton({ name, isPressed, setFilter }) {
  return (
    <button
      type="button"
      className={`btn toggle-btn ${isPressed ? "btn__primary" : ""}`}
      aria-pressed={isPressed}
      onClick={() => setFilter(name)}
    >
      {name === "All" ? "Все" : name === "Active" ? "Активные" : "Завершённые"}
    </button>
  );
}

export default FilterButton;