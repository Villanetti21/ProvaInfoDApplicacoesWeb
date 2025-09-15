import { Routes, Route } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Multiplicar from './pages/Multiplicar';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/multiplicar" element={<Multiplicar />} />
      </Routes>
    </>
  );
}

export default App;

