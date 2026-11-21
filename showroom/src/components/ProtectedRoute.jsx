import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth} from "../context/AuthContext";


function ProtectedRoute(){

    const {authenticated} = useAuth();
    const location = useLocation();

    if(authenticated){
        return <Outlet/>
    }
    return<Navigate to='login' replace state={{from: location}}/>
}

export default ProtectedRoute;