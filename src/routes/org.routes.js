import { Router } from 'express';
import { auth, requireRoles } from '../middleware/auth.js';
import { list, create } from '../controllers/org.controller.js';
const router = Router();
router.get('/', auth, requireRoles('ADMIN','ANALYST'), list);
router.post('/', auth, requireRoles('ADMIN'), create);
export default router;
