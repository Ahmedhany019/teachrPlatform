import express from 'express';
import { addCourse, getCourses, deleteCourse, getPurchasedCourses, updateCourse } from '../controllers/course.js';
import upload from '../middleware/multer.js';
import { purchaseCourse } from '../controllers/purchaseCourse.js';
import authUser from '../middleware/authUser.js';
import authAdmin from '../middleware/authAdmin.js';
const router = express.Router();

router.get('/allCourses', getCourses);
router.post('/addCourse', authAdmin, upload.single('thumbnail'), addCourse);
router.delete('/deleteCourse/:id', authAdmin,deleteCourse);
router.post('/purchaseCourse', authUser, purchaseCourse);
router.get('/purchasedCourses', authUser, getPurchasedCourses);
router.put('/updateCourse/:id', authAdmin, upload.single('thumbnail'), updateCourse);
export default router;
