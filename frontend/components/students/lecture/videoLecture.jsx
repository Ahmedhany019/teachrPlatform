import React, { useState } from 'react'

function videoLecture({currentLesson}) {

    const [showNotes, setShowNotes] = useState(false);
    const [userNotes, setUserNotes] = useState('');

  return (
    <div className='flex-1'>
        <div className='relative bg-black'>
            <iframe
                className='w-full aspect-video'
                src={"https://www.youtube.com/embed/"+currentLesson?.videoUrl}
                title="اللغه العربيه"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />
        </div>

        {/* تفاصيل الدرس */}
        <div className='p-6'>
            <div className='flex justify-between items-start mb-4'>
                <div>
                    <h2 className='text-2xl font-bold text-white mb-2'>{currentLesson?.title}</h2>
                    <p className='text-gray-400'>{currentLesson?.description}</p>
                </div>
            </div>

            {/* علامات التبويب */}
            <div className='border-b border-gray-700'>
                            <div className='flex gap-6'>
                                <button 
                                    onClick={() => {setShowNotes(!showNotes)}}
                                    className={`py-3 px-1 border-b-2 transition-colors ${
                                        showNotes ? 'border-green-500 text-green-500' : 'border-transparent text-gray-400 hover:text-white'
                                    }`}
                                >
                                    الملاحظات
                                </button>
                            </div>
            </div>

            {/* محتوى علامات التبويب */}
            {showNotes && (
                <div className='mt-6'>
                    <textarea
                        value={userNotes}
                        onChange={(e) => setUserNotes(e.target.value)}
                        placeholder='اكتب ملاحظاتك هنا...'
                        className='w-full h-32 bg-gray-800 border border-gray-600 rounded-lg p-4 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none'
                    />
                </div>
                        )}
        </div>
    </div>
    )
}

export default videoLecture