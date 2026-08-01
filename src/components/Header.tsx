import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from '@/lib/router';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Zap, Phone, Clock } from 'lucide-react';

const navItems = [
  { to: '/', label: 'الرئيسية' },
  { to: '/about', label: 'من نحن' },
  { to: '/services', label: 'خدماتنا' },
  { to: '/blog', label: 'المدونة' },
  { to: '/contact', label: 'اتصل بنا' },
];

export function Header({ onQuickRequest }: { onQuickRequest: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden bg-slate-900 text-xs text-slate-400 lg:block">
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              <span dir="ltr">+966 50 000 0000</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              خدمة الطوارئ 24/7
            </span>
          </div>
          <span className="font-semibold text-slate-300">مؤسسة الحلول الكهربائية المتقدمة للصيانة</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-[70] transition-all duration-300 ${
          scrolled ? 'border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 shadow-lg shadow-amber-500/30">
              <Zap className="h-6 w-6 text-slate-950" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-extrabold text-white sm:text-base">الحلول الكهربائية المتقدمة</span>
              <span className="block text-[11px] font-medium text-amber-400">للصيانة الصناعية</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition-colors hover:text-amber-400"
                activeClassName="!text-amber-400"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={onQuickRequest} className="btn-primary hidden sm:inline-flex">
              <Zap className="h-4 w-4" />
              طلب صيانة عاجلة
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg border border-slate-700 p-2 text-slate-200 lg:hidden"
              aria-label="القائمة"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-800 bg-slate-950 lg:hidden"
            >
              <nav className="container-px mx-auto flex max-w-7xl flex-col gap-1 py-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-slate-900"
                    activeClassName="!bg-amber-500/10 !text-amber-400"
                  >
                    {item.label}
                  </NavLink>
                ))}
                <button onClick={onQuickRequest} className="btn-primary mt-2">
                  <Zap className="h-4 w-4" />
                  طلب صيانة عاجلة
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
