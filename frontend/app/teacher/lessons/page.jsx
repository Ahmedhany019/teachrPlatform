"use client"
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import Loading from '@/components/Loading';
import { deleteLesson, fetchLessons } from '@/app/redux/slices/lessons';
import Image from 'next/image';
import AddLesson from '@/components/teacher/AddLesson';
import EditLesson from '@/components/teacher/EditLesson';
import Pagination from '@/components/Pagination';

function Page() {
  const dispatch = useDispatch();
  const { lessons, lessonsLoading, lessonsError } = useSelector((state) => state.lessons);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [lessonId, setLessonId] = useState(null);
  const [totalLessons,setTotalLessons] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const lessonsPerPage = 3;
  console.log(lessons)

  const indexOfLastLesson = currentPage * lessonsPerPage;

  const indexOfFirstLesson = indexOfLastLesson - lessonsPerPage;

  const currentLessons = lessons.slice(indexOfFirstLesson, indexOfLastLesson);

  const totalPages = Math.ceil(lessons.length / lessonsPerPage);

  useEffect(() => {
    dispatch(fetchLessons());
    setTotalLessons(lessons.length);
  }, [dispatch]);

  const handelDeleteLesson = (id) => {
    dispatch(deleteLesson(id));
  };

  if (lessonsLoading) {
    return <Loading />;
  }

  if(lessonsError){
    return <div className="text-center p-8 min-h-screen bg-gray-50 dark:bg-gray-950">
    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">حدث خطأ</h1>
  </div> }

  return isAddOpen ? (
    <AddLesson setIsAddOpen={setIsAddOpen} lessons={lessons} dispatch={dispatch} />
  ) : (
    <div className="mr-64 p-8 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mb-6">
        <button
          onClick={() => setIsAddOpen(true)}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
        >
          <span className="text-xl">+</span>
          إضافة درس جديد
        </button>
      </div>
      {lessons.length === 0 && <div className="text-center p-8 min-h-screen bg-gray-50 dark:bg-gray-950">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">لا يوجد دروس</h1>
    </div> }
      {isEditOpen && <EditLesson setIsEditOpen={setIsEditOpen} dispatch={dispatch} lessonId={lessonId} />}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentLessons.map((lesson,i) => (
          <div
            key={lesson?._id || i}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-center">
              {lesson?.course?.thumbnail && (
                <Image
                  className="w-full h-48 object-cover"
                  src={lesson?.course?.thumbnail}
                  alt={lesson?.title || "Lesson"}
                  width={200}
                  height={200}
                />
              )}
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{lesson?.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{lesson?.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">⏱️ {lesson?.duration}</span>
                <span className="text-gray-600 dark:text-gray-400">
                  <span className="font-bold text-green-500">{lesson?.course?.title}</span> :اسم الكورس
                </span>
              </div>
              <div className="flex flex-col md:flex-row gap-2 mt-4">
                <button onClick={() => {setIsEditOpen(true);setLessonId(lesson?._id)}} className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
                  تعديل
                </button>
                <button
                  onClick={() => handelDeleteLesson(lesson?._id)}
                  className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                  حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages}/>
    </div>
  );
}

export default Page;
