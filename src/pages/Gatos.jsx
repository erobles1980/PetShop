import { useState } from 'react';
import { gatos } from '../data/pet';
import PetCard from '../components/Petcard';

function Gatos() {

  const [maxPrice, setMaxPrice] = useState(600);
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredPets = gatos.filter(pet => 
      pet.nombre.toLowerCase().includes(searchTerm.toLocaleLowerCase()) &&
      pet.precio <= maxPrice
  );
  
  return (
    <div className="page">
      <h1>🐱 Nuestros Gatos</h1>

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
            pet={pet} />
        ))}
      </div>
    </div>
  );
}
export default Gatos;