import { useState, useEffect } from 'react';
import { perros } from '../data/pet';
import PetCard from '../components/Petcard';
function Perros({ onFavoriteToggle }) {
  const [maxPrice, setMaxPrice] = useState(600);
  const [searchTerm, setSearchTerm] = useState('');
  const [pets, setPets] = useState([]);
  // Cargar favoritos cada vez que se monta la página
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('petFavorites') || '{}');
    const updatedPets = perros.map(pet => ({
      ...pet,
      favorito: !!savedFavorites[pet.id]
    }));
    setPets(updatedPets);
  }, []);

  const handleFavoriteToggle = (petToToggle) => {
    const saved = JSON.parse(localStorage.getItem('petFavorites') || '{}');
    saved[petToToggle.id] = !petToToggle.favorito;
    localStorage.setItem('petFavorites', JSON.stringify(saved));

    // Actualizar estado local
    const newPets = pets.map(pet => 
      pet.id === petToToggle.id 
        ? { ...pet, favorito: !pet.favorito } 
        : pet
    );
    setPets(newPets);

    onFavoriteToggle(petToToggle);
  };

  const filteredPets = pets.filter(pet => 
    pet.nombre.toLowerCase().includes(searchTerm.toLocaleLowerCase()) &&
    pet.precio <= maxPrice
  );
  
  return (
    <div className="page">
      <h1>🐶 Nuestros Perros</h1>
      <input
        type="text"
        placeholder="Buscar por nombre"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <label style={{marginLeft:"10px"}}>
        Precio máximo: ${maxPrice}
        <input
        style={{marginLeft:"10px"}}
        type="range"
        min="0"
        max="600"
        value={maxPrice}
        onChange={e => setMaxPrice(Number(e.target.value))}
      />
      </label>
      
      <div className="pets-grid">
        {filteredPets.map(pet => (
          <PetCard 
            key={pet.id} 
            pet={pet} 
            onFavoriteToggle={handleFavoriteToggle}  
          />
        ))}
      </div>
    </div>
  );
}

export default Perros;