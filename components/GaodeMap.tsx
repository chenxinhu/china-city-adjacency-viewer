// Fix: Added a triple-slash directive to explicitly include the AMap type definitions.
// This resolves the TypeScript error where 'AMAPLoader' was not found on the
// window object because the declaration file was not being automatically discovered.
/// <reference path="../amap.d.ts" />

import React, { useEffect, useRef, useState } from 'react';
import { CityAdjacency } from '../types';

interface GaodeMapProps {
  city: CityAdjacency;
}

const AMAP_API_KEY = process.env.VITE_GAODE_MAP_KEY;

const GaodeMap: React.FC<GaodeMapProps> = ({ city }) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<AMap.Map | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!AMAP_API_KEY) {
      setError('高德地图 API Key 未配置。请在环境中设置 VITE_GAODE_MAP_KEY。');
      setLoading(false);
      return;
    }

    if (!mapContainer.current) return;

    let isMounted = true;

    const initMap = () => {
      window.AMAPLoader.load({
        key: AMAP_API_KEY,
        version: "2.0",
        plugins: ['AMap.DistrictSearch'],
      }).then((AMap) => {
        if (!isMounted || !mapContainer.current) return;
        
        mapInstance.current = new AMap.Map(mapContainer.current, {
          zoom: 6,
          mapStyle: 'amap://styles/darkblue',
        });

        const districtSearch = new AMap.DistrictSearch({
          subdistrict: 0,
          extensions: 'all',
          level: 'city',
        });

        const cityListToSearch = [city, ...city.neighbors];
        const searchPromises = cityListToSearch.map(c => new Promise<AMap.Polygon | null>((resolve) => {
          districtSearch.search(c.adcode, (status, result) => {
            if (status === 'complete' && result.info === 'OK' && result.districtList.length > 0) {
              const bounds = result.districtList[0].boundaries;
              const isSelectedCity = c.adcode === city.adcode;
              const polygon = new AMap.Polygon({
                path: bounds,
                strokeColor: isSelectedCity ? '#22d3ee' : '#34d399', // cyan for selected, green for neighbors
                strokeWeight: 2,
                fillColor: isSelectedCity ? '#22d3ee' : '#34d399',
                fillOpacity: 0.3,
              });
              resolve(polygon);
            } else {
              resolve(null);
            }
          });
        }));

        Promise.all(searchPromises).then(results => {
          if (!isMounted || !mapInstance.current) return;

          const polygons = results.filter((p): p is AMap.Polygon => p !== null);
          
          if (polygons.length > 0) {
            mapInstance.current.add(polygons);
            mapInstance.current.setFitView(polygons, false, [120, 120, 120, 120], 10);
          }
          setLoading(false);
        });

      }).catch(e => {
        console.error(e);
        setError('高德地图加载失败，请检查网络连接或 API Key。');
        setLoading(false);
      });
    };

    const checkLoader = (retries = 0) => {
      if (window.AMAPLoader) {
        initMap();
      } else if (retries < 50) { // Retry for 5 seconds
        setTimeout(() => checkLoader(retries + 1), 100);
      } else {
        setError('高德地图加载器脚本未能加载。请检查您的网络连接或浏览器插件（如广告拦截器）。');
        setLoading(false);
      }
    };

    checkLoader();

    return () => {
      isMounted = false;
      if (mapInstance.current) {
        mapInstance.current.destroy();
        mapInstance.current = null;
      }
    };
  }, [city]);

  return (
    <div className="h-full w-full relative rounded-lg overflow-hidden border border-slate-700">
      {loading && (
         <div className="absolute inset-0 bg-slate-800 flex items-center justify-center z-10">
          <div className="text-center">
            <svg className="animate-spin h-8 w-8 text-cyan-400 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-slate-400">正在加载地图并绘制边界...</p>
          </div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 bg-slate-800 flex items-center justify-center z-10 p-4">
          <p className="text-center text-red-400">{error}</p>
        </div>
      )}
      <div ref={mapContainer} className="h-full w-full" />
    </div>
  );
};

export default GaodeMap;