import { BookOpen, CheckCircle, Clock, Gift, Lock, Star } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

function Order({ course , isLoading , handleSubscribe }) {

    const courseFeatures = [
        {
            title: 'وصول مدى الحياة للمحتوى',
            icon: <CheckCircle className='w-4 h-4 text-green-500 flex-shrink-0' />
        },
        {
            title: 'شهادة إتمام معتمدة',
            icon: <CheckCircle className='w-4 h-4 text-green-500 flex-shrink-0' />
        },
        {
            title: 'دعم فني على مدار الساعة',
            icon: <CheckCircle className='w-4 h-4 text-green-500 flex-shrink-0' />
        },
        {
            title: 'تحديثات مجانية للمحتوى',
            icon: <CheckCircle className='w-4 h-4 text-green-500 flex-shrink-0' />
        },
        {
            title: 'مشاهدة على جميع الأجهزة',
            icon: <CheckCircle className='w-4 h-4 text-green-500 flex-shrink-0' />
        },

    ]

  return (
    <div className='lg:sticky lg:top-6'>
    <div className='bg-gray-900 rounded-lg p-6 border border-gray-700 mb-6'>
        <h3 className='text-lg font-semibold text-white mb-4'>ملخص الطلب</h3>
        
        {/* معلومات الكورس */}
        <div className='flex gap-4 mb-6'>
            <div className='relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0'>
                {course?.thumbnail ? (
                  <Image 
                      src={course.thumbnail} 
                      alt={course?.title || "Course Thumbnail"}
                      fill
                      className='object-cover'
                  />
                ) : (
                  <div className='w-full h-full bg-gray-700 flex items-center justify-center text-gray-400 text-xs'>
                    لا يوجد صورة
                  </div>
                )}
            </div>
            <div className='flex-1'>
                <h4 className='font-semibold text-white mb-2'>{course?.title}</h4>
                <p className='text-gray-400 text-sm mb-2'>{course?.description}</p>
                <div className='flex items-center gap-4 text-xs text-gray-500'>
                    <div className='flex items-center gap-1'>
                        <BookOpen className='w-3 h-3' />
                        <span>{course?.lessons?.length || 0} درس</span>
                    </div>
                    <div className='flex items-center gap-1'>
                        <Clock className='w-3 h-3' />
                        <span>{course?.duration || '10 ساعات'}</span>
                    </div>
                    <div className='flex items-center gap-1'>
                        <Star className='w-3 h-3 fill-yellow-500 text-yellow-500' />
                        <span>{course?.rating || '4.8'}</span>
                    </div>
                </div>
            </div>
        </div>
        
        
        
        {/* تفاصيل السعر */}
        <div className='space-y-3 border-t border-gray-700 pt-4'>
            <div className='flex justify-between text-gray-300'>
                <span>سعر الكورس</span>
                <span>{course?.price || 0} ج.م</span>
            </div>
            
            <div className='flex justify-between text-gray-400 text-sm'>
                <span>ضريبة القيمة المضافة (14%)</span>
                <span>0 ج.م</span>
            </div>
            
            <div className='flex justify-between text-white text-lg font-bold border-t border-gray-700 pt-3'>
                <span>الإجمالي</span>
                <span>{course?.price || 0} ج.م</span>
            </div>
        </div>
    </div>
    
    {/* مميزات الكورس */}
    <div className='bg-gray-900 rounded-lg p-6 border border-gray-700 mb-6'>
        <h4 className='font-semibold text-white mb-4 flex items-center gap-2'>
            <Gift className='w-5 h-5 text-green-500' />
            ما ستحصل عليه
        </h4>
        <div className='space-y-3'>
           {courseFeatures.map((feature , index) => (
                <div key={index} className='flex items-center gap-3 text-gray-300 text-sm'>
                    {feature.icon}
                    <span>{feature.title}</span>
                </div>
            ))}
        </div>
    </div>
    
    
    {/* زر الدفع */}
    <button
        onClick={handleSubscribe}
        disabled={isLoading}
        className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
            isLoading
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700 transform hover:scale-105'
        } text-white flex items-center justify-center gap-3`}
    >
        {isLoading ? (
            <>
                <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin' />
                جاري المعالجة...
            </>
        ) : (
            <>
                <Lock className='w-5 h-5' />
                إتمام الدفع الآمن
            </>
        )}
    </button>
</div>
  )
}

export default Order
