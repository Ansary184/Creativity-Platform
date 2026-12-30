import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActiveView,
  CategoryId,
  ContactReason,
  ContactRequest,
  ContactRequestStatus,
  Governorate,
  SortOption,
  Talent,
  ToastMessage,
} from './types';
import { SEED_CONTACT_REQUESTS, SEED_TALENTS } from './data/seedData';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ExploreView } from './components/ExploreView';
import { TalentDetailView } from './components/TalentDetailView';
import { SubmitTalentView } from './components/SubmitTalentView';
import { ModerationView } from './components/ModerationView';
import { AboutView } from './components/AboutView';
import { ToastContainer } from './components/ToastContainer';
import { Logo } from './components/Logo';

const STORAGE_KEYS = {
  TALENTS: 'ibdaa_upper_egypt_talents_v1',
  CONTACTS: 'ibdaa_upper_egypt_contacts_v1',
  LIKES: 'ibdaa_upper_egypt_likes_v1',
  THEME: 'ibdaa_upper_egypt_theme_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  // Persisted State
  const [talents, setTalents] = useState<Talent[]>(() => {
    const stored = readStorage<Talent[] | null>(STORAGE_KEYS.TALENTS, null);
    return Array.isArray(stored) && stored.length > 0 ? stored : SEED_TALENTS;
  });

  const [contactRequests, setContactRequests] = useState<ContactRequest[]>(
    () => {
      const stored = readStorage<ContactRequest[] | null>(
        STORAGE_KEYS.CONTACTS,
        null
      );
      return Array.isArray(stored) ? stored : SEED_CONTACT_REQUESTS;
    }
  );

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    const stored = readStorage<string[]>(STORAGE_KEYS.LIKES, []);
    return Array.isArray(stored) ? stored : [];
  });

  // Default Light Mode, persisted in localStorage
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.THEME) === 'dark';
    } catch {
      return false;
    }
  });

  // Navigation & Filter State
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [previousView, setPreviousView] = useState<ActiveView>('explore');
  const [selectedTalentId, setSelectedTalentId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    'all'
  );
  const [selectedGovernorate, setSelectedGovernorate] = useState<
    Governorate | 'all'
  >('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Sync dark mode class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.THEME,
        isDark ? 'dark' : 'light'
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  // Persist data changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.TALENTS,
        JSON.stringify(talents)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [talents]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.CONTACTS,
        JSON.stringify(contactRequests)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [contactRequests]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.LIKES, JSON.stringify(likedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [likedIds]);

  // Support deep linking via URL hash (#talent/<id>)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#talent/')) {
        const id = decodeURIComponent(hash.replace('#talent/', ''));
        const exists = talents.some(
          (t) => t.id === id && t.status === 'approved'
        );
        if (exists) {
          setSelectedTalentId(id);
          setActiveView('detail');
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [talents]);

  const approvedTalents = useMemo(
    () => talents.filter((t) => t.status === 'approved'),
    [talents]
  );

  const pendingModerationCount = useMemo(() => {
    const pendingWorks = talents.filter((t) => t.status === 'pending').length;
    const newContacts = contactRequests.filter(
      (c) => c.status === 'new'
    ).length;
    return pendingWorks + newContacts;
  }, [talents, contactRequests]);

  const selectedTalent = useMemo(
    () => talents.find((t) => t.id === selectedTalentId) || null,
    [talents, selectedTalentId]
  );

  // Navigation Handlers
  const navigateTo = useCallback((view: ActiveView) => {
    setActiveView(view);
    if (view !== 'detail') {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenExplore = useCallback(
    (category: CategoryId | 'all' = 'all', query?: string) => {
      setSelectedCategory(category);
      if (typeof query === 'string') {
        setSearchQuery(query);
      }
      navigateTo('explore');
    },
    [navigateTo]
  );

  const handleSelectTalent = useCallback(
    (id: string) => {
      if (activeView !== 'detail') {
        setPreviousView(activeView);
      }
      setSelectedTalentId(id);
      setActiveView('detail');
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}#talent/${encodeURIComponent(id)}`
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeView]
  );

  const handleResetExploreFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedGovernorate('all');
    setSortBy('newest');
  }, []);

  // Interaction Handlers
  const handleToggleLike = useCallback(
    (id: string) => {
      const alreadyLiked = likedIds.includes(id);
      setLikedIds((prev) =>
        alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]
      );
      setTalents((prev) =>
        prev.map((talent) => {
          if (talent.id !== id) return talent;
          return {
            ...talent,
            appreciations: Math.max(
              0,
              talent.appreciations + (alreadyLiked ? -1 : 1)
            ),
          };
        })
      );
      pushToast(
        alreadyLiked ? 'تم إلغاء التقدير عن العمل.' : 'تم تسجيل تقديرك للعمل.',
        'info'
      );
    },
    [likedIds, pushToast]
  );

  const handleCopyTalentLink = useCallback(
    (id: string) => {
      const shareUrl = `${window.location.origin}${window.location.pathname}#talent/${encodeURIComponent(id)}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(shareUrl)
          .then(() => pushToast('تم نسخ رابط العمل بنجاح.', 'success'))
          .catch(() => pushToast('تم تجهيز رابط العمل للمشاركة.', 'info'));
      } else {
        pushToast('تم تجهيز رابط العمل للمشاركة.', 'info');
      }
    },
    [pushToast]
  );

  const handleSubmitContactRequest = useCallback(
    (payload: {
      talentId: string;
      talentTitle: string;
      creatorName: string;
      senderName: string;
      senderContact: string;
      reason: ContactReason;
      message: string;
    }) => {
      const newReq: ContactRequest = {
        id: `contact-${Date.now()}`,
        ...payload,
        status: 'new',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setContactRequests((prev) => [newReq, ...prev]);
      pushToast(
        'تم إرسال طلب التواصل الآمن إلى لوحة المشرف بانتظار المراجعة.',
        'success'
      );
    },
    [pushToast]
  );

  const handleSubmitTalent = useCallback(
    (newTalent: Talent) => {
      setTalents((prev) => [newTalent, ...prev]);
      pushToast('تم استلام عملك وإضافته لقائمة المراجعة بنجاح.', 'success');
    },
    [pushToast]
  );

  // Moderation Handlers
  const handleApproveTalent = useCallback(
    (id: string, note: string) => {
      setTalents((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, status: 'approved', moderatorNote: note || undefined }
            : t
        )
      );
      pushToast('تم اعتماد العمل ونشره فوراً في الرئيسية والاستكشاف.', 'success');
    },
    [pushToast]
  );

  const handleRejectTalent = useCallback(
    (id: string, note: string) => {
      setTalents((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, status: 'rejected', moderatorNote: note || undefined }
            : t
        )
      );
      pushToast('تم رفض العمل وحفظ ملاحظة المراجعة.', 'warning');
    },
    [pushToast]
  );

  const handleToggleFeatured = useCallback(
    (id: string) => {
      let nextFeatured = false;
      setTalents((prev) =>
        prev.map((t) => {
          if (t.id !== id) return t;
          nextFeatured = !t.featured;
          return { ...t, featured: nextFeatured };
        })
      );
      pushToast(
        nextFeatured
          ? 'تمت إضافة العمل إلى قائمة المواهب المميزة.'
          : 'تمت إزالة التمييز عن العمل.',
        'info'
      );
    },
    [pushToast]
  );

  const handleUpdateContactStatus = useCallback(
    (id: string, status: ContactRequestStatus) => {
      setContactRequests((prev) =>
        prev.map((req) => (req.id === id ? { ...req, status } : req))
      );
      const label =
        status === 'new'
          ? 'جديد'
          : status === 'reviewed'
            ? 'تمت المراجعة'
            : 'تم التوصيل';
      pushToast(`تم تحديث حالة طلب التواصل إلى «${label}».`, 'success');
    },
    [pushToast]
  );

  const handleResetDemoData = useCallback(() => {
    setTalents(SEED_TALENTS);
    setContactRequests(SEED_CONTACT_REQUESTS);
    setLikedIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.TALENTS);
      window.localStorage.removeItem(STORAGE_KEYS.CONTACTS);
      window.localStorage.removeItem(STORAGE_KEYS.LIKES);
    } catch {
      // Ignore storage errors
    }
    pushToast('تمت إعادة ضبط البيانات التجريبية الأصلية بنجاح.', 'info');
  }, [pushToast]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Header
        activeView={activeView}
        onNavigate={navigateTo}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        pendingModerationCount={pendingModerationCount}
      />

      {/* Main Content Container (pb-20 on mobile to clear fixed bottom bar) */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-24 sm:px-6 sm:pt-8 md:pb-14 lg:px-8">
        {activeView === 'home' && (
          <HomeView
            approvedTalents={approvedTalents}
            likedIds={likedIds}
            onToggleLike={handleToggleLike}
            onSelectTalent={handleSelectTalent}
            onOpenExplore={handleOpenExplore}
            onOpenSubmit={() => navigateTo('submit')}
          />
        )}

        {activeView === 'explore' && (
          <ExploreView
            approvedTalents={approvedTalents}
            likedIds={likedIds}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            selectedGovernorate={selectedGovernorate}
            sortBy={sortBy}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onGovernorateChange={setSelectedGovernorate}
            onSortChange={setSortBy}
            onResetFilters={handleResetExploreFilters}
            onToggleLike={handleToggleLike}
            onSelectTalent={handleSelectTalent}
          />
        )}

        {activeView === 'detail' && selectedTalent && (
          <TalentDetailView
            talent={selectedTalent}
            isLiked={likedIds.includes(selectedTalent.id)}
            onBack={() =>
              navigateTo(previousView === 'detail' ? 'explore' : previousView)
            }
            onToggleLike={handleToggleLike}
            onCopyLink={handleCopyTalentLink}
            onSubmitContactRequest={handleSubmitContactRequest}
          />
        )}

        {activeView === 'detail' && !selectedTalent && (
          <div className="surface-card rounded-2xl p-10 text-center">
            <p className="text-base font-bold text-[var(--text-primary)]">
              لم يتم العثور على الموهبة المطلوبة
            </p>
            <button
              type="button"
              onClick={() => navigateTo('explore')}
              className="mt-4 inline-flex min-h-[42px] items-center rounded-xl bg-[var(--color-primary)] px-5 py-2 text-sm font-bold text-[var(--text-on-primary)]"
            >
              العودة إلى استكشف المواهب
            </button>
          </div>
        )}

        {activeView === 'submit' && (
          <SubmitTalentView
            onSubmitTalent={handleSubmitTalent}
            onGoToExplore={() => navigateTo('explore')}
            onGoToModeration={() => navigateTo('moderation')}
          />
        )}

        {activeView === 'moderation' && (
          <ModerationView
            talents={talents}
            contactRequests={contactRequests}
            onApproveTalent={handleApproveTalent}
            onRejectTalent={handleRejectTalent}
            onToggleFeatured={handleToggleFeatured}
            onUpdateContactStatus={handleUpdateContactStatus}
            onResetDemoData={handleResetDemoData}
            onInspectTalent={handleSelectTalent}
          />
        )}

        {activeView === 'about' && (
          <AboutView
            onOpenExplore={() => navigateTo('explore')}
            onOpenSubmit={() => navigateTo('submit')}
          />
        )}
      </main>

      {/* Quiet, Clean Footer */}
      <footer className="hidden md:block border-t border-[var(--border-soft)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Logo size={28} />
            <span className="text-sm font-bold text-[var(--text-primary)]">
              منصة الإبداع — مواهب شباب الصعيد
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[var(--text-secondary)]">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="hover:text-[var(--color-primary)] transition-colors"
            >
              الرئيسية
            </button>
            <button
              type="button"
              onClick={() => navigateTo('explore')}
              className="hover:text-[var(--color-primary)] transition-colors"
            >
              استكشف المواهب
            </button>
            <button
              type="button"
              onClick={() => navigateTo('submit')}
              className="hover:text-[var(--color-primary)] transition-colors"
            >
              شارك موهبتك
            </button>
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className="hover:text-[var(--color-primary)] transition-colors"
            >
              عن المنصة والأمان
            </button>
            <button
              type="button"
              onClick={() => navigateTo('moderation')}
              className="hover:text-[var(--color-primary)] transition-colors"
            >
              لوحة المشرف
            </button>
          </div>
        </div>
      </footer>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
