import { useState } from 'react';

export default function SearchBar({ query, onSearch }: {
  query: string;
  onSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const [inputQuery, setInputQuery] = useState(query);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputQuery(e.target.value);
    onSearch(e);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <div className="relative">
        <input
          type="text"
          value={inputQuery}
          onChange={handleChange}
          placeholder="Search for products..."
          className="w-full px-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <div className="absolute left-3 top-2">
          <svg
            className="h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35m1.35-5.65h18M7 21l4.35-4.35m13.65 5.65h-18M7 7l4.35 4.35m13.65-13.65l-4.35 4.35M7 17l4.35-4.35m13.65 13.65l-4.35-4.35"
              xmlns="http://www.w3.org/2000/svg"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}