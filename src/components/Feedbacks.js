import React from 'react';
import './Feedbacks.css'; // We'll create this CSS file next

const feedbacks = [
  { id: 1, name: 'Navee', text: 'Amazing dance academy! Learned so much.' },
  { id: 2, name: 'Santhuuu', text: 'Great instructors and friendly environment.' },
  { id: 3, name: 'Sabarii', text: 'Loved the classical dance classes.' },
  { id: 4, name: 'Hitlerr', text: 'Flexible timings and excellent coaching.' },
  { id: 5, name: 'Unknown', text: 'Highly recommend Diya Dance Academy!' },
];

const Feedbacks = () => {
  return (
    <section aria-label="Student Feedbacks" style={{ marginTop: '3rem' }}>
      <h2>Student Feedbacks</h2>
      <div className="feedback-slider">
        {feedbacks.map(fb => (
          <div key={fb.id} className="feedback-card">
            <p>"{fb.text}"</p>
            <p><strong>- {fb.name}</strong></p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feedbacks;