import { useState } from 'react'
import './App.css'
import InputText from './components/inputText'
import Boton from './components/boton';

function App() {


const [numero1, setNumero1] = useState(0);
const [numero2, setNumero2] = useState(0);
const [resultado, setResultado] = useState(0);

const sumar = () =>{
  let suma = parseInt(numero1) + parseInt(numero2);
  setResultado(suma);
}

const restar = () => {
  setResultado(parseFloat(numero1) - parseFloat(numero2));
}

const multiplicar = () => {
  setResultado(parseFloat(numero1) * parseFloat(numero2));
}

const dividir = () => {
  if (parseFloat(numero2) === 0) {
    setResultado("No se puede dividir entre 0");
  } else {
    setResultado(parseFloat(numero1) / parseFloat(numero2));
  }
}


  return (
    <>
      <h1>Sumatoria de dos numeros</h1>
      <InputText
      label= "Ingrese numero 1"
      value={numero1}
      onChange={(e) => setNumero1(e.target.value)}
      type="number"
      />
      <InputText
       label= "Ingrese numero 2"
       value={numero2}
       onChange={(e) => setNumero2(e.target.value)}
       type="number"
       />
      
      <div style={{ marginTop: "10px" }}>
        <Boton label="Sumar" onClick={sumar} />
        <Boton label="Restar" onClick={restar} />
        <Boton label="Multiplicar" onClick={multiplicar} />
        <Boton label="Dividir" onClick={dividir} />
      </div>

      <h2>Resultado: {resultado}</h2>
    </>
  )
}


export default App
