import { useState } from 'react';
import FilterInput from './components/FilterInput';
import FilteredList from './components/FilteredList';

function App() {
  const [filter, setFilter] = useState('');

  const items = [
    'Apple',
    'Banana',
    'Orange',
    'Grapes',
    'Pineapple',
    'Mango',
    'Strawberry',
    'Blueberry',
  ];

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Fruit Filter</h1>
        <FilterInput filter={filter} onChange={setFilter} />
        <FilteredList items={items} filter={filter} />
      </div>
    </div>
  );
}

export default App;
