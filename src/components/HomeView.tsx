import React, { useState } from 'react';
import {
  Search,
  ArrowLeft,
  Send,
  ShieldCheck,
  Share2,
  MapPin,
  Layers,
  Award,
  Heart,
} from 'lucide-react';
import { CATEGORIES, CategoryId, GOVERNORATES, Talent } from '../types';
import { CategoryIcon } from './CategoryIcon';
import { TalentCard } from './TalentCard';

interface HomeViewProps {
  approvedTalents: Talent[];
  likedIds: string[];
  onToggleLike: (id: string) => void;
  onSelectTalent: (id: string) => void;
  onOpenExplore: (category?: CategoryId | 'all', searchQuery?: string) => void;
  onOpenSubmit: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  approvedTalents,
  likedIds,
  onToggleLike,
  onSelectTalent,
  onOpenExplore,
  onOpenSubmit,
}) => {
  const [heroSearch, setHeroSearch] = useState('');

  // Live computed metrics from actual approved talents
  const approvedCount = approvedTalents.length;
  const representedGovernoratesCount = new Set(
    approvedTalents.map((t) => t.governorate)
  ).size;
  const totalAppreciations = approvedTalents.reduce(
    (sum, t) => sum + t.appreciations,
    0
  );

  const featuredTalents = approvedTalents
    .filter((t) => t.featured)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);

  const latestTalents = [...approvedTalents]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 6);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenExplore('all', heroSearch.trim());
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* 1. Calm, Impactful Hero Section + Live Calculated Statistics Panel */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Hero Copy & Quick Search */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-semibold text-[var(--color-secondary)]">
            مواهب شباب الصعيد · من الفيوم حتى أسوان
          </p>

          <h1 className="mt-3 text-balance text-3xl font-extrabold leading-[1.28] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
            مساحة حرة وآمنة لإبراز إبداع شباب الصعيد ومواهبهم الأصيلة
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            منصة مجانية تجمع أعمال الشباب والناشئين في صعيد مصر داخل أربعة أقسام
            موحدة، مع مراجعة بشرية لجودة المحتوى وآلية تواصل آمن تحمي الخصوصية.
          </p>

          {/* Quick Search Bar */}
          <form
            onSubmit={handleQuickSearch}
            className="mt-6 flex flex-col gap-2.5 sm:flex-row"
            role="search"
            aria-label="بحث سريع في المواهب"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="ابحث بالاسم أو العمل أو المحافظة أو المهارة..."
                className="h-12 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] pr-11 pl-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/80 focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--color-primary)] px-6 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              بحث في المواهب
            </button>
          </form>

          {/* Primary & Secondary CTAs */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenExplore('all', '')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors whitespace-nowrap"
            >
              <span>استكشف المواهب</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenSubmit}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-6 py-2.5 text-sm font-bold text-[var(--text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors whitespace-nowrap"
            >
              <span>شارك موهبتك</span>
            </button>
          </div>
        </div>

        {/* Live Calculated Statistics Card */}
        <aside className="surface-card flex flex-col justify-between rounded-[20px] p-6 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                أرقام المنصة الحيّة
              </h2>
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                تحديث تلقائي
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              إحصائيات محسوبة فعلياً من الأعمال المعتمدة المنشورة على المنصة.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[var(--bg-canvas)] p-4 border border-[var(--border-soft)]">
                <div className="flex items-center justify-between text-[var(--color-primary)]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    معتمد
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
                  {approvedCount}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                  موهبة معتمدة
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--bg-canvas)] p-4 border border-[var(--border-soft)]">
                <div className="flex items-center justify-between text-[var(--color-secondary)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                    من {GOVERNORATES.length}
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
                  {representedGovernoratesCount}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                  محافظة ممثلة
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--bg-canvas)] p-4 border border-[var(--border-soft)]">
                <div className="flex items-center justify-between text-[var(--color-accent)]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    موحدة
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
                  {CATEGORIES.length}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                  أقسام إبداعية
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--bg-canvas)] p-4 border border-[var(--border-soft)]">
                <div className="flex items-center justify-between text-[var(--color-secondary)]">
                  <Heart className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    تفاعل
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
                  {totalAppreciations}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[var(--text-secondary)]">
                  إجمالي التقديرات
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2.5 border-t border-[var(--border-soft)] pt-4 text-xs text-[var(--text-secondary)]">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
              aria-hidden="true"
            />
            <span>
              جميع الأعمال تُراجع قبل النشر، ولا تُعرض بيانات التواصل الشخصية
              للعلن.
            </span>
          </div>
        </aside>
      </section>

      {/* 2. Four Unified Categories Grid (2x2 on mobile, 4 columns on desktop) */}
      <section aria-labelledby="categories-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="categories-heading"
              className="text-2xl font-extrabold text-[var(--text-primary)]"
            >
              الأقسام الأربعة الموحدة
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              اختر مجالاً لاستكشاف إبداعات شباب الصعيد المصنفة داخله.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const count = approvedTalents.filter(
              (t) => t.category === category.id
            ).length;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onOpenExplore(category.id, '')}
                className="group surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-4 sm:p-5 text-right"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--text-on-primary)] transition-colors">
                      <CategoryIcon category={category.id} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold tabular-nums text-[var(--text-secondary)]">
                      {count} {count === 1 ? 'موهبة' : count === 2 ? 'موهبتان' : 'مواهب'}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                    {category.name}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                    {category.shortDescription}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[var(--color-primary)]">
                  <span>تصفح القسم</span>
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Talents */}
      {featuredTalents.length > 0 && (
        <section aria-labelledby="featured-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="featured-heading"
                className="text-2xl font-extrabold text-[var(--text-primary)]"
              >
                مواهب مميزة
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                أعمال مختارة تعكس تنوع المهارات والابتكار في محافظات الصعيد.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenExplore('all', '')}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[var(--color-primary)] hover:underline whitespace-nowrap"
            >
              <span>عرض جميع المواهب</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTalents.map((talent) => (
              <TalentCard
                key={talent.id}
                talent={talent}
                isLiked={likedIds.includes(talent.id)}
                onToggleLike={onToggleLike}
                onSelect={onSelectTalent}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. Latest Approved Works */}
      <section aria-labelledby="latest-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="latest-heading"
              className="text-2xl font-extrabold text-[var(--text-primary)]"
            >
              أحدث الأعمال المعتمدة
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              أحدث ما أبدعه شباب الصعيد وتمت مراجعته واعتماده للنشر.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenExplore('all', '')}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[var(--color-primary)] hover:underline whitespace-nowrap"
          >
            <span>استكشاف المزيد</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestTalents.map((talent) => (
            <TalentCard
              key={talent.id}
              talent={talent}
              isLiked={likedIds.includes(talent.id)}
              onToggleLike={onToggleLike}
              onSelect={onSelectTalent}
            />
          ))}
        </div>
      </section>

      {/* 5. How the Platform Works in 3 Steps */}
      <section
        aria-labelledby="how-it-works-heading"
        className="surface-card rounded-[20px] p-6 sm:p-8 lg:p-10"
      >
        <div className="max-w-2xl">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-extrabold text-[var(--text-primary)]"
          >
            كيف تعمل المنصة في 3 خطوات
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            رحلة بسيطة وواضحة تضمن جودة الأعمال المعروضة وحماية خصوصية كل شاب
            وناشئ.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex flex-col border-t border-[var(--border-soft)] pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold tabular-nums text-[var(--color-secondary)]">
                01
              </span>
              <Send
                className="h-5 w-5 text-[var(--color-primary)]"
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
              أرسل موهبتك
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              اختر القسم المناسب، أضف تفاصيل عملك وصورته أو نصه الأدبي أو رابط
              مشروعك، مع الإقرار بأصالة العمل.
            </p>
          </div>

          <div className="flex flex-col border-t border-[var(--border-soft)] pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold tabular-nums text-[var(--color-secondary)]">
                02
              </span>
              <ShieldCheck
                className="h-5 w-5 text-[var(--color-primary)]"
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
              مراجعة الجودة والأمان
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              يفحص فريق الإشراف العمل للتأكد من وضوحه وملاءمته، مع التحقق من
              موافقة ولي الأمر لمن هم دون 18 عاماً.
            </p>
          </div>

          <div className="flex flex-col border-t border-[var(--border-soft)] pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold tabular-nums text-[var(--color-secondary)]">
                03
              </span>
              <Share2
                className="h-5 w-5 text-[var(--color-primary)]"
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
              نشر العمل والتواصل الآمن
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              يظهر العمل للجمهور والمهتمين، وتُدار جميع طلبات التشجيع أو التدريب
              أو التعاون عبر القناة الإدارية الآمنة.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
