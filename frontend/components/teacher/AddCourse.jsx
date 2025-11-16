"use client"
import { addCourse } from '@/app/redux/slices/courses';
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify';

function AddCourse({setIsAddOpen}) {

  const [form, setForm] = useState({
    title: '',
    description: '',
    level: 'الصف الثاني الثانوي',
    department: 'علمي علوم',
    price: '',
    thumbnail: null,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }
  
  const dispatch = useDispatch();

  const handleAddCourse = (e) => {
    e.preventDefault();
    
    // التحقق من الحقول الأساسية
    if (!form.title || !form.description || !form.level || !form.department || !form.price || !form.thumbnail) {
      toast.error("الرجاء ملء جميع الحقول");
      return;
    }

    let formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('level', form.level);
    formData.append('department', form.department);
    formData.append('price', form.price);
    formData.append('thumbnail', form.thumbnail);
  
    try {
      dispatch(addCourse(formData));
      setIsAddOpen(false);
    } catch (error) {
      console.error("Error adding course:", error);
    }
  }

  return (
    <div className='fixed inset-0 bg-black/20 flex items-center justify-center z-50 p-4'>
      <div className='bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
        <div className='p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between'>
          <h2 className='text-2xl font-bold text-gray-900 dark:text-white'>إضافة كورس جديد</h2>
          <button
            onClick={() => setIsAddOpen(false)}
            className='p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors'
          >
            <svg className='w-6 h-6 text-gray-600 dark:text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
            </svg>
          </button>
        </div>

        <div className='p-6'>
          <form className="space-y-4" onSubmit={handleAddCourse}>
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">عنوان الكورس</label>
              <input
                name="title"
                type="text"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="أدخل عنوان الكورس"
                value={form.title}
                onChange={handleChange}
              />
            </div>
            
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">الوصف</label>
              <textarea
                name="description"
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="أدخل وصف الكورس"
                value={form.description}
                onChange={handleChange}
              ></textarea>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">المستوى</label>
                <select
                  onChange={handleChange}
                  name="level"
                  value={form.level}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="الصف الاول الثانوي">الصف الاول الثانوي</option>
                  <option value="الصف الثاني الثانوي">الصف الثاني الثانوي</option>
                  <option value="الصف الثالث الثانوي">الصف الثالث الثانوي</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">القسم</label>
                <select
                  onChange={handleChange}
                  name="department"
                  value={form.department}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="ادبي">ادبي</option>
                  <option value="علمي علوم">علمي علوم</option>
                  <option value="علمي رياضه">علمي رياضه</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">السعر</label>
              <input
                type="number"
                name="price"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="أدخل سعر الكورس"
                value={form.price}
                onChange={handleChange}
              />
            </div>
            
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">صورة الكورس</label>
              <input
                type="file"
                name="thumbnail"
                accept="image/*"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setForm((prev) => ({ ...prev, thumbnail: file }));
                  }
                }}
              />
              {form.thumbnail && (
                <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                  ✓ تم اختيار الصورة: {form.thumbnail.name}
                </p>
              )}
            </div>
            
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all"
              >
                إضافة الكورس
              </button>
              <button
                onClick={() => setIsAddOpen(false)}
                type="button"
                className="flex-1 px-6 py-3 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-all"
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddCourse