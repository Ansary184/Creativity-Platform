import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  Heart,
  Layers,
  Lock,
  Mail,
  MapPin,
  Maximize2,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import {
  CONTACT_REASONS,
  ContactReason,
  Talent,
  formatArabicDate,
  getCategoryName,
} from '../types';
import { ArtworkPreview } from './ArtworkPreview';
import { CategoryIcon } from './CategoryIcon';

interface TalentDetailViewProps {
  talent: Talent;
  isLiked: boolean;
  onBack: () => void;
  onToggleLike: (id: string) => void;
  onCopyLink: (id: string) => void;
  onSubmitContactRequest: (payload: {
    talentId: string;
    talentTitle: string;
    creatorName: string;
    senderName: string;
    senderContact: string;
    reason: ContactReason;
    message: string;
  }) => void;
}

export const TalentDetailView: React.FC<TalentDetailViewProps> = ({
  talent,
  isLiked,
  onBack,
  onToggleLike,
  onCopyLink,
  onSubmitContactRequest,
}) => {
  // Lightbox for Art & Crafts
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Literature Reader Font Size Control
  const [readerFontSize, setReaderFontSize] = useState<number>(18);

  // Safe Contact Modal state
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [reason, setReason] = useState<ContactReason>('تشجيع');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  // Coding Demo / Source Preview Modal
  const [demoLinkModal, setDemoLinkModal] = useState<{
    label: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setContactModalOpen(false);
        setDemoLinkModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderContact.trim() || !message.trim()) {
      setFormError('يرجى استكمال الاسم ووسيلة التواصل ونص الرسالة قبل الإرسال.');
      return;
    }
    setFormError('');
    onSubmitContactRequest({
      talentId: talent.id,
      talentTitle: talent.title,
      creatorName: talent.creatorName,
      senderName: senderName.trim(),
      senderContact: senderContact.trim(),
      reason,
      message: message.trim(),
    });
    setSenderName('');
    setSenderContact('');
    setReason('تشجيع');
    setMessage('');
    setContactModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>العودة إلى المواهب</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <span>{getCategoryName(talent.category)}</span>
          <span aria-hidden="true">·</span>
          <span>{talent.governorate}</span>
          <span aria-hidden="true">·</span>
          <span>{formatArabicDate(talent.createdAt)}</span>
        </div>
      </div>

      {/* Main Content 2-Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Primary Work Display Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Header Block */}
          <div className="surface-card rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 font-bold text-[var(--color-primary)]">
                <CategoryIcon category={talent.category} className="h-4 w-4" />
                <span>{getCategoryName(talent.category)}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>محافظة {talent.governorate}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>نُشر في {formatArabicDate(talent.createdAt)}</span>
            </div>

            <h1 className="mt-3 text-balance text-2xl sm:text-3xl font-extrabold leading-snug text-[var(--text-primary)]">
              {talent.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {talent.summary}
            </p>
          </div>

          {/* ================= DYNAMIC CATEGORY SHOWCASE ================= */}

          {/* 1) Art & Crafts Showcase */}
          {(talent.category === 'art' || talent.category === 'crafts') && (
            <div className="surface-card overflow-hidden rounded-2xl">
              <div className="relative">
                <ArtworkPreview
                  talent={talent}
                  aspectClass="aspect-[16/10]"
                  detailed
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-4 left-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--bg-surface)]/95 px-4 py-2 text-xs font-bold text-[var(--text-primary)] shadow-md border border-[var(--border-soft)] hover:border-[var(--color-primary)] transition-colors"
                >
                  <Maximize2 className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                  <span>تكبير المعاينة</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6 border-t border-[var(--border-soft)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-primary)]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>الخامات والتقنيات المستخدمة</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {talent.materials && talent.materials.length > 0
                      ? talent.materials.join(' · ')
                      : 'خامات فنية وحرفية يدوية متنوعة'}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-secondary)]">
                    <Ruler className="h-4 w-4" aria-hidden="true" />
                    <span>الأبعاد والمدة المستغرقة</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {talent.dimensionsOrDuration || 'عمل يدوي أصلي'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 2) Writing & Literature Calm Reader */}
          {talent.category === 'writing' && (
            <div className="surface-card overflow-hidden rounded-2xl">
              {/* Reader Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] bg-[var(--bg-subtle)]/50 px-5 py-3.5">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--color-primary)]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>{talent.literaryGenre || 'عمل أدبي'}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      وقت القراءة التقديري: {talent.readingTimeMinutes || 2}{' '}
                      دقائق
                    </span>
                  </span>
                </div>

                {/* Font Size Controls */}
                <div
                  className="flex items-center gap-1.5"
                  aria-label="التحكم في حجم خط القراءة"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setReaderFontSize((prev) => Math.max(15, prev - 2))
                    }
                    disabled={readerFontSize <= 15}
                    aria-label="تصغير حجم الخط"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--color-primary)] disabled:opacity-40 transition-colors"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[44px] text-center text-xs font-bold tabular-nums text-[var(--text-secondary)]">
                    {readerFontSize}px
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setReaderFontSize((prev) => Math.min(26, prev + 2))
                    }
                    disabled={readerFontSize >= 26}
                    aria-label="تكبير حجم الخط"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--color-primary)] disabled:opacity-40 transition-colors"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Comfortable Reading Surface */}
              <div className="bg-[#FAF7F1] dark:bg-[#14202E] px-6 py-8 sm:px-10 sm:py-10">
                <div
                  className="mx-auto max-w-[65ch] space-y-5 font-medium text-[var(--text-primary)] transition-all"
                  style={{
                    fontSize: `${readerFontSize}px`,
                    lineHeight: 1.95,
                  }}
                >
                  {(talent.literaryText || talent.summary)
                    .split('\n\n')
                    .map((paragraph, idx) => (
                      <p key={idx} className="whitespace-pre-line">
                        {paragraph}
                      </p>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* 3) Coding & Innovation Showcase */}
          {talent.category === 'coding' && (
            <div className="space-y-5">
              <div className="surface-card overflow-hidden rounded-2xl">
                <ArtworkPreview
                  talent={talent}
                  aspectClass="aspect-[16/9]"
                  detailed
                />
              </div>

              <div className="surface-card rounded-2xl p-5 sm:p-7 space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h2 className="text-sm font-extrabold text-[var(--color-secondary)]">
                      المشكلة المستهدفة
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {talent.problemStatement ||
                        'تطوير أداة عملية تخدم المجتمع المحلي بأسلوب مبسط وسريع.'}
                    </p>
                  </div>

                  <div>
                    <h2 className="text-sm font-extrabold text-[var(--color-primary)]">
                      الحل والابتكار المقترح
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {talent.solutionSummary || talent.summary}
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="border-t border-[var(--border-soft)] pt-5">
                  <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                    التقنيات المستخدمة
                  </h2>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[var(--color-primary)]">
                    {(talent.techStack && talent.techStack.length > 0
                      ? talent.techStack
                      : ['Web Technologies']
                    ).map((tech, index, arr) => (
                      <React.Fragment key={tech}>
                        <span className="font-mono text-xs sm:text-sm">
                          {tech}
                        </span>
                        {index < arr.length - 1 && (
                          <span
                            className="text-[var(--text-secondary)] opacity-50"
                            aria-hidden="true"
                          >
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Demo & Source Links */}
                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-soft)] pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setDemoLinkModal({
                        label: 'رابط المعاينة التجريبية للمشروع',
                        url:
                          talent.demoUrl ||
                          'https://demo.ibdaa-upper-egypt.example/project-preview',
                      })
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>معاينة المشروع (رابط تجريبي)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setDemoLinkModal({
                        label: 'رابط الشفرة المصدرية (مستودع تجريبي)',
                        url:
                          talent.sourceUrl ||
                          'https://github.com/ibdaa-youth-demo/project-source',
                      })
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-5 py-2.5 text-sm font-bold text-[var(--text-primary)] hover:border-[var(--color-primary)] transition-colors"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    <span>عرض المصدر (رابط تجريبي)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Column: Creator Profile + Interactive Actions */}
        <aside className="space-y-5 lg:col-span-4 lg:sticky lg:top-22">
          {/* Creator Card */}
          <div className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--color-primary)]">
                  <User className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                    {talent.creatorName}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {talent.governorate} · {talent.ageGroup}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[var(--color-primary)]">
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>موهبة معتمدة</span>
              {talent.guardianConsent && (
                <>
                  <span aria-hidden="true" className="text-[var(--text-secondary)]">
                    ·
                  </span>
                  <span className="text-[var(--text-secondary)] font-medium">
                    بموافقة ولي الأمر
                  </span>
                </>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {talent.creatorBio}
            </p>
          </div>

          {/* Actions Card */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-3">
            <button
              type="button"
              onClick={() => onToggleLike(talent.id)}
              aria-pressed={isLiked}
              className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                isLiked
                  ? 'bg-[var(--color-secondary)] text-white'
                  : 'border border-[var(--border-soft)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isLiked ? 'تم التقدير' : 'تقدير العمل'}</span>
              <span className="tabular-nums">({talent.appreciations})</span>
            </button>

            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>طلب تواصل آمن</span>
            </button>

            <button
              type="button"
              onClick={() => onCopyLink(talent.id)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>نسخ رابط العمل</span>
            </button>

            <div className="flex items-start gap-2 pt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
              <span>
                لا تُعرض أرقام الهواتف أو البريد الشخصي للمواهب حفاظاً على
                الخصوصية وسلامة الشباب والناشئين.
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* ================= LIGHTBOX MODAL (Art & Crafts) ================= */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`معاينة مكبرة — ${talent.title}`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="animate-modal-in relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-soft)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-soft)] px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                  {talent.title}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {talent.creatorName} · {talent.governorate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--text-on-primary)] transition-colors"
                aria-label="إغلاق المعاينة المكبرة"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-[var(--bg-canvas)]">
              <div className="overflow-hidden rounded-xl border border-[var(--border-soft)]">
                <ArtworkPreview
                  talent={talent}
                  aspectClass="aspect-[16/10]"
                  detailed
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SAFE CONTACT MODAL ================= */}
      {contactModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="safe-contact-title"
          onClick={() => setContactModalOpen(false)}
        >
          <div
            className="animate-modal-in my-auto w-full max-w-lg rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="safe-contact-title"
                  className="text-lg font-extrabold text-[var(--text-primary)]"
                >
                  طلب تواصل آمن
                </h2>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  بخصوص عمل «{talent.title}» — للموهبة {talent.creatorName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContactModalOpen(false)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                aria-label="إغلاق النافذة"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-soft)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                aria-hidden="true"
              />
              <span>
                حفاظاً على خصوصية الشباب والقُصّر، لا تُعرض أرقام التواصل مباشرة.
                يصل طلبك أولاً إلى لوحة الإشراف لمراجعته ثم توصيله للموهبة أو
                ولي الأمر بشكل آمن.
              </span>
            </div>

            <form onSubmit={handleContactSubmit} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                >
                  اسمك أو الجهة الداعمة
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="مثال: أ. كريم عبد الله — مبادرة دعم الشباب"
                  className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-channel"
                  className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                >
                  وسيلة التواصل الخاصة بك (تُراجع إدارياً فقط)
                </label>
                <input
                  id="contact-channel"
                  type="text"
                  required
                  value={senderContact}
                  onChange={(e) => setSenderContact(e.target.value)}
                  placeholder="البريد الإلكتروني أو رقم الهاتف"
                  className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-reason"
                  className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                >
                  سبب التواصل
                </label>
                <select
                  id="contact-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value as ContactReason)}
                  className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                >
                  {CONTACT_REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                >
                  نص الرسالة
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="اكتب رسالة واضحة ومحترمة توضح تفاصيل التشجيع أو الفرصة المقترحة..."
                  className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="text-xs font-semibold text-[var(--color-secondary)]">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setContactModalOpen(false)}
                  className="min-h-[42px] rounded-xl border border-[var(--border-soft)] px-4 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] rounded-xl bg-[var(--color-primary)] px-5 py-2 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
                >
                  إرسال الطلب للمراجعة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= CODING DEMO LINK PREVIEW MODAL ================= */}
      {demoLinkModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={demoLinkModal.label}
          onClick={() => setDemoLinkModal(null)}
        >
          <div
            className="animate-modal-in w-full max-w-md rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                {demoLinkModal.label}
              </h2>
              <button
                type="button"
                onClick={() => setDemoLinkModal(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                aria-label="إغلاق"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              هذا رابط تجريبي توضيحي ضمن بيانات العرض الأولية للمنصة. عند
              إضافة مشروع جديد عبر صفحة «شارك موهبتك»، يظهر الرابط الفعلي الذي
              يدخله صاحب المشروع بعد المراجعة.
            </p>

            <div
              dir="ltr"
              className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-left font-mono text-xs text-[var(--color-primary)]"
            >
              {demoLinkModal.url}
            </div>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(demoLinkModal.url).catch(() => {});
                  }
                  setDemoLinkModal(null);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-xs font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>نسخ الرابط وإغلاق</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
