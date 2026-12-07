import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";


function Nav(){

    const {user, authenticated, logOut} = useAuth();
    const navigate = useNavigate();

    function logOutUser(){
        logOut();
        navigate('/login')
    }

    return(
        <nav>
            {
                authenticated ? (
                <>
                    <Link to='/'>Inicio</Link>
                    <Link to='/perfil'>Mi Perfil</Link>
                    <Link to='/services'>Servicios</Link>
                    <Link to='/locations'>Locales</Link>

                    {
                        user?.role=='admin' && (<Link to='/admin'>Panel de Administrador</Link>)
                    }

                    {
                        user?.role=='employee' && (<Link to='/employee'>Panel de Empleado</Link>)
                    }

                    {
                        user?.role=='client' && (<Link to='/new-appointment'>Nuevo turno</Link>)
                    }
                    
                    <button onClick={logOutUser}>Cerrar sesión</button>
                    <p>Hola, {user.name}</p>
                </>
                ) : (
                <>
                    <Link to='/login'>Iniciar sesión</Link>
                    <Link to='/register'>Registrarse</Link>
                </>
                )
            }
            
        </nav>
    )
}

export default Nav;