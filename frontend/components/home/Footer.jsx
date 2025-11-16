import React from 'react'
import { GraduationCap } from 'lucide-react'
function Footer({darkMode}) {
  return (
    <footer className={`py-12 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-900/50' : 'bg-white/50'} backdrop-blur-lg border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className={`p-2 rounded-xl ${darkMode ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gradient-to-r from-purple-500 to-blue-500'} text-white`}>
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>أكاديمية المعلم</h3>
          </div>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
            نحو مستقبل أفضل من خلال التعليم المتميز
          </p>
          <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            © {new Date().getFullYear()} أكاديمية المعلم. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>
  )
}

export default Footer