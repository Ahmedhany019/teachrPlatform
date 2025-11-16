import React from 'react'

function NotExist({message}) {
  return (
    <div className='text-center text-red-500 border border-red-500 p-4 rounded-lg
    text-lg font-semibold'>{message}</div>
  )
}

export default NotExist