
import React from 'react';
import { CityAdjacency } from '../types';

interface CityListProps {
  cities: CityAdjacency[];
  selectedCity: CityAdjacency | null;
  onCitySelect: (city: CityAdjacency) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const CityList: React.FC<CityListProps> = ({ cities, selectedCity, onCitySelect, searchTerm, onSearchChange }) => {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg flex flex-col h-full">
      <div className="p-4 border-b border-slate-700 sticky top-0 bg-slate-800">
        <div className="relative">
          <input
            type="text"
            placeholder="搜索城市..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-200"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
      <div className="overflow-y-auto flex-grow">
        {cities.length > 0 ? (
          <ul>
            {cities.map((city) => (
              <li key={city.adcode}>
                <button
                  onClick={() => onCitySelect(city)}
                  className={`w-full text-left p-4 text-sm transition-colors duration-200 ${
                    selectedCity?.adcode === city.adcode
                      ? 'bg-cyan-600 text-white'
                      : 'hover:bg-slate-700/50'
                  }`}
                >
                  {city.name}
                  <span className="text-xs ml-2 text-slate-400">({city.adcode})</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-4 text-center text-slate-500">
            未找到匹配的城市
          </div>
        )}
      </div>
    </div>
  );
};

export default CityList;
