import React from 'react'

function Pagination({currentPage,setCurrentPage,totalPages}) {
  return (
    <div className="flex justify-between m-4 items-center border-t pt-4 border-gray-200">
                {/* زر السابق */}
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg text-white transition-colors ${
                    currentPage === 1 ? "bg-gray-400 cursor-not-allowed" : "bg-gray-500 hover:bg-gray-600"
                  }`}
                >
                  السابق
                </button>

                {/* أرقام الصفحات */}
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => setCurrentPage(index + 1)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        currentPage === index + 1
                          ? "bg-blue-600 text-white"
                          : "bg-gray-500 hover:bg-gray-600 text-white"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                {/* زر التالي */}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg text-white transition-colors ${
                    currentPage === totalPages ? "bg-gray-400 cursor-not-allowed" : "bg-gray-500 hover:bg-gray-600"
                  }`}
                >
                  التالي
                </button>
                </div>
  )
}

export default Pagination