import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Login(){

    const[error, setError] = useState('');
    //Estados para el formulario
    const [mensaje, setMensaje] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const {loginUser} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const destino = location.state?.from?.pathname || '/perfil';

    async function handleSubmitLogin(event){
        event.preventDefault();
        setLoading(true);
        setMensaje('');

        try{
            await loginUser(email, password);
            //Si el logue fue exitoso, navegamos al destino
            navigate(destino, {replace:true});
        }catch(error){
            setError(error.message)
        }finally{
            setLoading(false)
        }
    }

    return(
        <>
        <section className="login-container">
            <h1>Iniciar sesión</h1>
            <form onSubmit={handleSubmitLogin} className="login-form">
                <label htmlFor="email">Email</label>
                <input type="email" id='email' value={email} onChange={(event) => setEmail(event.target.value)}/>

                <label htmlFor="password">Contraseña</label>
                <input type="password" id='password' value={password} onChange={(event) => setPassword(event.target.value)}/>

                <button disabled={loading} type='submit'>{loading ? 'Ingresando...' : 'Ingresar'}</button>
            </form>

            <p>{mensaje}</p>
            <p>{error}</p>
        </section>
        </>
    )
}

export default Login;