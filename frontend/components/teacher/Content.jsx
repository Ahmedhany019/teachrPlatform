import { fetchCourses } from '@/app/redux/slices/courses';
import { fetchLessons } from '@/app/redux/slices/lessons';
import { getAllUsers } from '@/app/redux/slices/user';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

function Content() {

  const dispatch = useDispatch();
  const {courses} = useSelector((state) => state.courses);
  const {lessons} = useSelector((state) => state.lessons);
  const {users} = useSelector((state) => state.user);
  const [coursesData, setCoursesData] = useState([]);
  const [lessonsData, setLessonsData] = useState([]);
  const [usersData, setUsersData] = useState([]);

useEffect(() => {
    dispatch(fetchCourses());
    dispatch(fetchLessons());
    dispatch(getAllUsers());
}, [dispatch]);

useEffect(() => {
    setCoursesData(courses);
    setLessonsData(lessons);
    setUsersData(users);
  }, [courses, lessons, users]);

// Stats data
  const stats = [
    { title: 'إجمالي الكورسات', value: coursesData.length, icon: '📚', color: 'bg-blue-500', change: '+12%' },
    { title: 'إجمالي الطلاب', value: usersData.length, icon: '👨‍🎓', color: 'bg-green-500', change: '+8%' },
    { title: 'إجمالي الدروس', value: lessonsData.length, icon: '🎥', color: 'bg-purple-500', change: '+15%' },
    { title: 'الإيرادات', value: '45,000 ج.م', icon: '💰', color: 'bg-yellow-500', change: '+20%' }
  ];

  
  return (
    <div className="mr-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-end">مرحباً بك في لوحة التحكم</p>
        </div>

        {/* Overview Tab */}
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
                      {stat.icon}
                    </div>
                    <span className="text-green-500 text-sm font-medium">{stat.change}</span>
                  </div>
                  <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.title}</h3>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">اخر كورسات</h2>
              <div className="space-y-4">
                {coursesData.slice(0, 5).map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-gray-600 dark:text-white font-medium">{activity.title}</p>
                      <p className="text-gray-600 dark:text-gray-400 font-medium">{activity.level} - {activity.department}</p>
                    </div>
                    <span className="text-gray-500 text-sm">{(activity.updatedAt).split('T')[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
      </div>
  )
}

export default Content