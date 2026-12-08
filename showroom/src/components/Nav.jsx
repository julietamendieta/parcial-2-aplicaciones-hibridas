import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";


function Nav(){

    const {user, authenticated, logOut} = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    function handleCloseMenu() {
        setMenuOpen(false);
    }

    function logOutUser(){
        setMenuOpen(false);
        logOut();
        navigate('/login')
    }

    return(
        <nav className={menuOpen ? "is-open" : ""}>

            <button
                type="button"
                className="nav-toggle"
                aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
            >
                <span />
                <span />
                <span />
            </button>

            {
                authenticated ? (
                <>
                    <Link to='/' onClick={handleCloseMenu}>Inicio</Link>
                    <Link to='/perfil' onClick={handleCloseMenu}>Mi Perfil</Link>
                    

                    {
                        user?.role=='admin' && (<Link to='/admin' onClick={handleCloseMenu}>Panel de Administrador</Link>)
                    }

                    {
                        user?.role=='employee' && (<Link to='/employee' onClick={handleCloseMenu}>Panel de Empleado</Link>)
                    }

                    {
                        user?.role=='client' && (<Link to='/new-appointment' onClick={handleCloseMenu}>Nuevo turno</Link>)
                    }

                    {
                        user?.role=='client' || user?.role=='employee' && (<Link to='/services' onClick={handleCloseMenu}>Servicios</Link>)
                    }

                    {
                        user?.role=='client' || user?.role=='employee' && (<Link to='/locations' onClick={handleCloseMenu}>Locales</Link>)
                    }
                    
                    <button className="logout-btn" onClick={logOutUser}>Cerrar sesión</button>
                    <p>Hola, {user.name}</p>
                </>
                ) : (
                <>
                    <Link to='/login' onClick={handleCloseMenu}>Iniciar sesión</Link>
                    <Link to='/register'>Registrarse</Link>
                </>
                )
            }
            
        </nav>
    )
}

export default Nav;