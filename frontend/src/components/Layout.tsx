import { useContext } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Receipt, LogOut, Shield } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

export const Layout = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="flex items-center gap-4 mb-6">
          <div className="glass-panel flex items-center justify-center" style={{ padding: '8px', borderRadius: '8px' }}>
            <Shield size={24} className="text-primary" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>FinDash</h2>
            <p className="text-muted" style={{ fontSize: '0.8rem' }}>Secure Analytics</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          {(user?.role === 'ADMIN' || user?.role === 'ANALYST') && (
            <NavLink to="/records" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Receipt size={18} />
              Records
            </NavLink>
          )}
        </nav>

        <div style={{ marginTop: 'auto' }}>
          <div className="glass-panel" style={{ padding: '16px', marginBottom: '16px' }}>
            <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user?.name}</p>
            <p className="text-muted" style={{ fontSize: '0.8rem', textTransform: 'capitalize' }}>
              Role: <span className="text-primary">{user?.role.toLowerCase()}</span>
            </p>
          </div>
          <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={logout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};
