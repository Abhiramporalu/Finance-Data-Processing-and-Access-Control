import { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';
import { IndianRupee, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface SummaryData {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
  categoryTotals: Record<string, number>;
}

export const Dashboard = () => {
  const [data, setData] = useState<SummaryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await api.get('/dashboard/summary');
        setData(response.data);
      } catch (err) {
        console.error('Failed to fetch summary');
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) {
    return <div className="animate-fade-in">Loading dashboard...</div>;
  }

  if (!data) return <div>Failed to load data.</div>;

  return (
    <div className="animate-fade-in">
      <h1 className="mb-6" style={{ fontSize: '2rem', fontWeight: 700 }}>Overview</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div className="glass-panel">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-muted" style={{ fontWeight: 500 }}>Total Balance</h3>
            <div style={{ padding: '8px', background: 'rgba(59, 130, 246, 0.2)', borderRadius: '8px' }}>
              <Wallet size={20} className="text-primary" />
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>₹{data.netBalance.toLocaleString()}</h2>
        </div>

        <div className="glass-panel">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-muted" style={{ fontWeight: 500 }}>Total Income</h3>
            <div style={{ padding: '8px', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '8px' }}>
              <TrendingUp size={20} className="text-success" />
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>₹{data.totalIncome.toLocaleString()}</h2>
        </div>

        <div className="glass-panel">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-muted" style={{ fontWeight: 500 }}>Total Expenses</h3>
            <div style={{ padding: '8px', background: 'rgba(239, 68, 68, 0.2)', borderRadius: '8px' }}>
              <TrendingDown size={20} className="text-danger" />
            </div>
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>₹{data.totalExpenses.toLocaleString()}</h2>
        </div>
      </div>

      <h2 className="mb-6" style={{ fontSize: '1.5rem', fontWeight: 600 }}>Category Breakdown</h2>
      <div className="glass-panel">
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {Object.entries(data.categoryTotals).map(([category, amount], index) => (
            <li key={category} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: index < Object.entries(data.categoryTotals).length - 1 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ fontWeight: 500 }}>{category}</span>
              <span className={amount >= 0 ? "text-success" : "text-danger"} style={{ fontWeight: 600 }}>
                {amount >= 0 ? '+' : ''}₹{amount.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
