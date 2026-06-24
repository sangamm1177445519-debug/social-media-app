import React from 'react';
import { Link } from 'react-router-dom';
import { Home, User, LogOut } from 'lucide-react';

function Sidebar({ user, handleLogout }) {
  return (
    <div className="sidebar">
      <h2 style={{ color: 'var(--primary)', marginBottom: '30px', paddingLeft: '12px' }}>SocialApp</h2>
      
      <nav>
        <Link to="/" className="nav-item">
          <Home size={24} />
          <span className="nav-text">Home</span>
        </Link>

        <div className="nav-item" style={{ cursor: 'pointer' }} onClick={() => alert('Profile feature coming soon!')}>
          <User size={24} />
          <span className="nav-text">Profile</span>
        </div>

        <div className="nav-item" style={{ cursor: 'pointer', color: '#e0245e' }} onClick={handleLogout}>
          <LogOut size={24} />
          <span className="nav-text">Logout</span>
        </div>
      </nav>

      <div style={{ marginTop: '40px', padding: '10px' }}>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Logged in as:</p>
        <p style={{ fontWeight: 'bold', wordBreak: 'break-all' }}>@{user.username}</p>
      </div>
    </div>
  );
}

export default Sidebar;