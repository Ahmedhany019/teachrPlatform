"use client"
import Link from 'next/link';
import React from 'react'
import { usePathname } from 'next/navigation';
import { LogOut } from 'lucide-react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

function Sidebar() {

  const router = useRouter();

    const pathName = usePathname();
    const navItems = [
        { id: 1, title: 'نظرة عامة', icon: '📊', href: '/teacher' },
        { id: 2, title: 'الكورسات', icon: '📚', href: '/teacher/courses' },
        { id: 3, title: 'الدروس', icon: '🎥', href: '/teacher/lessons' },
        { id: 4, title: 'الطلاب', icon: '👨‍🎓', href: '/teacher/students' },
    ];

    const handleLogout = () => {
        Cookies.remove("token");
        router.push("/login");
    }

  return (
    <div className="fixed right-0 top-0 h-full w-64 bg-white dark:bg-gray-900 shadow-lg z-40">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">لوحة التحكم</h2>
          
          <nav className="space-y-2">
            {navItems.map((item) => (
                <div key={item.id}>
                    <Link
                    
                    href={item.href}
                    className={`w-full text-right px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${
                        pathName === item.href 
                        ? 'bg-blue-500 text-white' 
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
                >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.title}</span>
                    </Link>
                </div>
            ))}
            <button onClick={handleLogout} className="border-t w-full flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <LogOut size={18} className="ml-3" />
              الخروج
            </button>
          </nav>
        </div>
      </div>
  )
}

export default Sidebar