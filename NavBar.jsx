import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '15px', backgroundColor: '#222', color: 'white' }}>
      <Link to="/" style={{ marginRight: '20px', color: 'white' }}>Início</Link>
      <Link to="/multiplicar" style={{ color: 'white' }}>Multiplicar</Link>
    </nav>
  );
}

export default Navbar;
