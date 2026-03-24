import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import Calculator from './components/Calculator';
import './App.css';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Calculator />} />
      </Routes>
    </Router>
  );
}
