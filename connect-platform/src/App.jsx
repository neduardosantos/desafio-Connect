import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar/NavBar';
import Footer from './components/Footer/Footer';
import Inicio from './pages/Inicio';
import AcoesDaConnect from './pages/AcoesDaConnect';
import QuemSomos from './pages/QuemSomos';
import Perfil from './pages/Perfil';
import './styles/global.scss';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh' 
      }}>
        <NavBar />
        
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/acoes" element={<AcoesDaConnect />} />
            <Route path="/quem-somos" element={<QuemSomos />} />
            <Route path="/perfil" element={<Perfil />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
