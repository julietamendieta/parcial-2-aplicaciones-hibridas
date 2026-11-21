import {Router} from 'express'
import AppointmentController from '../controllers/AppointmentController.js'
import authMiddleware from '../middlewares/authMiddleware.js'
import roleMiddleware from '../middlewares/roleMiddleware.js'

const router = Router();

const controller = new AppointmentController();

router.get('/', authMiddleware, roleMiddleware('admin', 'employee'), controller.getAll);
router.get('/:id', authMiddleware, roleMiddleware('admin', 'employee'), controller.getById);
router.post('/', authMiddleware, roleMiddleware('admin', 'client'), controller.create);
router.put('/:id', authMiddleware, roleMiddleware('admin'), controller.update);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), controller.delete);

export default router;