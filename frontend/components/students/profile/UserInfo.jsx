import { Calendar, Mail, Phone } from 'lucide-react'
import React from 'react'

function UserInfo({isEditing, userData,handleChange}) {
  return (
    <div className="flex-1 text-center md:text-right">
    {isEditing ? (
      <input
        type="text"
        name="name"
        onChange={handleChange}
        value={userData.name}
        className="text-3xl font-bold text-gray-900 dark:text-white mb-2 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg w-full"
      />
    ) : (
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{userData.name}</h1>
    )}
    
    {isEditing ? (
      <textarea
        name="bio"
        onChange={handleChange}
        value={userData.bio}
        className="text-gray-600 dark:text-gray-400 mb-4 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg w-full"
        rows="2"
      />
    ) : (
      <p className="text-gray-600 dark:text-gray-400 mb-4">{userData.bio}</p>
    )}

    <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
        <Mail className="w-4 h-4 text-blue-500" />
        {isEditing ? (
          <input
            type="email"
            name="email"
            onChange={handleChange}
            value={userData.email}
            className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded"
          />
        ) : (
          <span>{userData.email}</span>
        )}
      </div>
      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
        <Phone className="w-4 h-4 text-green-500" />
        {isEditing ? (
          <input
            type="tel"
            name="studentPhone"
            onChange={handleChange}
            value={userData.studentPhone}
            className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded"
          />
        ) : (
          <span>{userData.studentPhone}</span>
        )}
      </div>
      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
        <Calendar className="w-4 h-4 text-purple-500" />
        <span>انضم في {userData.joinDate}</span>
      </div>
    </div>
  </div>
  )
}

export default UserInfo