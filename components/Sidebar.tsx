export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary">
      <div style={{ padding: 16, borderBottom: '1px solid var(--border)' }}>
        <div className="h2" style={{ letterSpacing: '-0.01em' }}>ArcPay</div>
        <div className="subtle" style={{ fontSize: 12 }}>Payment Services Provider</div>
      </div>
      <nav style={{ padding: 8 }}>
        {[
          { label: 'Dashboard' },
          { label: 'Transfers' },
          { label: 'Beneficiaries' },
          { label: 'Accounts' },
          { label: 'Settings' }
        ].map((item) => (
          <a
            key={item.label}
            className="row"
            style={{
              padding: '10px 12px',
              borderBottom: '1px solid var(--border)',
              textDecoration: 'none',
              color: 'inherit'
            }}
            href="#"
          >
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
