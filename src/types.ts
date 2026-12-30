export type CategoryId = 'art' | 'crafts' | 'writing' | 'coding';

export type Governorate =
  | 'الفيوم'
  | 'بني سويف'
  | 'المنيا'
  | 'أسيوط'
  | 'سوهاج'
  | 'قنا'
  | 'الأقصر'
  | 'أسوان';

export type AgeGroup = 'ناشئ' | 'شاب';

export type AgeRangeOption =
  | 'أقل من 18 عاماً (ناشئ)'
  | '18 – 24 عاماً (شاب)'
  | '25 – 30 عاماً (شاب)';

export type TalentStatus = 'approved' | 'pending' | 'rejected';

export type ContactReason = 'تشجيع' | 'تدريب' | 'تعاون' | 'اقتناء عمل';

export type ContactRequestStatus = 'new' | 'reviewed' | 'connected';

export type ActiveView =
  | 'home'
  | 'explore'
  | 'detail'
  | 'submit'
  | 'moderation'
  | 'about';

export type SortOption = 'newest' | 'most_appreciated' | 'featured';

export type ArtworkVariant =
  | 'art-nile-sunset'
  | 'art-calligraphy-rhythm'
  | 'art-luxor-arches'
  | 'art-fayoum-botanical'
  | 'craft-akhmim-weave'
  | 'craft-qena-pottery'
  | 'craft-nubian-beads'
  | 'craft-palm-basket'
  | 'writing-manuscript-nile'
  | 'writing-manuscript-clay'
  | 'writing-manuscript-gold'
  | 'coding-agri-app'
  | 'coding-heritage-map'
  | 'coding-solar-robotics'
  | 'coding-study-platform';

export interface Talent {
  id: string;
  title: string;
  category: CategoryId;
  governorate: Governorate;
  creatorName: string;
  ageGroup: AgeGroup;
  ageRangeLabel: string;
  creatorBio: string;
  summary: string;
  status: TalentStatus;
  featured: boolean;
  appreciations: number;
  createdAt: string; // ISO date string YYYY-MM-DD
  artworkVariant: ArtworkVariant;
  uploadedImage?: string; // Data URL from FileReader
  moderatorNote?: string;
  guardianConsent?: boolean;

  // Art & Crafts fields
  materials?: string[];
  dimensionsOrDuration?: string;

  // Writing fields
  literaryText?: string;
  literaryGenre?: string;
  readingTimeMinutes?: number;

  // Coding & Innovation fields
  problemStatement?: string;
  solutionSummary?: string;
  techStack?: string[];
  demoUrl?: string;
  sourceUrl?: string;
}

export interface ContactRequest {
  id: string;
  talentId: string;
  talentTitle: string;
  creatorName: string;
  senderName: string;
  senderContact: string;
  reason: ContactReason;
  message: string;
  status: ContactRequestStatus;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'warning';
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortDescription: string;
  examples: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'art',
    name: 'الرسم والفنون',
    shortDescription: 'لوحات تشكيلية، بورتريه، خط عربي، وتجارب بصرية معاصرة.',
    examples: 'لوحات، بورتريه، خط عربي، فن تشكيلي',
  },
  {
    id: 'crafts',
    name: 'الأشغال اليدوية',
    shortDescription: 'فخار ونسيج تراثي، كروشيه، خرز، ومشغولات يدوية أصيلة.',
    examples: 'كروشيه، فخار، خرز، مصنوعات تراثية وإكسسوارات',
  },
  {
    id: 'writing',
    name: 'الكتابة والأدب',
    shortDescription: 'قصص قصيرة، شعر فصيح وعامي، مقالات إبداعية، وخواطر.',
    examples: 'قصص قصيرة، شعر، مقالات إبداعية، خواطر',
  },
  {
    id: 'coding',
    name: 'البرمجة والابتكار',
    shortDescription: 'تطبيقات ومواقع، حلول تقنية مجتمعية، روبوتكس وابتكارات.',
    examples: 'تطبيقات، مواقع، حلول تقنية، روبوتكس وابتكارات',
  },
];

export const GOVERNORATES: Governorate[] = [
  'الفيوم',
  'بني سويف',
  'المنيا',
  'أسيوط',
  'سوهاج',
  'قنا',
  'الأقصر',
  'أسوان',
];

export const CONTACT_REASONS: ContactReason[] = [
  'تشجيع',
  'تدريب',
  'تعاون',
  'اقتناء عمل',
];

export function getCategoryName(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.name ?? '';
}

export function formatArabicDate(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    return new Intl.DateTimeFormat('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return isoDate;
  }
}

export function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 160));
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
