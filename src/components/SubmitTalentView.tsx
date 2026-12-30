import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  ImagePlus,
  ShieldCheck,
  Trash2,
  ArrowLeft,
  FileText,
  Upload,
} from 'lucide-react';
import {
  AgeRangeOption,
  ArtworkVariant,
  CATEGORIES,
  CategoryId,
  GOVERNORATES,
  Governorate,
  Talent,
  countWords,
  estimateReadingTime,
} from '../types';
import { CategoryIcon } from './CategoryIcon';

interface SubmitTalentViewProps {
  onSubmitTalent: (talent: Talent) => void;
  onGoToExplore: () => void;
  onGoToModeration: () => void;
}

const AGE_RANGE_OPTIONS: AgeRangeOption[] = [
  'أقل من 18 عاماً (ناشئ)',
  '18 – 24 عاماً (شاب)',
  '25 – 30 عاماً (شاب)',
];

const DEFAULT_VARIANT_BY_CATEGORY: Record<CategoryId, ArtworkVariant> = {
  art: 'art-fayoum-botanical',
  crafts: 'craft-nubian-beads',
  writing: 'writing-manuscript-nile',
  coding: 'coding-study-platform',
};

export const SubmitTalentView: React.FC<SubmitTalentViewProps> = ({
  onSubmitTalent,
  onGoToExplore,
  onGoToModeration,
}) => {
  const [category, setCategory] = useState<CategoryId>('art');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');

  // Art & Crafts + Optional Coding Screenshot
  const [uploadedImage, setUploadedImage] = useState<string | undefined>(
    undefined
  );
  const [materialsInput, setMaterialsInput] = useState('');
  const [dimensionsOrDuration, setDimensionsOrDuration] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Writing
  const [literaryGenre, setLiteraryGenre] = useState('قصة قصيرة');
  const [literaryText, setLiteraryText] = useState('');

  // Coding
  const [techStackInput, setTechStackInput] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [solutionSummary, setSolutionSummary] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');

  // Creator info
  const [creatorName, setCreatorName] = useState('');
  const [governorate, setGovernorate] = useState<Governorate>('أسيوط');
  const [ageRange, setAgeRange] = useState<AgeRangeOption>(
    '18 – 24 عاماً (شاب)'
  );
  const [creatorBio, setCreatorBio] = useState('');

  // Declarations
  const [originalityAgreed, setOriginalityAgreed] = useState(false);
  const [guardianAgreed, setGuardianAgreed] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [submittedTitle, setSubmittedTitle] = useState<string | null>(null);

  const isMinor = ageRange === 'أقل من 18 عاماً (ناشئ)';
  const currentWordCount = countWords(literaryText);
  const currentReadTime = estimateReadingTime(literaryText);

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('يرجى اختيار ملف صورة صالح (JPG أو PNG أو WebP).');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setErrorMessage('حجم الصورة كبير؛ يرجى اختيار صورة لا تتجاوز 3 ميجابايت.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedImage(reader.result);
        setErrorMessage('');
      }
    };
    reader.onerror = () => {
      setErrorMessage('تعذر قراءة الصورة، يرجى المحاولة بصورة أخرى.');
    };
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    setUploadedImage(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetForm = () => {
    setTitle('');
    setSummary('');
    setUploadedImage(undefined);
    setMaterialsInput('');
    setDimensionsOrDuration('');
    setLiteraryText('');
    setTechStackInput('');
    setProblemStatement('');
    setSolutionSummary('');
    setDemoUrl('');
    setSourceUrl('');
    setCreatorName('');
    setCreatorBio('');
    setOriginalityAgreed(false);
    setGuardianAgreed(false);
    setErrorMessage('');
    setSubmittedTitle(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!title.trim() || !summary.trim() || !creatorName.trim() || !creatorBio.trim()) {
      setErrorMessage('يرجى استكمال الحقول الأساسية للعمل وبيانات الموهبة.');
      return;
    }

    if (category === 'writing' && currentWordCount < 15) {
      setErrorMessage(
        'يرجى كتابة نص أدبي لا يقل عن 15 كلمة ليتمكن القارئ والمشرف من تقييمه.'
      );
      return;
    }

    if (category === 'coding' && (!problemStatement.trim() || !solutionSummary.trim())) {
      setErrorMessage('يرجى توضيح المشكلة المستهدفة والحل المقترح للمشروع.');
      return;
    }

    if (!originalityAgreed) {
      setErrorMessage('يرجى الموافقة على إقرار أصالة العمل والمراجعة قبل الإرسال.');
      return;
    }

    if (isMinor && !guardianAgreed) {
      setErrorMessage(
        'لحماية الناشئين دون 18 عاماً، يلزم تأكيد موافقة ولي الأمر قبل إرسال العمل.'
      );
      return;
    }

    const parsedMaterials = materialsInput
      .split(/[،,]/)
      .map((item) => item.trim())
      .filter(Boolean);

    const parsedTech = techStackInput
      .split(/[،,]/)
      .map((item) => item.trim())
      .filter(Boolean);

    const todayIso = new Date().toISOString().slice(0, 10);

    const newTalent: Talent = {
      id: `talent-user-${Date.now()}`,
      title: title.trim(),
      category,
      governorate,
      creatorName: creatorName.trim(),
      ageGroup: isMinor ? 'ناشئ' : 'شاب',
      ageRangeLabel: ageRange,
      creatorBio: creatorBio.trim(),
      summary: summary.trim(),
      status: 'pending',
      featured: false,
      appreciations: 0,
      createdAt: todayIso,
      artworkVariant: DEFAULT_VARIANT_BY_CATEGORY[category],
      uploadedImage:
        category === 'writing' ? undefined : uploadedImage,
      guardianConsent: isMinor ? guardianAgreed : undefined,
      materials:
        category === 'art' || category === 'crafts'
          ? parsedMaterials.length > 0
            ? parsedMaterials
            : ['خامات يدوية متنوعة']
          : undefined,
      dimensionsOrDuration:
        category === 'art' || category === 'crafts'
          ? dimensionsOrDuration.trim() || 'عمل يدوي أصلي'
          : undefined,
      literaryGenre: category === 'writing' ? literaryGenre : undefined,
      literaryText: category === 'writing' ? literaryText.trim() : undefined,
      readingTimeMinutes: category === 'writing' ? currentReadTime : undefined,
      problemStatement:
        category === 'coding' ? problemStatement.trim() : undefined,
      solutionSummary:
        category === 'coding' ? solutionSummary.trim() : undefined,
      techStack:
        category === 'coding'
          ? parsedTech.length > 0
            ? parsedTech
            : ['Web']
          : undefined,
      demoUrl:
        category === 'coding' && demoUrl.trim() ? demoUrl.trim() : undefined,
      sourceUrl:
        category === 'coding' && sourceUrl.trim()
          ? sourceUrl.trim()
          : undefined,
    };

    onSubmitTalent(newTalent);
    setSubmittedTitle(newTalent.title);
  };

  if (submittedTitle) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="surface-card rounded-[20px] p-7 sm:p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--color-primary)]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-[var(--text-primary)]">
            تم استلام موهبتك بنجاح
          </h1>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            أُضيف عملك{' '}
            <strong className="font-bold text-[var(--text-primary)]">
              «{submittedTitle}»
            </strong>{' '}
            إلى قائمة المراجعة بحالة{' '}
            <strong className="font-bold text-[var(--color-secondary)]">
              قيد المراجعة
            </strong>
            . لن يظهر العمل في الصفحات العامة إلا بعد اعتماده من فريق الإشراف
            لضمان الجودة والأمان.
          </p>

          <div className="mt-6 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-4 text-right text-xs leading-relaxed text-[var(--text-secondary)]">
            <strong className="block text-sm font-bold text-[var(--text-primary)] mb-1">
              الخطوة التالية:
            </strong>
            يمكنك تجربة آلية المراجعة والاعتماد الفوري الآن عبر فتح «لوحة المشرف
            التجريبية» لمشاهدة عملك والموافقة على نشره مباشرة.
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGoToModeration}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              <span>افتح لوحة المشرف لمراجعته</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-bold text-[var(--text-primary)] hover:border-[var(--color-primary)] transition-colors"
            >
              <span>إرسال موهبة أخرى</span>
            </button>

            <button
              type="button"
              onClick={onGoToExplore}
              className="inline-flex min-h-[44px] items-center px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              العودة للاستكشاف
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
          شارك موهبتك
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          أرسل عملك مجاناً ليظهر أمام المجتمع والمهتمين بعد مراجعة الجودة
          والأمان. لا يُنشر أي رقم هاتف أو بريد إلكتروني خاص بك.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Category Selection */}
        <section className="surface-card rounded-2xl p-5 sm:p-6">
          <h2 className="text-base font-extrabold text-[var(--text-primary)]">
            01. اختر القسم المناسب لعملك
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            تتكيّف الحقول التالية تلقائياً حسب القسم الذي تختاره.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const selected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={selected}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-right transition-all ${
                    selected
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--text-on-primary)] shadow-sm'
                      : 'border-[var(--border-soft)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  <CategoryIcon category={cat.id} className="h-5 w-5" />
                  <span className="mt-2.5 text-sm font-bold leading-snug">
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Dynamic Work Details */}
        <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-extrabold text-[var(--text-primary)]">
            02. تفاصيل العمل الإبداعي
          </h2>

          <div>
            <label
              htmlFor="talent-title"
              className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
            >
              عنوان العمل *
            </label>
            <input
              id="talent-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                category === 'art'
                  ? 'مثال: غروب النيل بالألوان المائية'
                  : category === 'crafts'
                    ? 'مثال: إناء فخاري منقوش يدوياً'
                    : category === 'writing'
                      ? 'مثال: حكاية القطار الأخير'
                      : 'مثال: تطبيق لتنظيم مواعيد الري الزراعي'
              }
              className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="talent-summary"
              className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
            >
              وصف مختصر للعمل *
            </label>
            <textarea
              id="talent-summary"
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="نبذة موجزة تعرّف الزائر بفكرة العمل وما يميزه..."
              className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>

          {/* Dynamic Fields: Art & Crafts */}
          {(category === 'art' || category === 'crafts') && (
            <div className="space-y-4 border-t border-[var(--border-soft)] pt-4">
              <div>
                <label className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                  صورة العمل (اختياري — معاينة فورية من جهازك)
                </label>

                {uploadedImage ? (
                  <div className="relative overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)]">
                    <img
                      src={uploadedImage}
                      alt="معاينة الصورة المرفوعة"
                      className="max-h-72 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-surface)]/95 px-3 py-1.5 text-xs font-bold text-[var(--color-secondary)] border border-[var(--border-soft)] shadow-sm hover:bg-[var(--bg-surface)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>إزالة الصورة</span>
                    </button>
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-soft)] bg-[var(--bg-canvas)] px-4 py-8 text-center hover:border-[var(--color-primary)] transition-colors">
                    <ImagePlus
                      className="h-7 w-7 text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    <span className="mt-2 text-sm font-bold text-[var(--text-primary)]">
                      اختر صورة للعمل من جهازك
                    </span>
                    <span className="mt-1 text-xs text-[var(--text-secondary)]">
                      يدعم PNG وJPG وWebP بحد أقصى 3 ميجابايت
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="talent-materials"
                    className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                  >
                    الخامات والتقنيات المستخدمة (افصل بفاصلة)
                  </label>
                  <input
                    id="talent-materials"
                    type="text"
                    value={materialsInput}
                    onChange={(e) => setMaterialsInput(e.target.value)}
                    placeholder="مثال: ألوان أكريليك، قماش كانفاس، فحم"
                    className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="talent-dimensions"
                    className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                  >
                    الأبعاد أو المدة المستغرقة
                  </label>
                  <input
                    id="talent-dimensions"
                    type="text"
                    value={dimensionsOrDuration}
                    onChange={(e) => setDimensionsOrDuration(e.target.value)}
                    placeholder="مثال: 50 × 70 سم · 10 ساعات عمل"
                    className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Dynamic Fields: Writing & Literature */}
          {category === 'writing' && (
            <div className="space-y-4 border-t border-[var(--border-soft)] pt-4">
              <div>
                <label
                  htmlFor="literary-genre"
                  className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                >
                  نوع النص الأدبي
                </label>
                <select
                  id="literary-genre"
                  value={literaryGenre}
                  onChange={(e) => setLiteraryGenre(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                >
                  <option value="قصة قصيرة">قصة قصيرة</option>
                  <option value="شعر فصيح">شعر فصيح</option>
                  <option value="شعر عامي">شعر عامي</option>
                  <option value="مقال إبداعي">مقال إبداعي</option>
                  <option value="خاطرة أدبية">خاطرة أدبية</option>
                </select>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="literary-text"
                    className="text-xs font-bold text-[var(--text-primary)]"
                  >
                    نص العمل الأدبي *
                  </label>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
                    <FileText className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                    <span>{currentWordCount} كلمة</span>
                    <span aria-hidden="true">·</span>
                    <span>قراءة {currentReadTime} د</span>
                  </span>
                </div>
                <textarea
                  id="literary-text"
                  required
                  rows={8}
                  value={literaryText}
                  onChange={(e) => setLiteraryText(e.target.value)}
                  placeholder="اكتب القصة أو القصيدة أو الخاطرة هنا..."
                  className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-4 text-sm leading-8 text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Dynamic Fields: Coding & Innovation */}
          {category === 'coding' && (
            <div className="space-y-4 border-t border-[var(--border-soft)] pt-4">
              <div>
                <label
                  htmlFor="tech-stack"
                  className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                >
                  التقنيات والأدوات المستخدمة (افصل بفاصلة)
                </label>
                <input
                  id="tech-stack"
                  type="text"
                  value={techStackInput}
                  onChange={(e) => setTechStackInput(e.target.value)}
                  placeholder="مثال: React, TypeScript, Arduino, Python"
                  className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="problem-statement"
                    className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                  >
                    المشكلة التي يعالجها المشروع *
                  </label>
                  <textarea
                    id="problem-statement"
                    required
                    rows={3}
                    value={problemStatement}
                    onChange={(e) => setProblemStatement(e.target.value)}
                    placeholder="صف التحدي أو الحاجة الواقعية التي ألهمتك..."
                    className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-3 text-sm leading-relaxed text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="solution-summary"
                    className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                  >
                    الحل المقترح وطريقة العمل *
                  </label>
                  <textarea
                    id="solution-summary"
                    required
                    rows={3}
                    value={solutionSummary}
                    onChange={(e) => setSolutionSummary(e.target.value)}
                    placeholder="كيف يعمل المشروع وما الأثر الذي يحققه؟"
                    className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-3 text-sm leading-relaxed text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-url"
                    className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                  >
                    رابط معاينة المشروع (اختياري)
                  </label>
                  <input
                    id="demo-url"
                    type="url"
                    dir="ltr"
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="https://example.com/demo"
                    className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-left text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="source-url"
                    className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                  >
                    رابط الكود المصدري (اختياري)
                  </label>
                  <input
                    id="source-url"
                    type="url"
                    dir="ltr"
                    value={sourceUrl}
                    onChange={(e) => setSourceUrl(e.target.value)}
                    placeholder="https://github.com/username/project"
                    className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-left text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
              </div>

              {/* Optional Screenshot for Coding */}
              <div>
                <label className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                  صورة لواجهة المشروع أو النموذج الأولي (اختياري)
                </label>
                {uploadedImage ? (
                  <div className="relative overflow-hidden rounded-xl border border-[var(--border-soft)]">
                    <img
                      src={uploadedImage}
                      alt="معاينة لقطة المشروع"
                      className="max-h-56 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-surface)]/95 px-3 py-1.5 text-xs font-bold text-[var(--color-secondary)] border border-[var(--border-soft)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>إزالة</span>
                    </button>
                  </div>
                ) : (
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-soft)] bg-[var(--bg-canvas)] px-4 py-4 text-xs font-bold text-[var(--text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--text-primary)] transition-colors">
                    <Upload className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                    <span>رفع صورة من الجهاز (اختياري)</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Step 3: Creator Info */}
        <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-extrabold text-[var(--text-primary)]">
            03. بيانات الموهبة
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="creator-name"
                className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
              >
                الاسم *
              </label>
              <input
                id="creator-name"
                type="text"
                required
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
                placeholder="الاسم الثنائي أو الفني"
                className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="creator-gov"
                className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
              >
                المحافظة *
              </label>
              <select
                id="creator-gov"
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value as Governorate)}
                className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              >
                {GOVERNORATES.map((gov) => (
                  <option key={gov} value={gov}>
                    {gov}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="creator-age"
                className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
              >
                الفئة العمرية *
              </label>
              <select
                id="creator-age"
                value={ageRange}
                onChange={(e) => setAgeRange(e.target.value as AgeRangeOption)}
                className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              >
                {AGE_RANGE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="creator-bio"
              className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
            >
              نبذة مختصرة عنك *
            </label>
            <textarea
              id="creator-bio"
              required
              rows={2}
              value={creatorBio}
              onChange={(e) => setCreatorBio(e.target.value)}
              placeholder="مثال: طالب ثانوي من قنا مهتم بالرسم والخط العربي..."
              className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
        </section>

        {/* Step 4: Mandatory Safety & Originality Declarations */}
        <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[var(--color-primary)]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span>الإقرار والأمان قبل النشر</span>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] p-3.5">
            <input
              type="checkbox"
              checked={originalityAgreed}
              onChange={(e) => setOriginalityAgreed(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-primary)]"
            />
            <span className="text-sm leading-relaxed text-[var(--text-primary)]">
              أقر بأن العمل أصلي ومن إعدادي، وموافق على مراجعة المحتوى قبل
              النشر.
            </span>
          </label>

          {isMinor && (
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--color-secondary)]/50 bg-[var(--color-secondary)]/8 p-3.5">
              <input
                type="checkbox"
                checked={guardianAgreed}
                onChange={(e) => setGuardianAgreed(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-secondary)]"
              />
              <span className="text-sm leading-relaxed text-[var(--text-primary)]">
                <strong className="font-bold text-[var(--color-secondary)]">
                  موافقة ولي الأمر (مطلوبة لمن هم دون 18 عاماً):
                </strong>{' '}
                أؤكد موافقة ولي الأمر على مشاركة هذا العمل على منصة الإبداع
                وإدارة أي تواصل مستقبلي عبر قناة الإشراف الآمنة.
              </span>
            </label>
          )}

          {errorMessage && (
            <p
              role="alert"
              className="text-sm font-semibold text-[var(--color-secondary)]"
            >
              {errorMessage}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-7 py-2.5 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              <span>إرسال الموهبة للمراجعة</span>
            </button>
          </div>
        </section>
      </form>
    </div>
  );
};
