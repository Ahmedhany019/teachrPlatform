import React from 'react'
import { Award, BookOpen, Users } from 'lucide-react'

function Stats({darkMode}) {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users, number: '500+', text: 'طالب سعيد' },
              { icon: BookOpen, number: '25+', text: 'كورس متاح' },
              { icon: Award, number: '98%', text: 'معدل النجاح' }
            ].map((stat, index) => (
              <div key={index} className={`text-center p-8 rounded-3xl ${darkMode ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-lg border ${darkMode ? 'border-gray-700' : 'border-white/20'} shadow-xl hover:scale-105 transition-all`}>
                <div className={`inline-flex p-4 rounded-2xl mb-4 ${darkMode ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20' : 'bg-gradient-to-r from-purple-500/10 to-blue-500/10'}`}>
                  <stat.icon className={`h-8 w-8 ${darkMode ? 'text-blue-400' : 'text-purple-600'}`} />
                </div>
                <h3 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.number}</h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Stats