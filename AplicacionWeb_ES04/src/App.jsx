import { useState } from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Lista from './Components/Lista'
import Detalle from './Components/Detalle'

function App() {

  // Iniciamos la memoria completamente vacía. 
  // Al recargar la página, esto siempre volverá a estar vacío.
  const [casaSeleccionada, setCasaSeleccionada] = useState("");

  // Esta función ahora solo actualiza lo que se ve en el momento
  const seleccionarCasa = (casa) => {
    setCasaSeleccionada(casa);
  }

  return (
    <>
      <div>
        <Header/>
        <Lista seleccion={seleccionarCasa}/>
        <hr />
        <Detalle casa={casaSeleccionada}/>
        <Footer/>
      </div>
    </>
  )
}

export default App