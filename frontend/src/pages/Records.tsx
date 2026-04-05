import { useState, useEffect, useContext } from 'react';
import { api, AuthContext } from '../context/AuthContext';
import { Trash2, Plus, Pencil } from 'lucide-react';

interface RecordType {
  _id: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  date: string;
  description: string;
  createdBy: { name: string; email: string };
}

export const Records = () => {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === 'ADMIN';

  const [records, setRecords] = useState<RecordType[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'INCOME' | 'EXPENSE'>('EXPENSE');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const res = await api.get('/records');
      setRecords(res.data);
    } catch (err) {
      console.error('Failed to fetch records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;

    try {
      const payload = {
        amount: Number(amount),
        type,
        category,
        date: new Date(date).toISOString(),
        description
      };

      if (editingId) {
        await api.put(`/records/${editingId}`, payload);
      } else {
        await api.post('/records', payload);
      }

      // Reset form
      cancelEdit();
      fetchRecords();
    } catch (err) {
      console.error('Failed to save record');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setAmount('');
    setCategory('');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    setType('EXPENSE');
  };

  const handleEdit = (r: RecordType) => {
    setEditingId(r._id);
    setAmount(String(r.amount));
    setType(r.type);
    setCategory(r.category);
    setDate(new Date(r.date).toISOString().split('T')[0]);
    setDescription(r.description || '');
  };

  const handleDelete = async (id: string) => {
    if (!isAdmin) return;
    if (!confirm('Are you sure you want to delete this record?')) return;

    try {
      await api.delete(`/records/${id}`);
      fetchRecords();
    } catch (err) {
      console.error('Failed to delete record');
    }
  };

  if (loading) {
    return <div className="animate-fade-in">Loading records...</div>;
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Financial Records</h1>
      </div>

      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
        
        {/* Table Area */}
        <div style={{ flex: '1 1 600px' }}>
          <div className="glass-panel table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Type</th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {records.map(r => (
                  <tr key={r._id}>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td>{r.category}</td>
                    <td>{r.description || '-'}</td>
                    <td style={{ fontWeight: 600 }}>₹{r.amount.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${r.type === 'INCOME' ? 'badge-income' : 'badge-expense'}`}>
                        {r.type}
                      </span>
                    </td>
                    {isAdmin && (
                      <td>
                        <button 
                          className="btn btn-secondary text-primary" 
                          style={{ padding: '6px', marginRight: '8px' }}
                          onClick={() => handleEdit(r)}
                        >
                          <Pencil size={16} />
                        </button>
                        <button 
                          className="btn btn-secondary text-danger" 
                          style={{ padding: '6px' }}
                          onClick={() => handleDelete(r._id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
                {records.length === 0 && (
                  <tr>
                    <td colSpan={isAdmin ? 6 : 5} className="text-center text-muted">No records found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Form (Admin Only) */}
        {isAdmin && (
          <div style={{ width: '350px' }}>
            <div className="glass-panel" style={{ position: 'sticky', top: '32px' }}>
              <div className="flex items-center gap-2 mb-6">
                {editingId ? <Pencil size={20} className="text-primary" /> : <Plus size={20} className="text-primary" />}
                <h3 style={{ margin: 0 }}>{editingId ? 'Update Record' : 'Add Record'}</h3>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label className="input-label">Type</label>
                  <select className="input-field" value={type} onChange={(e) => setType(e.target.value as any)}>
                    <option value="EXPENSE">Expense</option>
                    <option value="INCOME">Income</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Amount</label>
                  <input type="number" className="input-field" value={amount} onChange={(e) => setAmount(e.target.value)} required min="1" />
                </div>
                <div className="input-group">
                  <label className="input-label">Category</label>
                  <input type="text" className="input-field" value={category} onChange={(e) => setCategory(e.target.value)} required />
                </div>
                <div className="input-group">
                  <label className="input-label">Date</label>
                  <input type="date" className="input-field" value={date} onChange={(e) => setDate(e.target.value)} required />
                </div>
                <div className="input-group">
                  <label className="input-label">Description (Optional)</label>
                  <textarea className="input-field" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
                </div>
                <button type="submit" className="btn" style={{ width: '100%', marginTop: '8px' }}>
                  {editingId ? 'Update Record' : 'Save Record'}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-secondary" style={{ width: '100%', marginTop: '8px' }} onClick={cancelEdit}>
                    Cancel
                  </button>
                )}
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
