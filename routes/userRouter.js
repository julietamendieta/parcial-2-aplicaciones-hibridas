import {Router} from 'express'
import UserController from '../controllers/UserController.js'
import authMiddleware from '../middlewares/authMiddleware.js'
import roleMiddleware from '../middlewares/roleMiddleware.js'

const router = Router();

const controller = new UserController();

router.get('/', authMiddleware, roleMiddleware('admin', 'employee'), controller.getAll);
router.get('/employees', authMiddleware, roleMiddleware('admin', 'employee', 'client'), controller.getEmployees);
router.get('/:userid/appointment', authMiddleware, controller.getApptbyUser);
router.get('/:id', authMiddleware, roleMiddleware('admin', 'employee'), controller.getById);
router.post('/', authMiddleware, roleMiddleware('admin'), controller.create);
router.put('/:id', authMiddleware, roleMiddleware('admin', 'client'), controller.update);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), controller.delete);

export default router;