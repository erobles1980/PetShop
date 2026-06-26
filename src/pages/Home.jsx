import { Link } from 'react-router-dom';

function Home(){
    return(
        <section className='home'>
            <section className='hero'>
                <h1>Bienvenido a PetShop</h1>
                <p>Encuentra a tu compañero ideal</p>
                <section className='hero-buttons'>
                    <Link to="/perros" className='btn' >Ver Perros</Link>
                    <Link to="/gatos" className='btn' >Ver Gatos</Link>
                </section>
            </section>

            <section className='features'>
                <h2>¿Porque elegirnos?</h2>
                <section className='features-grid'>
                    <section className='feature'>💖Animales sanos y vacunados</section>
                    <section className='feature'>🚚 Envío seguro</section>
                    <section className='feature'>👨‍🔬Asesoria veterinaria</section>
                </section>
            </section>
        </section>
    );
}
export default Home;