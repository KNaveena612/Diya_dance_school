import React, { useState } from 'react';

const EnquiryForm = () => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const toggleForm = () => setOpen(!open);

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <button
        onClick={toggleForm}
        aria-label="Open enquiry form"
        style={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          backgroundColor: '#3b82f6',
          borderRadius: '50%',
          width: 50,
          height: 50,
          fontSize: 24,
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          zIndex: 1001,
        }}
        title="Enquiry Form"
      >
        ✉️
      </button>

      {open && (
        <div
          style={{
            position: 'fixed',
            bottom: 80,
            right: 20,
            width: 320,
            backgroundColor: 'white',
            boxShadow: '0 0 10px rgba(0,0,0,0.3)',
            borderRadius: 8,
            padding: '1rem',
            zIndex: 1001,
          }}
          aria-label="Enquiry form"
        >
          <h3>Enquiry Form</h3>
          {submitted ? (
            <p style={{ color: 'green' }}>Thank you for your enquiry! We will contact you soon.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                style={{ width: '100%', marginBottom: '0.5rem' }}
              />

              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                style={{ width: '100%', marginBottom: '0.5rem' }}
              />

              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="3"
                required
                value={formData.message}
                onChange={handleChange}
                style={{ width: '100%', marginBottom: '0.5rem' }}
              />

              <button type="submit" style={{ width: '100%' }}>Submit</button>
            </form>
          )}
        </div>
      )}
    </>
  );
};

export default EnquiryForm;