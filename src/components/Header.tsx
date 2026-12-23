import React from 'react';
import { LogOut, User as UserIcon } from 'lucide-react';
import { AppRoute } from '../types/curriculum';
import { User } from '../firebase';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  user: User | null;
  onSignIn: () => void;
  onSignOut: () => void;
  authBusy: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  route,
  onNavigate,
  user,
  onSignIn,
  onSignOut,
  authBusy,
}) => {
  const navItems: { label: string; target: AppRoute; active: boolean }[] = [
    {
      label: 'Formations',
      target: { page: 'home' },
      active: route.page === 'home' || route.page === 'trade' || route.page === 'chapter',
    },
    {
      label: 'Progression',
      target: { page: 'progress' },
      active: route.page === 'progress',
    },
    {
      label: 'Diplômes',
      target: { page: 'diplomas' },
      active: route.page === 'diplomas',
    },
    {
      label: 'Contact',
      target: { page: 'contact' },
      active: route.page === 'contact',
    },
  ];

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 rounded"
        >
          Ivoir’<span className="text-orange-600">Métier</span> Pro
        </button>

        {/* Zone 2: Clean typography navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.target)}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                item.active
                  ? 'text-orange-600'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-orange-600" />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              disabled={authBusy}
              title={`Connecté en tant que ${user.displayName || user.email}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-800 hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <UserIcon className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span className="max-w-[110px] truncate">
                {user.displayName?.split(' ')[0] || 'Compte'}
              </span>
              <LogOut className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              disabled={authBusy}
              className="px-4 py-2 rounded-lg bg-orange-600 text-white text-xs sm:text-sm font-medium hover:bg-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {authBusy ? 'Connexion...' : 'Connexion'}
            </button>
          )}
        </div>
      </div>

      {/* Mobile compact single-line nav strip */}
      <nav
        className="md:hidden flex items-center justify-around border-t border-zinc-100 bg-white px-2"
        aria-label="Navigation mobile"
      >
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onNavigate(item.target)}
            className={`py-2.5 px-2 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
              item.active
                ? 'border-orange-600 text-orange-600'
                : 'border-transparent text-zinc-600'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
