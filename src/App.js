// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './components/Home';
// import About from './components/About';
// import Services from './components/Services';
// import AdvancedPrograms from './components/AdvancedPrograms';
// import Internships from './components/Internships';
// import Courses from './components/Courses';
// import Careers from './components/Careers';
// import LoginRegister from './components/LoginRegister';
// import Contact from './components/Contact';

// import './styles/global.css';

// function App() {
//   return (
//     <div>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/advanced-programs" element={<AdvancedPrograms />} />
//         <Route path="/internships" element={<Internships />} />
//         <Route path="/courses" element={<Courses />} />
//         <Route path="/careers" element={<Careers />} />
//         <Route path="/login" element={<LoginRegister />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//       <Footer />
//     </div>
//   );
// }

// export default App;


// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import AdvancedPrograms from './components/AdvancedPrograms';
import Internships from './components/Internships';
import Courses from './components/Courses';
import Careers from './components/Careers';
import LoginRegister from './components/LoginRegister';
import Contact from './components/Contact';

// Newly added components
import CampusRecruitment from './components/CampusRecruitment';
import TechEnlight from './components/TechEnlight.js';
import F2E from './components/F2E';
import LoginSuperAdmin from './components/LoginSuperAdmin';
import LoginEmployee from './components/LoginEmployee';
import LoginStudent from './components/LoginStudent';
import LoginCollege from './components/LoginCollege';
import LoginCollegeMentor from './components/LoginCollegeMentor';
import LoginTrainer from './components/LoginTrainer';
import LoginCompany from './components/LoginCompany';
import RegisterStudent from './components/RegisterStudent';
import RegisterCollege from './components/RegisterCollege';
import RegisterCompany from './components/RegisterCompany';
import RegisterTrainer from './components/RegisterTrainer';

import './styles/global.css';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/advanced-programs" element={<AdvancedPrograms />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/login" element={<LoginRegister />} />
        <Route path="/contact" element={<Contact />} />

        {/* New Routes */}
        <Route path="/campusrecruitment" element={<CampusRecruitment />} />
        <Route path="/tech-enlight" element={<TechEnlight />} />
        <Route path="/f2e" element={<F2E />} />

        {/* Login Routes */}
        <Route path="/login/super-admin" element={<LoginSuperAdmin />} />
        <Route path="/login/employee" element={<LoginEmployee />} />
        <Route path="/login/student" element={<LoginStudent />} />
        <Route path="/login/college" element={<LoginCollege />} />
        <Route path="/login/college-mentor" element={<LoginCollegeMentor />} />
        <Route path="/login/trainer" element={<LoginTrainer />} />
        <Route path="/login/company" element={<LoginCompany />} />

        {/* Register Routes */}
        <Route path="/register/student" element={<RegisterStudent />} />
        <Route path="/register/college" element={<RegisterCollege />} />
        <Route path="/register/company" element={<RegisterCompany />} />
        <Route path="/register/trainer" element={<RegisterTrainer />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
