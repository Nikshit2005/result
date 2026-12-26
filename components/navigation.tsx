'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  FileText,
  BarChart3,
  ClipboardList,
  Bell
} from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Hall Tickets', href: '/hall-tickets', icon: FileText },
    { name: 'Results', href: '/results', icon: BarChart3 },
    { name: 'Transcripts', href: '/transcripts', icon: ClipboardList },
    { name: 'Notifications', href: '/notifications', icon: Bell },
  ];

  return (
    <>
      <div className="h-4 bg-gradient-to-r from-orange-400 via-yellow-400 to-teal-400"></div>

      <nav className="bg-gray-100 border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-center gap-4 py-4 flex-wrap">

            {navItems.map((item) => {
              const Icon = item.icon;

              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded font-bold transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-600'
                      : 'text-black hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5 stroke-[2.5]" />

                  <span>{item.name}</span>

                  {item.name === 'Notifications' && (
                    <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded ml-1">
                      NEW
                    </span>
                  )}
                </Link>
              );
            })}

          </div>
        </div>
      </nav>
    </>
  );
}