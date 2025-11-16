"use client"
import Course from '@/components/students/Course'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchCourses } from '@/app/redux/slices/courses';
import Loading from '@/components/Loading';
import NotExist from '@/components/NotExist';

function Page() {
  const { courses, loading, error } = useSelector((state) => state.courses)
  const { user } = useSelector((state) => state.user)

  const [filteredCourses, setFilteredCourses] = useState([])

  const dispatch = useDispatch()

  useEffect(() => {
    if (courses.length === 0) {
      dispatch(fetchCourses())
    }
  }, [dispatch, courses.length])

  useEffect(() => {
    if (courses.length > 0 && user?.level) {
      const filtered = courses.filter((course) => course.level === user.level)
      setFilteredCourses(filtered)
    }
  }, [courses, user])

  if (loading) return <Loading />

  if (error) return <NotExist message={error} />

  if (!loading && filteredCourses.length === 0) {
    return <div className='bg-primary h-screen text-center text-red-500 p-4
    text-lg font-semibold'>لا يوجد كورسات متاحة لك</div>
  }

  return (
    <div className='lg:w-[calc(100%-256px)] w-full min-h-screen ml-auto bg-gray-50 dark:bg-primary p-6 lg:p-8'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 dark:text-white'>الكورسات</h1>
        <p className='text-gray-600 dark:text-gray-400 mt-2'>الكورسات المتاحة لك</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {filteredCourses.map((course) => (
          <Course key={course._id} course={course} />
        ))}
      </div>
    </div>
  )
}

export default Page
