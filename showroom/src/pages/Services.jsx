import { useState, useEffect } from "react";
import { privateFetch } from "../service/api";
import { useNavigate } from "react-router-dom";
import {useAuth} from "../context/AuthContext";

function ServicesPage() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const {user} = useAuth();

    useEffect(() => {
        let active = true;

        async function loadServices() {
            setLoading(true);
            setError("");

            try {
                const res = await privateFetch("/api/services");
                if (!active) return;
                setServices(Array.isArray(res?.data) ? res.data : []);
            } catch (err) {
                if (!active) return;
                setError(err.message || "No se pudieron cargar los servicios.");
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadServices();

        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return <p>Cargando servicios...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <section className="services-page">
            <h1>Servicios disponibles</h1>

            {services.length === 0 ? (
                <p>No hay servicios disponibles por el momento.</p>
            ) : (
                <ul>
                    {services.map((service, index) => (
                        <li key={service._id ?? service.id ?? `service-${index}`}>
                            <strong>{service.name}</strong>
                            {service.description && <p>{service.description}</p>}
                            {user?.role === "client" && (
                                <button onClick={() => navigate('/new-appointment', {
                                    state: { selectedServiceId: service._id ?? service.id },
                                })}>
                                    Reservar
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default ServicesPage;