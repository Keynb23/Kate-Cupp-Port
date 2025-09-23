// src/App.jsx

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage'; // The new component for your main page
import ContentCreation from './components/content/ContentCreation';
import RealEstate from './components/content/RealEstate';
import Gallery from './components/content/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="app-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contentcreation" element={<ContentCreation />} />
          <Route path="/realestate" element={<RealEstate />} />
          <Route path="/gallery" element={<Gallery />} />
          {/* Contact and other non-routed sections are now on the main page */}
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;