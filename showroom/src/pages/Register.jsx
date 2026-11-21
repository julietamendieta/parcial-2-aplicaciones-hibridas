import { useState } from "react";
import {createAccount} from '../service/api.js';
import { useNavigate } from "react-router-dom";

function Register(){
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');

    const navigate = useNavigate();

    //Estados para el formulario de registro
    const [user, setUser] = useState({name: '', email: '',  tel: '', password: '', confirmPassword: ''})

    async function handleSubmitRegister(event){
        event.preventDefault();

        if(user.password !== user.confirmPassword){
        setError('Las contraseñas no coinciden.');
        return;
        }

        try{
            const result = await createAccount(user.name, user.email, user.password, user.tel);
            setMensaje('Usuario registrado correctamente.')
            setUser({name: '', email: '',  tel: '', password: '', confirmPassword: ''})
            navigate('/login')
        }catch(error){
            setError(error.message);
        }
    }

    function handleChange(event){
        const {name, value} = event.target;
        setUser({...user, [name]:value});
    }

    return(
        <>
        <section className="login-container">
            <h1>Registro</h1>
            <form onSubmit={handleSubmitRegister} className="login-form">
                <label htmlFor="name">Nombre</label>
                <input type="text" id='name' name='name' value={user.name} onChange={handleChange}/>

                <label htmlFor="email">Email</label>
                <input type="email" id='email' name='email' value={user.email} onChange={handleChange}/>

                <label htmlFor="tel">Teléfono</label>
                <input type="number" id='tel' name='tel' value={user.tel} onChange={handleChange}/>

                <label htmlFor="password">Contraseña</label>
                <input type="password" id='password' name='password' value={user.password} onChange={handleChange}/>

                <label htmlFor="confirmPassword">Repetir contraseña</label>
                <input type="password" id='confirmPassword' name='confirmPassword' value={user.confirmPassword} onChange={handleChange}/>

                <button type='submit'>Registrarme</button>
            </form>

            <p>{mensaje}</p>

            <p>{error}</p>
        </section>
            
        
        </>
    )
}

export default Register;