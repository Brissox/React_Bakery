import logo from './logo.svg';
import './App.css';
import Header from "./components/header";
import Footer from './components/footer';
import Home from "./pages/Home";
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
        <Route path="/login" element={<registrar />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
