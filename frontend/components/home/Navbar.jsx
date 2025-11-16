import { GraduationCap, Moon, Sun, User, Menu, X } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

function Navbar({darkMode, toggleDarkMode, isMenuOpen, setIsMenuOpen, isScrolled}) {

    const navLinks = [
      {name:"الرئيسية", Link:"/"},
      {name:"الكورسات", Link:"/"},
      {name:"عن المعلم", Link:"/"},
      {name:"تواصل", Link:"/"},
    ]

    const closeMenu = ()=>{
      setIsMenuOpen(false)
    }
  
  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className={`p-2 rounded-xl ${darkMode ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gradient-to-r from-purple-500 to-blue-500'} text-white`}>
                <GraduationCap className="h-6 w-6" />
              </div>
              <h1 className={`text-xl font-bold text-white`}>أكاديمية المعلم</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.Link} className={`${darkMode ? 'text-gray-300 hover:text-white' : 'text-white hover:text-gray-900'} transition-colors`}>{link.name}</Link>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              {/* Login Buttons */}
              <div className="hidden md:flex space-x-3">
                <button className={`px-4 py-2 rounded-lg font-medium transition-all hover:scale-105 ${darkMode ? 'bg-gray-800 text-white border border-gray-700 hover:bg-gray-700' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'} shadow-lg`}>
                  <Link href="/login" className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>دخول الطلاب</span>
                  </Link>
                </button>
                <button className="cursor-pointer px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium transition-all hover:scale-105 shadow-lg hover:shadow-xl">
                  <Link href="/login" className="flex items-center space-x-2">
                    <GraduationCap className="h-4 w-4" />
                    <span>دخول المعلم</span>
                  </Link>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`md:hidden p-2 rounded-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden ${darkMode ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-lg border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link onClick={closeMenu} key={link.name} href={link.Link} className={`block ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{link.name}</Link>
              ))}
              <div className="pt-4 border-t border-gray-300 dark:border-gray-700">
                <Link onClick={closeMenu} href="/login" className={`w-full ml-2 px-4 py-2 rounded-lg font-medium ${darkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-700 border border-gray-300'}`}>
                  دخول الطلاب
                </Link >
                <Link onClick={closeMenu} href="/login" className="cursor-pointer w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium">
                  دخول المعلم
                </Link >
              </div>
            </div>
          </div>
        )}
      </header>
  )
}

export default Navbar