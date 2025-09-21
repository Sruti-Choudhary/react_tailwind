
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landingpage from './Landingpage';
import Schedule from './Schedule';
import BirthdayCallForm from './BirthdayCall'; 

function MainRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/wake-up" element={<BirthdayCallForm />} /> 
      </Routes>
    </Router>
  );
}

export default MainRouter;




