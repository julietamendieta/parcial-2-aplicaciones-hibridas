import { Link } from "react-router-dom"

function AccessDenied(){
    return(
        <section>
            <h2>Error 403 - Acceso Denegado</h2>
            <p>No tenés permisos para acceder a este recurso.</p>

            <Link to='/'>Regresar al inicio</Link>
        </section>
    )
}

export default AccessDenied;