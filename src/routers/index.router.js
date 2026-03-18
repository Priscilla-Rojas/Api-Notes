import express from 'express';
import userRouter from './user.router.js';
import notesRouter from './notes.router.js';

const router = express.Router();

router.use('/api/user', userRouter);
router.use('/api/notes', notesRouter);


export default router;