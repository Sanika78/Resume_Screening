import { LayoutGrid, FileText, FileSearch2, BarChart3, FileSpreadsheet, Settings } from 'lucide-react';

function Sidebar({ navigation, activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand-block">
        <div className="brand-icon">AI</div>
        <div>
          <p className="brand-name">HireFlow</p>
          <p className="brand-subtitle">ATS Intelligence</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navigation.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="sidebar-footer">
        <div className="tiny-card">
          <p>Hiring Pulse</p>
          <strong>92% ready</strong>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
