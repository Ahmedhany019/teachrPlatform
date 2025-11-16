import { Award, BookOpen, Captions, Clock, User } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

function CourseInfo({isPurchased, course,completedCount}) {
  return (
    <div className='lg:w-80 w-full'>
                    <div className='bg-gray-900 border border-green-500 rounded-lg p-6 sticky top-6'>
                        <h3 className='text-xl font-bold text-white mb-6 text-center'>معلومات الكورس</h3>
                        <div className='space-y-4'>
                            {/* معلومات أساسية */}
                            <div className='bg-gray-800 p-4 rounded-lg'>
                                <div className='flex items-center gap-3 mb-3'>
                                    <User className='w-5 h-5 text-green-500' />
                                    <span className='text-white font-semibold'>المدرس</span>
                                </div>
                                <p className='text-gray-300'>{course.instructor || 'مدرس معتمد'}</p>
                            </div>

                            <div className='bg-gray-800 p-4 rounded-lg'>
                                <div className='flex items-center gap-3 mb-3'>
                                    <BookOpen className='w-5 h-5 text-green-500' />
                                    <span className='text-white font-semibold'>عدد الدروس</span>
                                </div>
                                <p className='text-gray-300'>{course.lessons.length} درس</p>
                            </div>

                            <div className='bg-gray-800 p-4 rounded-lg'>
                                <div className='flex items-center gap-3 mb-3'>
                                    <Clock className='w-5 h-5 text-green-500' />
                                    <span className='text-white font-semibold'>إجمالي المدة</span>
                                </div>
                                <p className='text-gray-300'>
                                {course.lessons.reduce((total,lesson) => {
                                        const duration = parseInt(lesson.duration) || 0;
                                        return total + duration;
                                    }, 0)} دقيقة
                                </p>
                            </div>

                            <div className='bg-gray-800 p-4 rounded-lg'>
                                <div className='flex items-center gap-3 mb-3'>
                                    <Award className='w-5 h-5 text-green-500' />
                                    <span className='text-white font-semibold'>المستوى</span>
                                </div>
                                <p className='text-gray-300'>{course.level || 'جميع المراحل'}</p>
                            </div>

                            {/* أزرار التحكم */}
                            <div className='space-y-3 pt-4 border-t border-gray-700'>
                                {!isPurchased && (
                                <Link href={`/students/courses/${course._id}/subscribe`} className='w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2'>
                                    <Captions className='w-5 h-5' />
                                    الاشتراك
                                </Link>
                                )}
                            </div>

                            {/* شريط التقدم */}
                            {/* <div className='pt-4 border-t border-gray-700'>
                                <div className='flex justify-between items-center mb-2'>
                                    <span className='text-white font-semibold'>التقدم</span>
                                    <span className={`text-green-500`}>{(completedCount / course.lessons.length * 100).toFixed()}%</span>
                                </div>
                                <div className='w-full bg-gray-700 rounded-full h-2'>
                                    <div className={`bg-green-500 h-2 rounded-full w-0 transition-all duration-300 `}
                                    style={{width: `${(completedCount / course.lessons.length) * 100}%`}}></div>
                                </div>
                                <p className='text-gray-400 text-sm mt-2'>{completedCount} من {course.lessons.length} دروس مكتملة</p>
                            </div> */}
                        </div>
                    </div>
                </div>
  )
}

export default CourseInfo