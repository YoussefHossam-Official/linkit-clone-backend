import { Router } from 'express';
import { auth, requireRoles } from '../middleware/auth.js';
import { create, list, autoCreateForAssessment } from '../controllers/intervention.controller.js';
const router = Router();
router.get('/', auth, requireRoles('ADMIN','PRINCIPAL','TEACHER','ANALYST'), list);
router.post('/', auth, requireRoles('ADMIN','PRINCIPAL','TEACHER'), create);
router.post('/auto-from-assessment', auth, requireRoles('ADMIN','PRINCIPAL','TEACHER'), autoCreateForAssessment);
export default router;
