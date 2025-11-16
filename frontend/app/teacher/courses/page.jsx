"use client"
import { fetchCourses,deleteCourse } from '../../redux/slices/courses';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import AddCourse from '@/components/teacher/AddCourse';
import Loading from '@/components/Loading';
import EditCourse from '@/components/teacher/EditCourse';
import Pagination from '@/components/Pagination';
function page() {
   
  const dispatch = useDispatch();
  const {courses,coursesLoading,coursesError} = useSelector((state) => state.courses);
  const [coursesData, setCoursesData] = useState([]);
  const [isAddOpen,setIsAddOpen] = useState(false);
  const [isEditOpen,setIsEditOpen] = useState(false);
  const [courseId,setCourseId] = useState(null);
  const [totalCourses,setTotalCourses] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 9;

  const indexOfLastCourse = currentPage * coursesPerPage;

  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;

  const currentCourses = coursesData.slice(indexOfFirstCourse, indexOfLastCourse);

  const totalPages = Math.ceil(coursesData.length / coursesPerPage);

    useEffect(() => {
        dispatch(fetchCourses());
    }, [dispatch]);

    useEffect(() => {
        setCoursesData(courses);
        setTotalCourses(courses.length);
    }, [courses]);

    const handleDeleteCourse = (id) => {
        dispatch(deleteCourse(id));
    }

    if (coursesLoading) {
      return <Loading />;
    }

  return (
    <div className="mr-64 p-8 min-h-screen bg-gray-50 dark:bg-gray-950">
            <div className="mb-6">
              <button
                onClick={() => setIsAddOpen(true)}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <span className="text-xl">+</span>
                إضافة كورس جديد
              </button>
            </div>

            {isAddOpen && <AddCourse setIsAddOpen={setIsAddOpen} />}
            {isEditOpen && <EditCourse setIsEditOpen={setIsEditOpen} courseId={courseId}/>}

            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full ">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-6 py-4 text-center text-sm font-bold text-gray-900 dark:text-white">العنوان</th>
                      <th className="px-6 py-4 text-center text-sm font-bold text-gray-900 dark:text-white">المستوى</th>
                      <th className="px-6 py-4 text-center text-sm font-bold text-gray-900 dark:text-white">القسم</th>
                      <th className="px-6 py-4 text-center text-sm font-bold text-gray-900 dark:text-white">السعر</th>
                      <th className="px-6 py-4 text-center text-sm font-bold text-gray-900 dark:text-white">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    
                    {currentCourses.length > 0 ? currentCourses.map((course) =>
                      <tr key={course._id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <td className="px-6 py-4 text-gray-900 dark:text-white font-medium text-center">{course.title}</td>
                            <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-center">{course.level}</td>
                            <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-center">{course.department}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-center">{course.price} ج.م</td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex gap-2 justify-center">
                            <button 
                            onClick={() => {
                              setCourseId(course._id);
                              setIsEditOpen(true);
                            }}
                            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button onClick={() => handleDeleteCourse(course._id)} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">
                          لا يوجد كورسات
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages}/>
              </div>
            </div>
          </div>
  )
}

export default page