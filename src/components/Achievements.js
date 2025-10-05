import React from 'react';
import achievement1 from '../assets/achievement1.jpg';
import achievement2 from '../assets/achievement2.jpg';
import achievement3 from '../assets/achievement3.jpg';

const Achievements = () => {
  return (
    <section aria-label="Achievements" style={{ marginTop: '3rem' }}>
      <h2>Our Achievements</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {[achievement1, achievement2, achievement3].map((img, i) => (
          <div key={i} style={{ flex: '1 1 30%', textAlign: 'center' }}>
            <img src={img} alt={`Achievement ${i + 1}`} style={{ width: '100%', borderRadius: 8 }} />
            <p>Award {i + 1} - National Dance Competition Winner</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;