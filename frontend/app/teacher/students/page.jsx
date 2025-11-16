"use client"
import { getAllUsers } from '@/app/redux/slices/user';
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { deleteUser } from '@/app/redux/slices/user';
import AddStudent from '@/components/teacher/AddStudent';
import Pagination from '@/components/Pagination';
function page() {

  const table = ["الاسم","المستوى","القسم","رقم الطالب","رقم ولي الامر","الاميل","الصف","الإجراءات"]
  const {users} = useSelector((state) => state.user);
  const [openModal, setOpenModal] = useState(false);
  const [students, setStudents] = useState([]);
  const dispatch = useDispatch();
  const [totalStudents,setTotalStudents] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 8;

  const indexOfLastStudent = currentPage * studentsPerPage;

  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;

  const currentStudents = students.slice(indexOfFirstStudent, indexOfLastStudent);

  const totalPages = Math.ceil(students.length / studentsPerPage);

    useEffect(() => {
        dispatch(getAllUsers());
        setTotalStudents(users.length);
    }, [dispatch]);

    useEffect(() => {
      setStudents(users);
    }, [users]);

    const handleDelete = (id) => {
      dispatch(deleteUser(id));
    }
    
  return openModal ? (
    <AddStudent setOpenModal={setOpenModal} getAllUsers={getAllUsers}/>
  ) : (
    <div className="mr-64 p-8 min-h-screen bg-gray-50 dark:bg-gray-950">
            <div className="mb-6">
              <button
                onClick={() => setOpenModal(true)}
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <span className="text-xl">+</span>
                إضافة طالب جديد
              </button>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden">
              <div className="">
                <table className="w-full table-auto">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      {table.map((key) => (
                        <th key={key} className="px-6 py-4 text-center text-sm font-bold text-gray-900 dark:text-white">{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {currentStudents.length > 0 ? currentStudents.map((user,i) => (
                      <tr key={user._id ||i} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <td className="px-6 py-4 text-sm xl:text-medium text-center text-gray-900 dark:text-white font-medium">{user.name}</td>
                        <td className="px-6 py-4 text-sm xl:text-medium text-center text-gray-600 dark:text-gray-400">{user.level}</td>
                        <td className="px-6 py-4 text-sm xl:text-medium text-center text-gray-600 dark:text-gray-400">{user.department}</td>
                        <td className="px-6 py-4 text-sm xl:text-medium text-center text-gray-600 dark:text-gray-400">{user.studentPhone}</td>
                        <td className="px-6 py-4 text-sm xl:text-medium text-center text-gray-600 dark:text-gray-400">{user.parentPhone}</td>
                        <td className="px-6 py-4 text-sm xl:text-medium text-center text-gray-600 dark:text-gray-400">{user.email}</td>
                        <td className="px-6 py-4 text-sm xl:text-medium text-center text-gray-600 dark:text-gray-400">{user.level}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button 
                            onClick={() => handleDelete(user._id)}
                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={8} className="text-center py-4">
                          <p className="text-gray-600 dark:text-gray-400">لا يوجد طلاب</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages}/>
    </div>
  )
}

export default page