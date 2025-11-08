export default function Topbar() {
  return (
    <header className="header">
      <div className="container row space-between" style={{ paddingTop: 12, paddingBottom: 12 }}>
        <div className="row" style={{ gap: 8 }}>
          <span className="subtle">Environment:</span>
          <strong>Production</strong>
        </div>
        <div className="row">
          <input className="input" placeholder="Search" style={{ width: 260 }} />
          <div className="button ghost" style={{ padding: '10px 12px', borderLeft: '1px solid var(--border)' }}>User</div>
        </div>
      </div>
    </header>
  );
}
