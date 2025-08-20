import { Router } from 'express';
import { auth, requireRoles } from '../middleware/auth.js';
import { proficiencyByStandard, studentGrowth } from '../controllers/analytics.controller.js';
const router = Router();
router.get('/proficiency-by-standard', auth, requireRoles('ADMIN','PRINCIPAL','ANALYST','TEACHER'), proficiencyByStandard);
router.get('/student-growth', auth, requireRoles('ADMIN','PRINCIPAL','ANALYST','TEACHER'), studentGrowth);
export default router;
