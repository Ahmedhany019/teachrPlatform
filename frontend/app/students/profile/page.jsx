"use client"
import React, { useEffect, useState } from 'react';
import { Camera} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from '@/app/redux/slices/user';
import { fetchUserCourses } from '@/app/redux/slices/courses';
import LastCourses from '@/components/students/profile/LastCourses';
import EditProfile from '@/components/students/profile/EditProfile';
import UserInfo from '@/components/students/profile/UserInfo';
import Stats from '@/components/students/profile/Stats';
import { updateUser } from '@/app/redux/slices/user';
import { toast } from 'react-toastify';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const {userCourses} = useSelector((state) => state.courses)
  const {user} = useSelector((state) => state.user)
  const dispatch = useDispatch()

  // الحصول على تاريخ التسجيل
  const date = user?.createdAt

  // تحويل تاريخ التسجيل إلى شكل تاريخ
  const formattedDate = new Date(date).toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  // تهيئة بيانات المستخدم
  const [userData, setUserData] = useState({
    name: user.name,
    email: user.email,
    studentPhone: user.studentPhone,
    parentPhone: user.parentPhone,
    gender: user.gender,
    joinDate: formattedDate,
    bio: 'طالب مجتهد يسعى لتحقيق التفوق الأكاديمي',
    avatar: user.avatar
  });

  // تسجيل تغييرات المستخدم
  const handleChange = (e)=>{
    setUserData({...userData, [e.target.name]: e.target.value})
  }

  // حفظ بيانات المستخدم
  const handleSave = () => {
    const isDataChanged =
      userData.name !== user?.name ||
      userData.email !== user?.email ||
      userData.studentPhone !== user?.studentPhone ||
      userData.parentPhone !== user?.parentPhone ||
      userData.gender !== user?.gender ||
      (userData.avatar instanceof File); 
  
    if (!isDataChanged) {
      setIsEditing(false);
      return; 
    }
  
    // لو في تغيير
    const formData = new FormData();
    formData.append("name", userData.name);
    formData.append("email", userData.email);
    formData.append("studentPhone", userData.studentPhone);
    formData.append("parentPhone", userData.parentPhone);
    formData.append("gender", userData.gender);
  
    if (userData.avatar instanceof File) {
      formData.append("avatar", userData.avatar);
    }
  
    dispatch(updateUser(formData))
      .unwrap()
      .then((updatedUser) => {
        setUserData({
          ...userData,
          avatar: updatedUser.avatar,
        });
      });

    setIsEditing(false);
    toast.success("تم تحديث الملف الشخصي");
  };

  useEffect(()=>{
    dispatch(fetchUser())
    dispatch(fetchUserCourses())
  },[dispatch])

  // تحديث بيانات المستخدم
  useEffect(() => {
    if (user) {
      setUserData({
        name: user.name || "",
        email: user.email || "",
        studentPhone: user.studentPhone || "",
        parentPhone: user.parentPhone || "",
        gender: user.gender || "",
        joinDate: formattedDate,
        bio: "طالب مجتهد يسعى لتحقيق التفوق الأكاديمي",
        avatar: user.avatar || ""
      });
    }
  }, [user]);

  return (
    <div className="lg:w-[calc(100%-256px)] w-full min-h-screen ml-auto bg-gray-50 dark:bg-primary p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 mb-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar */}
            <div className="relative group">
              <img 
                src={
                  userData.avatar
                    ? (userData.avatar instanceof File
                        ? URL.createObjectURL(userData.avatar) 
                        : userData.avatar) 
                    : "/default-avatar.png"
                } 
                alt="Profile" 
                className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-lg"
              />

              {isEditing && (
                <>
                <input 
                 onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setUserData((prev) => ({ ...prev, avatar: file }));
                  }
                }}
                id="avatar" 
                type="file" 
                className="hidden" 
                accept="image/*"
              />

              <label 
                htmlFor="avatar" 
                className="absolute bottom-0 right-0 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow-lg transition-all duration-200 opacity-0 group-hover:opacity-100 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
              </label>
              </>
              )}
            </div>


            {/* User Info */}
            <UserInfo isEditing={isEditing} userData={userData} handleChange={handleChange} />

            {/* Edit Buttons */}
            <EditProfile isEditing={isEditing} setIsEditing={setIsEditing} handleSave={handleSave}/>
          </div>
        </div>

        {/* Stats Grid */}
        <Stats user={user} userCourses={userCourses}/>

        {/* Recent Activity */}
        <LastCourses userCourses={userCourses} />
      </div>
    </div>
  );
}