export default function Balances() {
  return (
    <section aria-label="Balances" className="surface" style={{ padding: 16 }}>
      <div className="h2" style={{ marginBottom: 12 }}>Balances</div>
      <div className="stack">
        {[ 
          { label: 'USD Operational', amount: '$128,540.12' },
          { label: 'EUR Settlement', amount: '?84,233.44' },
          { label: 'USDC Treasury', amount: '1,245,000 USDC' },
          { label: 'BTC Custody', amount: '42.12 BTC' }
        ].map((b) => (
          <div key={b.label} className="row space-between" style={{ padding: 16 }}>
            <div>{b.label}</div>
            <div style={{ fontVariantNumeric: 'tabular-nums' }}>{b.amount}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
