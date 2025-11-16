import { CheckCircle, Circle, Clock } from 'lucide-react'
import React from 'react'

function Sidebar({currentCourse,currentLesson,router,completedLessons}) {
      return (
    <div className='lg:w-80 bg-gray-900 border-l border-gray-700'>
                    <div className='p-4 border-b border-gray-700'>
                        <h3 className='text-white font-semibold mb-2'>محتوى الكورس</h3>                        
                    </div>

                    <div className='max-h-96 overflow-y-auto'>
                        {currentCourse?.lessons?.map((lesson) => (
                            <div
                                key={lesson._id}
                                onClick={() => router.push(`/students/courses/${currentCourse._id}/lecture-video/${lesson._id}`)}
                                className={`p-4 border-b border-gray-700 cursor-pointer transition-colors ${
                                    lesson._id === currentLesson._id 
                                        ? 'bg-green-900/20 border-l-4 border-l-green-500' 
                                        : 'hover:bg-gray-800'
                                }`}
                            >
                                <div className='flex items-start gap-3'>
                                    <div className='mt-1'>
                                        {completedLessons?.includes(lesson._id) ? 
                                            <CheckCircle className='w-5 h-5 text-green-500' /> : 
                                            <Circle className='w-5 h-5 text-gray-500' />
                                        }
                                    </div>
                                    <div className='flex-1'>
                                        <h4 className='text-white font-medium text-sm mb-1'>{lesson.title}</h4>
                                        <div className='flex items-center gap-2 text-xs text-gray-400'>
                                            <Clock className='w-3 h-3' />
                                            <span>{lesson.duration}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
  )
}

export default Sidebar