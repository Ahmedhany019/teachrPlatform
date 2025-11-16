import { ChevronLeft } from 'lucide-react'
import React from 'react'

function Header({currentLesson,currentCourse,router,completedCount}) {
  return (
    <div className='bg-gray-900 border-b border-gray-700 p-4'>
                <div className='flex items-center justify-between'>
                    <button 
                        onClick={() => router.push(`/students/courses/${currentCourse._id}`)}
                        className='cursor-pointer flex items-center gap-2 text-green-500 hover:text-green-400 transition-colors'
                    >
                        <ChevronLeft className='w-5 h-5' />
                        العودة للكورس
                    </button>
                    <h1 className='text-white text-lg font-semibold truncate mx-4'>
                        {currentLesson?.title}
                    </h1>
                    <div className='flex items-center gap-2'>
                        <span className='text-gray-400 text-sm'>
                            {currentCourse?.lessons?.length} درس
                        </span>
                    </div>
                </div>
            </div>
  )
}

export default Header