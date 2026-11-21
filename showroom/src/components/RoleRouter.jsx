import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

function RoleRouter( {rolesPermitidos}){
    const {user, authenticated} = useAuth();
    //Verificamos autenticación
    if(!authenticated){
        return <Navigate to='/login' replace/>
    }
    //Verificamos autorización
    if(!rolesPermitidos.includes(user.role)){
        return <Navigate to='/access-denied' replace/>
    }

    return <Outlet/>
}

export default RoleRouter;