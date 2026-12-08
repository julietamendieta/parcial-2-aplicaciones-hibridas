import { useState, useEffect } from "react";
import { privateFetch } from "../service/api";

function Admin(){

    const [tab, setTab] = useState("clients");
    const [users, setUsers] = useState([]);
    const [locations, setLocations] = useState([]);
    const [services, setServices] = useState([]);
    const [appts, setAppts] = useState([]);
    const [editingItem, setEditingItem] = useState(null);


    const [newClient, setNewClient] = useState({
        name: "",
        email: "",
        password: "",
        tel: "",
    });
    const [newEmployee, setNewEmployee] = useState({
        name: "",
        email: "",
        password: "",
        tel: "",
        location: "",
    });
    const [newLocation, setNewLocation] = useState({
        name: "",
        address: "",
    });
    const [newService, setNewService] = useState({
        name: "",
    });
    const [feedback, setFeedback] = useState("");

    const endpointUsers = '/api/user';
    const endpointLocations = '/api/locations';
    const endpointServices = '/api/services';
    const endpointAppts = '/api/appointments';

    useEffect(()=> {
        async function getUsers(){
            try{
                const res = await privateFetch(endpointUsers)
                setUsers(res.data);
            }catch(error){
                console.log(error)
            }
        }
        getUsers();
    }, [])

    useEffect(()=> {
        async function getLocations(){
            try{
                const res = await privateFetch(endpointLocations)
                setLocations(res.data);
            }catch(error){
                console.log(error)
            }
        }
        getLocations();
    }, [])

    useEffect(()=> {
        async function getServices(){
            try{
                const res = await privateFetch(endpointServices)
                setServices(res.data);
            }catch(error){
                console.log(error)
            }
        }
        getServices();
    }, [])

    useEffect(()=> {
        async function getAppts(){
            try{
                const res = await privateFetch(endpointAppts)
                setAppts(res.data);
            }catch(error){
                console.log(error)
            }
        }
        getAppts();
    }, [])

    function getEndpointByType(type){
        if(type === "user") return endpointUsers;
        if(type === "location") return endpointLocations;
        if(type === "service") return endpointServices;
        if(type === "appointment") return endpointAppts;
    }

    function updateStateList(type, callback){
        if(type === "user") setUsers(callback);
        if(type === "location") setLocations(callback);
        if(type === "service") setServices(callback);
        if(type === "appointment") setAppts(callback);
    }

    function getLocationName(locValue){
        if(!locValue) return "Sin locación asignada";
        if(typeof locValue === "object") return locValue.name || "Sin locación asignada";
        const found = locations.find((l) => (l._id ?? l.id) === locValue);
        return found?.name || "Sin locación asignada";
    }

    function handleSwitchTab(nextTab){
        setEditingItem(null);
        setFeedback("");
        setTab(nextTab);
    }

    async function handleCreateClient(e){
        e.preventDefault();
        setFeedback("");

        try{
            const res = await privateFetch(endpointUsers, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...newClient,
                    role: "client",
                }),
            });

            const createdId = res?.data?._id ?? res?.data?.id ?? res?.id ?? res?.user?._id;
            const created = res?.data
                ? { ...res.data, _id: res.data._id ?? createdId }
                : {
                    ...newClient,
                    role: "client",
                    ...(createdId ? { _id: createdId } : {})
                };

            setUsers((prev) => [...prev, created]);
            setNewClient({ name: "", email: "", password: "", tel: "" });
            setFeedback("Cliente creado correctamente.");
        }catch(error){
            console.log(error);
            setFeedback(error.message || "Error al crear el cliente.");
        }
    }

    async function handleCreateEmployee(e){
        e.preventDefault();
        setFeedback("");

        try{
            const res = await privateFetch(endpointUsers, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...newEmployee,
                    role: "employee",
                    location: newEmployee.location || null,
                }),
            });

            const createdId = res?.data?._id ?? res?.data?.id ?? res?.id ?? res?.user?._id;
            const created = res?.data
                ? { ...res.data, _id: res.data._id ?? createdId }
                : {
                    ...newEmployee,
                    role: "employee",
                    location: newEmployee.location || null,
                    ...(createdId ? { _id: createdId } : {})
                };

            setUsers((prev) => [...prev, created]);
            setNewEmployee({ name: "", email: "", password: "", tel: "", location: "" });
            setFeedback("Empleado creado correctamente.");
        }catch(error){
            console.log(error);
            setFeedback(error.message || "Error al crear el empleado.");
        }
    }

    async function handleCreateLocation(e){
        e.preventDefault();
        setFeedback("");

        try{
            const res = await privateFetch(endpointLocations, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newLocation),
            });

            
            const createdId = res?.data?._id ?? res?.data?.id ?? res?.id ?? res?.location?._id;
            const created = res?.data
                ? { ...res.data, _id: res.data._id ?? createdId }
                : {
                    ...newLocation,
                    ...(createdId ? { _id: createdId } : {})
                };

            setLocations((prev) => [...prev, created]);
            setNewLocation({ name: "", address: "", time: "" });
            setFeedback("Locación creada correctamente.");
        }catch(error){
            console.log(error);
            setFeedback(error.message || "Error al crear la locación.");
        }
    }

    async function handleCreateService(e){
        e.preventDefault();
        setFeedback("");

        try{
            const res = await privateFetch(endpointServices, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newService),
            });

            const createdId = res?.data?._id ?? res?.data?.id ?? res?.id ?? res?.service?._id;
            const created = res?.data
                ? { ...res.data, _id: res.data._id ?? createdId }
                : {
                    ...newService,
                    ...(createdId ? { _id: createdId } : {})
                };

            setServices((prev) => [...prev, created]);
            setNewService({ name: "", description: "" });
            setFeedback("Servicio creado correctamente.");
        }catch(error){
            console.log(error);
            setFeedback(error.message || "Error al crear el servicio.");
        }
    }

    function handleStartEdit(type, item){
        let prepared;

        if(type === "appointment"){
            prepared = {
                _id: item._id,
                time: item.time ? new Date(item.time).toISOString().slice(0, 16) : "",
                duration: item.duration ?? "",
                client: item.client?._id ?? item.client ?? "",
                employee: item.employee?._id ?? item.employee ?? "",
                location: item.location?._id ?? item.location ?? "",
                service: item.service?._id ?? item.service ?? "",
            };
        } else if(type === "user"){
            prepared = {
                ...item,
                location: item.location?._id ?? item.location ?? "",
            };
        } else {
            prepared = { ...item };
        }

        setEditingItem({ type, item: prepared });
    }

    function handleChangeEdit(field, value){
        setEditingItem((prev) => ({
            ...prev,
            item: {
                ...prev.item,
                [field]: value
            }
        }));
    }

    async function handleSaveEdit(e){
        e.preventDefault();
        if(!editingItem) return;

        const { type, item } = editingItem;
        const endpoint = getEndpointByType(type);
        const bodyToSend = type === "user"
            ? {
                ...item,
                location: item.role === "employee" ? (item.location || null) : null,
            }
            : item;

        try{
            const res = await privateFetch(`${endpoint}/${item._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bodyToSend)
            });
            const updated = res?.data ?? bodyToSend;

            updateStateList(type, (prev) =>
                prev.map((el) => (el._id === item._id ? updated : el))
            );
            setEditingItem(null);
        }catch(error){
            console.log(error);
            setFeedback(error.message || "Error al actualizar el elemento.");
        }
    }

    async function handleDelete(type, id){
        if(!window.confirm("¿Seguro que querés borrar este elemento?")) return;

        const endpoint = getEndpointByType(type);

        try{
            await privateFetch(`${endpoint}/${id}`, {
                method: "DELETE"
            });

            updateStateList(type, (prev) =>
                prev.filter((el) => el._id !== id)
            );
        }catch(error){
            console.log(error);
            setFeedback(error.message || "Error al eliminar el elemento.");
        }
    }

    const clients = users.filter((u) => u.role === "client");
    const employees = users.filter((u) => u.role === "employee");

    return(
        <section className="list-container">
            <h1>Panel de Aministración</h1>

            <div>
                <button type="button" onClick={() => handleSwitchTab("clients")}>
                    Clientes
                </button>
                <button type="button" onClick={() => handleSwitchTab("employees")}>
                    Empleados
                </button>
                <button type="button" onClick={() => handleSwitchTab("locations")}>
                    Locaciones
                </button>
                <button type="button" onClick={() => handleSwitchTab("services")}>
                    Servicios
                </button>
                <button type="button" onClick={() => handleSwitchTab("appointments")}>
                    Turnos
                </button>
            </div>

            {feedback && <p>{feedback}</p>}

            {!editingItem && tab === "clients" && (
                <form onSubmit={handleCreateClient}>
                    <h3>Nuevo Cliente</h3>
                    <input
                        type="text"
                        value={newClient.name}
                        onChange={(e) => setNewClient((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Nombre"
                        required
                    />
                    <input
                        type="email"
                        value={newClient.email}
                        onChange={(e) => setNewClient((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="Email"
                        required
                    />
                    <input
                        type="password"
                        value={newClient.password}
                        onChange={(e) => setNewClient((prev) => ({ ...prev, password: e.target.value }))}
                        placeholder="Contraseña"
                        required
                    />
                    <input
                        type="text"
                        value={newClient.tel}
                        onChange={(e) => setNewClient((prev) => ({ ...prev, tel: e.target.value }))}
                        placeholder="Teléfono"
                        required
                    />
                    <button type="submit">Crear cliente</button>
                </form>
            )}

            {!editingItem && tab === "employees" && (
                <form onSubmit={handleCreateEmployee}>
                    <h3>Nuevo Empleado</h3>
                    <input
                        type="text"
                        value={newEmployee.name}
                        onChange={(e) => setNewEmployee((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Nombre"
                        required
                    />
                    <input
                        type="email"
                        value={newEmployee.email}
                        onChange={(e) => setNewEmployee((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="Email"
                        required
                    />
                    <input
                        type="password"
                        value={newEmployee.password}
                        onChange={(e) => setNewEmployee((prev) => ({ ...prev, password: e.target.value }))}
                        placeholder="Contraseña"
                        required
                    />
                    <input
                        type="text"
                        value={newEmployee.tel}
                        onChange={(e) => setNewEmployee((prev) => ({ ...prev, tel: e.target.value }))}
                        placeholder="Teléfono"
                        required
                    />
                    <select
                        value={newEmployee.location}
                        onChange={(e) => setNewEmployee((prev) => ({ ...prev, location: e.target.value }))}
                    >
                        <option value="">Sin locación asignada</option>
                        {locations.map((loc) => (
                            <option key={loc._id ?? loc.id} value={loc._id ?? loc.id}>
                                {loc.name}
                            </option>
                        ))}
                    </select>
                    <button type="submit">Crear empleado</button>
                </form>
            )}

            {!editingItem && tab === "locations" && (
                <form onSubmit={handleCreateLocation}>
                    <h3>Nueva Locación</h3>
                    <input
                        type="text"
                        value={newLocation.name}
                        onChange={(e) => setNewLocation((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Nombre"
                        required
                    />
                    <input
                        type="text"
                        value={newLocation.address}
                        onChange={(e) => setNewLocation((prev) => ({ ...prev, address: e.target.value }))}
                        placeholder="Dirección"
                        required
                    />
                    <input
                        type="text"
                        value={newLocation.time}
                        onChange={(e) => setNewLocation((prev) => ({ ...prev, time: e.target.value }))}
                        placeholder="Hora"
                        required
                    />
                    <button type="submit">Crear locación</button>
                </form>
            )}

            {!editingItem && tab === "services" && (
                <form onSubmit={handleCreateService}>
                    <h3>Nuevo Servicio</h3>
                    <input
                        type="text"
                        value={newService.name}
                        onChange={(e) => setNewService((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Nombre"
                        required
                    />
                    <input
                        type="text"
                        value={newService.description}
                        onChange={(e) => setNewService((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="Descripción"
                        required
                    />
                    <button type="submit">Crear servicio</button>
                </form>
            )}

            {editingItem && (
                <form onSubmit={handleSaveEdit}>
                    <h3>Editar {editingItem.type}</h3>

                    {editingItem.type === "user" && (
                        <>
                            <input
                                type="text"
                                value={editingItem.item.name || ""}
                                onChange={(e) => handleChangeEdit("name", e.target.value)}
                                placeholder="Nombre"
                                required
                            />
                            <input
                                type="email"
                                value={editingItem.item.email || ""}
                                onChange={(e) => handleChangeEdit("email", e.target.value)}
                                placeholder="Email"
                                required
                            />
                            <input
                                type="text"
                                value={editingItem.item.tel || ""}
                                onChange={(e) => handleChangeEdit("tel", e.target.value)}
                                placeholder="Teléfono"
                                required
                            />
                            <select
                                value={editingItem.item.role || "client"}
                                onChange={(e) => handleChangeEdit("role", e.target.value)}
                            >
                                <option value="client">client</option>
                                <option value="employee">employee</option>
                                <option value="admin">admin</option>
                            </select>

                            {editingItem.item.role === "employee" && (
                                <select
                                    value={editingItem.item.location || ""}
                                    onChange={(e) => handleChangeEdit("location", e.target.value)}
                                >
                                    <option value="">Sin locación asignada</option>
                                    {locations.map((loc) => (
                                        <option key={loc._id ?? loc.id} value={loc._id ?? loc.id}>
                                            {loc.name}
                                        </option>
                                    ))}
                                </select>
                            )}
                        </>
                    )}

                    {editingItem.type === "location" && (
                        <>
                            <input
                                type="text"
                                value={editingItem.item.name || ""}
                                onChange={(e) => handleChangeEdit("name", e.target.value)}
                                placeholder="Nombre"
                                required
                            />
                            <input
                                type="text"
                                value={editingItem.item.address || ""}
                                onChange={(e) => handleChangeEdit("address", e.target.value)}
                                placeholder="Dirección"
                                required
                            />
                            <input
                                type="text"
                                value={editingItem.item.time || ""}
                                onChange={(e) => handleChangeEdit("time", e.target.value)}
                                placeholder="Hora"
                                required
                            />
                        </>
                    )}

                    {editingItem.type === "service" && (
                        <>
                            <input
                                type="text"
                                value={editingItem.item.name || ""}
                                onChange={(e) => handleChangeEdit("name", e.target.value)}
                                placeholder="Nombre"
                                required
                            />
                            <input
                                type="text"
                                value={editingItem.item.description || ""}
                                onChange={(e) => handleChangeEdit("description", e.target.value)}
                                placeholder="Descripción"
                                required
                            />
                        </>
                    )}

                    {editingItem.type === "appointment" && (
                        <>
                            <input
                                type="datetime-local"
                                value={editingItem.item.time || ""}
                                onChange={(e) => handleChangeEdit("time", e.target.value)}
                                required
                            />
                            <input
                                type="number"
                                value={editingItem.item.duration ?? ""}
                                onChange={(e) => handleChangeEdit("duration", Number(e.target.value))}
                                placeholder="Duración"
                                required
                            />
                            <select
                                value={editingItem.item.client || ""}
                                onChange={(e) => handleChangeEdit("client", e.target.value)}
                                required
                            >
                                <option value="">Cliente</option>
                                {clients.map((c) => (
                                    <option key={c._id} value={c._id}>{c.name}</option>
                                ))}
                            </select>
                            <select
                                value={editingItem.item.employee || ""}
                                onChange={(e) => handleChangeEdit("employee", e.target.value)}
                                required
                            >
                                <option value="">Empleado</option>
                                {employees.map((emp) => (
                                    <option key={emp._id} value={emp._id}>{emp.name}</option>
                                ))}
                            </select>
                            <select
                                value={editingItem.item.location || ""}
                                onChange={(e) => handleChangeEdit("location", e.target.value)}
                                required
                            >
                                <option value="">Locación</option>
                                {locations.map((loc) => (
                                    <option key={loc._id} value={loc._id}>{loc.name}</option>
                                ))}
                            </select>
                            <select
                                value={editingItem.item.service || ""}
                                onChange={(e) => handleChangeEdit("service", e.target.value)}
                                required
                            >
                                <option value="">Servicio</option>
                                {services.map((srv) => (
                                    <option key={srv._id} value={srv._id}>{srv.name}</option>
                                ))}
                            </select>
                        </>
                    )}

                    <div>
                        <button type="submit">Guardar</button>
                        <button type="button" onClick={() => setEditingItem(null)}>Cancelar</button>
                    </div>
                </form>
            )}

            {tab === "clients" && (
                <div>
                    <h2>Lista de Clientes</h2>
                    {clients.map((user, index) => (
                        <div key={user._id ?? user.id ?? `${user.email}-${index}`}>
                            <p>{user.name}</p>
                            <p>Email: {user.email}</p>
                            <p>Teléfono: {user.tel}</p>
                            <button type="button" onClick={() => handleStartEdit("user", user)}>Editar</button>
                            <button type="button" onClick={() => handleDelete("user", user._id)}>Borrar</button>
                        </div>
                    ))}
                </div>
            )}

            {tab === "employees" && (
                <div>
                    <h2>Lista de Empleados</h2>
                    {employees.map((user, index) => (
                        <div key={user._id ?? user.id ?? `${user.email}-${index}`}>
                            <p>{user.name}</p>
                            <p>Email: {user.email}</p>
                            <p>Teléfono: {user.tel}</p>
                            <p>Locación: {getLocationName(user.location)}</p>
                            <button type="button" onClick={() => handleStartEdit("user", user)}>Editar</button>
                            <button type="button" onClick={() => handleDelete("user", user._id)}>Borrar</button>
                        </div>
                    ))}
                </div>
            )}

            {tab === "locations" && (
                <div>
                    <h2>Lista de Locaciones</h2>
                    {locations.map((loc, index) => (
                        <div key={loc._id ?? loc.id ?? `${loc.name}-${index}`}>
                            <p>{loc.name}</p>
                            <p>{loc.address}</p>
                            {loc.time && <p>{loc.time}</p>}
                            <button type="button" onClick={() => handleStartEdit("location", loc)}>Editar</button>
                            <button type="button" onClick={() => handleDelete("location", loc._id)}>Borrar</button>
                        </div>
                    ))}
                </div>
            )}

            {tab === "services" && (
                <div>
                    <h2>Lista de Servicios</h2>
                    {services.map((srv, index) => (
                        <div key={srv._id ?? srv.id ?? `${srv.name}-${index}`}>
                            <p>{srv.name}</p>
                            {srv.description && <p>{srv.description}</p>}
                            <button type="button" onClick={() => handleStartEdit("service", srv)}>Editar</button>
                            <button type="button" onClick={() => handleDelete("service", srv._id)}>Borrar</button>
                        </div>
                    ))}
                </div>
            )}

            {tab === "appointments" && (
                <div>
                    <h2>Lista de Turnos</h2>
                    {appts.map((appt, index) => {
                        const fechaFormateada = appt.time
                            ? new Date(appt.time).toLocaleString("es-AR", {
                                dateStyle: "short",
                                timeStyle: "short",
                            })
                            : "Sin fecha";

                        const clientLabel =
                            typeof appt.client === "object"
                                ? `${appt.client?.name ?? ""} (${appt.client?.email ?? ""})`
                                : appt.client;

                        const employeeLabel =
                            typeof appt.employee === "object"
                                ? appt.employee?.name ?? appt.employee?.email
                                : appt.employee;

                        const locationLabel =
                            typeof appt.location === "object"
                                ? appt.location?.name
                                : appt.location;

                        const serviceLabel =
                            typeof appt.service === "object"
                                ? appt.service?.name
                                : appt.service;

                        return (
                            <div key={appt._id ?? appt.id ?? `appt-${index}`}>
                                <p>Fecha y hora: {fechaFormateada}</p>
                                <p>Duración: {appt.duration}</p>
                                <p>Cliente: {clientLabel || "-"}</p>
                                <p>Empleado: {employeeLabel || "-"}</p>
                                <p>Locación: {locationLabel || "-"}</p>
                                <p>Servicio: {serviceLabel || "-"}</p>
                                <button type="button" onClick={() => handleStartEdit("appointment", appt)}>Editar</button>
                                <button type="button" onClick={() => handleDelete("appointment", appt._id)}>Borrar</button>
                            </div>
                        );
                    })}
                </div>
            )}
            
        </section>
    )
}

export default Admin;