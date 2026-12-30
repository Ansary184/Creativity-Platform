import React, { useMemo } from 'react';
import { Search, SlidersHorizontal, RotateCcw, Compass } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  GOVERNORATES,
  Governorate,
  SortOption,
  Talent,
} from '../types';
import { CategoryIcon } from './CategoryIcon';
import { TalentCard } from './TalentCard';

interface ExploreViewProps {
  approvedTalents: Talent[];
  likedIds: string[];
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  selectedGovernorate: Governorate | 'all';
  sortBy: SortOption;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: CategoryId | 'all') => void;
  onGovernorateChange: (value: Governorate | 'all') => void;
  onSortChange: (value: SortOption) => void;
  onResetFilters: () => void;
  onToggleLike: (id: string) => void;
  onSelectTalent: (id: string) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  approvedTalents,
  likedIds,
  searchQuery,
  selectedCategory,
  selectedGovernorate,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onGovernorateChange,
  onSortChange,
  onResetFilters,
  onToggleLike,
  onSelectTalent,
}) => {
  const filteredTalents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = approvedTalents.filter((talent) => {
      if (selectedCategory !== 'all' && talent.category !== selectedCategory) {
        return false;
      }
      if (
        selectedGovernorate !== 'all' &&
        talent.governorate !== selectedGovernorate
      ) {
        return false;
      }
      if (q) {
        const searchableText = [
          talent.title,
          talent.creatorName,
          talent.summary,
          talent.governorate,
          talent.creatorBio,
          ...(talent.materials || []),
          ...(talent.techStack || []),
          talent.literaryGenre || '',
        ]
          .join(' ')
          .toLowerCase();

        if (!searchableText.includes(q)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'most_appreciated') {
        return b.appreciations - a.appreciations;
      }
      if (sortBy === 'featured') {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.createdAt.localeCompare(a.createdAt);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [
    approvedTalents,
    searchQuery,
    selectedCategory,
    selectedGovernorate,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'all' ||
    selectedGovernorate !== 'all' ||
    sortBy !== 'newest';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
          استكشف المواهب
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
          ابحث وفلتر بين الأعمال المعتمدة لشباب الصعيد حسب القسم والمحافظة
          والمهارة.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        {/* Top Row: Search + Governorate + Sort */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث بالاسم، عنوان العمل، الوصف، أو التقنية..."
              aria-label="بحث في المواهب"
              className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] pr-10 pl-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/80 focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="gov-filter" className="sr-only">
              فلتر المحافظة
            </label>
            <select
              id="gov-filter"
              value={selectedGovernorate}
              onChange={(e) =>
                onGovernorateChange(e.target.value as Governorate | 'all')
              }
              className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            >
              <option value="all">جميع محافظات الصعيد (8)</option>
              {GOVERNORATES.map((gov) => (
                <option key={gov} value={gov}>
                  محافظة {gov}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="sort-filter" className="sr-only">
              ترتيب النتائج
            </label>
            <select
              id="sort-filter"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            >
              <option value="newest">الترتيب: الأحدث</option>
              <option value="most_appreciated">الترتيب: الأكثر تقديراً</option>
              <option value="featured">الترتيب: المميزة أولاً</option>
            </select>
          </div>
        </div>

        {/* Category Interactive Filter Bar */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 pt-1"
          role="tablist"
          aria-label="تصفية حسب القسم"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border border-[var(--border-soft)] hover:text-[var(--text-primary)]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>الكل</span>
            <span className="tabular-nums opacity-80">
              ({approvedTalents.length})
            </span>
          </button>

          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const catCount = approvedTalents.filter(
              (t) => t.category === cat.id
            ).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border border-[var(--border-soft)] hover:text-[var(--text-primary)]'
                }`}
              >
                <CategoryIcon category={cat.id} className="h-4 w-4" />
                <span>{cat.name}</span>
                <span className="tabular-nums opacity-80">({catCount})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Summary Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-[var(--text-secondary)]">
          عرض{' '}
          <strong className="font-bold tabular-nums text-[var(--text-primary)]">
            {filteredTalents.length}
          </strong>{' '}
          من أصل{' '}
          <strong className="font-bold tabular-nums text-[var(--text-primary)]">
            {approvedTalents.length}
          </strong>{' '}
          موهبة معتمدة
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-[var(--color-secondary)] hover:bg-[var(--bg-subtle)] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>إعادة ضبط الفلاتر</span>
          </button>
        )}
      </div>

      {/* Results Grid or Empty State */}
      {filteredTalents.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTalents.map((talent) => (
            <TalentCard
              key={talent.id}
              talent={talent}
              isLiked={likedIds.includes(talent.id)}
              onToggleLike={onToggleLike}
              onSelect={onSelectTalent}
            />
          ))}
        </div>
      ) : (
        <div className="surface-card flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--color-primary)]">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
            لم نعثر على مواهب مطابقة لخيارات البحث
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-[var(--text-secondary)]">
            جرّب استخدام كلمات مفتاحية أبسط أو اختيار محافظة أو قسم آخر لاستكشاف
            المزيد من إبداعات شباب الصعيد.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>إعادة ضبط الفلاتر</span>
          </button>
        </div>
      )}
    </div>
  );
};
