import { useState } from 'react';
import { connections, shortestRoute, stations, type Station } from '../data/routes';

const station = (id: Station) => stations.find(item => item.id === id)!;

export default function Playground() {
  const [source, setSource] = useState<Station>('A');
  const [destination, setDestination] = useState<Station>('F');
  const [count, setCount] = useState(0);
  const result = shortestRoute(source, destination);
  const done = count >= result.steps.length;
  const current = result.steps[count - 1];
  const route = done ? result.path : [];
  const visited = new Set(result.steps.slice(0, count).map(step => step.station));
  const routeEdge = (a: Station, b: Station) => route.some((id, i) => id === a && route[i + 1] === b || id === b && route[i + 1] === a);

  return <section id="top" className="section case-page">
    <div className="section-shell">
      <a className="text-action" href="/#playground">Back to portfolio</a>
      <p className="section-kicker">Engineering playground / Educational simulations</p>
      <h1>Shortest path lab.</h1>
      <p className="case-lede">Dijkstra’s algorithm repeatedly settles the station with the lowest known cost. It works here because every connection has a nonnegative weight. The graph uses sample stations and travel costs.</p>
      <div className="lab-panel">
        <div className="lab-controls">
          <label>Source<select value={source} onChange={event => { setSource(event.target.value as Station); setCount(0); }}>{stations.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <label>Destination<select value={destination} onChange={event => { setDestination(event.target.value as Station); setCount(0); }}>{stations.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <button className="button button-primary" type="button" disabled={done} onClick={() => setCount(count + 1)}>{count ? 'Next step' : 'Start exploration'}</button>
          <button className="button button-secondary" type="button" disabled={done} onClick={() => setCount(result.steps.length)}>Show shortest path</button>
          <button className="button button-secondary" type="button" onClick={() => { setSource('A'); setDestination('F'); setCount(0); }}>Reset</button>
        </div>
        <svg className="route-graph" viewBox="0 0 570 265" role="img" aria-label="Weighted sample network. Connection weights and exploration results are listed below.">
          {connections.map(([a, b, weight]) => {
            const from = station(a);
            const to = station(b);
            return <g key={a + b} className={routeEdge(a, b) ? 'active-edge' : ''}><line x1={from.x} y1={from.y} x2={to.x} y2={to.y} /><text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 7}>{weight}</text></g>;
          })}
          {stations.map(item => <g key={item.id} className={route.includes(item.id) ? 'path-node' : visited.has(item.id) ? 'visited-node' : ''}>
            <circle cx={item.x} cy={item.y} r="15" /><text className="node-label" x={item.x} y={item.y + 5}>{item.id}</text><text className="node-name" x={item.x} y={item.y + 33}>{item.name}</text>
          </g>)}
        </svg>
        <p role="status">{done ? result.cost === null ? 'No route connects these stations.' : 'Total cost: ' + result.cost + ' · ' + route.map(id => station(id).name).join(' → ') : current ? 'Step ' + count + ' · Settled ' + station(current.station).name + ' at cost ' + current.cost : 'Choose two stations and start exploring.'}</p>
        <details><summary>Graph weights and exploration log</summary><p>{connections.map(([a, b, cost]) => station(a).name + ' to ' + station(b).name + ': ' + cost).join(' · ')}</p>
          <ol>{result.steps.slice(0, count).map(step => <li key={step.station}>{station(step.station).name} at cost {step.cost}</li>)}</ol>
        </details>
      </div>
      <div className="simulation-grid"><SeatSimulation /><OrderSimulation /></div>
    </div>
  </section>;
}

function SeatSimulation() {
  const [winner, setWinner] = useState<string | null>(null);
  const [status, setStatus] = useState('Seat A7 is free.');
  function reserve(customer: string) {
    if (!winner) setWinner(customer);
    setStatus(winner ? (winner === customer ? customer + ' already holds A7.' : customer + ' was declined. A7 is held by ' + winner + '.') : customer + ' reserved A7.');
  }
  return <section className="lab-panel"><h2>One seat, two requests</h2><p>Try both buyers. This local simulation models the outcome of an atomic reservation.</p>
    <div className="case-actions">{['Buyer A', 'Buyer B'].map(customer => <button type="button" className="button button-secondary" key={customer} onClick={() => reserve(customer)}>{customer}</button>)}<button type="button" className="button button-secondary" onClick={() => { setWinner(null); setStatus('Seat A7 is free.'); }}>Release seat</button></div><p role="status">{status}</p>
  </section>;
}

const orderSteps = ['Validate order', 'Reserve inventory', 'Check fraud risk', 'Calculate price', 'Dispatch order'];

function OrderSimulation() {
  const [step, setStep] = useState(0);
  const [flagged, setFlagged] = useState(false);
  const held = flagged && step >= 3;
  const finished = step === orderSteps.length;
  return <section className="lab-panel"><h2>Order pipeline</h2><p>Compare a standard order with a flagged order that releases its inventory reservation.</p>
    <label><input type="checkbox" checked={flagged} disabled={step > 0} onChange={event => setFlagged(event.target.checked)} /> Flag order for review</label>
    <ol>{orderSteps.slice(0, step).map(label => <li key={label}>{label}</li>)}</ol>
    <div className="case-actions"><button type="button" className="button button-secondary" disabled={held || finished} onClick={() => setStep(step + 1)}>{step ? 'Run next stage' : 'Start order'}</button><button type="button" className="button button-secondary" onClick={() => { setStep(0); setFlagged(false); }}>Reset order</button></div>
    <p role="status">{held ? 'Order held for review. Inventory released.' : finished ? 'Order dispatched.' : 'Next: ' + orderSteps[step]}</p>
  </section>;
}
