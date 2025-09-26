import logo from './logo.svg';
import './App.css';
import Header from "./components/header";
import Footer from './components/footer';
import Main from "./components/main";
import './styles/stilos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Incluye JS para dropdowns, modales, etc.
import 'bootstrap-icons/font/bootstrap-icons.css';



function App() {
  return (
    <div className="App">
      <Header />
      <Main />
      <Footer />
    </div>
    
  );
}

export default App;
