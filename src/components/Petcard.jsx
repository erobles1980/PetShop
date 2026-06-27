import { Link } from 'react-router-dom';

export default function PetCard({ pet, onFavoriteToggle}) {
  return (
    <section className="pet-card">
      <img src={pet.imagen} alt={pet.nombre} />
      <section className="card-content">
        <h3>
          {pet.nombre}
          <span 
            onClick={() => onFavoriteToggle(pet)}
            className="favorite"
          >
            {pet.favorito ? '❤️' : '🤍'}
          </span>
        </h3>
        <p className="raza">{pet.raza}</p>
        <p className="edad">{pet.edad}</p>
        <p className="descripcion">{pet.descripcion}</p>
        <p className="precio">${pet.precio}</p>

        <section className="card-actions">
          <Link to={`/detalle/${pet.id}?tipo=${pet.tipo}`} className="btn-detalle">
            Ver Detalle
          </Link>
          
        </section>
      </section>
    </section>
  );
}