'use client'

import { Home, Calendar, Book, Grid3x3, Settings, ShoppingCart, User } from 'lucide-react'
import ChibiLogo from './ChibiLogo'
import { usePathname, useRouter } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname?.startsWith(path)
  }

  const navigate = (path: string) => {
    router.push(path)
  }

  return (
    <div className="w-20 bg-chibi-beige h-screen flex flex-col items-center py-6 border-r border-chibi-dark-beige">
      <div className="mb-8 cursor-pointer" onClick={() => navigate('/')}>
        <ChibiLogo size={48} />
      </div>
      
      <div className="flex flex-col items-center gap-4 flex-1 w-full">
        <div className="relative w-10 h-10 flex items-center justify-center">
          <ShoppingCart 
            className={`w-6 h-6 cursor-pointer transition-colors ${
              isActive('/cart') ? 'text-black' : 'text-gray-600'
            }`}
            onClick={() => navigate('/cart')}
          />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-400 rounded-full border-2 border-chibi-beige"></div>
        </div>
        
        <div 
          className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
            isActive('/') ? 'bg-black' : 'hover:bg-chibi-dark-beige'
          }`}
          onClick={() => navigate('/')}
        >
          <Home 
            className={`w-6 h-6 ${
              isActive('/') ? 'text-white' : 'text-gray-600'
            }`}
          />
        </div>
        
        <div className="w-10 h-10 flex items-center justify-center">
          <Calendar 
            className={`w-6 h-6 cursor-pointer transition-colors ${
              isActive('/calendar') ? 'text-black' : 'text-gray-600'
            }`}
            onClick={() => navigate('/calendar')}
          />
        </div>
        
        <div className="w-10 h-10 flex items-center justify-center">
          <Book 
            className={`w-6 h-6 cursor-pointer transition-colors ${
              isActive('/tutorials') ? 'text-black' : 'text-gray-600'
            }`}
            onClick={() => navigate('/tutorials')}
          />
        </div>
        
        <div className="w-10 h-10 flex items-center justify-center">
          <Grid3x3 
            className={`w-6 h-6 cursor-pointer transition-colors ${
              isActive('/gallery') ? 'text-black' : 'text-gray-600'
            }`}
            onClick={() => navigate('/gallery')}
          />
        </div>
        
        <div className="w-10 h-10 flex items-center justify-center">
          <Settings 
            className={`w-6 h-6 cursor-pointer transition-colors ${
              isActive('/settings') ? 'text-black' : 'text-gray-600'
            }`}
            onClick={() => navigate('/settings')}
          />
        </div>
      </div>
      
      <div className="mt-auto">
        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center cursor-pointer">
          <User className="w-6 h-6 text-gray-600" />
        </div>
      </div>
    </div>
  )
}
