const API_URL = import.meta.env.VITE_API_URL; 

export async function getLocations(){
    const token = sessionStorage.getItem("token");

    const response = await fetch(`${API_URL}/api/locations`, {headers:{
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {})}
        })

    if(!response.ok){
        throw new Error("No pudieron obtenerse los turnos.")
    }

    return response.json();
}

export async function login(email, password){
    const response = await fetch(`${API_URL}/api/auth/login`, {method: 'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email, password})})

    const data = await response.json()

    if(!response.ok){
        throw new Error("No pudo iniciarse sesión.")
    }

    return data;
}

export async function createAccount(name, email, password, tel){
    const response = await fetch(`${API_URL}/api/auth/register`, {method: 'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name, email, password, tel})});

    const data = await response.json()

    if(!response.ok){
        throw new Error("No pudo resgistrarse el usuario.")
    }

    return data;
}

export async function privateFetch(endpoint, options={}){
    const token = sessionStorage.getItem('token');

    if(!token){
        throw new Error ('No existe una sesión activa.');
    }

    const headers = new Headers(options.headers || {})

    headers.set('Authorization', `Bearer ${token}`);

    const response = await fetch(`${API_URL}${endpoint}`,
        {
            ...options, headers
        }
    )
    const data = await response.json().catch(() => null);

    if(response.status === 401){
        throw new Error('Sesión vencida.')
    }

    if(response.status == 403){
        throw new Error('Acceso no permitido.')
    }

    if(!response.ok){
        throw new Error(data?.message || 'Error del servidor.')
    }

    return data;
}