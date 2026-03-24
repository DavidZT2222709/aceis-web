import { BrowserRouter as Router, Route, Routes } from "react-router-dom"

// Componentes estaaticos
import Navbar from './components/statics/Navbar.jsx';
import Footer from './components/statics/Footer.jsx';

// Vistas
import Inicio from './components/pages/Inicio.jsx';
import Nosotros from './components/pages/Nosotros.jsx';


function App(){
  return(
  <Router basename="/">
    <main>
      {/* Barra de Navegación entre vistas */}
      <Navbar />

      <Routes>
        {/* Principal pages */}
        <Route path="/" element={
          <>
            <Inicio/>
          </>
        } >
        {/* Vistas */}
        </Route>
        <Route path="/Nosotros" element={<Nosotros/>}/>
      </Routes>
    </main>
  </Router>
)
}

export default App