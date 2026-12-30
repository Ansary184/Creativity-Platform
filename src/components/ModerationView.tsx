import React, { useState } from 'react';
import {
  Award,
  Check,
  Clock,
  Heart,
  Info,
  Mail,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import {
  ContactRequest,
  ContactRequestStatus,
  Talent,
  formatArabicDate,
  getCategoryName,
} from '../types';
import { ArtworkPreview } from './ArtworkPreview';

interface ModerationViewProps {
  talents: Talent[];
  contactRequests: ContactRequest[];
  onApproveTalent: (id: string, note: string) => void;
  onRejectTalent: (id: string, note: string) => void;
  onToggleFeatured: (id: string) => void;
  onUpdateContactStatus: (id: string, status: ContactRequestStatus) => void;
  onResetDemoData: () => void;
  onInspectTalent: (id: string) => void;
}

const CONTACT_STATUS_LABELS: Record<ContactRequestStatus, string> = {
  new: 'جديد',
  reviewed: 'تمت المراجعة',
  connected: 'تم التوصيل',
};

export const ModerationView: React.FC<ModerationViewProps> = ({
  talents,
  contactRequests,
  onApproveTalent,
  onRejectTalent,
  onToggleFeatured,
  onUpdateContactStatus,
  onResetDemoData,
  onInspectTalent,
}) => {
  const [activeTab, setActiveTab] = useState<'works' | 'contacts'>('works');
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const approvedTalents = talents.filter((t) => t.status === 'approved');
  const pendingTalents = talents.filter((t) => t.status === 'pending');
  const rejectedTalents = talents.filter((t) => t.status === 'rejected');
  const newContactsCount = contactRequests.filter(
    (c) => c.status === 'new'
  ).length;
  const totalAppreciations = approvedTalents.reduce(
    (sum, t) => sum + t.appreciations,
    0
  );

  return (
    <div className="space-y-6">
      {/* Demo Mode Transparency Banner */}
      <div className="surface-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-start gap-3">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)]">
              وضع عرض تجريبي لإظهار آلية المراجعة والأمان قبل الربط بخادم فعلي
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              جميع قرارات الاعتماد أو الرفض وحالات التواصل تُحفظ فوراً داخل
              المتصفح وتنعكس مباشرة على المنصة.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setResetConfirmOpen(true)}
          className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-bold text-[var(--text-secondary)] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)] transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>إعادة ضبط البيانات التجريبية</span>
        </button>
      </div>

      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
          لوحة المشرف
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          مراجعة الأعمال المرسلة حديثاً والتحقق من معايير الأمان وإدارة طلبات
          التواصل الآمن.
        </p>
      </div>

      {/* Live KPI Cards */}
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-[var(--color-primary)]">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              إجمالي المعتمدة
            </span>
            <Award className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
            {approvedTalents.length}
          </p>
        </div>

        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-[var(--color-secondary)]">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              طلبات نشر قيد المراجعة
            </span>
            <Clock className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
            {pendingTalents.length}
          </p>
        </div>

        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-[var(--color-accent)]">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              طلبات تواصل جديدة
            </span>
            <Mail className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
            {newContactsCount}
          </p>
        </div>

        <div className="surface-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-[var(--color-secondary)]">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              إجمالي التقديرات
            </span>
            <Heart className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-2xl sm:text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">
            {totalAppreciations}
          </p>
        </div>
      </div>

      {/* Tabs Bar */}
      <div
        className="inline-flex w-full sm:w-auto items-center gap-1.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-1.5"
        role="tablist"
        aria-label="أقسام لوحة المشرف"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'works'}
          onClick={() => setActiveTab('works')}
          className={`flex-1 sm:flex-none min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
            activeTab === 'works'
              ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          مراجعة الأعمال ({pendingTalents.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'contacts'}
          onClick={() => setActiveTab('contacts')}
          className={`flex-1 sm:flex-none min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
            activeTab === 'contacts'
              ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          طلبات التواصل الآمن ({contactRequests.length})
        </button>
      </div>

      {/* ================= TAB 1: WORKS REVIEW ================= */}
      {activeTab === 'works' && (
        <div className="space-y-8">
          {/* Pending Queue */}
          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
              الأعمال المعلقة بانتظار المراجعة ({pendingTalents.length})
            </h2>

            {pendingTalents.length === 0 ? (
              <div className="surface-card rounded-2xl p-10 text-center">
                <ShieldCheck
                  className="mx-auto h-10 w-10 text-[var(--color-primary)] opacity-80"
                  aria-hidden="true"
                />
                <p className="mt-3 text-base font-bold text-[var(--text-primary)]">
                  لا توجد أعمال معلقة حالياً
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  تمت مراجعة جميع الأعمال المرسلة. يمكنك إرسال عمل جديد من صفحة
                  «شارك موهبتك» لتجربة دورة الاعتماد مجدداً.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingTalents.map((item) => (
                  <article
                    key={item.id}
                    className="surface-card overflow-hidden rounded-2xl p-4 sm:p-6"
                  >
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                      {/* Preview */}
                      <div className="overflow-hidden rounded-xl border border-[var(--border-soft)] lg:col-span-4">
                        <ArtworkPreview
                          talent={item}
                          aspectClass="aspect-[4/3]"
                        />
                      </div>

                      {/* Metadata & Actions */}
                      <div className="flex flex-col justify-between space-y-4 lg:col-span-8">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                            <span className="font-bold text-[var(--color-primary)]">
                              {getCategoryName(item.category)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{item.governorate}</span>
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {item.creatorName} ({item.ageRangeLabel})
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{formatArabicDate(item.createdAt)}</span>
                          </div>

                          <h3 className="mt-2 text-lg font-extrabold text-[var(--text-primary)]">
                            {item.title}
                          </h3>

                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.summary}
                          </p>

                          {/* Extra category-specific review details */}
                          <div className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                            {item.materials && item.materials.length > 0 && (
                              <p>
                                <strong className="text-[var(--text-primary)]">
                                  الخامات:
                                </strong>{' '}
                                {item.materials.join(' · ')}
                              </p>
                            )}
                            {item.techStack && item.techStack.length > 0 && (
                              <p>
                                <strong className="text-[var(--text-primary)]">
                                  التقنيات:
                                </strong>{' '}
                                {item.techStack.join(' / ')}
                              </p>
                            )}
                            {item.literaryText && (
                              <p className="line-clamp-2">
                                <strong className="text-[var(--text-primary)]">
                                  مقتطف النص:
                                </strong>{' '}
                                {item.literaryText}
                              </p>
                            )}
                            {item.guardianConsent && (
                              <p className="font-bold text-[var(--color-primary)]">
                                تم تأكيد موافقة ولي الأمر للفئة العمرية دون 18
                                عاماً.
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Moderator Note + Approve/Reject Controls */}
                        <div className="space-y-3 border-t border-[var(--border-soft)] pt-4">
                          <div>
                            <label
                              htmlFor={`note-${item.id}`}
                              className="block text-xs font-bold text-[var(--text-primary)] mb-1"
                            >
                              ملاحظة المشرف (اختياري)
                            </label>
                            <input
                              id={`note-${item.id}`}
                              type="text"
                              value={notesById[item.id] || ''}
                              onChange={(e) =>
                                setNotesById((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.value,
                                }))
                              }
                              placeholder="أضف ملاحظة توضيحية لحالة القبول أو الرفض..."
                              className="h-10 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                            />
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                onApproveTalent(
                                  item.id,
                                  (notesById[item.id] || '').trim()
                                )
                              }
                              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-5 py-2 text-xs sm:text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
                            >
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span>اعتماد ونشر</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                onRejectTalent(
                                  item.id,
                                  (notesById[item.id] || '').trim()
                                )
                              }
                              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[var(--color-secondary)]/50 bg-[var(--bg-canvas)] px-5 py-2 text-xs sm:text-sm font-bold text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-white transition-colors"
                            >
                              <X className="h-4 w-4" aria-hidden="true" />
                              <span>رفض</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Published Works Quick Feature Management + Rejected History */}
          <section className="space-y-4">
            <h2 className="text-base font-extrabold text-[var(--text-primary)]">
              إدارة الأعمال المعتمدة ({approvedTalents.length})
            </h2>
            <div className="surface-card divide-y divide-[var(--border-soft)] rounded-2xl overflow-hidden">
              {approvedTalents.slice(0, 8).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
                >
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onInspectTalent(item.id)}
                      className="text-right text-sm font-bold text-[var(--text-primary)] hover:text-[var(--color-primary)] transition-colors"
                    >
                      {item.title}
                    </button>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {item.creatorName} · {getCategoryName(item.category)} ·{' '}
                      {item.governorate}
                      {item.moderatorNote ? ` · ملاحظة: ${item.moderatorNote}` : ''}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFeatured(item.id)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      item.featured
                        ? 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]'
                        : 'border border-[var(--border-soft)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${item.featured ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{item.featured ? 'موهبة مميزة' : 'تمييز العمل'}</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {rejectedTalents.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                الأعمال المرفوضة ({rejectedTalents.length})
              </h2>
              <div className="surface-card divide-y divide-[var(--border-soft)] rounded-2xl overflow-hidden">
                {rejectedTalents.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[var(--text-primary)]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {item.creatorName} · {getCategoryName(item.category)}
                        {item.moderatorNote
                          ? ` · سبب المراجعة: ${item.moderatorNote}`
                          : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onApproveTalent(item.id, 'تمت إعادة الاعتماد')}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-bold text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-colors"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>اعتماد ونشر</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ================= TAB 2: SAFE CONTACT REQUESTS ================= */}
      {activeTab === 'contacts' && (
        <section className="space-y-4">
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
            طلبات التواصل الآمن الواردة ({contactRequests.length})
          </h2>

          {contactRequests.length === 0 ? (
            <div className="surface-card rounded-2xl p-10 text-center">
              <Mail
                className="mx-auto h-10 w-10 text-[var(--color-primary)] opacity-75"
                aria-hidden="true"
              />
              <p className="mt-3 text-base font-bold text-[var(--text-primary)]">
                لا توجد طلبات تواصل آمن حالياً
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                عند إرسال أي زائر لطلب تواصل آمن من صفحة تفاصيل موهبة، سيظهر هنا
                للمراجعة الإدارية.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {contactRequests.map((req) => (
                <article
                  key={req.id}
                  className="surface-card rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span className="font-bold text-[var(--color-secondary)]">
                          الغرض: {req.reason}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatArabicDate(req.createdAt)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-[var(--color-primary)]">
                          الحالة: {CONTACT_STATUS_LABELS[req.status]}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                        إلى الموهبة: {req.creatorName} — بخصوص «{req.talentTitle}»
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-3.5 text-xs sm:grid-cols-2">
                    <div>
                      <span className="text-[var(--text-secondary)]">
                        اسم المرسِل:
                      </span>{' '}
                      <strong className="font-bold text-[var(--text-primary)]">
                        {req.senderName}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[var(--text-secondary)]">
                        وسيلة تواصل المرسِل (إدارية):
                      </span>{' '}
                      <strong
                        dir="ltr"
                        className="inline-block font-bold text-[var(--color-primary)]"
                      >
                        {req.senderContact}
                      </strong>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                    {req.message}
                  </p>

                  {/* Interactive Status Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-4">
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                      تحديث حالة الطلب:
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {(['new', 'reviewed', 'connected'] as ContactRequestStatus[]).map(
                        (st) => {
                          const active = req.status === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              onClick={() => onUpdateContactStatus(req.id, st)}
                              aria-pressed={active}
                              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                                active
                                  ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                                  : 'border border-[var(--border-soft)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {CONTACT_STATUS_LABELS[st]}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Inline Confirmation Modal for Resetting Demo Data */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
          onClick={() => setResetConfirmOpen(false)}
        >
          <div
            className="animate-modal-in w-full max-w-md rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="reset-modal-title"
              className="text-lg font-extrabold text-[var(--text-primary)]"
            >
              إعادة ضبط البيانات التجريبية؟
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              سيؤدي هذا الإجراء إلى استعادة المواهب الافتراضية الـ 12 والموهبتين
              قيد المراجعة وطلب التواصل الأولي، ومسح التعديلات المحلية المحفوظة.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="min-h-[42px] rounded-xl border border-[var(--border-soft)] px-4 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDemoData();
                  setResetConfirmOpen(false);
                }}
                className="min-h-[42px] rounded-xl bg-[var(--color-secondary)] px-5 py-2 text-sm font-bold text-white hover:opacity-90 transition-opacity"
              >
                تأكيد إعادة الضبط
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
