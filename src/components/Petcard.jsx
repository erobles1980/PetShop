function PetCard({ pet }){
    return(
        <section className="pet-card">
            <img src={pet.imagen} alt={pet.nombre} />
            <section className="card-content">
                <h3>{pet.nombre}</h3>
                <p className="raza">{pet.raza}</p>
                <p className="edad">{pet.edad}</p>
                <p className="descripcion">{pet.descripcion}</p>
                <p className="precio">{pet.precio}</p>
            </section>
        </section>
    );
}
export default PetCard;