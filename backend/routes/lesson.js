import express from 'express';
import { addLesson, getLessons, deleteLesson, updateLesson } from '../controllers/lessonController.js';
import authAdmin  from '../middleware/authAdmin.js';

const router = express.Router();

router.post('/addLesson', authAdmin,addLesson);
router.get('/getLessons', authAdmin,getLessons);
router.delete('/deleteLesson/:id', authAdmin,deleteLesson);
router.put('/updateLesson/:id', authAdmin,updateLesson);

export default router;
    