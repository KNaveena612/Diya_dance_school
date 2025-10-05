import React from 'react';

const Signup = ({ setPage }) => {
  return (
    <section
      aria-label="Signup Page"
      style={{
        maxWidth: 400,
        margin: '4rem auto',
        padding: '2rem',
        borderRadius: '12px',
        backgroundColor: '#f9fafb',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
      }}
    >
      <h1 style={{ marginBottom: '1.5rem', color: '#1e3a8a' }}>Signup</h1>

      <form>
        {/* Name */}
        <label
          htmlFor="name"
          style={{
            display: 'block',
            textAlign: 'left',
            marginBottom: '0.3rem',
            fontWeight: '500',
          }}
        >
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          style={{
            width: '100%',
            padding: '0.8rem',
            border: '1px solid #ccc',
            borderRadius: '8px',
            marginBottom: '1.2rem',
            outline: 'none',
          }}
        />

        {/* Email */}
        <label
          htmlFor="email"
          style={{
            display: 'block',
            textAlign: 'left',
            marginBottom: '0.3rem',
            fontWeight: '500',
          }}
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          style={{
            width: '100%',
            padding: '0.8rem',
            border: '1px solid #ccc',
            borderRadius: '8px',
            marginBottom: '1.2rem',
            outline: 'none',
          }}
        />

        {/* Password */}
        <label
          htmlFor="password"
          style={{
            display: 'block',
            textAlign: 'left',
            marginBottom: '0.3rem',
            fontWeight: '500',
          }}
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          style={{
            width: '100%',
            padding: '0.8rem',
            border: '1px solid #ccc',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            outline: 'none',
          }}
        />

        {/* ✅ Styled Signup Button */}
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '0.9rem',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background 0.3s ease',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#2563eb')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#3b82f6')}
        >
          Signup
        </button>
      </form>

      <p style={{ marginTop: '1.5rem', fontSize: '0.95rem' }}>
        Already have an account?{' '}
        <button
          onClick={() => setPage('login')}
          style={{
            background: 'none',
            border: 'none',
            color: '#3b82f6',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Login
        </button>
      </p>
    </section>
  );
};

export default Signup;
