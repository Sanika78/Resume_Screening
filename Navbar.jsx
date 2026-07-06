import { Search, Bell, ChevronDown, Sparkles } from 'lucide-react';

function Navbar({ searchTerm, setSearchTerm }) {
  return (
    <header className="navbar">
      <div className="navbar__search">
        <Search size={16} />
        <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search candidates" />
      </div>
      <div className="navbar__actions">
        <button className="icon-btn"><Bell size={18} /></button>
        <div className="profile-pill">
          <div className="avatar">HR</div>
          <div>
            <p className="profile-name">Mina Chen</p>
            <p className="profile-role">Talent Lead</p>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
