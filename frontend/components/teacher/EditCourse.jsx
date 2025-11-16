import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux';
import { editCourse } from '@/app/redux/slices/courses';

function EditCourse({setIsEditOpen,courseId}) {
  const {courses} = useSelector((state) => state.courses);
  const course = courses.find((course) => course._id === courseId);

  const [form, setForm] = useState({
    title: course.title,
    level: course.level,
    department: course.department,
    price: course.price,
  });
  const dispatch = useDispatch();

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e)=>{
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("level", form.level);
    formData.append("department", form.department);
    formData.append("price", form.price);
    dispatch(editCourse({ formData, courseId }));
    setIsEditOpen(false);
  }


  return (
    <div className='fixed inset-0 bg-black/20 flex items-center justify-center z-50 p-4'>
      <div className='bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">الاسم</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="أدخل اسم الطالب"
              name='title'
              value={form.title}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">المستوى</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="أدخل المستوى"
              name='level'
              value={form.level}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">القسم</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="أدخل القسم"
                name='department'
                value={form.department}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">السعر</label>
              <input
                type="number"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="أدخل السعر"
                name='price'
                value={form.price}
                onChange={handleChange}
              />
            </div>
          </div>
          {/* Button Action */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all"
            >
              تعديل الكورس
            </button>
            <button
              type="button"
              onClick={() => setIsEditOpen(false)}
              className="flex-1 px-6 py-3 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-all"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  )
    
}

export default EditCourse