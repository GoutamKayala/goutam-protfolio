import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  name: string;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
];

export function Navbar({ name }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const item of [...NAV_ITEMS, { id: 'contact', label: 'Contact' }]) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#CBD5E1]/90 bg-[#FFFFFF]/95 shadow-[0_12px_30px_-20px_rgba(15,23,42,0.22)]'
          : 'border-b border-[#0F172A]/[0.06] bg-[#F2F4F8]/92'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="shrink-0 whitespace-nowrap font-display text-xl font-extrabold tracking-[-0.025em] text-[#0F172A] transition-colors hover:text-[#1E40AF] sm:text-[1.4rem]"
        >
          {name}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#1E40AF]' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#1E40AF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="btn-3d-primary hidden shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold text-white md:inline-flex"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="btn-3d-secondary inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#0F172A] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#CBD5E1] bg-white px-5 py-4 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="flex min-h-[44px] items-center border-b border-slate-100 text-sm font-medium text-[#0F172A] transition-colors hover:text-[#1E40AF]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="btn-3d-primary mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 text-sm font-semibold text-white"
            >
              Contact
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
