import express from 'express';
import { purchaseCourse } from '../controllers/purchaseCourse.js';
import authUser from '../middleware/authUser.js';

const router = express.Router();

router.post('/purchaseCourse', authUser,purchaseCourse);

export default router;
    