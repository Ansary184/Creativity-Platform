import React from 'react';
import { Heart, MapPin, Star } from 'lucide-react';
import { Talent, getCategoryName } from '../types';
import { ArtworkPreview } from './ArtworkPreview';

interface TalentCardProps {
  talent: Talent;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  onSelect: (id: string) => void;
}

export const TalentCard: React.FC<TalentCardProps> = ({
  talent,
  isLiked,
  onToggleLike,
  onSelect,
}) => {
  return (
    <article
      onClick={() => onSelect(talent.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(talent.id);
        }
      }}
      role="button"
      tabIndex={0}
      className="group surface-card surface-card-interactive flex flex-col overflow-hidden rounded-2xl text-right cursor-pointer"
    >
      {/* Artwork / Visual Preview */}
      <div className="relative overflow-hidden border-b border-[var(--border-soft)]">
        <div className="transition-transform duration-300 group-hover:scale-[1.02]">
          <ArtworkPreview talent={talent} aspectClass="aspect-[4/3]" />
        </div>
      </div>

      {/* Concise, Uncluttered Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Quiet unboxed metadata line */}
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
          <div className="flex items-center gap-1.5 truncate">
            <span className="font-semibold text-[var(--color-primary)]">
              {getCategoryName(talent.category)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="h-3 w-3 shrink-0 opacity-75" aria-hidden="true" />
              <span>{talent.governorate}</span>
            </span>
          </div>
          {talent.featured && (
            <span className="inline-flex items-center gap-1 shrink-0 font-semibold text-[var(--color-accent)]">
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>مميزة</span>
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="mt-2 text-base sm:text-lg font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
          {talent.title}
        </h3>

        {/* Brief Summary */}
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2">
          {talent.summary}
        </p>

        {/* Bottom Creator & Appreciation Row */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                {talent.creatorName}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {talent.ageGroup}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleLike(talent.id);
              }}
              aria-pressed={isLiked}
              aria-label={isLiked ? 'إلغاء التقدير' : 'تقدير العمل'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isLiked
                  ? 'bg-[var(--color-secondary)]/12 text-[var(--color-secondary)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Heart
                className={`h-4 w-4 transition-transform ${
                  isLiked ? 'fill-current scale-105' : ''
                }`}
                aria-hidden="true"
              />
              <span className="tabular-nums">{talent.appreciations}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
