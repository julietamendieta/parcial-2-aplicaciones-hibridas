import { useState, useEffect } from "react";
import { privateFetch } from "../service/api";

function Employee() {
    const [tab, setTab] = useState("clients");
    const [users, setUsers] = useState([]);
    const [appts, setAppts] = useState([]);

    const endpointUsers = "/api/user";
    const endpointAppts = "/api/appointments";

    useEffect(() => {
        async function getUsers() {
            try {
                const res = await privateFetch(endpointUsers);
                setUsers(res.data);
            } catch (error) {
                console.log(error);
            }
        }
        getUsers();
    }, []);

    useEffect(() => {
        async function getAppts() {
            try {
                const res = await privateFetch(endpointAppts);
                setAppts(res.data);
            } catch (error) {
                console.log(error);
            }
        }
        getAppts();
    }, []);

    const clients = users.filter((u) => u.role === "client");

    return (
        <section>
            <h1>Panel de Empleado</h1>

            <div>
                <button type="button" onClick={() => setTab("clients")}>
                    Clientes
                </button>
                <button type="button" onClick={() => setTab("appointments")}>
                    Turnos
                </button>
            </div>

            {tab === "clients" && (
                <div>
                    <h2>Lista de Clientes</h2>
                    {clients.map((user) => (
                        <div key={user._id}>
                            <p>{user.name}</p>
                            <p>Email: {user.email}</p>
                            <p>Teléfono: {user.tel}</p>
                        </div>
                    ))}
                </div>
            )}

            {tab === "appointments" && (
                <div>
                    <h2>Lista de Turnos</h2>
                    {appts.map((appt) => {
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
                            <div key={appt._id}>
                                <p>Fecha y hora: {fechaFormateada}</p>
                                <p>Duración: {appt.duration}</p>
                                <p>Cliente: {clientLabel || "-"}</p>
                                <p>Empleado: {employeeLabel || "-"}</p>
                                <p>Locación: {locationLabel || "-"}</p>
                                <p>Servicio: {serviceLabel || "-"}</p>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

export default Employee;