import React from 'react';
import Feedbacks from './Feedbacks';
import Achievements from './Achievements';

const Home = ({ setPage }) => {
  return (
    <section aria-label="Home Page">
      <h1>Welcome to Diya Dance Academy</h1>
      <p>
        Join our dance classes to learn classical and modern dance forms from expert instructors.
      </p>
      <button onClick={() => setPage('classes')} style={{ marginTop: '1rem' }}>
        Register Now
      </button>

      <Achievements />

      <Feedbacks />
    </section>
  );
};

export default Home;