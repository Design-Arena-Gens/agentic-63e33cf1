"use client";

import { useMemo, useState } from 'react';

type Mode = 'fiat' | 'crypto';

export default function TransferForm() {
  const [mode, setMode] = useState<Mode>('fiat');
  const [amount, setAmount] = useState<number>(1000);
  const [currency, setCurrency] = useState<string>('USD');
  const [network, setNetwork] = useState<string>('ETH');
  const [method, setMethod] = useState<string>('SWIFT');

  const fee = useMemo(() => {
    if (mode === 'fiat') return Math.max(5, amount * 0.002);
    return Math.max(2, amount * 0.0015);
  }, [amount, mode]);

  const rate = useMemo(() => {
    if (mode === 'crypto') {
      // sample spot rate for display only
      return network === 'ETH' ? 0.0003 : network === 'BTC' ? 0.000016 : 1;
    }
    return 1;
  }, [mode, network]);

  const arrival = useMemo(() => {
    if (mode === 'crypto') return '? 5?15 min';
    return method === 'SEPA' ? 'Same day' : '1?3 days';
  }, [mode, method]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    alert('Transfer submitted (demo UI only)');
  }

  return (
    <section aria-label="Transfer" className="surface" style={{ padding: 16 }}>
      <div className="row space-between" style={{ marginBottom: 12 }}>
        <div className="h2">New Transfer</div>
        <div className="segmented" role="tablist" aria-label="Transfer type">
          <button
            className={`seg-btn ${mode === 'fiat' ? 'active' : ''}`}
            role="tab"
            aria-selected={mode === 'fiat'}
            onClick={() => setMode('fiat')}
          >
            Fiat
          </button>
          <button
            className={`seg-btn ${mode === 'crypto' ? 'active' : ''}`}
            role="tab"
            aria-selected={mode === 'crypto'}
            onClick={() => setMode('crypto')}
          >
            Crypto
          </button>
        </div>
      </div>

      <form onSubmit={submit} className="stack">
        <div style={{ padding: 16 }}>
          <div className="form-row">
            <div className="field">
              <label className="label">From account</label>
              <select className="select">
                <option>Operational ? 1234</option>
                <option>Settlement ? 5678</option>
              </select>
            </div>
            <div className="field">
              <label className="label">Amount</label>
              <div className="row" style={{ gap: 8 }}>
                <input
                  className="input"
                  type="number"
                  min={0}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
                <select className="select" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  {['USD', 'EUR', 'GBP', 'USDT', 'USDC', 'BTC', 'ETH'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {mode === 'fiat' ? (
          <div style={{ padding: 16 }}>
            <div className="form-row">
              <div className="field">
                <label className="label">Beneficiary name</label>
                <input className="input" placeholder="Acme Ltd" />
              </div>
              <div className="field">
                <label className="label">IBAN / Account</label>
                <input className="input" placeholder="DE89 3704 0044 0532 0130 00" />
              </div>
            </div>
            <div className="form-row mt-16">
              <div className="field">
                <label className="label">Method</label>
                <select className="select" value={method} onChange={(e) => setMethod(e.target.value)}>
                  <option value="SWIFT">SWIFT</option>
                  <option value="SEPA">SEPA</option>
                </select>
              </div>
              <div className="field">
                <label className="label">Reference (optional)</label>
                <input className="input" placeholder="Invoice 1842" />
              </div>
            </div>
          </div>
        ) : (
          <div style={{ padding: 16 }}>
            <div className="form-row">
              <div className="field">
                <label className="label">To address</label>
                <input className="input" placeholder="0x..." />
              </div>
              <div className="field">
                <label className="label">Network</label>
                <select className="select" value={network} onChange={(e) => setNetwork(e.target.value)}>
                  <option value="ETH">Ethereum</option>
                  <option value="BTC">Bitcoin</option>
                  <option value="TRON">Tron</option>
                </select>
              </div>
            </div>
            <div className="mt-16 subtle">Spot rate est.: 1 {currency} ? {rate} {network}</div>
          </div>
        )}

        <div className="row space-between" style={{ padding: 16, background: '#fafafa' }}>
          <div className="row" style={{ gap: 24 }}>
            <div className="subtle">Fee</div>
            <div>${fee.toFixed(2)}</div>
            <div className="subtle">Est. arrival</div>
            <div>{arrival}</div>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button className="button ghost" type="button">Save as draft</button>
            <button className="button primary" type="submit">Send</button>
          </div>
        </div>
      </form>
    </section>
  );
}
