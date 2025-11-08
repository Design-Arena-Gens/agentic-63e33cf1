import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import TransferForm from '../components/TransferForm';
import Balances from '../components/Balances';
import ActivityTable from '../components/ActivityTable';

export default function Page() {
  return (
    <div className="app-shell">
      <Sidebar />
      <Topbar />
      <main className="main">
        <div className="container">
          <div className="row space-between" style={{ marginBottom: 16 }}>
            <div className="h1">Transfers</div>
            <div className="subtle">ArcPay PSP</div>
          </div>
          <div className="grid cols-2">
            <TransferForm />
            <Balances />
          </div>
          <div className="mt-24">
            <ActivityTable />
          </div>
        </div>
      </main>
    </div>
  );
}
