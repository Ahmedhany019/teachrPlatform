import { BookOpen, Phone, Users } from "lucide-react";
import React from "react";

function Stats({ user }) {
  const purchasedCoursesCount = user?.purchasedCourses?.length || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      
      {/* الكورسات المشتراة */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 hover:border-green-500/30 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-green-600 rounded-lg">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-white">{purchasedCoursesCount}</p>
            <p className="text-gray-400 text-sm">الكورسات المشتراة</p>
          </div>
        </div>
      </div>

      {/* بيانات التواصل */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 hover:border-blue-500/30 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-blue-600 rounded-lg">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-300">
              <span className="font-bold">طالب:</span> {user?.studentPhone}
            </p>
            <p className="text-sm text-gray-300">
              <span className="font-bold">ولي أمر:</span> {user?.parentPhone}
            </p>
          </div>
        </div>
      </div>

      {/* المرحلة + القسم */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 hover:border-purple-500/30 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-purple-600 rounded-lg">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-300">{user?.level}</p>
            <p className="text-sm text-gray-300">{user?.department}</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Stats;
