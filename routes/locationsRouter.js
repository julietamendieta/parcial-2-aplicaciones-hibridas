import {Router} from 'express'
import LocationController from '../controllers/LocationController.js'
import authMiddleware from '../middlewares/authMiddleware.js'
import roleMiddleware from '../middlewares/roleMiddleware.js'

const router = Router();

const controller = new LocationController();

router.get('/', authMiddleware, controller.getAll);
router.get('/:id', authMiddleware, controller.getByName);
router.get('/:locationid/appointment', authMiddleware, controller.getApptbyLocation);
router.post('/', authMiddleware, roleMiddleware('admin'), controller.create);
router.put('/:id', authMiddleware, roleMiddleware('admin'), controller.update);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), controller.delete);

export default router;