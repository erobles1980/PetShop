import { Link, useSearchParams, useParams } from "react-router-dom";   
import { useEffect, useState } from "react";
import { perros, gatos } from "../data/pet";

function Detalle() {

    const [searchParams] = useSearchParams();
    const tipo = searchParams.get('tipo');
    const [pet, setPet] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        const allPets=[...perros, ...gatos];
        const foundPet = allPets.find(p => p.id === parseInt(id));
        if (foundPet) {
            setPet(foundPet);
        }
    }, [id]);

    if (!pet) {
        return <h2 className="page">Mascota no encontrada</h2>;
    }

    return (
        <section className="detalle-page">
            <h1>Detalle de la Mascota</h1>
            <Link to={tipo === 'perro' ? '/perros' : '/gatos'} className="back-link">
                ←Volver
            </Link>
            <section className="detalle-content">
                <img 
                    src={pet.imagen} 
                    alt={pet.nombre} 
                    className="detalle-img"
                />
                <section className="detalle-info">
                    <h2>{pet.nombre}</h2>
                    <p className="raza">{pet.raza}</p>
                    <p className="edad">{pet.edad}</p>
                    <p className="precio-detalle">${pet.precio}</p>
                    <p className="descripcion">{pet.descripcion}</p>
                </section>
            </section>
        </section>
    );
}
export default Detalle;