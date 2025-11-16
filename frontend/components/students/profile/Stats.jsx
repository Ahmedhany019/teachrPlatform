import { Award, BookOpen, TrendingUp, Target } from 'lucide-react';
import React from 'react'

function Stats({user}) {

  const stats = [
    { icon: BookOpen, label: 'الاختبارات المكتملة', value: '24', color: 'blue' },
    { icon: Award, label: 'المعدل العام', value: '85%', color: 'green' },
    { icon: TrendingUp, label: 'الدور', value: user.role, color: 'purple' },
    { icon: Target, label: "النوع", value: user.gender, color: 'orange' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = {
              blue: 'bg-blue-500',
              green: 'bg-green-500',
              purple: 'bg-purple-500',
              orange: 'bg-orange-500'
            };
            
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <div className={`${colorClasses[stat.color]} p-3 rounded-xl`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
  )
}

export default Stats