// amap.d.ts

// Fix: Moved the `AMap` namespace into the `declare global` block. Because this file
// is treated as a module (due to `export {}`), any declarations intended to be
// globally accessible must be placed inside a `declare global` block. This resolves
// the "Cannot find namespace 'AMap'" errors.
declare global {
  // Extend the window object to include AMapLoader
  interface Window {
    AMAPLoader: {
      load(options: {
        key: string;
        version: string;
        plugins?: string[];
        AMapUI?: {
          version: string;
          plugins?: string[];
        };
        Loca?: {
          version: string;
        };
      }): Promise<typeof AMap>;
    };
  }

  namespace AMap {
    class Map {
      constructor(container: string | HTMLElement, opts?: MapOptions);
      add(overlays: any | any[]): void;
      remove(overlays: any | any[]): void;
      destroy(): void;
      setFitView(
        overlayList?: any[],
        immediately?: boolean,
        avoid?: [number, number, number, number],
        maxZoom?: number
      ): void;
      on(event: string, handler: (...args: any[]) => void): void;
    }

    interface MapOptions {
      viewMode?: '2D' | '3D';
      zoom?: number;
      center?: [number, number];
      mapStyle?: string;
      [key: string]: any;
    }

    class Polygon {
      constructor(opts?: PolygonOptions);
    }

    interface PolygonOptions {
      path: number[][] | number[][][];
      strokeColor?: string;
      strokeOpacity?: number;
      strokeWeight?: number;
      fillColor?: string;
      fillOpacity?: number;
      [key: string]: any;
    }

    class DistrictSearch {
      constructor(opts: DistrictSearchOptions);
      search(
        keyword: string,
        callback: (
          status: 'complete' | 'error' | 'no_data',
          result: DistrictSearchResult
        ) => void
      ): void;
    }

    interface DistrictSearchOptions {
      level?: 'country' | 'province' | 'city' | 'district';
      extensions?: 'base' | 'all';
      subdistrict?: 0 | 1 | 2 | 3;
      [key: string]: any;
    }

    interface DistrictSearchResult {
      info: string;
      districtList: District[];
    }

    interface District {
      adcode: string;
      name: string;
      center: LngLat;
      boundaries: number[][][];
      [key: string]: any;
    }

    class LngLat {
      constructor(lng: number, lat: number);
      getLng(): number;
      getLat(): number;
    }
  }
}

// Fix: Add an empty export to treat this file as a module. This allows `declare global`
// to correctly augment the global Window type for `AMAPLoader`.
export {};
