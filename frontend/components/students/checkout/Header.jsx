import { ArrowLeft, Lock, Shield } from 'lucide-react'
import React from 'react'

function Header({router,courseId}) {
  return (
    <div className='bg-gray-900 border-b border-gray-700 p-4'>
                <div className='max-w-6xl mx-auto flex items-center justify-between'>
                    <button 
                        onClick={() => router.push(`/students/courses/${courseId.id}`)}
                        className='flex items-center gap-2 text-green-500 hover:text-green-400 transition-colors'
                    >
                        <ArrowLeft className='w-5 h-5' />
                        العودة
                    </button>
                    
                    <div className='flex items-center gap-4'>
                        <div className='flex items-center gap-2'>
                            <Lock className='w-4 h-4 text-green-500' />
                            <span className='text-green-500 text-sm font-semibold'>دفع آمن</span>
                        </div>
                        <div className='flex items-center gap-2'>
                            <Shield className='w-4 h-4 text-blue-500' />
                            <span className='text-blue-500 text-sm'>SSL محمي</span>
                        </div>
                    </div>
                </div>
            </div>
  )
}

export default Header