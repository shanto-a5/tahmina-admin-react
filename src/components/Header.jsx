import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="h-16 flex items-center justify-between px-6 lg:px-8 border-b border-[#27272A] bg-[#131315]">
      <div>
        <h2 className="text-xl font-heading font-semibold text-[#e5e1e4]">
          Dashboard
        </h2>
        <p className="text-xs text-[#a1a1aa]">Welcome back, {user?.name || 'Admin'}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-xl bg-[#27272A]/30">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs text-[#a1a1aa]">Online</span>
        </div>
      </div>
    </header>
  );
}