import React from 'react'

function Loading() {
  return (
    <div className='fixed inset-0 flex items-center justify-center w-full min-h-screen ml-auto bg-gray-50 dark:bg-primary p-6 lg:p-8'>
        <div className='flex items-center justify-center h-64'>
          <div className='text-center'>
            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4'></div>
          </div>
        </div>
      </div>
  )
}

export default Loading