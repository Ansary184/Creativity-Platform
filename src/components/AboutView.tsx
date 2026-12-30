import React from 'react';
import {
  ShieldCheck,
  Lock,
  Eye,
  FileCheck,
  MapPin,
  ArrowLeft,
  Users,
} from 'lucide-react';
import { GOVERNORATES } from '../types';

interface AboutViewProps {
  onOpenExplore: () => void;
  onOpenSubmit: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onOpenExplore,
  onOpenSubmit,
}) => {
  return (
    <div className="mx-auto max-w-4xl space-y-10">
      {/* Intro & Vision */}
      <section className="surface-card rounded-[20px] p-6 sm:p-9">
        <p className="text-sm font-bold text-[var(--color-secondary)]">
          عن المنصة والأمان
        </p>
        <h1 className="mt-2 text-balance text-2xl sm:text-3xl font-extrabold leading-snug text-[var(--text-primary)]">
          منصة الإبداع — جسر آمن لإبراز مواهب شباب الصعيد للعالم
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          انطلقت «منصة الإبداع» لتكون مساحة رقمية مجانية، منظمة، وآمنة تسلّط
          الضوء على إبداعات الشباب والناشئين في محافظات صعيد مصر الثماني. نؤمن
          بأن الموهبة الحقيقية تستحق عرضاً يليق بجودتها وفرصاً عادلة للوصول إلى
          المهتمين والمدربين والجهات الداعمة دون أي عوائق مادية أو مخاطر على
          الخصوصية.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[var(--border-soft)] pt-6 sm:grid-cols-2">
          <div>
            <h2 className="text-base font-extrabold text-[var(--color-primary)]">
              رسالتنا
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              تمكين كل شاب وناشئ في الصعيد من توثيق أعماله الفنية والحرفية
              والأدبية والتقنية في معرض عصري نظيف يبرز الهوية الأصيلة ويفتح آفاق
              التقدير والتعاون.
            </p>
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[var(--color-primary)]">
              رؤيتنا
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              بناء أكبر دليل رقمي موثوق ومجاني لمواهب شباب الصعيد، يجمع بين
              سهولة الاستخدام وأعلى معايير حماية الخصوصية والملكية الفكرية.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy & Safety Policy (4 Core Pillars) */}
      <section aria-labelledby="safety-policy-heading" className="space-y-4">
        <div>
          <h2
            id="safety-policy-heading"
            className="text-2xl font-extrabold text-[var(--text-primary)]"
          >
            سياسة الخصوصية والأمان
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            أربع قواعد ثابتة نلتزم بها لحماية الشباب والناشئين وأعمالهم على
            المنصة.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--color-primary)]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-extrabold text-[var(--text-primary)]">
              عدم نشر أرقام تواصل مباشرة
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              لا تُعرض أي أرقام هواتف أو حسابات شخصية أو عناوين سكنية لأصحاب
              المواهب. يتم التواصل حصراً عبر نموذج «طلب تواصل آمن» الذي يمر
              بالمراجعة الإدارية قبل التوصيل.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--color-primary)]">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-extrabold text-[var(--text-primary)]">
              مراجعة بشرية قبل النشر
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              كل عمل يُرسل عبر المنصة يدخل أولاً في حالة «قيد المراجعة» ليتم
              التحقق من ملاءمته وجودة عرضه وخلوّه من أي بيانات حساسة قبل ظهوره
              للجمهور.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--color-secondary)]">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-extrabold text-[var(--text-primary)]">
              حماية بيانات القُصّر وموافقة ولي الأمر
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              نولي عناية خاصة للناشئين دون 18 عاماً؛ إذ تُشترط موافقة ولي الأمر
              الصريحة عند إرسال العمل، وتُنسّق أي فرص تدريب أو تشجيع من خلال ولي
              الأمر فقط.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--color-accent)]">
              <FileCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-extrabold text-[var(--text-primary)]">
              حفظ حقوق الملكية الفكرية
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              تبقى كامل حقوق الملكية الفكرية والأدبية والفنية للعمل مملوكة لصاحب
              الموهبة بنسبة 100%، ويُنسب كل عمل باسمه ومحافظته وتاريخ توثيقه على
              المنصة.
            </p>
          </div>
        </div>
      </section>

      {/* Governorates Coverage */}
      <section className="surface-card rounded-2xl p-6 sm:p-7">
        <div className="flex items-center gap-2 text-base font-extrabold text-[var(--text-primary)]">
          <MapPin className="h-5 w-5 text-[var(--color-secondary)]" aria-hidden="true" />
          <span>نغطي جميع محافظات صعيد مصر الثماني</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {GOVERNORATES.join(' · ')}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-soft)] pt-5">
          <button
            type="button"
            onClick={onOpenSubmit}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] transition-colors"
          >
            <span>شارك موهبتك الآن</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenExplore}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-canvas)] px-6 py-2.5 text-sm font-bold text-[var(--text-primary)] hover:border-[var(--color-primary)] transition-colors"
          >
            <span>استكشف المواهب المعتمدة</span>
          </button>
        </div>
      </section>

      <div className="flex items-center justify-center gap-2 text-xs text-[var(--text-secondary)]">
        <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
        <span>منصة مجانية بالكامل ومصممة لخدمة شباب الصعيد بأمان وشفافية.</span>
      </div>
    </div>
  );
};
