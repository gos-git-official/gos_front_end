import React from 'react';
import { useNavigate } from 'react-router-dom';

function Footer() {
  const navigate = useNavigate();

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="footer" style={{ marginTop: 40 }}>
      <div className="container cols">
        <div>
          <div className="brand">
            <img src="/assets/logo-placeholder.png" alt="GlobalOne" style={{ height: 30 }} />
            <div className="brand-name">GLOBALONE SERVICES</div>
          </div>
          <div style={{ marginTop: 14 }}>Our Online Presence</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            {['twitter', 'facebook', 'youtube', 'instagram'].map(k => (
              <a 
                key={k} 
                href="#" 
                aria-label={k} 
                className="badge" 
                style={{ background: 'rgba(255,255,255,.15)' }}
              >
                {k[0].toUpperCase()}
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4>General</h4>
          <div style={{ display: 'grid', gap: 8 }}>
            <a href="#home" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToId('about'); }}>About Us</a>
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollToId('services'); }}>Services</a>
            <a href="#careers" onClick={(e) => { e.preventDefault(); scrollToId('careers'); }}>Career</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }}>Contact Us</a>
          </div>
        </div>
        
        <div>
          <h4>Services</h4>
          <div style={{ display: 'grid', gap: 8 }}>
            <a href="#jobs" onClick={(e) => { e.preventDefault(); navigate('/careers'); }}>Jobs</a>
            <a href="#internships" onClick={(e) => { e.preventDefault(); navigate('/internships'); }}>Internships</a>
            <a href="#courses" onClick={(e) => { e.preventDefault(); navigate('/courses'); }}>Courses</a>
          </div>
        </div>
        
        <div>
          <h4>Register</h4>
          <div style={{ display: 'grid', gap: 8 }}>
            <a href="#reg-student" onClick={(e) => { e.preventDefault(); scrollToId('reg-student'); }}>Student</a>
            <a href="#reg-college" onClick={(e) => { e.preventDefault(); scrollToId('reg-college'); }}>College</a>
            <a href="#reg-company" onClick={(e) => { e.preventDefault(); scrollToId('reg-company'); }}>Company</a>
            <a href="#reg-trainer" onClick={(e) => { e.preventDefault(); scrollToId('reg-trainer'); }}>Trainer</a>
          </div>
        </div>
      </div>
      
      <div className="container copyright">
        Copyrights ©GlobalOne Services {new Date().getFullYear()}. All rights reserved by <strong>GlobalOne Services</strong> · developed by My Company
      </div>
    </footer>
  );
}

export default Footer;