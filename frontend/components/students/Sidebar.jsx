"use client"
import { useState } from 'react';
import { 
  Home, 
  BarChart3, 
  LogOut,
  Menu,
  X,
  User2,
} from 'lucide-react';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { fetchUser } from '@/app/redux/slices/user';
import { useEffect } from 'react';
import { logout } from '@/app/redux/slices/auth';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Dashboard');
  const router = useRouter();
  const {user} = useSelector((state) => state.user)
  const dispatch = useDispatch();
  const menuItems = [
    { name: 'لوحة البيانات', icon: Home, href: '/' },
    { name: 'الكورسات', icon: BarChart3, href: '/students/courses' },
    {name:"البروفايل",icon:User2,href:`/students/profile`}
  ];

      useEffect(() => {
          const token = Cookies.get("token");
          if (!token) {
              router.push("/login");
          } else {
              dispatch(fetchUser());
          }
      }, [router, dispatch]);


  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="relative">
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-gray-800 text-white hover:bg-gray-700 transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 z-40 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo/Brand */}
        <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">ت</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              لوحة البيانات
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.name;
            
            return (
              <Link
                href={item.href}
                key={item.name}
                onClick={() => setActiveItem(item.name)}
                className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-r-2 border-blue-700 dark:border-blue-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon size={20} className="ml-3" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Profile Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center space-x-3 mb-3">
          {user ? (
  user.avatar ? (
    <Image
      src={user.avatar}
      alt={user.name || "User profile"}
      className="w-10 h-10 rounded-full"
      width={40}
      height={40}
    />
  ) : (
    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
      <span className="text-gray-600 dark:text-gray-400 font-bold text-lg">
        {user?.name?.charAt(0).toUpperCase()}
      </span>
    </div>
  )
) : (
  // Placeholder ثابت عشان hydration يفضل سليم
  <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800" />
)}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {user?.email}
              </p>
            </div>
          </div>
          
          <button onClick={handleLogout} className="w-full flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <LogOut size={18} className="ml-3" />
            الخروج
          </button>
        </div>
      </div>
      
    </div>
  );
};

export default Sidebar;