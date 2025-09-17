function FilterInput({ filter, onChange }) {
  return (
    <input
      type="text"
      value={filter}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search items..."
      className="px-4 py-2 border rounded w-full"
    />
  );
}

export default FilterInput;
