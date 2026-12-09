import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LogOut, LayoutDashboard, Image, FileText, User, X, Menu, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Carousel Manager', href: '/carousel', icon: Image },
  { name: 'News & Events', href: '/posts', icon: FileText },
  { name: 'Founder / Leadership', href: '/founder', icon: User },
  { name: 'Global Opportunities', href: '/opportunities', icon: Globe },
];

export default function Sidebar({ mobileMenuOpen, setMobileMenuOpen }) {
  const { logout } = useAuth();
  const location = useLocation();

  // Close the mobile drawer on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [setMobileMenuOpen]);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [mobileMenuOpen]);

  // Auto-close the drawer whenever the route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, setMobileMenuOpen]);

  const handleLogout = () => {
    setMobileMenuOpen(false);
    logout();
  };

  return (
    <>
      {/* Mobile Top Bar (mobile only) */}
      <div className="flex md:hidden items-center justify-between sticky top-0 z-50 h-16 px-4 bg-[#000000]/95 backdrop-blur border-b border-[#27272A]">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/logo/Tahmina Global.png"
            alt="Tahmina Admin"
            className="h-8 w-auto object-contain shrink-0"
          />
          <h1 className="text-base font-heading font-semibold text-[#e5e1e4] truncate">
            Tahmina Admin
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-[#27272A]/50 text-[#e5e1e4] hover:bg-[#27272A] active:scale-95 transition-all"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/70"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar: fixed slide-out drawer on mobile, static column on md+ */}
      <aside
        id="mobile-navigation-drawer"
        className={`fixed inset-y-0 left-0 z-50 w-64 md:w-[280px] h-screen md:h-auto bg-[#000000] border-r border-[#27272A] overflow-y-auto transition-transform duration-300 ease-in-out md:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/logo/Tahmina Global.png"
                alt="Tahmina Admin"
                className="h-10 w-auto object-contain shrink-0"
              />
              <div className="min-w-0">
                <h1 className="text-lg font-heading font-semibold text-[#e5e1e4] truncate">
                  Tahmina Admin
                </h1>
                <p className="text-xs text-[#a1a1aa]">Dashboard</p>
              </div>
            </div>
          </div>

          <nav className="space-y-1 mb-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors
                    ${isActive
                      ? 'bg-amber-500/10 text-amber-400'
                      : 'text-[#a1a1aa] hover:text-[#e5e1e4] hover:bg-[#27272A]/50'
                  }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-[#a1a1aa] hover:text-red-400 hover:bg-[#27272A]/50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
