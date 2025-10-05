import React, { useState } from 'react';

const FeedbackForm = () => {
  const [formData, setFormData] = useState({ name: '', feedback: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', feedback: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      aria-label="Feedback Form"
      style={{
        maxWidth: 500,
        margin: '4rem auto',
        padding: '2rem',
        borderRadius: '12px',
        backgroundColor: '#f9fafb',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
      }}
    >
      <h1 style={{ marginBottom: '1.5rem', color: '#1e3a8a' }}>Feedback Form</h1>

      {submitted ? (
        <p
          style={{
            color: 'green',
            fontWeight: '600',
            fontSize: '1.1rem',
            margin: '1.5rem 0',
          }}
        >
          ✅ Thank you for your feedback!
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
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
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.8rem',
              border: '1px solid #ccc',
              borderRadius: '8px',
              marginBottom: '1.2rem',
              outline: 'none',
            }}
          />

          {/* Feedback Field */}
          <label
            htmlFor="feedback"
            style={{
              display: 'block',
              textAlign: 'left',
              marginBottom: '0.3rem',
              fontWeight: '500',
            }}
          >
            Feedback
          </label>
          <textarea
            id="feedback"
            name="feedback"
            rows="4"
            required
            value={formData.feedback}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.8rem',
              border: '1px solid #ccc',
              borderRadius: '8px',
              marginBottom: '1.5rem',
              outline: 'none',
              resize: 'vertical',
            }}
          />

          {/* Submit Button */}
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
            Submit
          </button>
        </form>
      )}
    </section>
  );
};

export default FeedbackForm;
