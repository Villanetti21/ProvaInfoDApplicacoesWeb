import { useState } from 'react';
import '../styles/Multiplicar.scss';

function Multiplicar() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const resultadoFinal = parseFloat(num1) * parseFloat(num2);
    setResultado(resultadoFinal);
  };

  return (
    <div className="multiplicar-container">
      <h1>Multiplicador</h1>
      <input
        type="number"
        placeholder="Número 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        placeholder="Número 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <button onClick={calcular}>Calcular</button>
      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
}

export default Multiplicar;