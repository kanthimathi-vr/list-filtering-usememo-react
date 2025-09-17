import { useMemo } from 'react';

function FilteredList({ items, filter }) {
  const filteredItems = useMemo(() => {
    console.log('Filtering...');
    return items.filter((item) =>
      item.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);

  if (filteredItems.length === 0) {
    return <p className="text-gray-500 mt-4">No matching items found.</p>;
  }

  return (
    <ul className="mt-4 list-disc pl-5 space-y-1">
      {filteredItems.map((item, index) => (
        <li key={index} className="text-gray-800">{item}</li>
      ))}
    </ul>
  );
}

export default FilteredList;
