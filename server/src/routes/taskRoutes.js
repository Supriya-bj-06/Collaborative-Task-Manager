import { Router } from 'express';
import { requireRole } from '../middleware/auth.js';
import { createTask, deleteTask, getTasks, updateTask } from '../controllers/taskController.js';

const router = Router();

router.get('/', getTasks);
router.post('/', requireRole('manager'), createTask);
router.put('/:id', updateTask);
router.delete('/:id', requireRole('manager'), deleteTask);

export default router;

