import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoginSubOpen, setIsLoginSubOpen] = useState(false);
  const [isRegisterSubOpen, setIsRegisterSubOpen] = useState(false);

  // Replace this with your actual logo image path or URL
  const logoImageSrc = "https://globaloneservices.co.in/superadmin/assets/img/1000078073.jpg"; // <-- PUT YOUR LOGO IMAGE PATH HERE

  const navStyle = {
    background: 'white',
    padding: '15px 20px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '70px',
    borderBottomWidth: '1px',
    borderBottom: '1px solid #0874bc',

    zIndex: 1000 // High z-index for navbar
  };

  const logoContainerStyle = {
    height: '120px',
    width: '240px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const logoImageStyle = {
    height: '100%',
    width: 'auto',
    maxWidth: '100%',
    objectFit: 'contain' // Maintains aspect ratio
  };

  const navLinksStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '25px'
  };

  const linkStyle = {
    color: '#0874bc',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '500'
  };

  const dropdownStyle = {
    position: 'relative',
    display: 'inline-block'
  };

  const dropdownButtonStyle = {
    ...linkStyle,
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  };

  const dropdownContentStyle = {
    display: 'block',
    position: 'absolute',
    backgroundColor: '#ffffff',
    minWidth: '200px',
    boxShadow: '0px 8px 16px 0px rgba(0,0,0,0.2)',
    zIndex: 1001, // Higher than navbar
    borderRadius: '5px',
    top: '100%',
    left: 0
  };

  const servicesDropdownStyle = {
    ...dropdownContentStyle,
    display: isServicesOpen ? 'block' : 'none'
  };

  const advancedDropdownStyle = {
    ...dropdownContentStyle,
    display: isAdvancedOpen ? 'block' : 'none'
  };

  const loginDropdownStyle = {
    ...dropdownContentStyle,
    display: isLoginOpen ? 'block' : 'none',
    minWidth: '250px',
    right: 0,
    left: 'auto'
  };

  const dropdownItemStyle = {
    color: '#0874bc',
    padding: '12px 16px',
    textDecoration: 'none',
    display: 'block',
    borderBottom: '1px solid #f0f0f0'
  };

  const nestedDropdownItemStyle = {
    ...dropdownItemStyle,
    position: 'relative',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  };

  const nestedDropdownContentStyle = {
    position: 'absolute',
    right: '100%',
    top: '0',
    backgroundColor: '#ffffff',
    minWidth: '180px',
    boxShadow: '0px 8px 16px 0px rgba(0,0,0,0.2)',
    borderRadius: '5px',
    zIndex: 1002 // Even higher for nested dropdowns
  };

  const loginSubDropdownStyle = {
    ...nestedDropdownContentStyle,
    display: isLoginSubOpen ? 'block' : 'none'
  };

  const registerSubDropdownStyle = {
    ...nestedDropdownContentStyle,
    display: isRegisterSubOpen ? 'block' : 'none'
  };

  const handleLinkClick = (path) => {
    console.log(`Navigating to: ${path}`);
    // Close all dropdowns
    setIsLoginOpen(false);
    setIsLoginSubOpen(false);
    setIsRegisterSubOpen(false);
    setIsServicesOpen(false);
    setIsAdvancedOpen(false);
  };

  return (
    <nav style={navStyle}>
      {/* Logo Section with Image */}
      <Link to="/" style={logoContainerStyle} onClick={() => handleLinkClick('/')}>
        <img 
          src={logoImageSrc} 
          alt="Company Logo" 
          style={logoImageStyle}
          onError={(e) => {
            // Fallback if image fails to load
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        {/* Fallback text logo (hidden by default) */}
        <div style={{
          display: 'none',
          height: '40px',
          width: '120px',
          backgroundColor: '#ffffff',
          borderRadius: '4px',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#004080',
          fontWeight: 'bold',
          fontSize: '14px'
        }}>
          LOGO
        </div>
      </Link>

      {/* Navigation Links */}
      <div style={navLinksStyle}>
        <Link to="/" style={linkStyle} onClick={() => handleLinkClick('/')}>Home</Link>
        <Link to="/about" style={linkStyle} onClick={() => handleLinkClick('/about')}>About</Link>
        
        <div 
          style={dropdownStyle}
          onMouseEnter={() => setIsServicesOpen(true)}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
          <button style={dropdownButtonStyle}>
            <span>Services</span>
            <span>▾</span>
          </button>
          <div style={servicesDropdownStyle}>
            <Link 
              to="/careers" 
              style={dropdownItemStyle}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              onClick={() => handleLinkClick('/careers')}
            >
              Jobs
            </Link>
            <Link 
              to="/internships" 
              style={dropdownItemStyle}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              onClick={() => handleLinkClick('/internships')}
            >
              Internships
            </Link>
            <Link 
              to="/courses" 
              style={dropdownItemStyle}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              onClick={() => handleLinkClick('/courses')}
            >
              Courses
            </Link>
            <Link 
              to="/campusrecruitment" 
              style={{...dropdownItemStyle, borderBottom: 'none'}}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              onClick={() => handleLinkClick('/campusrecruitment')}
            >
              Campus Recruitment Training
            </Link>
          </div>
        </div>

        <div 
          style={dropdownStyle}
          onMouseEnter={() => setIsAdvancedOpen(true)}
          onMouseLeave={() => setIsAdvancedOpen(false)}
        >
          <button style={dropdownButtonStyle}>
            <span>Advanced Programs</span>
            <span>▾</span>
          </button>
          <div style={advancedDropdownStyle}>
            <Link 
              to="/tech-enlight" 
              style={dropdownItemStyle}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              onClick={() => handleLinkClick('/tech-enlight')}
            >
              Tech Enlight
            </Link>
            <Link 
              to="/f2e" 
              style={{...dropdownItemStyle, borderBottom: 'none'}}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              onClick={() => handleLinkClick('/f2e')}
            >
              F2E (Fresher to Expert)
            </Link>
          </div>
        </div>

        <Link to="/careers" style={linkStyle} onClick={() => handleLinkClick('/careers')}>Careers</Link>
        
        <div 
          style={dropdownStyle}
          onMouseEnter={() => setIsLoginOpen(true)}
          onMouseLeave={() => {
            setIsLoginOpen(false);
            setIsLoginSubOpen(false);
            setIsRegisterSubOpen(false);
          }}
        >
          <button style={dropdownButtonStyle}>
            <span>Login/Register</span>
            <span>▾</span>
          </button>
          <div style={loginDropdownStyle}>
            {/* Login Nested Dropdown */}
            <div 
              style={nestedDropdownItemStyle}
              onMouseEnter={() => {
                setIsLoginSubOpen(true);
                setIsRegisterSubOpen(false);
              }}
              onMouseLeave={() => setIsLoginSubOpen(false)}
            >
              <span>Login</span>
              <span>‹</span>
              <div style={loginSubDropdownStyle}>
                <Link 
                  to="/login/super-admin"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/login/super-admin')}
                >
                  Super Admin
                </Link>
                <Link 
                  to="/login/employee"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/login/employee')}
                >
                  Employee
                </Link>
                <Link 
                  to="/login/student"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/login/student')}
                >
                  Student
                </Link>
                <Link 
                  to="/login/college"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/login/college')}
                >
                  College
                </Link>
                <Link 
                  to="/login/college-mentor"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/login/college-mentor')}
                >
                  College Mentor
                </Link>
                <Link 
                  to="/login/trainer"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/login/trainer')}
                >
                  Trainer
                </Link>
                <Link 
                  to="/login/company"
                  style={{...dropdownItemStyle, borderBottom: 'none'}}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/login/company')}
                >
                  Company
                </Link>
              </div>
            </div>

            {/* Register Nested Dropdown */}
            <div 
              style={{...nestedDropdownItemStyle, borderBottom: 'none'}}
              onMouseEnter={() => {
                setIsRegisterSubOpen(true);
                setIsLoginSubOpen(false);
              }}
              onMouseLeave={() => setIsRegisterSubOpen(false)}
            >
              <span>Register</span>
              <span>‹</span>
              <div style={registerSubDropdownStyle}>
                <Link 
                  to="/register/student"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/register/student')}
                >
                  Student
                </Link>
                <Link 
                  to="/register/college"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/register/college')}
                >
                  College
                </Link>
                <Link 
                  to="/register/company"
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/register/company')}
                >
                  Company
                </Link>
                <Link 
                  to="/register/trainer"
                  style={{...dropdownItemStyle, borderBottom: 'none'}}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f1f1'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  onClick={() => handleLinkClick('/register/trainer')}
                >
                  Trainer
                </Link>
              </div>
            </div>
          </div>
        </div>

        <Link to="/contact" style={linkStyle} onClick={() => handleLinkClick('/contact')}>Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;