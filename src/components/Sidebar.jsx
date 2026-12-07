import { NavLink, useLocation } from 'react-router-dom';
import { LogOut, LayoutDashboard, Image, FileText, User } from 'lucide-react';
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

  return (
    <aside className="fixed top-0 left-0 z-40 h-screen w-[280px] bg-[#000000] border-r border-[#27272A] overflow-y-auto">
      <div className="p-6">
        <div className="mb-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
            <FileText className="w-6 h-6 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-heading font-semibold text-[#e5e1e4]">
              Tahmina Admin
            </h1>
            <p className="text-xs text-[#a1a1aa]">Dashboard</p>
          </div>
        </div>

        <nav className="space-y-1 mb-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <NavLink
                key={item.name}
                to={item.href}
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
      </div>
    </aside>
  );
}