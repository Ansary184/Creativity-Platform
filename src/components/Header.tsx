import React from 'react';
import {
  Home,
  Compass,
  PlusCircle,
  Info,
  ShieldCheck,
  Sun,
  Moon,
} from 'lucide-react';
import { ActiveView } from '../types';
import { Logo } from './Logo';

interface HeaderProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  pendingModerationCount: number;
}

const NAV_ITEMS: {
  id: ActiveView;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'الرئيسية', mobileLabel: 'الرئيسية', icon: Home },
  {
    id: 'explore',
    label: 'استكشف المواهب',
    mobileLabel: 'استكشف',
    icon: Compass,
  },
  {
    id: 'submit',
    label: 'شارك موهبتك',
    mobileLabel: 'شارك',
    icon: PlusCircle,
  },
  { id: 'about', label: 'عن المنصة', mobileLabel: 'عن المنصة', icon: Info },
  {
    id: 'moderation',
    label: 'لوحة المشرف',
    mobileLabel: 'المشرف',
    icon: ShieldCheck,
  },
];

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigate,
  isDark,
  onToggleTheme,
  pendingModerationCount,
}) => {
  const isNavActive = (id: ActiveView) => {
    if (id === 'explore' && activeView === 'detail') return true;
    return activeView === id;
  };

  return (
    <>
      {/* Top Navigation Bar (Desktop 3-zone contract + Compact Mobile bar) */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-soft)] bg-[var(--bg-surface)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-right whitespace-nowrap shrink-0 focus-visible:rounded-xl"
            aria-label="العودة إلى الرئيسية — منصة الإبداع"
          >
            <Logo size={32} />
            <span className="text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
              منصة الإبداع
            </span>
          </button>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-7"
            aria-label="التنقل الرئيسي"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[var(--color-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span>{item.label}</span>
                    {item.id === 'moderation' && pendingModerationCount > 0 && (
                      <span className="tabular-nums text-xs font-bold text-[var(--color-secondary)]">
                        ({pendingModerationCount})
                      </span>
                    )}
                  </span>
                  {active && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Utility Action — Light / Dark Mode Switch */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'
              }
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--color-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  <span className="hidden sm:inline">الوضع الفاتح</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                  <span className="hidden sm:inline">الوضع الداكن</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar (compact 56px height) */}
      <nav
        className="fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-soft)] bg-[var(--bg-surface)]/95 backdrop-blur-md md:hidden"
        aria-label="التنقل السفلي للموبايل"
      >
        <div className="grid h-14 grid-cols-5 items-center px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
                  active
                    ? 'text-[var(--color-primary)] font-bold'
                    : 'text-[var(--text-secondary)] font-medium'
                }`}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" />
                  {item.id === 'moderation' && pendingModerationCount > 0 && (
                    <span className="absolute -top-1 -left-2.5 tabular-nums text-[10px] font-extrabold text-[var(--color-secondary)]">
                      {pendingModerationCount}
                    </span>
                  )}
                </span>
                <span className="text-[11px] leading-none whitespace-nowrap">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
