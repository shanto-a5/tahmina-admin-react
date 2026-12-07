import { Link } from 'react-router-dom';
import { Image, FileText, BarChart3 } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    {
      title: 'Carousel Slides',
      value: 4,
      icon: Image,
      href: '/carousel',
      description: 'Hero section content',
    },
    {
      title: 'Blog Posts',
      value: 0,
      icon: FileText,
      href: '/posts',
      description: 'News & Events',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-[#e5e1e4] mb-2">
          Dashboard
        </h1>
        <p className="text-sm text-[#a1a1aa]">Welcome to the admin panel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.title}
              to={stat.href}
              className="card p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#a1a1aa] uppercase tracking-wider">{stat.title}</p>
                  <p className="text-2xl font-heading font-bold text-[#e5e1e4]">{stat.value}</p>
                </div>
              </div>
              <p className="text-sm text-[#a1a1aa]">{stat.description}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}