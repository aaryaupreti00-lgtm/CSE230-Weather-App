import { NavLink } from "react-router-dom";

function Navbar(){
    return(
        <header className="navbar">
            <h2 className="navbar-logo">SkyCheck</h2>
            <nav>
                <ul className="navbar-links">
                    <li><NavLink to="/" end>Home</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;