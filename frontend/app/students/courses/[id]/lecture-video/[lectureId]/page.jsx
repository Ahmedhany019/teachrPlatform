"use client"
import Sidebar from '@/components/students/lecture/Sidebar';
import Header from '@/components/students/lecture/Header';
import VideoLecture from '@/components/students/lecture/videoLecture';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCourses } from '@/app/redux/slices/courses';

function page() {
    
    const {id,lectureId} = useParams()
    const [currentLesson, setCurrentLesson] = useState({})
    const [currentCourse, setCurrentCourse] = useState({})
    const dispatch = useDispatch()
    const router = useRouter()
    const {courses,completedCount} = useSelector((state) => state.courses)
    
    useEffect(() => {
        dispatch(fetchCourses())
    }, [dispatch])

    useEffect(() => {
        const course = courses.find(course => course._id === id)
        const lesson = course?.lessons?.find(lesson => lesson._id === lectureId)
        setCurrentCourse(course)
        setCurrentLesson(lesson)
    }, [courses,id,lectureId])



    return (
        <div className='lg:w-[calc(100%-256px)] w-full min-h-screen ml-auto bg-gray-950'>
            {/* شريط التنقل العلوي */}
            <Header currentLesson={currentLesson} currentCourse={currentCourse} router={router} completedCount={completedCount} />

            <div className='flex flex-col lg:flex-row'>
                {/* مشغل الفيديو */}
                <VideoLecture currentLesson={currentLesson} />

                {/* الشريط الجانبي - قائمة الدروس */}
                <Sidebar currentLesson={currentLesson} currentCourse={currentCourse} router={router} completedCount={completedCount} />
            </div>
        </div>
    )
}

export default page