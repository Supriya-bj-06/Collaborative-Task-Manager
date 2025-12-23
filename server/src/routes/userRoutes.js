import { Router } from 'express';
import { listUsers } from '../controllers/userController.js';
import { requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', requireRole('manager'), listUsers);

export default router;



