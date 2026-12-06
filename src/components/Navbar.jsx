import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'

const links = [
  { href: '#Header', label: 'Home' },
  { href: '#About', label: 'About' },
  { href: '#Projects', label: 'Projects' },
  { href: '#Testimonials', label: 'Testimonials' },
]

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? 'hidden' : 'auto'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [showMobileMenu])

  return (
    <div className='absolute top-0 left-0 w-full z-10'>
      <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
        <img src={assets.logo} alt='' />
        <ul className='hidden md:flex gap-7 text-white'>
          {links.map((l) => (
            <a key={l.href} href={l.href} className='cursor-pointer hover:text-gray-400'>{l.label}</a>
          ))}
        </ul>
        <a href='#Contact' className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign up</a>
        <img onClick={() => setShowMobileMenu(true)} src={assets.menu_icon} className='md:hidden w-7 cursor-pointer' alt='' />
      </div>

      {/* ---------- mobile menu ---------- */}
      <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
        <div className='flex justify-end p-6 cursor-pointer'>
          <img onClick={() => setShowMobileMenu(false)} src={assets.cross_icon} className='w-6' alt='' />
        </div>
        <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
          {links.map((l) => (
            <a key={l.href} onClick={() => setShowMobileMenu(false)} href={l.href} className='px-4 py-2 rounded-full inline-block'>{l.label}</a>
          ))}
        </ul>
        <div className='flex justify-center mt-4'>
          <a onClick={() => setShowMobileMenu(false)} href='#Contact' className='bg-blue-600 text-white px-8 py-2 rounded-full'>Sign up</a>
        </div>
      </div>
    </div>
  )
}

export default Navbar