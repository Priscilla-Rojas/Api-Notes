import express, { Router } from 'express';
import userController from '../controllers/user/index.controller.js';

const router = express.Router(); 

router.post('/create', userController.create);
router.post('/login', userController.login);
export default router;

