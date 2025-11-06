"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiSearch, FiPlusSquare, FiMessageCircle, FiUser } from 'react-icons/fi';

const tabs = [
  { href: '/', label: 'Home', icon: FiHome },
  { href: '/search', label: 'Search', icon: FiSearch },
  { href: '/list', label: 'List', icon: FiPlusSquare },
  { href: '/messages', label: 'Messages', icon: FiMessageCircle },
  { href: '/profile', label: 'Profile', icon: FiUser },
];

export function BottomNav() {
  const path = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 z-50">
      <div className="mx-auto max-w-md">
        <ul className="grid grid-cols-5">
          {tabs.map(({ href, label, icon: Icon }) => {
            const active = path === href;
            return (
              <li key={href}>
                <Link href={href} className="flex flex-col items-center justify-center py-3 gap-1 text-xs">
                  <Icon className={`h-6 w-6 ${active ? 'text-himal-600' : 'text-gray-500'}`} aria-hidden="true" />
                  <span className={`${active ? 'text-himal-700 font-medium' : 'text-gray-600'}`}>{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  );
}
