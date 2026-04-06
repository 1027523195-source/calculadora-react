import React, { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState("");

  const manejarClic = (valor) => {
    setInput(input + valor);
  };

  const borrarPantalla = () => {
    setInput("");
  };

  const calcularResultado = () => {
    try {
      // eslint-disable-next-line
      const resultado = eval(input);
      setInput(resultado.toString());
    } catch (error) {
      setInput("Error");
    }
  };

  return (
    <div className="contenedor-padre">
      <div className="calculadora-glass">
        <div className="pantalla">{input || "0"}</div>
        <div className="botones">
          <button onClick={borrarPantalla} className="btn-especial">C</button>
          <button onClick={() => manejarClic("/")}>÷</button>
          <button onClick={() => manejarClic("*")}>×</button>
          <button onClick={() => manejarClic("-")} className="btn-op">-</button>
          
          <button onClick={() => manejarClic("7")}>7</button>
          <button onClick={() => manejarClic("8")}>8</button>
          <button onClick={() => manejarClic("9")}>9</button>
          <button onClick={() => manejarClic("+")} className="btn-op">+</button>
          
          <button onClick={() => manejarClic("4")}>4</button>
          <button onClick={() => manejarClic("5")}>5</button>
          <button onClick={() => manejarClic("6")}>6</button>
          
          <button onClick={calcularResultado} className="btn-igual">=</button>
          
          <button onClick={() => manejarClic("1")}>1</button>
          <button onClick={() => manejarClic("2")}>2</button>
          <button onClick={() => manejarClic("3")}>3</button>
          
          <button onClick={() => manejarClic("0")} className="btn-cero">0</button>
          <button onClick={() => manejarClic(".")}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;