import Image from 'next/image'
import React from 'react'
import Link from 'next/link';
import { useSelector } from 'react-redux';

function Course({course}) {

  const {user} = useSelector(state => state.user)
  const isPurchased = user?.purchasedCourses?.map((course)=>course._id).includes(course._id)


  return (
    <div className='flex flex-col gap-4 rounded-lg'>
        <div className='relative h-[300px] rounded-lg'>
            <Image  src={course.thumbnail} width={200} height={200} className='w-full h-full rounded-lg object-cover' alt={course.title}/>
            <div className='absolute flex justify-between items-end bg-black/60 w-[98%] left-1/2 -translate-x-1/2 bottom-2 text-white p-2 rounded-lg'>
                <div className='text-white flex flex-col gap-2 w-full ml-auto'>
                    <h1 className='text-2xl font-bold'>{course.title}</h1>
                    <p className='text-sm'>{course.description}</p>
                    <p className='text-sm text-green-500 font-bold'>السعر: {course.price}ج</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <Link href={`/students/courses/${course._id}`} className='bg-red-500 hover:bg-red-600 transition-all text-white cursor-pointer px-4 py-2 rounded-lg'> الكورس</Link>
                  {!isPurchased && (
                    <Link href={`/students/courses/${course._id}/subscribe`} className='bg-green-500 hover:bg-green-600 transition-all text-white cursor-pointer px-4 py-2 rounded-lg'>اشترك</Link>
                  )}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Course