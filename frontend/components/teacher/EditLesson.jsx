import { editLesson } from '@/app/redux/slices/lessons';
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

function EditLesson({setIsEditOpen,lessonId,dispatch}) {
    const { lessons } = useSelector((state) => state.lessons);
    const lesson = lessons.find((lesson) => lesson._id === lessonId);
    if (!lesson) return null;

  const [form, setForm] = useState({
    title: lesson.title,
    description: lesson.description,
    duration: lesson.duration,
    videoUrl: lesson.videoUrl,
  });   

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e)=>{
    e.preventDefault();
    if(form.title === lesson.title && form.description === lesson.description 
      && form.duration === lesson.duration && form.videoUrl === lesson.videoUrl){
      toast.warning("لا يوجد تغييرات");
      setIsEditOpen(false);
      return;
    }
    dispatch(editLesson({form,lessonId}));
    setIsEditOpen(false);
  }

  useEffect(() => {
    if (lesson) {
      setForm({
        title: lesson.title,
        description: lesson.description,
        duration: lesson.duration,
        videoUrl: lesson.videoUrl,
      });
    }
  }, [lesson]);

  return (
    <div className='fixed inset-0 bg-black/20 flex items-center justify-center z-50 p-4'>
      <div className='bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
      <form className="space-y-4 p-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">عنوان الدرس</label>
            <input
              onChange={handleChange}
              value={form.title}
              name="title"
              type="text"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="أدخل عنوان الدرس"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">الوصف</label>
            <textarea
              onChange={handleChange}
              value={form.description}
              name="description"
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="أدخل وصف الدرس"
            ></textarea>
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">المدة (بالدقائق)</label>
            <input
              onChange={handleChange}
              value={form.duration}
              name="duration"
              type="number"
              min="1"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="مثال: 45"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">رابط الفيديو</label>
            <input
              onChange={handleChange}
              value={form.videoUrl}
              name="videoUrl"
              type="url"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="أدخل رابط الفيديو"
            />
          </div>
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all"
            >
              إضافة الدرس
            </button>
            <button
              onClick={() => setIsEditOpen(false)}
              type="button"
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

export default EditLesson