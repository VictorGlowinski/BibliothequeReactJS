import { NavLink } from 'react-router-dom';
import '../stylesCSS/navbar.css';

const NavBar = () => {
    return <>
        <nav>
            <ul>
                <li>
                    <NavLink to="/" activeClassName="active">Home</NavLink>
                </li>
                <li>
                    <NavLink to="/livres" activeClassName="active">Livres</NavLink>
                </li>
                <li>
                    <NavLink to="/panier" activeClassName="active">Panier</NavLink>
                </li>
                <li>
                    <NavLink to="/emprunts" activeClassName="active">Emprunts</NavLink>
                </li>
            </ul>
        </nav>
    </>
}
export default NavBar;
