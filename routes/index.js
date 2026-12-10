import appointmentsRouter from './appointmentsRouter.js';
import userRouter from './userRouter.js';
import authRouter from './authRouter.js';
import servicesRouter from './servicesRouter.js';
import locationsRouter from './locationsRouter.js';

const routerAPI = (app) => {
    app.use('/api/appointments', appointmentsRouter);
    app.use('/api/user', userRouter);
    app.use('/api/auth', authRouter);
    app.use('/api/services', servicesRouter);
    app.use('/api/locations', locationsRouter);
}

export default routerAPI;