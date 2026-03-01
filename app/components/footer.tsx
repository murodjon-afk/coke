import React from 'react';

// Простые встроенные SVG-иконки для соцсетей
const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.919-.058-1.265-.069-1.646-.069-4.849 0-3.204.013-3.583.069-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13-.1-.24-.2-.35-.31-.08 1.83.03 3.68-.03 5.52-.19 3.08-2.02 6.09-5.07 7.07-1.39.46-2.91.49-4.32.14-2.82-.69-4.92-3.15-5.22-6-.1-1.44.15-2.93.92-4.18.96-1.57 2.6-2.72 4.47-3.03.11-.02.21-.03.32-.04v4.14c-.65.11-1.3.43-1.79.88-.74.67-1.12 1.66-1.07 2.66.08.82.47 1.61 1.12 2.11.69.54 1.61.76 2.48.66.82-.09 1.58-.51 2.06-1.19.49-.69.69-1.54.67-2.39 0-3.95-.01-7.89-.01-11.84z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#111] text-white py-12 px-6 md:px-12 mt-auto border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Столбец 1: Логотип и Описание */}
        <div className="md:col-span-1">
          <div className="text-xl font-black italic tracking-tighter pointer-events-auto cursor-pointer mb-5">
            COKE<span className="text-red-600">.</span>
          </div>
          <p className="text-sm text-white/70">
            Часть Coca-Cola Company. Обновляем мир. Меняем к лучшему.
          </p>
        </div>

        {/* Столбец 2: Ссылки (Навигация) */}
        <div>
          <h5 className="text-lg font-bold mb-4 uppercase tracking-wider text-white">Продукция</h5>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Classic Coca-Cola</a></li>
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Coca-Cola Zero Sugar</a></li>
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Diet Coke</a></li>
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Fanta</a></li>
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Sprite</a></li>
          </ul>
        </div>

        {/* Столбец 3: Ссылки (Компания) */}
        <div>
          <h5 className="text-lg font-bold mb-4 uppercase tracking-wider text-white">Компания</h5>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="#" className="hover:text-[#F40000] transition-colors">О нас</a></li>
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Карьера</a></li>
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Пресс-центр</a></li>
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Устойчивое развитие</a></li>
            <li><a href="#" className="hover:text-[#F40000] transition-colors">Контакты</a></li>
          </ul>
        </div>

        {/* Столбец 4: Социальные сети (Добавлен) */}
        <div>
          <h5 className="text-lg font-bold mb-4 uppercase tracking-wider text-white">Мы в соцсетях</h5>
          <div className="flex gap-5 text-white/70">
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-[#F40000] transition-all hover:scale-110">
              <InstagramIcon />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-[#F40000] transition-all hover:scale-110">
              <TikTokIcon />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-[#F40000] transition-all hover:scale-110">
              <YoutubeIcon />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-[#F40000] transition-all hover:scale-110">
              <FacebookIcon />
            </a>
          </div>
        </div>

      </div>

      {/* Нижняя полоса с Копирайтом */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-widest gap-4">
        <p>© {currentYear} THE COCA-COLA COMPANY. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Конфиденциальность</a>
          <a href="#" className="hover:text-white transition-colors">Условия использования</a>
          <a href="#" className="hover:text-white transition-colors">Карта сайта</a>
        </div>
      </div>
    </footer>
  );
}