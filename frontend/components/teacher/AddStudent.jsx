import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addUser } from '@/app/redux/slices/user';
import { toast } from 'react-toastify';

function AddStudent({setOpenModal,getAllUsers}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    studentPhone: "",
    parentPhone: "",
    level: "الصف الاول الثانوي",
    department: "ادبي",
    gender: "ذكر",
    password: "",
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
    if(!form.name || !form.email || !form.studentPhone || !form.parentPhone || !form.level || !form.department || !form.gender || !form.password){
      return toast.error("الرجاء ملء جميع الحقول");
    }
    dispatch(addUser(form)).then(()=>{
      dispatch(getAllUsers());
    });
    setOpenModal(false);
  }

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
      <div className='bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">الاسم</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="أدخل اسم الطالب"
              name='name'
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="أدخل البريد الإلكتروني"
              name='email'
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">رقم الطالب</label>
              <input
                type="tel"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="01xxxxxxxxx"
                name='studentPhone'
                  value={form.studentPhone}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">رقم ولي الأمر</label>
              <input
                type="tel"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="01xxxxxxxxx"
                name='parentPhone'
                value={form.parentPhone}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">المستوى</label>
              <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"  
              name="level"
              value={form.level}
              onChange={handleChange}
              >
                <option value="الصف الاول الثانوي">الصف الاول الثانوي</option>
                <option value="الصف الثاني الثانوي">الصف الثاني الثانوي</option>
                <option value="الصف الثالث الثانوي">الصف الثالث الثانوي</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">القسم</label>
              <select 
              name="department"
              value={form.department}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"  
              >
                <option value="ادبي">ادبي</option>
                <option value="علمي علوم">علمي علوم</option>
                <option value="علمي رياضه">علمي رياضه</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">النوع</label>
            <select 
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option value="ذكر">ذكر</option>
              <option value="انثي">انثي</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">كلمة المرور</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="أدخل كلمة المرور"
            />
          </div>
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all"
            >
              إضافة الطالب
            </button>
            <button
              type="button"
              onClick={() => setOpenModal(false)}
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

export default AddStudent