/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import Home from './modules/home/components/Home';
import About from './modules/about/components/About';
import Projects from './modules/project/components/Projects';
import Contact from './modules/contact/components/Contact';
import NotFound from './modules/not-found/components/NotFound';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/contatos" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen">
        <ParticleBackground />
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}