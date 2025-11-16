"use client"
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/students/Header'
import Stats from '@/components/students/Stats'
import MyCourses from '@/components/students/MyCourses'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { fetchUser } from '@/app/redux/slices/user'
import Loading from '@/components/Loading'
import NotExist from '@/components/NotExist'
import { fetchUserCourses } from '../redux/slices/courses'

function Dashboard() {
    const {user,loading,error} = useSelector(state => state.user)
    const {userCourses} = useSelector(state => state.courses)
    const router = useRouter()

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchUser())
        dispatch(fetchUserCourses())
    }, [dispatch])

    if (loading) return <Loading />

    if (error) return <NotExist message={error} />
// #030712
    return (
        <div className='lg:w-[calc(100%-256px)] w-full min-h-screen ml-auto bg-gray-50 dark:bg-primary p-6 lg:p-8'>
            {/* Header */}
            <Header user={user} />
            
            <div className='max-w-7xl mx-auto p-6'>
                {/* إحصائيات سريعة */}
                <Stats user={user} />
                
                {/* الكورسات */}
                <MyCourses router={router} courses={userCourses} />
            </div>
        </div>
    )
}

export default Dashboard