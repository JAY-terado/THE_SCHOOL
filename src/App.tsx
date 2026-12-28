import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import AppLoader from './components/AppLoader';
import Home from './pages/Home';
import Home2 from './pages/Home2';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
// import Facilities from './pages/Facilities'; // Hidden (do not delete)
import CampusLife from './pages/CampusLife';
import Parents from './pages/Parents';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import Mascot from './pages/Mascot';
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AppLoader />
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="home2" element={<Home2 />} />
            <Route path="about" element={<About />} />
            <Route path="academics" element={<Academics />} />
            <Route path="admissions" element={<Admissions />} />
            {/* Hidden Infrastructure / Facilities routes (page file preserved)
            <Route path="infrastructure" element={<Facilities />} />
            <Route path="facilities" element={<Facilities />} />
            */}
            <Route path="campus-life" element={<CampusLife />} />
            <Route path="mascot" element={<Mascot />} />
            <Route path="parents" element={<Parents />} />
            <Route path="careers" element={<Careers />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </MotionConfig>
  );
};

export default App;
