import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Facilities from './pages/Facilities';
import CampusLife from './pages/CampusLife';
import Parents from './pages/Parents';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import News from './pages/News';
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="academics" element={<Academics />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="infrastructure" element={<Facilities />} />
            <Route path="facilities" element={<Facilities />} />
            <Route path="campus-life" element={<CampusLife />} />
            <Route path="parents" element={<Parents />} />
            <Route path="careers" element={<Careers />} />
            <Route path="news" element={<News />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </MotionConfig>
  );
};

export default App;
