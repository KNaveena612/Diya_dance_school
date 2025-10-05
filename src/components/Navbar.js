import React from 'react';
import logo from '../logo.png';

const Navbar = ({ setPage, currentPage }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'about', label: 'About Us' },
    { id: 'login', label: 'Login' },
  ];

  return (
    <nav style={{
      backgroundColor: '#0a2540',
      color: 'white',
      padding: '0.5rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => setPage('home')}>
        <img src={logo} alt="Diya Dance Academy Logo" style={{ height: 40, marginRight: 10 }} />
        <h2 style={{ margin: 0 }}>Diya Dance Academy</h2>
      </div>
      <ul style={{ listStyle: 'none', display: 'flex', gap: '1.5rem', margin: 0 }}>
        {navItems.map(item => (
          <li
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              cursor: 'pointer',
              fontWeight: currentPage === item.id ? 'bold' : 'normal',
              borderBottom: currentPage === item.id ? '2px solid #3b82f6' : 'none',
              paddingBottom: '2px',
            }}
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && setPage(item.id)}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;