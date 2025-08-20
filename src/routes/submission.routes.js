import { Router } from 'express';
import { auth, requireRoles } from '../middleware/auth.js';
import { submit, list } from '../controllers/submission.controller.js';
const router = Router();
router.post('/', auth, requireRoles('TEACHER','PRINCIPAL','ADMIN'), submit);
router.get('/', auth, list);
export default router;
