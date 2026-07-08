import { useState, useEffect } from 'react';

export default function Header() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Aplica a classe ao carregar com base no estado inicial (false -> light mode)
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <header className="w-full py-8 px-6 md:px-12 flex items-center justify-between max-w-7xl mx-auto">
      <div className="font-heading font-semibold text-2xl tracking-tight text-main">
        Portfolio
      </div>
      
      <div className="flex items-center gap-6 md:gap-8">
        {/* Navegação Desktop */}
        <nav className="hidden md:flex gap-8">
          {['About Me', 'Skills', 'Projects', 'Contact'].map((item) => {
            const sectionId = item === 'About Me' ? 'about' : item.toLowerCase();
            return (
              <button
                key={item}
                onClick={() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })}
                className="font-body text-main hover:text-accent transition-colors duration-300 text-lg cursor-pointer"
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 text-main hover:text-accent transition-colors"
          aria-label="Alternar tema"
        >
          {isDarkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              {/* Ícone de Sol */}
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              {/* Ícone de Lua */}
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
            </svg>
          )}
        </button>

        {/* Menu Hamburger para Mobile */}
        <button className="md:hidden text-main hover:text-accent transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </header>
  )
}
