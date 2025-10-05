import React from 'react';

const Contact = () => {
  return (
    <section aria-label="Contact Us" style={{ maxWidth: 600, margin: '2rem auto' }}>
      <h1>Contact Us</h1>
      <p>Email: info@diyadanceacademy.com</p>
      <p>Phone: +91 98765 43210</p>
      <p>Address: 0306,near Oddanchathram busstand,Oddanchathram,Dindigul, India</p>
      <iframe
        title="DiYa Dance Academy Location"
        src="https://maps.google.com/maps?q=oddanchathram&t=&z=13&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="300"
        style={{ border: 0, borderRadius: 8 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </section>
  );
};

export default Contact;