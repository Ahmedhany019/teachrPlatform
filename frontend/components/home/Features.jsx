import { CheckCircle, Clock, Globe, Star, Target, Users } from 'lucide-react'
import React from 'react'

function Features({darkMode}) {

  const features= [
    {
      icon: Target,
      title: 'تعليم مخصص',
      description: 'كل طالب له منهج مصمم خصيصاً حسب مستواه وأهدافه التعليمية'
    },
    {
      icon: Clock,
      title: 'مرونة في الأوقات',
      description: 'تعلم في أي وقت يناسبك مع إمكانية الوصول للمحتوى على مدار الساعة'
    },
    {
      icon: Globe,
      title: 'محتوى حديث',
      description: 'مناهج محدثة باستمرار لتواكب أحدث التطورات في المجال'
    },
    {
      icon: CheckCircle,
      title: 'شهادات معتمدة',
      description: 'احصل على شهادات معتمدة بعد إتمام كل كورس بنجاح'
    },
    {
      icon: Users,
      title: 'دعم مستمر',
      description: 'فريق دعم متاح للمساعدة في أي وقت لحل جميع استفساراتك'
    },
    {
      icon: Star,
      title: 'جودة عالية',
      description: 'محتوى عالي الجودة مع أفضل طرق التدريس الحديثة'
    }
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              لماذا تختارنا؟
            </h2>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto`}>
              نقدم تجربة تعليمية فريدة ومتميزة تضمن لك أفضل النتائج
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className={`group p-6 rounded-2xl ${darkMode ? 'bg-gray-800/30' : 'bg-white/30'} backdrop-blur-lg border ${darkMode ? 'border-gray-700/50' : 'border-white/30'} hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl`}>
                <div className={`inline-flex p-3 rounded-xl mb-4 ${darkMode ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20' : 'bg-gradient-to-r from-purple-500/10 to-blue-500/10'} group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-6 w-6 ${darkMode ? 'text-blue-400' : 'text-purple-600'}`} />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {feature.title}
                </h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Features