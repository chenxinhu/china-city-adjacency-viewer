
export interface Neighbor {
  name: string;
  adcode: string;
}

export interface CityAdjacency {
  name: string;
  adcode: string;
  neighbors: Neighbor[];
}
