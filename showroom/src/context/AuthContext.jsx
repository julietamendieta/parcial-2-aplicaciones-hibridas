import { createContext, useState, useContext } from "react";
import {jwtDecode} from 'jwt-decode';
import { login } from "../service/api.js";

const AuthContext = createContext(null);

function getSession(token){
    if(!token){
        return{token: null, user: null};
    }

    try{
        const payload = jwtDecode(token);

        //Verificamos los datos del token
        if(!payload.exp || payload.exp*1000 <= Date.now()){
            return{token: null, user: null};
        }

        const user = {
            id: payload.id,
            name: payload.name,
            email: payload.email,
            tel: payload.tel,
            role: payload.role
        }
        return{token, user}
    }catch(error){
        return{token: null, user: null};
    }
}

function restoreSession(){
    const token = sessionStorage.getItem('token');
    const session = getSession(token);

    if(!session.token){
        sessionStorage.removeItem('token');
    }

    return session;
}

export function AuthProvider({children}){

    const [session, setSession] = useState(restoreSession);

    async function loginUser(email, password){
        const data = await login(email, password);

        if(!data.token){
            throw new Error('No se recibió el token.')
        }

        const newSession = getSession(data.token);

        if(!newSession.token){
            throw new Error('El token es inválido o está vencido.')
        }

        sessionStorage.setItem('token', newSession.token);
        setSession(newSession);
    }

    function logOut(){
        sessionStorage.removeItem('token');
        setSession({token: null, user: null});
    }

    return(
        <AuthContext.Provider value={{token: session.token, user: session.user, authenticated: (session.token && session.user), loginUser, logOut}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    return useContext(AuthContext);
}