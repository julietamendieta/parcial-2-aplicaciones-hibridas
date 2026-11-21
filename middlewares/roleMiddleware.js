const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(401).json({
                message: 'Usuario no autenticado o rol no definido.'
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: 'Acceso denegado. No tienes permisos para realizar esta acción.'
            });
        }

        next();
    };
};

export default roleMiddleware;