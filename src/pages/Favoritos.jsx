import { useState, useEffect } from 'react';
import PetCard from '../components/PetCard';
import { perros, gatos } from '../data/pet';

export default function Favoritos({ onFavoriteToggle}) {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = () => {
    const saved = JSON.parse(localStorage.getItem('petFavorites') || '{}');
    const allPets = [...perros, ...gatos];
    
    const favPets = allPets
      .filter(pet => saved[pet.id] === true)
      .map(pet => ({ ...pet, favorito: true }));

    setFavorites(favPets);
  };

  // Cargar favoritos al montar el componente
  useEffect(() => {
    loadFavorites();
  }, []);

  // Escuchar cambios en localStorage (para actualizar automáticamente al volver de Perros/Gatos)
  useEffect(() => {
    const handleStorageChange = () => {
      loadFavorites();
    };

    window.addEventListener('storage', handleStorageChange);
    // También actualizamos cuando se hace clic en la misma pestaña
    const interval = setInterval(() => {
      const currentFavorites = JSON.parse(localStorage.getItem('petFavorites') || '{}');
      if (JSON.stringify(currentFavorites) !== JSON.stringify(favorites)) {
        loadFavorites();
      }
    }, 500);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [favorites]);

  const handleFavoriteToggle = (petToToggle) => {
    const saved = JSON.parse(localStorage.getItem('petFavorites') || '{}');
    saved[petToToggle.id] = !petToToggle.favorito;
    localStorage.setItem('petFavorites', JSON.stringify(saved));

    loadFavorites(); // Actualizar inmediatamente
    onFavoriteToggle(petToToggle);
  };

  return (
    <div className="page">
      <h1>❤️ Mis Mascotas Favoritas</h1>
      
      {favorites.length === 0 ? (
        <div className="no-favorites">
          <p>Aún no tienes mascotas en favoritos.</p>
          <p>Ve a Perros o Gatos y marca algunas con ❤️</p>
        </div>
      ) : (
        <div className="pets-grid">
          {favorites.map(pet => (
            <PetCard
              key={`fav-${pet.id}`}     // Clave única importante
              pet={pet}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}