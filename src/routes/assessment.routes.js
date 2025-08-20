import { Router } from 'express';
import { auth, requireRoles } from '../middleware/auth.js';
import { list, create, publish } from '../controllers/assessment.controller.js';
const router = Router();
router.get('/', auth, list);
router.post('/', auth, requireRoles('ADMIN','PRINCIPAL','TEACHER'), create);
router.post('/:id/publish', auth, requireRoles('ADMIN','PRINCIPAL'), publish);
export default router;
