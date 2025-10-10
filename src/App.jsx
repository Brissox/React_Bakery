import logo from './logo.svg';
import './App.css';
import Header from "./components/header";
import Footer from './components/footer';
import Home from "./pages/Home";
import Registrar from "./pages/registrar"
import Comunidad from "./pages/comunidad"
import Edit_perfil from "./pages/edit_perfil"
import ConsejosDuoc from "./pages/consejosDuoc"
import Nuestra_historia from "./pages/nuestra_historia"
import Proces from "./pages/procesos"
import Sobre_nosotros from "./pages/quienes_somos"
import Login from "./pages/login"
import Equipo from "./pages/quienes_somos"

import './styles/stilos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Incluye JS para dropdowns, modales, etc.
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Routes, Route, Link } from "react-router-dom";


function App() {
  return (
     <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registrar" element={<Registrar />} />
        <Route path='/comunidad' element={<Comunidad /> } />
        <Route path='/edit_perfil' element={<Edit_perfil /> } />
        <Route path='/consejosDuoc' element={<ConsejosDuoc /> } />
        <Route path='/nuestra_historia' element={<Nuestra_historia /> } />
        <Route path='/procesos' element={<Proces /> } />
        <Route path='/sobre_nosotros' element={<Sobre_nosotros /> } />
        <Route path='/login' element={<Login /> } />
        <Route path='/quienes_somos' element={<Equipo /> } />


      </Routes>
      <Footer />
    </div>
  );
}

export default App;
