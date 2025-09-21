import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './home';
import Cube from './Cube';
import Disk from './Disk';
import Clock from './Clock';
import Weather from './weather';



const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cube" element={<Cube />} />
        <Route path="/disk" element={<Disk />} />
        <Route path="/clock" element={<Clock />} />
        <Route path="/weather" element={<Weather />} />
      </Routes>
    </Router>
  );
};

export default App;