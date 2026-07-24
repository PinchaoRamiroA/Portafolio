import { useState, useCallback, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About me', path: '/about-me' },
  { name: 'Education', path: '/education' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    close();
  }, [location.pathname, close]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [close]);

  return (
    <nav className="m-3">
      <div className="bg-black/40 rounded-lg shadow-lg shadow-cyan-600/10">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link
            to="/"
            className="text-xl font-bold text-indigo-400 font-mono tracking-wide"
          >
            RP
          </Link>

          <div className="hidden md:flex items-center gap-4">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-mono tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-800/60 text-indigo-100 shadow-sm shadow-indigo-900/30'
                      : 'text-indigo-300/80 hover:bg-indigo-800/30 hover:text-indigo-100'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <button
            onClick={toggle}
            className="md:hidden relative w-10 h-10 flex items-center justify-center focus:outline-none"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-full bg-indigo-400 rounded transition-all duration-300 origin-center ${
                  isOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-indigo-400 rounded transition-all duration-300 ${
                  isOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-indigo-400 rounded transition-all duration-300 origin-center ${
                  isOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in-fast"
            onClick={close}
          />

          <div className="absolute right-0 top-0 h-full w-72 max-w-[85vw] bg-neutral-900/95 backdrop-blur-xl border-l border-indigo-900/40 shadow-2xl shadow-indigo-950/40 flex flex-col pt-24 px-6 animate-slide-in-right">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`px-4 py-3 rounded-xl text-lg font-mono tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'bg-indigo-800/50 text-indigo-100 border-l-2 border-indigo-400'
                        : 'text-indigo-300/70 hover:bg-indigo-800/25 hover:text-indigo-100 hover:border-l-2 hover:border-indigo-400/40'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
