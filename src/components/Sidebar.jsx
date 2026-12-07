import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LogOut, LayoutDashboard, Image, FileText, User, X, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Carousel Manager', href: '/carousel', icon: Image },
  { name: 'News & Events', href: '/posts', icon: FileText },
  { name: 'Founder / Leadership', href: '/founder', icon: User },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile sidebar on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className="fixed top-0 left-0 z-40 h-screen w-[280px] bg-[#000000] border-r border-[#27272A] overflow-y-auto lg:translate-x-0 -translate-x-full lg:translate-x-0 transition-transform duration-300 ease-in-out">
        <div className="p-6 h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <img
                src="/logo/Tahmina Global.png"
                alt="Tahmina Admin"
                className="h-10 w-auto object-contain"
              />
              <div>
                <h1 className="text-lg font-heading font-semibold text-[#e5e1e4]">
                  Tahmina Admin
                </h1>
                <p className="text-xs text-[#a1a1aa]">Dashboard</p>
              </div>
            </div>
            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg bg-[#27272A]/50 text-[#a1a1aa] hover:bg-[#27272A] transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-1 mb-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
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
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-[#a1a1aa] hover:text-red-400 hover:bg-[#27272A]/50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>

          {/* Mobile Menu Toggle Button (only visible on mobile) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-[#a1a1aa] bg-[#27272A]/50 hover:bg-[#27272A] transition-colors"
          >
            <Menu className="w-4 h-4" />
            <span>Menu</span>
          </button>
        </div>
      </aside>
    </>
  );
}