import { Calendar } from 'lucide-react'
import React from 'react'
import Image from 'next/image'

function Header({user}) {
  return (
    <div className='bg-gray-900 border-b border-gray-700 sticky top-0 z-10'>
                <div className='max-w-7xl mx-auto px-6 py-4'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-4'>
                            <h1 className='text-2xl font-bold text-white'>لوحة التحكم</h1>
                            <div className='hidden md:flex items-center gap-2 text-sm text-gray-400'>
                                <Calendar className='w-4 h-4' />
                                <span>{new Date().toLocaleDateString('ar-EG')}</span>
                            </div>
                        </div>
                        
                        <div className='flex items-center gap-4'>
                            
                            <div className='flex items-center gap-3 cursor-pointer hover:bg-gray-800 rounded-lg p-2 transition-colors'>
                                <div className='w-8 h-8 bg-green-600 rounded-full flex items-center justify-center'>
                                <Image 
                                    src={user?.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} 
                                    alt={user?.name || "User profile"} 
                                    className='w-full h-full object-cover rounded-full'
                                    width={40} 
                                    height={40} 
                                />
                                </div>
                                <div className='hidden md:block text-right'>
                                    <p className='text-white text-sm font-semibold'>{user.name}</p>
                                    <p className='text-gray-400 text-xs'>{user.level}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
  )
}

export default Header