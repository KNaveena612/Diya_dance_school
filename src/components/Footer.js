import React from 'react';

const Footer = ({ setPage }) => {
  // Style for footer links (buttons)
  const linkStyle = {
    background: 'none',
    border: 'none',
    color: '#3b82f6',
    cursor: 'pointer',
    padding: 0,
    fontWeight: '600',
    margin: '0 0.5rem',
    fontSize: '1rem',
  };

  return (
    <footer
      style={{
        backgroundColor: '#0a2540',
        color: 'white',
        padding: '1rem 2rem',
        textAlign: 'center',
        position: 'relative',
        bottom: 0,
        width: '100%',
        flexShrink: 0,
      }}
    >
      <p style={{ margin: '0.5rem 0' }}>
        &copy; {new Date().getFullYear()} Diya Dance Academy. All rights reserved.
      </p>
      <p style={{ margin: '0.5rem 0' }}>
        <button onClick={() => setPage('privacy')} style={linkStyle}>
          Privacy Policy
        </button>
        |
        <button onClick={() => setPage('terms')} style={linkStyle}>
          Terms & Conditions
        </button>
        |
        <button onClick={() => setPage('feedback')} style={linkStyle}>
          Feedback Form
        </button>
      </p>
    </footer>
  );
};

export default Footer;
