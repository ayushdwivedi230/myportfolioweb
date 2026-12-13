import { expect, it } from 'vitest';
import { shortestRoute } from './routes';

it('finds and reconstructs the minimum cost route', () => {
  const result = shortestRoute('A', 'F');
  expect(result.path).toEqual(['A', 'C', 'B', 'D', 'E', 'F']);
  expect(result.cost).toBe(12);
  expect(result.steps.map(step => step.cost)).toEqual([0, 2, 3, 8, 10, 12]);
});

it('handles a route back to the source and a disconnected endpoint', () => {
  expect(shortestRoute('A', 'A').path).toEqual(['A']);
  expect(shortestRoute('A', 'F', []).cost).toBeNull();
});
