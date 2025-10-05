import React, { useState } from 'react';

// Import all your components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import Signup from './components/Signup';
import Classes from './components/Classes';
import TermsAndConditions from './components/TermsAndConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import EnquiryForm from './components/EnquiryForm';
import FeedbackForm from './components/FeedbackForm';
import Achievements from './components/Achievements';  // ✅ added Achievements

const App = () => {
  // State to track current page
  const [page, setPage] = useState('home');

  // Function to render the current page component
  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home setPage={setPage} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login setPage={setPage} />;
      case 'signup':
        return <Signup setPage={setPage} />;
      case 'classes':
        return <Classes />;
      case 'achievements':       // ✅ new case
        return <Achievements />;
      case 'terms':
        return <TermsAndConditions />;
      case 'privacy':
        return <PrivacyPolicy />;
      case 'enquiry':
        return <EnquiryForm />;
      case 'feedback':
        return <FeedbackForm />;
      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      {/* Navbar with navigation */}
      <Navbar setPage={setPage} currentPage={page} />

      {/* Main content area */}
      <main style={{ flexGrow: 1, padding: '1rem' }}>
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer setPage={setPage} />
    </div>
  );
};

export default App;
