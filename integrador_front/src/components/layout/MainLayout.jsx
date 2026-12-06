import { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './MainLayout.css';

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['USER', 'ADMIN'] },
  { path: '/sensores', label: 'Sensores', icon: '📡', roles: ['USER', 'ADMIN'] },
  { path: '/leituras', label: 'Leituras', icon: '📈', roles: ['USER', 'ADMIN'] },
  { path: '/manutencoes', label: 'Manutenções', icon: '🔧', roles: ['USER', 'ADMIN'] },
  { path: '/perfil', label: 'Meu Perfil', icon: '👤', roles: ['USER', 'ADMIN'] },
  { path: '/microcontroladores', label: 'Microcontroladores', icon: '🖥️', roles: ['ADMIN'] },
  { path: '/modelos-equipamentos', label: 'Modelos Equip.', icon: '📦', roles: ['ADMIN'] },
  { path: '/modelos-sensores', label: 'Modelos Sensores', icon: '📋', roles: ['ADMIN'] },
  { path: '/locais', label: 'Locais', icon: '📍', roles: ['ADMIN'] },
  { path: '/usuarios', label: 'Usuários', icon: '👥', roles: ['ADMIN'] },
  { path: '/auditoria', label: 'Auditoria', icon: '📋', roles: ['ADMIN'] },
];

export default function MainLayout() {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const filteredItems = menuItems.filter(item =>
    item.roles.includes(user?.tipo_usuario || 'USER')
  );

  // Sync collapsed state with main-content class
  useEffect(() => {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.classList.toggle('sidebar-collapsed', sidebarCollapsed);
    }
  }, [sidebarCollapsed]);

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed(prev => !prev);
  };

  const handleMobileMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const sidebarClasses = ['sidebar'];
  if (sidebarOpen) sidebarClasses.push('open');
  if (sidebarCollapsed) sidebarClasses.push('collapsed');

  return (
    <div className="main-layout">
      <aside className={sidebarClasses.join(' ')}>
        <div className="sidebar-header">
          <h1>🏙️ Cidade Inteligente</h1>
          <button
            className="sidebar-toggle"
            onClick={toggleSidebarCollapse}
            aria-label={sidebarCollapsed ? 'Expandir menu' : 'Colapsar menu'}
            title={sidebarCollapsed ? 'Expandir menu' : 'Colapsar menu'}
          >
            {sidebarCollapsed ? '›' : '‹'}
          </button>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {filteredItems.map(item => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  end={item.path === '/dashboard'}
                  onClick={handleSidebarClose}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <span className="user-name">{user?.username}</span>
            <span className={`user-role ${user?.tipo_usuario?.toLowerCase()}`}>{user?.tipo_usuario}</span>
          </div>
          <button className="btn btn-outline btn-sm" onClick={logout}>Sair</button>
        </div>
      </aside>

      <div className="main-content">
        <header className="top-header">
          <button className="menu-toggle" onClick={handleMobileMenuClick} aria-label="Abrir menu">
            ☰
          </button>
          <h2 className="page-title">
            {filteredItems.find(i => location.pathname.startsWith(i.path))?.label || 'Dashboard'}
          </h2>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </div>

      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={handleSidebarClose} />
      )}
    </div>
  );
}