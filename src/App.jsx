import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Perros from './pages/Perros';
import Gatos from './pages/Gatos';
import Detalle from './pages/Detalle';
import Favoritos from './pages/Favoritos';

function App() {
  const toggleFavorite = () => {
    // Función vacía por ahora (evita errores)
  };

  return (
    <Router>
      <section className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/perros" element={<Perros onFavoriteToggle={toggleFavorite} />} />
            <Route path="/gatos" element={<Gatos />} />
            <Route path="/detalle/:id" element={<Detalle />} />
            <Route path="/favoritos" element={<Favoritos onFavoriteToggle={toggleFavorite}/>} />
          </Routes>
        </main>
        <Footer />
      </section>
    </Router>
  );
}

export default App;