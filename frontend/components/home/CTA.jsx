import { 
    BookOpen, 
    User,
  } from 'lucide-react';import React from 'react'

function CTA({darkMode}) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`p-12 rounded-3xl ${darkMode ? 'bg-gradient-to-r from-gray-800/50 to-gray-900/50' : 'bg-gradient-to-r from-white/50 to-gray-50/50'} backdrop-blur-xl border ${darkMode ? 'border-gray-700/50' : 'border-white/30'} shadow-2xl`}>
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              هل أنت مستعد لبدء رحلة التعلم؟
            </h2>
            <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              انضم إلى مئات الطلاب الذين حققوا أهدافهم معنا
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl font-bold text-lg transition-all hover:scale-105 shadow-xl hover:shadow-purple-500/25 flex items-center justify-center">
                <User className="h-5 w-5 ml-2" />
                تسجيل طالب جديد
              </button>
              <button className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105 flex items-center justify-center ${darkMode ? 'bg-gray-800 text-white border border-gray-700 hover:bg-gray-700' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'} shadow-xl`}>
                <BookOpen className="h-5 w-5 ml-2" />
                استعرض الكورسات
              </button>
            </div>
          </div>
        </div>
      </section>
  )
}

export default CTA