import { ReactNode } from 'react';
import { Gamepad2, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header Navigation */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="font-bold text-xl tracking-tight">
              HTCJ <span className="text-green-400">//</span> Admin
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">Dashboard</Link>
              <Link href="/analytics" className="text-gray-400 hover:text-white transition-colors">Analytics</Link>
              <Link href="/admin/ai" className="text-gray-400 hover:text-white transition-colors">AI Insights</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {/* Play Game Link */}
            <a 
              href="https://htcjgame.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 hover:bg-green-500/20 hover:border-green-500/50 transition-all text-sm font-medium"
            >
              <Gamepad2 size={16} />
              Play Game
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}