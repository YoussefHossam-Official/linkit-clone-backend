import { Router } from 'express';
import { auth, requireRoles } from '../middleware/auth.js';
import { me, list, create } from '../controllers/user.controller.js';
const router = Router();
router.get('/me', auth, me);
router.get('/', auth, requireRoles('ADMIN','PRINCIPAL'), list);
router.post('/', auth, requireRoles('ADMIN'), create);
export default router;
