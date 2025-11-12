
import React, { useState, useMemo } from 'react';
import { chinaAdjacencyData } from './data/china-adjacency-data';
import { CityAdjacency } from './types';
import CityList from './components/CityList';
import AdjacencyDetails from './components/AdjacencyDetails';

const App: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityAdjacency | null>(chinaAdjacencyData[0] || null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleCitySelect = (city: CityAdjacency) => {
    setSelectedCity(city);
  };

  const filteredCities = useMemo(() => {
    if (!searchTerm) {
      return chinaAdjacencyData;
    }
    return chinaAdjacencyData.filter(city =>
      city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city.adcode.includes(searchTerm)
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4">
      <header className="text-center mb-6">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          中国市级行政区邻接查询
        </h1>
        <p className="text-slate-400 mt-1">
          查询中国所有市级行政区的陆上邻接区域
        </p>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6" style={{ height: 'calc(100vh - 120px)' }}>
        <div className="md:col-span-1 lg:col-span-1 h-full">
          <CityList
            cities={filteredCities}
            selectedCity={selectedCity}
            onCitySelect={handleCitySelect}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>
        <div className="md:col-span-2 lg:col-span-3 h-full">
          <AdjacencyDetails city={selectedCity} />
        </div>
      </main>
    </div>
  );
};

export default App;
