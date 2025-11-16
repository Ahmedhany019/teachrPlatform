import NotExist from '@/components/NotExist'
import { BookOpen, TrendingUp } from 'lucide-react'
import React from 'react'

function LastCourses({userCourses}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-500" />
            الكورسات المشتراه
          </h2>
          
          {userCourses?.length > 0 ? (
            <div className="space-y-4">
              {userCourses?.map((course, index) => {
                return(
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-blue-500`}>
                      <BookOpen className={`w-6 h-6 text-white`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{course.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{course.description}</p>
                    </div>
                  </div>
                  <div className={`text-sm text-gray-600 dark:text-gray-400`}>
                    عدد الدروس {course.lessons.length}
                  </div>
                </div>
              )})}
            </div>
          ) : (
            <NotExist message={"لا يوجد كورسات مشتراه حتي الان"}/>
          )}
        </div>
  )
}

export default LastCourses