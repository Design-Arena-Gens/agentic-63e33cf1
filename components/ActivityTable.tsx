export default function ActivityTable() {
  const rows = [
    { id: 'TRX-10231', to: 'Acme Ltd', type: 'Fiat / SEPA', amount: '?12,000.00', status: 'Completed' },
    { id: 'TRX-10232', to: '0x9c...f3', type: 'Crypto / Ethereum', amount: '1.24 ETH', status: 'Pending' },
    { id: 'TRX-10233', to: 'Globex GmbH', type: 'Fiat / SWIFT', amount: '$45,200.00', status: 'Completed' },
    { id: 'TRX-10234', to: 'bc1q...p7', type: 'Crypto / Bitcoin', amount: '0.31 BTC', status: 'Failed' }
  ];

  return (
    <section aria-label="Recent activity">
      <div className="h2" style={{ marginBottom: 8 }}>Recent activity</div>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>To</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.to}</td>
              <td>{r.type}</td>
              <td style={{ fontVariantNumeric: 'tabular-nums' }}>{r.amount}</td>
              <td>
                {r.status === 'Completed' && <span style={{ color: 'var(--positive)' }}>{r.status}</span>}
                {r.status === 'Pending' && <span className="muted">{r.status}</span>}
                {r.status === 'Failed' && <span style={{ color: 'var(--negative)' }}>{r.status}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
