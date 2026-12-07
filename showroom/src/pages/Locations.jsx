import { useState, useEffect } from "react";
import { privateFetch } from "../service/api";

function LocationsPage() {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadLocations() {
            setLoading(true);
            setError("");

            try {
                const res = await privateFetch("/api/locations");
                if (!active) return;
                setLocations(Array.isArray(res?.data) ? res.data : []);
            } catch (err) {
                if (!active) return;
                setError(err.message || "No se pudieron cargar las locaciones.");
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadLocations();

        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return <p>Cargando locaciones...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <section className="locations-page">
            <h1>Locaciones disponibles</h1>

            {locations.length === 0 ? (
                <p>No hay locaciones disponibles por el momento.</p>
            ) : (
                <ul>
                    {locations.map((location, index) => (
                        <li key={location._id ?? location.id ?? `location-${index}`}>
                            <strong>{location.name}</strong>
                            {location.address && <p>{location.address}</p>}
                            {location.time && <p>{location.time}</p>}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default LocationsPage;