import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FitnessProvider } from './context/FitnessContext';
import { Dashboard } from './pages/Dashboard';
import { Workouts } from './pages/Workouts';

export const App = () => (
  <FitnessProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </BrowserRouter>
  </FitnessProvider>
);