import Login from './pages/Login';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import Formations from './pages/Formations';
import FormationDetails from './pages/FormationDetails';
import Quiz from './pages/Quiz';
import Dashboard from './pages/Dashboard';
import SimulationRCP from './pages/SimulationRCP';
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/formations" element={<Formations />} />
        <Route path="/formation/:id" element={<FormationDetails />} />
        <Route path="/quiz/:formationId" element={<Quiz />} />
        <Route path="/simulation/rcp" element={<SimulationRCP />} />
        <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
    </BrowserRouter>
  );
}

export default App;

