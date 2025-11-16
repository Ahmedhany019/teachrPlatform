"use client"
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import Order from '@/components/students/checkout/Order'
import Header from '@/components/students/checkout/Header'
import PaymentModel from '@/components/students/checkout/paymentModel'
import Permissions from '@/components/students/checkout/Permissions'
import PaymentInfo from '@/components/students/checkout/PaymentInfo'
import { subscribeCourse } from '@/app/redux/slices/user'
import { fetchCourses } from '@/app/redux/slices/courses'


function Page() {
    const { id }  = useParams()
    const router = useRouter()
    const dispatch = useDispatch()
    const courses = useSelector(state => state.courses.courses)

    // البحث عن الكورس
    const course = courses?.find((course) => course._id === id) || null

    // حالات النموذج
    const [formData, setFormData] = useState({
        // معلومات شخصية
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        country: 'مصر',
        
        // معلومات الدفع
        paymentMethod: 'credit_card',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardName: '',
        
        // موافقات
        agreeTerms: false,
        subscribeNewsletter: true
    })
    
    const [formErrors, setFormErrors] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    
    // أسعار وخصومات
    const originalPrice = course?.price || 299
    const totalPrice = originalPrice
    
    // التحقق من صحة البيانات
    const validateForm = () => {
        const errors = {}
        
        if (!formData.firstName.trim()) errors.firstName = 'الاسم الأول مطلوب'
        if (!formData.lastName.trim()) errors.lastName = 'اسم العائلة مطلوب'
        if (!formData.email.trim()) errors.email = 'البريد الإلكتروني مطلوب'
        else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'البريد الإلكتروني غير صحيح'
        if (!formData.phone.trim()) errors.phone = 'رقم الهاتف مطلوب'
        
        if (formData.paymentMethod === 'credit_card') {
            if (!formData.cardNumber.trim()) errors.cardNumber = 'رقم البطاقة مطلوب'
            if (!formData.expiryDate.trim()) errors.expiryDate = 'تاريخ الانتهاء مطلوب'
            if (!formData.cvv.trim()) errors.cvv = 'رمز الأمان مطلوب'
            if (!formData.cardName.trim()) errors.cardName = 'اسم حامل البطاقة مطلوب'
        }
        
        if (!formData.agreeTerms) errors.agreeTerms = 'يجب الموافقة على الشروط والأحكام'
        
        setFormErrors(errors)
        return Object.keys(errors).length === 0
    }
    
    // تنسيق رقم البطاقة
    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
        const matches = v.match(/\d{4,16}/g)
        const match = matches && matches[0] || ''
        const parts = []
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4))
        }
        return parts.length ? parts.join(' ') : v
    }
    
    // تحديث حقول النموذج
    const handleInputChange = (field, value) => {
        if (field === 'cardNumber') {
            value = formatCardNumber(value)
        }
        
        setFormData({ ...formData, [field]: value })
        
        // إزالة رسالة الخطأ عند التصحيح
        if (formErrors[field]) {
            setFormErrors({ ...formErrors, [field]: '' })
        }
    }
    
    // معالجة الدفع
    const handleSubscribe = () => {
        if (!validateForm()) return
        setIsLoading(true)
        try {
            dispatch(subscribeCourse(id))
            router.push(`/students/courses/${id}`)
        } catch (error) {
            console.error('فشل في الدفع:', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(()=>{
        dispatch(fetchCourses())
    },[dispatch])
    
    return (
        <div className='lg:w-[calc(100%-256px)] w-full min-h-screen ml-auto dark:bg-primary p-6 lg:p-8'>
            {/* شريط التنقل العلوي */}
            <Header router={router} courseId={id}/>
            
            <div className='max-w-6xl mx-auto p-6 lg:p-8'>
                <div className='grid lg:grid-cols-2 gap-8'>
                    {/* النموذج الرئيسي */}
                    <div className='space-y-6'>
                        {/* خطوات الدفع */}
                        <PaymentInfo formData={formData} formErrors={formErrors} handleInputChange={handleInputChange}/>
                        
                        {/* طريقة الدفع */}
                        <PaymentModel formErrors={formErrors} formData={formData} handleInputChange={handleInputChange}/>
                        
                        {/* الموافقات */}
                        <Permissions formData={formData} handleInputChange={handleInputChange} formErrors={formErrors}/>
                    </div>
                    {/* ملخص الطلب */}
                    <Order 
                      course={course} 
                      isLoading={isLoading} 
                      handleSubscribe={handleSubscribe}
                    />
                    
                </div>
            </div>
        </div>
    )
}

export default Page
