import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { privateFetch } from "../service/api";
import { useNavigate } from "react-router-dom";

function Profile() {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        tel: "",
    });

    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [passwordData, setPasswordData] = useState({
        newPassword: "",
        confirmPassword: "",
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [showAppts, setShowAppts] = useState(false);
    const [myAppts, setMyAppts] = useState([]);
    const [apptsError, setApptsError] = useState("");

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                email: user.email || "",
                tel: user.tel || "",
            });
        }
    }, [user]);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handlePasswordChange(e) {
        const { name, value } = e.target;
        setPasswordData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleCancel() {
        setIsEditing(false);
        setError("");
        setMessage("");
        if (user) {
            setFormData({
                name: user.name || "",
                email: user.email || "",
                tel: user.tel || "",
            });
        }
    }

    function handleOpenPasswordForm() {
        setIsEditing(false);
        setIsChangingPassword(true);
        setError("");
        setMessage("");
        setPasswordData({
            newPassword: "",
            confirmPassword: "",
        });
    }

    function handleCancelPassword() {
        setIsChangingPassword(false);
        setError("");
        setMessage("");
        setPasswordData({
            newPassword: "",
            confirmPassword: "",
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!user) return;

        setError("");
        setMessage("");

        const userId = user._id || user.id;

        try {
            const res = await privateFetch(`/api/user/${userId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const updatedUser = res?.data ?? { ...user, ...formData };
            if (typeof setUser === "function") {
                setUser(updatedUser);
            }

            setIsEditing(false);
            setMessage("Datos actualizados correctamente.");
        } catch (err) {
            setError(err.message || "No se pudieron actualizar los datos.");
        }
    }

    async function handlePasswordSubmit(e) {
        e.preventDefault();
        if (!user) return;

        setError("");
        setMessage("");

        const trimmedPassword = passwordData.newPassword.trim();

        if (trimmedPassword.length < 6) {
            setError("La nueva contraseña debe tener al menos 6 caracteres.");
            return;
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        const userId = user._id || user.id;

        try {
            await privateFetch(`/api/user/${userId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: user.name || formData.name,
                    email: user.email || formData.email,
                    tel: user.tel || formData.tel,
                    password: passwordData.newPassword,
                }),
            });

            setIsChangingPassword(false);
            setPasswordData({
                newPassword: "",
                confirmPassword: "",
            });
            setMessage("Contraseña actualizada correctamente.");
        } catch (err) {
            setError(err.message || "No se pudo actualizar la contraseña.");
        }
    }

    async function handleToggleAppts() {
        if (user?.role !== "client") return;

        const nextState = !showAppts;
        setShowAppts(nextState);
        setApptsError("");

        if (nextState && user) {
            const userId = user._id || user.id;
            try {
                const res = await privateFetch(`/api/user/${userId}/appointment`);
                setMyAppts(res?.data ?? []);
            } catch (err) {
                setApptsError(err.message || "No se pudieron cargar los turnos.");
            }
        }
    }

    const roleLabel =
        user?.role === "admin"
            ? "Administrador"
            : user?.role === "employee"
            ? "Empleado/a"
            : "Cliente";

    return (
        <section className="profile">
            <h2>Mi Perfil</h2>

            {message && <p>{message}</p>}
            {error && <p>{error}</p>}

            {!isEditing && !isChangingPassword ? (
                <>
                    <ul>
                        <li>Nombre: {user?.name}</li>
                        <li>Email: {user?.email}</li>
                        <li>Teléfono: {user?.tel}</li>
                        <li>Rol: {roleLabel}</li>
                    </ul>

                    <button className="btn-password" type="button" onClick={handleOpenPasswordForm}>
                        Cambiar contraseña
                    </button>

                    {user?.role === "client" && (
                        <div>
                            <button type="button" onClick={() => setIsEditing(true)}>
                                Editar perfil
                            </button>
                            <button type="button" onClick={handleToggleAppts}>
                                {showAppts ? "Ocultar mis turnos" : "Ver mis turnos"}
                            </button>
                            <button type="button" onClick={() => navigate('/new-appointment')}>
                                Nuevo turno
                            </button>
                        </div>
                    )}
                </>
            ) : isEditing ? (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Nombre</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="tel">Teléfono</label>
                        <input
                            id="tel"
                            name="tel"
                            type="text"
                            value={formData.tel}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <button type="submit">Guardar cambios</button>
                        <button type="button" onClick={handleCancel}>
                            Cancelar
                        </button>
                    </div>
                </form>
            ) : (
                <form onSubmit={handlePasswordSubmit}>
                    <div>
                        <label htmlFor="newPassword">Nueva contraseña</label>
                        <input
                            id="newPassword"
                            name="newPassword"
                            type="password"
                            value={passwordData.newPassword}
                            onChange={handlePasswordChange}
                            minLength={6}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword">Confirmar contraseña</label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={handlePasswordChange}
                            minLength={6}
                            required
                        />
                    </div>

                    <div>
                        <button type="submit">Actualizar contraseña</button>
                        <button type="button" onClick={handleCancelPassword}>
                            Cancelar
                        </button>
                    </div>
                </form>
            )}

            {user?.role === "client" && showAppts && (
                <div>
                    <h3>Mis Turnos</h3>
                    {apptsError && <p>{apptsError}</p>}
                    {myAppts.length === 0 ? (
                        <p>No tenés turnos registrados.</p>
                    ) : (
                        myAppts.map((appt) => {
                            const fechaFormateada = appt.time
                                ? new Date(appt.time).toLocaleString("es-AR", {
                                      dateStyle: "short",
                                      timeStyle: "short",
                                  })
                                : "Sin fecha";

                            const employeeName =
                                typeof appt.employee === "object"
                                    ? appt.employee?.name
                                    : appt.employee;
                            const locationName =
                                typeof appt.location === "object"
                                    ? appt.location?.name
                                    : appt.location;
                            const serviceName =
                                typeof appt.service === "object"
                                    ? appt.service?.name
                                    : appt.service;

                            return (
                                <div key={appt._id}>
                                    <p>Fecha y hora: {fechaFormateada}</p>
                                    <p>Duración: {appt.duration} hora/s</p>
                                    <p>Servicio: {serviceName || "-"}</p>
                                    <p>Locación: {locationName || "-"}</p>
                                    <p>Empleado/a: {employeeName || "-"}</p>
                                </div>
                            );
                        })
                    )}
                </div>
            )}
        </section>
    );
}

export default Profile;