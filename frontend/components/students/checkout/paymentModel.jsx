import { CreditCard } from 'lucide-react'
import React from 'react'

function paymentModel({ formData,handleInputChange,formErrors }) {
  return (
    <div className='bg-gray-900 rounded-lg p-6 border border-gray-700'>
    <h3 className='text-lg font-semibold text-white mb-4'>طريقة الدفع</h3>
    
    <div className='space-y-4 mb-6'>
        <div className='flex items-center gap-3'>
            <input
                type="radio"
                name="paymentMethod"
                value="credit_card"
                checked={formData.paymentMethod === 'credit_card'}
                onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                className='w-4 h-4 text-green-500 border-gray-600 focus:ring-green-500'
            />
            <div className='flex items-center gap-2'>
                <CreditCard className='w-5 h-5 text-gray-400' />
                <span className='text-white'>بطاقة ائتمان</span>
            </div>
        </div>
    </div>
    
    {formData.paymentMethod === 'credit_card' && (
        <div className='space-y-4'>
            <div>
                <label className='block text-gray-300 text-sm font-medium mb-2'>
                    رقم البطاقة *
                </label>
                <input
                    type="text"
                    value={formData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                    maxLength="19"
                    className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                        formErrors.cardNumber ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500 focus:border-green-500'
                    }`}
                    placeholder="1234 5678 9012 3456"
                />
                {formErrors.cardNumber && (
                    <p className='text-red-500 text-sm mt-1'>{formErrors.cardNumber}</p>
                )}
            </div>
            
            <div className='grid grid-cols-2 gap-4'>
                <div>
                    <label className='block text-gray-300 text-sm font-medium mb-2'>
                        تاريخ الانتهاء *
                    </label>
                    <input
                        type="text"
                        value={formData.expiryDate}
                        onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                        placeholder="MM/YY"
                        maxLength="5"
                        className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                            formErrors.expiryDate ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500 focus:border-green-500'
                        }`}
                    />
                    {formErrors.expiryDate && (
                        <p className='text-red-500 text-sm mt-1'>{formErrors.expiryDate}</p>
                    )}
                </div>
                
                <div>
                    <label className='block text-gray-300 text-sm font-medium mb-2'>
                        رمز الأمان *
                    </label>
                    <input
                        type="text"
                        value={formData.cvv}
                        onChange={(e) => handleInputChange('cvv', e.target.value)}
                        placeholder="123"
                        maxLength="3"
                        className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                            formErrors.cvv ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500 focus:border-green-500'
                        }`}
                    />
                    {formErrors.cvv && (
                        <p className='text-red-500 text-sm mt-1'>{formErrors.cvv}</p>
                    )}
                </div>
            </div>
            
            <div>
                <label className='block text-gray-300 text-sm font-medium mb-2'>
                    اسم حامل البطاقة *
                </label>
                <input
                    type="text"
                    value={formData.cardName}
                    onChange={(e) => handleInputChange('cardName', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                        formErrors.cardName ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500 focus:border-green-500'
                    }`}
                    placeholder="الاسم كما هو موضح على البطاقة"
                />
                {formErrors.cardName && (
                    <p className='text-red-500 text-sm mt-1'>{formErrors.cardName}</p>
                )}
            </div>
        </div>
    )}
</div>
  )
}

export default paymentModel