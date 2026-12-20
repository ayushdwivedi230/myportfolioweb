import { useState } from 'react';

export default function Playground() {
  return <section id="top" className="section case-page">
    <div className="section-shell">
      <a className="text-action" href="/#playground">Back to portfolio</a>
      <p className="section-kicker">Engineering playground / Educational simulations</p>
      <h1>Workflow lab.</h1>
      <p className="case-lede">Explore two local simulations inspired by BookMyTix and OrderFlow.</p>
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
