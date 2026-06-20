import { NavLink } from 'react-router-dom'; 
function Navbar() {
    return (
        <>
        <nav className="navbar">
            <section className="logo">
                <h2>🐾 Petshop</h2>
            </section>

            <section className="nav-links">
                <NavLink to="/" className="nav-link">
                    Inicio
                </NavLink>
                <NavLink to="/perros" className="nav-link">
                    Perros
                </NavLink>
                <NavLink to="/gatos" className="nav-link">
                    Gatos
                </NavLink>
            </section>
        </nav>
        </>
    );
}
export default Navbar;