import { Mail, Phone, User } from 'lucide-react'
import React from 'react'

function PaymentInfo({ formData, formErrors, handleInputChange }) {
  return (
    <div className='bg-gray-900 rounded-lg p-6 border border-gray-700'>
                            {/* الخطوة 1: المعلومات الشخصية */}
                            <div className='space-y-4'>
                                <h3 className='text-lg font-semibold text-white mb-4'>المعلومات الشخصية</h3>
                                
                                <div className='grid md:grid-cols-2 gap-4'>
                                    <div>
                                        <label className='block text-gray-300 text-sm font-medium mb-2'>
                                            الاسم الأول *
                                        </label>
                                        <div className='relative'>
                                            <User className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
                                            <input
                                                type="text"
                                                value={formData.firstName}
                                                onChange={(e) => handleInputChange('firstName', e.target.value)}
                                                className={`w-full pl-10 pr-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                                                    formErrors.firstName ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500 focus:border-green-500'
                                                }`}
                                                placeholder="أدخل اسمك الأول"
                                            />
                                        </div>
                                        {formErrors.firstName && (
                                            <p className='text-red-500 text-sm mt-1'>{formErrors.firstName}</p>
                                        )}
                                    </div>
                                    
                                    <div>
                                        <label className='block text-gray-300 text-sm font-medium mb-2'>
                                            اسم العائلة *
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.lastName}
                                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                                            className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                                                formErrors.lastName ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500 focus:border-green-500'
                                            }`}
                                            placeholder="أدخل اسم العائلة"
                                        />
                                        {formErrors.lastName && (
                                            <p className='text-red-500 text-sm mt-1'>{formErrors.lastName}</p>
                                        )}
                                    </div>
                                </div>
                                
                                <div>
                                    <label className='block text-gray-300 text-sm font-medium mb-2'>
                                        البريد الإلكتروني *
                                    </label>
                                    <div className='relative'>
                                        <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                            className={`w-full pl-10 pr-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                                                formErrors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500 focus:border-green-500'
                                            }`}
                                            placeholder="example@email.com"
                                        />
                                    </div>
                                    {formErrors.email && (
                                        <p className='text-red-500 text-sm mt-1'>{formErrors.email}</p>
                                    )}
                                </div>
                                
                                <div className='grid md:grid-cols-2 gap-4'>
                                    <div>
                                        <label className='block text-gray-300 text-sm font-medium mb-2'>
                                            رقم الهاتف *
                                        </label>
                                        <div className='relative'>
                                            <Phone className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => handleInputChange('phone', e.target.value)}
                                                className={`w-full pl-10 pr-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                                                    formErrors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500 focus:border-green-500'
                                                }`}
                                                placeholder="+20 123 456 7890"
                                            />
                                        </div>
                                        {formErrors.phone && (
                                            <p className='text-red-500 text-sm mt-1'>{formErrors.phone}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
  )
}

export default PaymentInfo