import { useState, useContext } from 'react';
import { AuthContext, api } from '../context/AuthContext';
import { UserPlus, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Register = () => {
  const { login } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'ANALYST' | 'VIEWER'>('VIEWER');
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/register', { name, email, password, role });
      const { token, user } = response.data;
      login(token, user);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to register');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center" style={{ minHeight: '100vh', padding: '20px' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '450px' }}>
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center justify-center mb-4" style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '16px', borderRadius: '50%' }}>
             <UserPlus size={32} className="text-success" />
          </div>
          <h2>Create an Account</h2>
          <p className="text-muted text-center" style={{ marginTop: '8px' }}>
            Sign up to access the Finance Dashboard
          </p>
        </div>

        {error && (
          <div className="glass-panel text-danger" style={{ padding: '12px', marginBottom: '16px', borderColor: 'var(--danger)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input 
              type="text" 
              className="input-field" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input 
              type="email" 
              className="input-field" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="input-group">
            <label className="input-label">Password</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input 
                type={showPassword ? 'text' : 'password'} 
                className="input-field" 
                style={{ width: '100%', paddingRight: '40px' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                minLength={6}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '10px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0, display: 'flex' }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Select Role</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button 
                  type="button"
                  className={`btn ${role === 'VIEWER' ? '' : 'btn-secondary'}`}
                  style={{ flex: 1 }}
                  onClick={() => setRole('VIEWER')}
                >
                  Viewer
                </button>
                <button 
                  type="button"
                  className={`btn ${role === 'ANALYST' ? '' : 'btn-secondary'}`}
                  style={{ flex: 1 }}
                  onClick={() => setRole('ANALYST')}
                >
                  Analyst
                </button>
                <button 
                  type="button"
                  className={`btn ${role === 'ADMIN' ? '' : 'btn-secondary'}`}
                  style={{ flex: 1 }}
                  onClick={() => setRole('ADMIN')}
                >
                  Admin
                </button>
            </div>
          </div>

          <button type="submit" className="btn" style={{ width: '100%', marginTop: '16px' }} disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>
            Already have an account? <Link to="/login" className="text-primary" style={{ fontWeight: 500 }}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
