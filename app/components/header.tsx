'use client'

import React, { useState, useEffect } from 'react';

// --- ВСТРОЕННЫЕ ИКОНКИ (SVG) ---

// Контурная иконка пользователя для кнопки Sign In
const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

// Анимируемая иконка меню (бургер/крестик)
// --- ИСПРАВЛЕНИЕ: Добавлена аннотация типа ---
// Мы указываем, что пропсы этого компонента — это объект, у которого есть свойство isOpen типа boolean.
const MenuIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
  >
    <line x1="3" y1="12" x2="21" y2="12" className={`transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></line>
    <line x1="3" y1="6" x2="21" y2="6" className={`transition-transform duration-300 ${isOpen ? 'translate-y-1.5 rotate-45' : ''}`}></line>
    <line x1="3" y1="18" x2="21" y2="18" className={`transition-transform duration-300 ${isOpen ? '-translate-y-1.5 -rotate-45' : ''}`}></line>
  </svg>
);


// --- ОСНОВНОЙ КОМПОНЕНТ HEADER ---
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Эффект для изменения стиля при прокрутке
  useEffect(() => {
    const handleScroll = () => {
      // Хедер меняет вид, если прокручено больше 50px
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Products', 'Brands', 'Sustainability', 'About Us'];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center transition-all duration-300 ease-in-out px-6 md:px-12 py-4 ${
          scrolled ? 'bg-black/25 backdrop-blur-sm border-b border-white/5 shadow-lg' : 'bg-transparent pt-8'
        } text-white`}
      >
        {/* Логотип */}
        <div className="text-2xl font-black italic tracking-tighter cursor-pointer group">
          COKE<span className="text-red-600 group-hover:animate-pulse">.</span>
        </div>

        {/* Центральная навигация (скрыта на мобильных) */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
          {navItems.map((item) => (
            <a key={item} href="#" className="relative hover:text-white transition-colors group">
              {item}
              <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-red-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Правая часть (Кнопка и Меню) */}
        <div className="flex items-center gap-4">
          {/* Улучшенная Кнопка Sign In */}
          <button className="flex items-center gap-2.5 px-6 py-2.5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:border-red-600 hover:bg-red-600 transition-all duration-300 shadow-inner group relative overflow-hidden">
             <span className="absolute inset-0 bg-red-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
             <UserIcon />
             <span className="relative z-10">Sign In</span>
          </button>

          {/* Бургер-меню (видимо только на мобильных) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-white/70 hover:text-white transition-colors relative z-50"
          >
            <MenuIcon isOpen={menuOpen} />
          </button>
        </div>
      </header>

      {/* Мобильное выпадающее меню */}
      <div className={`fixed inset-0 bg-black/98 z-40 transition-transform duration-500 ease-in-out ${menuOpen ? 'translate-y-0' : '-translate-y-full'} md:hidden pt-32 px-10`}>
        <nav className="flex flex-col gap-8 text-2xl font-light uppercase tracking-[0.15em] text-white/90">
             {navItems.map((item) => (
                <a key={item} href="#" onClick={() => setMenuOpen(false)} className="hover:text-red-600 transition-colors py-2.5 border-b border-white/5">
                  {item}
                </a>
              ))}
        </nav>
      </div>
    </>
  );
}