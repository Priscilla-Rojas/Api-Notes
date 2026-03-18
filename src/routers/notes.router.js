import express, { Router } from 'express';
import notesController from '../controllers/note/index.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';

const router = express.Router(); 

router.get('/list', authMiddleware, notesController.getOwnList);
router.get('/:noteId', authMiddleware, notesController.getNoteById);
router.post('/create', authMiddleware, notesController.createNote);
router.put('/:noteId', authMiddleware, notesController.updateNote);


export default router;

