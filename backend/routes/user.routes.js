import { Router } from 'express';
import { getUserData } from '../controllers/user.controller.js';
const router = Router();

// GET /api/user/:id
router.get('/:id', getUserData);

export default router;