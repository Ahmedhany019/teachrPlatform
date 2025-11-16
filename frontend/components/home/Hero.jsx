import { ArrowRight, Zap,Play } from 'lucide-react'
import React from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { assets } from '@/app/assets/assets'

function Hero({darkMode}) {

  const router = useRouter()

  return (
    <section className="flex flex-col items-center justify-between md:flex-row relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex-1">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 mb-6 backdrop-blur-sm">
              <Zap className={`h-4 w-4 ${darkMode ? 'text-yellow-400' : 'text-purple-600'} ml-2`} />
              <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-white'}`}>تعلم مع أفضل المعلمين</span>
            </div>
            
            <h1 className={`text-4xl md:text-6xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'} leading-tight`}>
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ارتقي بمستواك
              </span>
              <br />
              مع كورسات احترافية
            </h1>
            
            <p className={`text-xl mb-8 max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-white'} leading-relaxed`}>
              اكتشف عالم المعرفة مع مدرس متخصص يقدم لك أفضل الكورسات التعليمية 
              بأحدث الطرق والتقنيات لضمان تحقيق أهدافك التعليمية
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={() => router.push('/login')} className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl font-bold text-lg transition-all hover:scale-105 shadow-2xl hover:shadow-purple-500/25 flex items-center">
                <span>ابدأ رحلتك الآن</span>
                <ArrowRight className="h-5 w-5 mr-2 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button onClick={() => router.push('/login')} className={`group px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105 flex items-center ${darkMode ? 'bg-gray-800/50 text-white border border-gray-700 hover:bg-gray-700/50' : 'bg-white/50 text-gray-700 border border-gray-300 hover:bg-white/80'} backdrop-blur-sm shadow-xl`}>
                <Play className="h-5 w-5 ml-2" />
                <span>شاهد الكورسات</span>
              </button>
            </div>
          </div>
        </div>
        <div className="relative w-full h-full hidden md:flex flex-1 justify-center items-center">
          {
            assets.man &&
            <Image src={assets.man} alt="Hero" className='w-full h-full object-cover z-10'/>
          }
        </div>
      </section>
  )
}

export default Hero