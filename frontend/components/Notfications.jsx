"use client"
import React, { useState, useRef, useEffect } from 'react'
import { 
    Bell, 
    X, 
    CheckCircle, 
    AlertCircle, 
    Info, 
    Gift, 
    Clock,
    Trash2,
    MarkAsUnread,
    Settings
} from 'lucide-react'

const Notifications = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            type: 'success',
            title: 'تم الانتهاء من الدرس',
            message: 'أكملت بنجاح درس "مقدمة في JavaScript"',
            time: '5 دقائق مضت',
            read: false,
            action: {
                text: 'عرض الشهادة',
                onClick: () => console.log('عرض الشهادة')
            }
        },
        {
            id: 2,
            type: 'info',
            title: 'كورس جديد متاح',
            message: 'تم إضافة كورس "React Advanced" الذي قد يهمك',
            time: 'منذ ساعة',
            read: false,
            action: {
                text: 'استكشاف',
                onClick: () => console.log('استكشاف الكورس')
            }
        },
        {
            id: 3,
            type: 'warning',
            title: 'انتهاء فترة الخصم',
            message: 'ستنتهي فترة الخصم 50% خلال 24 ساعة',
            time: 'منذ ساعتين',
            read: true,
            action: {
                text: 'اشترك الآن',
                onClick: () => console.log('اشترك الآن')
            }
        },
        {
            id: 4,
            type: 'gift',
            title: 'هدية خاصة لك!',
            message: 'احصل على خصم 30% على أي كورس لمدة أسبوع',
            time: 'أمس',
            read: true,
            action: {
                text: 'استخدام الخصم',
                onClick: () => console.log('استخدام الخصم')
            }
        },
        {
            id: 5,
            type: 'reminder',
            title: 'تذكير بالدراسة',
            message: 'لم تدرس اليوم، حان وقت متابعة رحلة التعلم',
            time: 'منذ يومين',
            read: true
        }
    ])
    
    const dropdownRef = useRef(null)
    
    const unreadCount = notifications.filter(n => !n.read).length
    
    // إغلاق القائمة عند النقر خارجها
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }
        
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])
    
    // تحديد أيقونة ولون الإشعار
    const getNotificationIcon = (type) => {
        switch (type) {
            case 'success':
                return { icon: <CheckCircle className='w-4 h-4' />, color: 'text-green-500', bg: 'bg-green-500/20' }
            case 'warning':
                return { icon: <AlertCircle className='w-4 h-4' />, color: 'text-yellow-500', bg: 'bg-yellow-500/20' }
            case 'info':
                return { icon: <Info className='w-4 h-4' />, color: 'text-blue-500', bg: 'bg-blue-500/20' }
            case 'gift':
                return { icon: <Gift className='w-4 h-4' />, color: 'text-purple-500', bg: 'bg-purple-500/20' }
            case 'reminder':
                return { icon: <Clock className='w-4 h-4' />, color: 'text-orange-500', bg: 'bg-orange-500/20' }
            default:
                return { icon: <Info className='w-4 h-4' />, color: 'text-gray-500', bg: 'bg-gray-500/20' }
        }
    }
    
    // وضع علامة "مقروء" على إشعار
    const markAsRead = (id) => {
        setNotifications(prev => 
            prev.map(notification => 
                notification.id === id 
                    ? { ...notification, read: true }
                    : notification
            )
        )
    }
    
    // حذف إشعار
    const deleteNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id))
    }
    
    // وضع علامة "مقروء" على جميع الإشعارات
    const markAllAsRead = () => {
        setNotifications(prev => 
            prev.map(notification => ({ ...notification, read: true }))
        )
    }
    
    // حذف جميع الإشعارات المقروءة
    const clearReadNotifications = () => {
        setNotifications(prev => prev.filter(n => !n.read))
    }
    
    return (
        <div className='relative' ref={dropdownRef}>
            {/* زر الإشعارات */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className='group relative p-2 text-gray-400 hover:text-white transition-colors'
            >
                <Bell className='w-5 h-5' />
                
                {/* Badge للعدد */}
                {unreadCount > 0 && (
                    <span className='absolute -top-1 -right-1 min-w-5 h-5 bg-red-500 text-white text-xs font-semibold rounded-full flex items-center justify-center px-1'>
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>
            
            {/* القائمة المنسدلة */}
            {isOpen && (
                <div className='absolute left-0 mt-2 w-96 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 max-h-96 flex flex-col'>
                    {/* رأس القائمة */}
                    <div className='p-4 border-b border-gray-700 flex items-center justify-between'>
                        <div>
                            <h3 className='text-lg font-semibold text-white'>الإشعارات</h3>
                            <p className='text-sm text-gray-400'>
                                {unreadCount > 0 ? `${unreadCount} إشعار جديد` : 'لا توجد إشعارات جديدة'}
                            </p>
                        </div>
                        
                        <button 
                            onClick={() => setIsOpen(false)}
                            className='p-1 text-gray-400 hover:text-white transition-colors'
                        >
                            <X className='w-5 h-5' />
                        </button>
                    </div>
                    
                    {/* أزرار التحكم */}
                    {notifications.length > 0 && (
                        <div className='p-3 border-b border-gray-700 flex gap-2'>
                            {unreadCount > 0 && (
                                <button 
                                    onClick={markAllAsRead}
                                    className='text-xs px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors'
                                >
                                    قراءة الكل
                                </button>
                            )}
                            
                            {notifications.some(n => n.read) && (
                                <button 
                                    onClick={clearReadNotifications}
                                    className='text-xs px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded-full transition-colors'
                                >
                                    مسح المقروءة
                                </button>
                            )}
                        </div>
                    )}
                    
                    {/* قائمة الإشعارات */}
                    <div className='flex-1 overflow-y-auto'>
                        {notifications.length === 0 ? (
                            <div className='p-6 text-center'>
                                <Bell className='w-12 h-12 text-gray-600 mx-auto mb-3' />
                                <h4 className='text-gray-400 font-semibold mb-1'>لا توجد إشعارات</h4>
                                <p className='text-gray-500 text-sm'>ستظهر إشعاراتك هنا</p>
                            </div>
                        ) : (
                            <div className='divide-y divide-gray-700'>
                                {notifications.map((notification) => {
                                    const { icon, color, bg } = getNotificationIcon(notification.type)
                                    
                                    return (
                                        <div 
                                            key={notification.id}
                                            className={`p-4 hover:bg-gray-800 transition-colors ${
                                                !notification.read ? 'bg-gray-800/50' : ''
                                            }`}
                                        >
                                            <div className='flex items-start gap-3'>
                                                {/* أيقونة الإشعار */}
                                                <div className={`p-2 rounded-full ${bg} ${color} flex-shrink-0`}>
                                                    {icon}
                                                </div>
                                                
                                                <div className='flex-1 min-w-0'>
                                                    <div className='flex items-start justify-between gap-2'>
                                                        <div className='flex-1'>
                                                            <h4 className={`font-medium text-sm ${
                                                                !notification.read ? 'text-white' : 'text-gray-300'
                                                            }`}>
                                                                {notification.title}
                                                            </h4>
                                                            <p className='text-gray-400 text-xs mt-1 line-clamp-2'>
                                                                {notification.message}
                                                            </p>
                                                        </div>
                                                        
                                                        {/* نقطة الإشعار الجديد */}
                                                        {!notification.read && (
                                                            <div className='w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1'></div>
                                                        )}
                                                    </div>
                                                    
                                                    {/* الوقت والأزرار */}
                                                    <div className='flex items-center justify-between mt-2'>
                                                        <span className='text-gray-500 text-xs'>
                                                            {notification.time}
                                                        </span>
                                                        
                                                        <div className='flex items-center gap-2'>
                                                            {/* زر العمل الرئيسي */}
                                                            {notification.action && (
                                                                <button 
                                                                    onClick={notification.action.onClick}
                                                                    className='text-xs px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors'
                                                                >
                                                                    {notification.action.text}
                                                                </button>
                                                            )}
                                                            
                                                            {/* أزرار التحكم الفرعية */}
                                                            <div className='flex items-center gap-1'>
                                                                {!notification.read && (
                                                                    <button 
                                                                        onClick={() => markAsRead(notification.id)}
                                                                        className='p-1 text-gray-500 hover:text-green-400 transition-colors'
                                                                        title='وضع علامة مقروء'
                                                                    >
                                                                        <CheckCircle className='w-3 h-3' />
                                                                    </button>
                                                                )}
                                                                
                                                                <button 
                                                                    onClick={() => deleteNotification(notification.id)}
                                                                    className='p-1 text-gray-500 hover:text-red-400 transition-colors'
                                                                    title='حذف الإشعار'
                                                                >
                                                                    <Trash2 className='w-3 h-3' />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>
                    
                    {/* تذييل القائمة */}
                    {notifications.length > 0 && (
                        <div className='p-3 border-t border-gray-700'>
                            <button 
                                onClick={() => {
                                    setIsOpen(false)
                                    // يمكنك هنا التوجه لصفحة الإشعارات الكاملة
                                    console.log('عرض جميع الإشعارات')
                                }}
                                className='w-full py-2 text-center text-sm text-blue-400 hover:text-blue-300 transition-colors'
                            >
                                عرض جميع الإشعارات
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default Notifications