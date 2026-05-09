import { ReactNode } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Users, Settings, BarChart3, Cpu, 
  Gamepad2, ExternalLink, FileText, Database, Zap
} from 'lucide-react';

interface AdminLayoutProps {
  children: ReactNode;
}

const adminNavItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
  { icon: Users, label: 'Users', href: '/admin/users' },
  { icon: Database, label: 'Data', href: '/admin/data' },
  { icon: BarChart3, label: 'Analytics', href: '/admin/analytics' },
  { icon: Cpu, label: 'AI Insights', href: '/admin/ai' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 bg-gray-900/50 backdrop-blur-sm flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <Link href="/" className="font-bold text-lg tracking-tight">
            HTCJ <span className="text-green-400">//</span> Admin
          </Link>
          <p className="text-xs text-gray-500 mt-1">Ecosystem Control Center</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {adminNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
            >
              <item.icon size={18} />
              <span className="text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Play Game Link in Sidebar */}
        <div className="p-4 border-t border-gray-800">
          <a 
            href="https://htcjgame.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-4 py-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 hover:bg-green-500/20 hover:border-green-500/50 transition-all"
          >
            <div className="flex items-center gap-3">
              <Gamepad2 size={18} />
              <span className="text-sm font-medium">Play Game</span>
            </div>
            <ExternalLink size={14} />
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Zap className="text-green-400" size={20} />
            <span className="text-sm text-gray-400">System Online</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>Last sync: Just now</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}