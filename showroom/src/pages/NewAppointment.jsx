import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { privateFetch } from "../service/api";

function NewAppointment({ onCreated }) {
    const { user } = useAuth();

    const [employees, setEmployees] = useState([]);
    const [locations, setLocations] = useState([]);
    const [services, setServices] = useState([]);

    const [time, setTime] = useState("");
    const [duration, setDuration] = useState(1);
    const [employee, setEmployee] = useState("");
    const [location, setLocation] = useState("");
    const [service, setService] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadOptions() {
            try {
                const [empRes, locRes, srvRes] = await Promise.all([
                    privateFetch("/api/user/employees"),
                    privateFetch("/api/locations"),
                    privateFetch("/api/services"),
                ]);

                setEmployees(empRes?.data ?? []);
                setLocations(locRes?.data ?? []);
                setServices(srvRes?.data ?? []);
            } catch (err) {
                setError(err.message || "Error al cargar las opciones.");
            }
        }
        loadOptions();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();
        if (!user) return;

        setMessage("");
        setError("");

        const clientId = user._id || user.id;

        try {
            const res = await privateFetch("/api/appointments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    time: new Date(time).toISOString(),
                    duration: Number(duration),
                    client: clientId,
                    employee,
                    location,
                    service,
                }),
            });

            setMessage("Turno reservado correctamente.");
            setTime("");
            setDuration(1);
            setEmployee("");
            setLocation("");
            setService("");

            if (typeof onCreated === "function") {
                onCreated(res?.data);
            }
        } catch (err) {
            setError(err.message || "No se pudo reservar el turno.");
        }
    }

    return (
        <section className="new-appointment">
            <h2>Sacar Turno</h2>

            {message && <p>{message}</p>}
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="appt-time">Fecha y hora</label>
                    <input
                        id="appt-time"
                        type="datetime-local"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="appt-duration">Duración(horas)</label>
                    <input
                        id="appt-duration"
                        type="number"
                        min="1"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="appt-service">Servicio</label>
                    <select
                        id="appt-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        required
                    >
                        <option value="">Seleccionar servicio</option>
                        {services.map((srv) => (
                            <option key={srv._id} value={srv._id}>
                                {srv.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="appt-location">Locación</label>
                    <select
                        id="appt-location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    >
                        <option value="">Seleccionar locación</option>
                        {locations.map((loc) => (
                            <option key={loc._id} value={loc._id}>
                                {loc.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="appt-employee">Empleado/a</label>
                    <select
                        id="appt-employee"
                        value={employee}
                        onChange={(e) => setEmployee(e.target.value)}
                        required
                    >
                        <option value="">Seleccionar empleado/a</option>
                        {employees.map((emp) => (
                            <option key={emp._id} value={emp._id}>
                                {emp.name}
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit">Confirmar turno</button>
            </form>
        </section>
    );
}

export default NewAppointment;