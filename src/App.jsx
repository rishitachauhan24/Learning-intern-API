import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import UserProfile from './pages/UserProfile';
import About from './pages/About';
import './App.css';

function AppContent() {
  const location = useLocation();
  
  return (
    <div className="app">
      <Navbar />
      <Routes location={location}>
        <Route path="/" element={<Home key={location.pathname} />} />
        <Route path="/user/:username" element={<UserProfile />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
