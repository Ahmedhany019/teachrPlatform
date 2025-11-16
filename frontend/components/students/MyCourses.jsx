"use client"
import { BookOpen,  Clock,  Play, Search, Star } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import NotExist from '../NotExist'

function MyCourses({courses,router}) {

    const [searchTerm,setSearchTerm] = useState('')
    const [filteredCourses,setFilteredCourses] = useState([])
    const goToCourse = (id) => {
        router.push(`/students/courses/${id}`)
    }
    
    const handleFilter = ()=>{
        setTimeout(() => {
            const filtered = courses.filter(course => course.title.toLowerCase().includes(searchTerm.toLowerCase()))
            setFilteredCourses(filtered)
        }, 700);
        return () => clearTimeout()
    }

    useEffect(() => {
        handleFilter()
    }, [searchTerm,courses])



    if(!courses.length) return <NotExist message="لا يوجد كورسات متاحة لك" />

  return (
    <div className='bg-gray-900 rounded-xl p-6 border border-gray-700'>
    <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6'>
        <h3 className='text-lg font-semibold text-white flex items-center gap-2'>
            <BookOpen className='w-5 h-5 text-green-500' />
            كورساتي ({filteredCourses.length})
        </h3>
        
        <div className='flex flex-col sm:flex-row gap-3'>
            {/* شريط البحث */}
            <div className='relative'>
                <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
                <input
                    type="text"
                    placeholder="البحث في الكورسات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className='pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500'
                />
            </div>
        </div>
    </div>
    
    {filteredCourses.length === 0 ? (
        <div className='text-center py-8'>
            <BookOpen className='w-12 h-12 text-gray-600 mx-auto mb-4' />
            <h4 className='text-gray-400 text-lg mb-2'>لا توجد كورسات</h4>
            <p className='text-gray-500'>لم تجد أي كورسات تطابق البحث</p>
        </div>
    ) : (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {filteredCourses.map((course) => {
                
                return (
                    <div 
                        key={course._id} 
                        className='bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-green-500/30 transition-all cursor-pointer group'
                        onClick={() => goToCourse(course._id)}
                    >
                        <div className='relative mb-4'>
                            <Image 
                                src={course.thumbnail} 
                                alt={course.title}
                                width={300}
                                height={160}
                                className='w-full h-40 object-cover rounded-lg'
                            />
                            <div className='absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors rounded-lg flex items-center justify-center'>
                                <Play className='w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity' />
                            </div>
                            
                        </div>
                        
                        <h4 className='font-semibold text-white mb-2 group-hover:text-green-400 transition-colors'>
                            {course.title}
                        </h4>
                        <p className='text-gray-400 text-sm mb-3 line-clamp-2'>
                            {course.description}
                        </p>
                        
                        <div className='flex items-center justify-between text-xs text-gray-500 mb-3'>
                            <div className='flex items-center gap-1'>
                                <BookOpen className='w-3 h-3' />
                                <span>{course.lessons?.length || 0} درس</span>
                            </div>
                            <div className='flex items-center gap-1'>
                                <Clock className='w-3 h-3' />
                                <span>{course.duration || '5 ساعات'}</span>
                            </div>
                            <div className='flex items-center gap-1'>
                                <Star className='w-3 h-3 fill-yellow-500 text-yellow-500' />
                                <span>{course.rating || '4.8'}</span>
                            </div>
                        </div>
                        
                        {/* شريط التقدم */}
                        {/* <div className='mb-3'>
                            <div className='flex justify-between items-center mb-1'>
                                <span className='text-xs text-gray-400'>التقدم</span>
                                <span className='text-xs text-green-400 font-semibold'>{progress.toFixed(0)}%</span>
                            </div>
                            <div className='w-full bg-gray-700 rounded-full h-2'>
                                <div 
                                    className={`h-2 rounded-full transition-all duration-500 ${
                                        isCompleted ? 'bg-green-500' : 'bg-blue-500'
                                    }`}
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                        </div> */}
                        
                        <div className='flex gap-2'>
                            <button 
                                className='flex-1 py-2 px-3 bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg transition-colors flex items-center justify-center gap-2'
                                onClick={(e) => {
                                    e.stopPropagation()
                                    goToCourse(course._id)
                                }}
                            >
                            
                                <Play className='w-4 h-4' />
                                متابعة
                                    
                            </button>
                            
                            {/* <button 
                                className='p-2 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white rounded-lg transition-colors'
                                onClick={(e) => e.stopPropagation()}
                            >
                                <Heart className='w-4 h-4' />
                            </button> */}
                        </div>
                    </div>
                )
            })}
        </div>
    )}
</div>
  )
}

export default MyCourses