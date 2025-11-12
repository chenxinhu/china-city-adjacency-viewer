import React from 'react';
import { CityAdjacency } from '../types';

interface AdjacencyDetailsProps {
  city: CityAdjacency | null;
}

const AdjacencyDetails: React.FC<AdjacencyDetailsProps> = ({ city }) => {
  if (!city) {
    return (
      <div className="bg-slate-800 rounded-lg shadow-lg flex items-center justify-center h-full p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-400">请选择一个城市</h2>
          <p className="text-slate-500 mt-2">
            从左侧列表中选择一个城市以查看其邻接行政区。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-6 h-full flex flex-col">
      <div className="border-b border-slate-700 pb-4 mb-4">
        <div>
          <h2 className="text-3xl font-bold text-white">{city.name}</h2>
          <p className="text-slate-400 font-mono">ADCODE: {city.adcode}</p>
        </div>
      </div>
      <div className="flex-grow overflow-y-auto min-h-0">
        <>
          <h3 className="text-xl font-semibold text-cyan-400 mb-4 sticky top-0 bg-slate-800 py-2">
            邻接市级行政区 ({city.neighbors.length})
          </h3>
          {city.neighbors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {city.neighbors.map((neighbor) => (
                <div
                  key={neighbor.adcode}
                  className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 hover:border-cyan-500 transition-all duration-200 shadow"
                >
                  <p className="font-semibold text-slate-100">{neighbor.name}</p>
                  <p className="text-sm text-slate-400 font-mono">{neighbor.adcode}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 text-center text-slate-500">
              该行政区为岛屿或无陆上邻接市级行政区。
            </div>
          )}
        </>
      </div>
    </div>
  );
};

export default AdjacencyDetails;
