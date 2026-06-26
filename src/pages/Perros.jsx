import { perros } from '../data/pet';
import PetCard from '../components/Petcard';
function Perros() {
  return (
    <div className="page">
      <h1>🐶 Nuestros Perros</h1>
      <div className="pets-grid">
        {perros.map(pet => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </div>
  );
}

export default Perros;