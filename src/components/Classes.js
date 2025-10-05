import React from 'react';
import class1 from '../assets/class1.jpg';
import class2 from '../assets/class2.jpg';
import class3 from '../assets/class3.jpg';
//import class5 from '../assets/class5.jpg';
import class8 from '../assets/class8.jpg';
import class4 from '../assets/class4.jpg';
import class5 from '../assets/class5.jpg';
import class6 from '../assets/class6.jpg';
import class7 from '../assets/class7.jpg';
import class9 from '../assets/class9.jpg';
import './Classes.css'; // ✅ Import the CSS file

const classes = [
  { id: 1, name: 'Classical Dance', img: class1, timing: 'Mon, Wed, Fri - 5pm to 7pm' },
  { id: 2, name: 'Hip Hop', img: class2, timing: 'Tue, Thu - 6pm to 8pm' },
  { id: 3, name: 'Contemporary', img: class3, timing: 'Sat, Sun - 4pm to 6pm' },
  { id: 4, name: 'Western', img: class4, timing: 'Mon, Wed, Fri - 5pm to 7pm' },
  { id: 5, name: 'Bharatanatyam', img: class5, timing: 'Tue, Thu - 6pm to 8pm' },
  { id: 6, name: 'Kathak', img: class6, timing: 'Sat, Sun - 4pm to 6pm' },
  { id: 7, name: 'Dandiya', img: class7, timing: 'Mon, Wed, Fri - 5pm to 7pm' },
  { id: 8, name: 'Modern', img: class8, timing: 'Tue, Thu - 6pm to 8pm' },
  { id: 9, name: 'Kathakali', img: class9, timing: 'Sat, Sun - 4pm to 6pm' },

];

const Classes = () => {
  return (
    <section aria-label="Classes" className="classes-section">
      <h2>Our Classes & Timings</h2>
      <div className="classes-container">
        {classes.map((c) => (
          <div key={c.id} className="class-card">
            <img src={c.img} alt={c.name} className="class-image"  style={{ width: '100%', borderRadius: 8 }}/>
            <h3>{c.name}</h3>
            <p><strong>Timing:</strong> {c.timing}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Classes;
