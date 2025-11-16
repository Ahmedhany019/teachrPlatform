import React from 'react'

function Permissions({ formData, handleInputChange, formErrors }) {
  return (
    <div className='bg-gray-900 rounded-lg p-6 border border-gray-700'>
                            <div className='space-y-4'>
                                <div className='flex items-start gap-3'>
                                    <input
                                        type="checkbox"
                                        checked={formData.agreeTerms}
                                        onChange={(e) => handleInputChange('agreeTerms', e.target.checked)}
                                        className='w-4 h-4 mt-1 text-green-500 border-gray-600 rounded focus:ring-green-500'
                                    />
                                    <div>
                                        <p className='text-gray-300'>
                                            أوافق على <a href="#" className='text-green-500 hover:underline'>الشروط والأحكام</a> و 
                                            <a href="#" className='text-green-500 hover:underline'> سياسة الخصوصية</a> *
                                        </p>
                                        {formErrors.agreeTerms && (
                                            <p className='text-red-500 text-sm mt-1'>{formErrors.agreeTerms}</p>
                                        )}
                                    </div>
                                </div>
                                
                                <div className='flex items-start gap-3'>
                                    <input
                                        type="checkbox"
                                        checked={formData.subscribeNewsletter}
                                        onChange={(e) => handleInputChange('subscribeNewsletter', e.target.checked)}
                                        className='w-4 h-4 mt-1 text-green-500 border-gray-600 rounded focus:ring-green-500'
                                    />
                                    <p className='text-gray-300'>
                                        أريد الحصول على النشرة الإخبارية وآخر العروض
                                    </p>
                                </div>
                            </div>
                        </div>
  )
}

export default Permissions