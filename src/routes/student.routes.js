import { Router } from 'express';
import { auth, requireRoles } from '../middleware/auth.js';
import { list, create } from '../controllers/student.controller.js';
const router = Router();
router.get('/', auth, list);
router.post('/', auth, requireRoles('ADMIN','PRINCIPAL','TEACHER'), create);
export default router;
