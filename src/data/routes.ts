export const stations = [
  { id: 'A', name: 'North Gate', x: 55, y: 75 },
  { id: 'B', name: 'Market', x: 185, y: 42 },
  { id: 'C', name: 'Museum', x: 180, y: 180 },
  { id: 'D', name: 'Central', x: 320, y: 108 },
  { id: 'E', name: 'Riverside', x: 375, y: 215 },
  { id: 'F', name: 'East Gate', x: 510, y: 98 },
] as const;

export const connections = [
  ['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5],
  ['C', 'D', 8], ['C', 'E', 10], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 2],
] as const;
export type Station = typeof stations[number]['id'];
type Edge = readonly [Station, Station, number];

export function shortestRoute(source: Station, destination: Station, edges: readonly Edge[] = connections) {
  const remaining = new Set<Station>(stations.map(station => station.id));
  const distances = new Map<Station, number>([[source, 0]]);
  const previous = new Map<Station, Station>();
  const steps: { station: Station; cost: number }[] = [];
  const distance = (id: Station) => distances.get(id) ?? Infinity;

  while (remaining.size) {
    const current = [...remaining].reduce((best, id) => distance(id) < distance(best) ? id : best);
    const cost = distance(current);
    if (!Number.isFinite(cost)) break;
    remaining.delete(current);
    steps.push({ station: current, cost });
    if (current === destination) break;
    for (const [a, b, weight] of edges) {
      const neighbor = a === current ? b : b === current ? a : undefined;
      if (neighbor && remaining.has(neighbor) && cost + weight < distance(neighbor)) {
        distances.set(neighbor, cost + weight);
        previous.set(neighbor, current);
      }
    }
  }
  const path: Station[] = [];
  if (steps.at(-1)?.station === destination) {
    for (let id: Station | undefined = destination; id; id = previous.get(id)) path.unshift(id);
  }
  return { steps, path, cost: path.length ? distance(destination) : null };
}
