"use client"
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image';
import { ArrowBigUp, Play, Clock, BookOpen, ShoppingCart, FileQuestion, } from 'lucide-react';
import CourseInfo from '@/components/students/CourseInfo';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCourses, fetchUserCourses } from '@/app/redux/slices/courses';
import Loading from '@/components/Loading';
import NotExist from '@/components/NotExist';

function page() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const router = useRouter();
    const { courses, coursesLoading,completedCount } = useSelector((state) => state.courses);
    const {user} = useSelector((state) => state.user)
    const isPurchased = user?.purchasedCourses?.map((course)=>course._id).includes(id)
    const [openLessons, setOpenLessons] = useState([]);
    const toggleLesson = (index) => {
        setOpenLessons(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };
  
    useEffect(() => {
      dispatch(fetchCourses());
      dispatch(fetchUserCourses());
    }, [dispatch]);
    
    // لودنج
    if (coursesLoading) {
      return <Loading />;
    }
  
    const course = courses.find((c) => c._id === id);
    
    if (!course) {
      return <NotExist message="Course not found" />;
    }
    return (
        <main className='lg:w-[calc(100%-256px)] w-full min-h-screen ml-auto dark:bg-primary p-6 lg:p-8'>
            <div className='flex flex-col lg:flex-row gap-8'>
                {/* الجزء الايمن - المحتوى الرئيسي */}
                <div className='flex-1'>
                    <h1 className='text-3xl font-bold text-white mb-6'>{course.description}</h1>
                    <Image 
                        src={course.thumbnail} 
                        className='w-full max-w-[600px] my-8 rounded-lg object-cover' 
                        alt={course.title}
                        width={600}
                        height={300}
                    />
                    
                    <div className='bg-gray-900 border border-green-500 rounded-lg p-6 mb-6'>
                        <h2 className='text-center text-white text-xl font-bold mb-4'>المحتوى</h2>
                        
                        <ul className='space-y-4'>
                            {course.lessons.length > 0 ? course.lessons.map((lesson, index) => (
                                <div key={index}>
                                    <li 
                                        onClick={() => toggleLesson(index)} 
                                        className='cursor-pointer bg-green-800 border border-green-500 p-4 rounded-lg flex justify-between items-center hover:bg-green-700 transition-all duration-300'
                                    >
                                        <div className='flex-1'>
                                            <h3 className='text-xl font-bold text-white mb-2'>{lesson.title}</h3>
                                            <p className='text-gray-300 text-sm'>{lesson.description}</p>
                                        </div>
                                        <ArrowBigUp 
                                            className={`text-green-500 cursor-pointer transition-all duration-300 ml-4 ${
                                                openLessons[index] ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </li>
                                    
                                    {openLessons[index] && (
                                        <div className='mt-2 bg-gray-800 border border-green-500 rounded-lg p-4'>
                                            <ul className='text-white space-y-2'>
                                                <li className='flex items-center gap-2'>
                                                    <BookOpen className='w-4 h-4 text-green-500' />
                                                    <span className='font-semibold'>العنوان:</span> {lesson.title}
                                                </li>
                                                <li className='flex items-center gap-2'>
                                                    <Clock className='w-4 h-4 text-green-500' />
                                                    <span className='font-semibold'>المدة:</span> {lesson.duration} دقيقة
                                                </li>
                                                <li className='flex items-start gap-2'>
                                                    <BookOpen className='w-4 h-4 text-green-500 mt-1' />
                                                    <span className='font-semibold'>الوصف:</span> {lesson.description}
                                                </li>
                                            </ul>
                                            {isPurchased && (
                                            <div className='flex gap-2 '>
                                                <button onClick={()=> router.push(`/students/courses/${id}/lecture-video/${lesson._id}`)} className='mt-4 bg-green-600 hover:bg-green-700 text-white 
                                                px-6 py-2 rounded-lg flex items-center gap-2 transition-all duration-300'>
                                                <Play className='w-4 h-4' />
                                                    مشاهدة
                                                </button>
                                            </div>
                                            )}
                                            {!isPurchased && (
                                                    <button onClick={()=> router.push(`/students/courses/${id}/subscribe`)} className='mt-4 bg-red-600 hover:bg-red-700 text-white 
                                                    px-6 py-2 rounded-lg flex items-center gap-2 transition-all duration-300'>
                                                    <ShoppingCart className='w-4 h-4' />
                                                        شراء
                                                    </button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )) : <NotExist message="لا يوجد دروس متاحة" />}
                        </ul>
                    </div>
                </div>

                {/* الجزء الايسر - معلومات الكورس */}
                <CourseInfo isPurchased={isPurchased} course={course} completedCount={completedCount}/>
            </div>
        </main>
    )
}

export default page