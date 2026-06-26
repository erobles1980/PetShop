import { gatos } from '../data/pet';
import PetCard from '../components/Petcard';

function Gatos() {
  return (
    <div className="page">
      <h1>🐱 Nuestros Gatos</h1>
      <div className="pets-grid">
        {gatos.map(pet => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </div>
  );
}
export default Gatos;