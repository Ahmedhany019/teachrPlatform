import React from 'react'

function AnimatedBG({darkMode}) {
  return (
   <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20 blur-3xl ${darkMode ? 'bg-blue-500' : 'bg-purple-300'} animate-pulse`}></div>
        <div className={`absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl ${darkMode ? 'bg-purple-500' : 'bg-blue-300'} animate-pulse delay-1000`}></div>
    </div>
  )
}

export default AnimatedBG