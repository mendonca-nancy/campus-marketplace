import { Router } from 'express';
import {getUserById, createUser, updateUser} from '../controllers/userController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
const router = Router();

router.get('/:id',authMiddleware, getUserById);
router.post('/',  createUser);
router.put('/:id', authMiddleware, updateUser);

export default router;

