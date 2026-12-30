import React, { useState } from 'react';
import { Palette, Scissors, Feather, Code2 } from 'lucide-react';
import { ArtworkVariant, CategoryId, Talent } from '../types';

interface ArtworkPreviewProps {
  talent: Talent;
  aspectClass?: string;
  detailed?: boolean;
}

/**
 * Renders either a user-uploaded image (via FileReader) with fallback,
 * or a bespoke, cohesive SVG/CSS artistic visual designed specifically for each Upper Egypt talent.
 * Zero external image URLs, zero distorted SVG Arabic text.
 */
export const ArtworkPreview: React.FC<ArtworkPreviewProps> = ({
  talent,
  aspectClass = 'aspect-[4/3]',
  detailed = false,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (talent.uploadedImage && !imageFailed) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[var(--bg-subtle)] select-none`}
      >
        <img
          src={talent.uploadedImage}
          alt={talent.title}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300"
        />
      </div>
    );
  }

  // For Writing category, render an authentic editorial Arabic manuscript preview using real Cairo HTML typography
  if (talent.category === 'writing') {
    const excerpt = (talent.literaryText || talent.summary)
      .split('\n')
      .filter((line) => line.trim().length > 0)
      .slice(0, detailed ? 4 : 3)
      .join(' ');

    const themeAccent =
      talent.artworkVariant === 'writing-manuscript-clay'
        ? '#B85D3B'
        : talent.artworkVariant === 'writing-manuscript-gold'
          ? '#C99738'
          : '#1B4965';

    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden select-none flex flex-col justify-between p-5 sm:p-6`}
        style={{
          background:
            'linear-gradient(150deg, #FBF8F2 0%, #F2ECE0 100%)',
        }}
      >
        {/* Subtle geometric paper rules */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="28" y1="68" x2="372" y2="68" stroke={themeAccent} strokeOpacity="0.22" strokeWidth="1" />
          <line x1="28" y1="248" x2="372" y2="248" stroke={themeAccent} strokeOpacity="0.18" strokeWidth="1" />
          <circle cx="48" cy="40" r="18" fill={themeAccent} fillOpacity="0.08" />
          <path
            d="M32 272 Q 110 258, 190 272 T 368 272"
            fill="none"
            stroke={themeAccent}
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-xs font-semibold text-[#475569]">
          <span className="inline-flex items-center gap-1.5" style={{ color: themeAccent }}>
            <Feather className="h-3.5 w-3.5" />
            <span>{talent.literaryGenre || 'نص أدبي'}</span>
          </span>
          <span className="tabular-nums text-[#64748B]">
            {talent.readingTimeMinutes || 2} دقائق قراءة
          </span>
        </div>

        <div className="relative z-10 my-auto py-3">
          <p
            className={`${
              detailed ? 'text-base sm:text-lg leading-8' : 'text-sm leading-7 line-clamp-3'
            } font-medium text-[#1E293B]`}
          >
            «{excerpt}»
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-[#64748B]">
          <span>بقلم: {talent.creatorName}</span>
          <span>{talent.governorate}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden select-none`}>
      {renderSvgComposition(talent.artworkVariant, talent.category)}
    </div>
  );
};

function renderSvgComposition(variant: ArtworkVariant, category: CategoryId) {
  switch (variant) {
    case 'art-nile-sunset':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="nileSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B4965" />
              <stop offset="48%" stopColor="#B85D3B" />
              <stop offset="82%" stopColor="#E4B35A" />
              <stop offset="100%" stopColor="#F5DFB0" />
            </linearGradient>
            <linearGradient id="nileWater" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#153A52" />
              <stop offset="50%" stopColor="#275F7E" />
              <stop offset="100%" stopColor="#1B4965" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#nileSky)" />
          {/* Warm Sun Disk */}
          <circle cx="248" cy="126" r="44" fill="#F8E2A6" opacity="0.92" />
          <circle cx="248" cy="126" r="64" fill="#F8E2A6" opacity="0.18" />
          {/* Western Theban Hills */}
          <path d="M0 194 L72 152 L145 174 L218 148 L302 178 L400 154 L400 212 L0 212 Z" fill="#7D3E2B" opacity="0.72" />
          <path d="M0 206 L95 176 L186 196 L284 170 L400 198 L400 220 L0 220 Z" fill="#462825" opacity="0.78" />
          {/* Nile Surface */}
          <rect y="205" width="400" height="95" fill="url(#nileWater)" />
          {/* Golden Light Ripples */}
          <rect x="208" y="218" width="82" height="4" rx="2" fill="#F2C86E" opacity="0.75" />
          <rect x="220" y="230" width="60" height="3.5" rx="1.75" fill="#F2C86E" opacity="0.6" />
          <rect x="230" y="242" width="40" height="3" rx="1.5" fill="#F2C86E" opacity="0.45" />
          {/* Felucca Sail Silhouette */}
          <path d="M126 206 L152 132 L176 204 Z" fill="#FBF6EC" opacity="0.92" />
          <path d="M114 211 Q150 220 188 210 L178 219 Q150 224 122 219 Z" fill="#10293A" />
        </svg>
      );

    case 'art-calligraphy-rhythm':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#F4EFE4" />
          {/* Geometric Grid Background */}
          <g stroke="#1B4965" strokeOpacity="0.08" strokeWidth="1">
            <line x1="80" y1="0" x2="80" y2="300" />
            <line x1="160" y1="0" x2="160" y2="300" />
            <line x1="240" y1="0" x2="240" y2="300" />
            <line x1="320" y1="0" x2="320" y2="300" />
            <line x1="0" y1="75" x2="400" y2="75" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="225" x2="400" y2="225" />
          </g>
          {/* Abstract Calligraphic Curves (Pure Geometry, no garbled letters) */}
          <circle cx="200" cy="150" r="88" fill="none" stroke="#C99738" strokeWidth="2.5" opacity="0.55" />
          <path
            d="M84 196 C122 92, 198 62, 232 146 C262 220, 310 198, 326 112"
            fill="none"
            stroke="#1B4965"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M112 224 C170 224, 242 190, 294 96"
            fill="none"
            stroke="#B85D3B"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.88"
          />
          {/* Calligraphic Reed Diacritic Diamonds */}
          <rect x="192" y="76" width="16" height="16" transform="rotate(45 200 84)" fill="#C99738" />
          <rect x="266" y="198" width="13" height="13" transform="rotate(45 272 204)" fill="#1B4965" />
          <rect x="122" y="102" width="11" height="11" transform="rotate(45 127 107)" fill="#B85D3B" />
        </svg>
      );

    case 'art-luxor-arches':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#EFE6D8" />
          {/* Sunlit Wall Plane */}
          <rect x="0" y="0" width="235" height="300" fill="#F8F3E9" />
          {/* Warm Clay Shadow Wall */}
          <polygon points="235,0 400,0 400,300 235,300" fill="#D9B799" />
          {/* Nubian Dome & Courtyard Arch */}
          <path d="M120 300 L120 148 A80 80 0 0 1 280 148 L280 300 Z" fill="#1B4965" />
          <path d="M142 300 L142 158 A58 58 0 0 1 258 158 L258 300 Z" fill="#B85D3B" />
          <path d="M168 300 L168 176 A32 32 0 0 1 232 176 L232 300 Z" fill="#F7E7CA" />
          {/* Diagonal Noon Shadow */}
          <polygon points="168,300 232,208 232,300" fill="#C99738" opacity="0.45" />
          {/* Geometric Nubian Triangle Band */}
          <g fill="#1B4965" opacity="0.72">
            <polygon points="34,42 46,24 58,42" />
            <polygon points="62,42 74,24 86,42" />
            <polygon points="90,42 102,24 114,42" />
          </g>
        </svg>
      );

    case 'art-fayoum-botanical':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#F6F3EB" />
          <circle cx="205" cy="148" r="96" fill="#DCE9EC" opacity="0.7" />
          <circle cx="242" cy="126" r="54" fill="#F0DFB7" opacity="0.6" />
          {/* Stems */}
          <path d="M196 270 Q192 186 202 92" stroke="#2D5A5C" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M195 215 Q148 182 126 142" stroke="#2D5A5C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M198 182 Q248 164 274 128" stroke="#2D5A5C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Botanical Leaves */}
          <path d="M126 142 C142 118, 174 134, 168 164 C148 166, 134 156, 126 142 Z" fill="#467A7B" opacity="0.86" />
          <path d="M274 128 C258 106, 224 122, 232 152 C252 154, 266 142, 274 128 Z" fill="#1B4965" opacity="0.75" />
          {/* Stylized Lotus Blossom */}
          <path d="M202 60 C222 86, 222 116, 202 132 C182 116, 182 86, 202 60 Z" fill="#B85D3B" opacity="0.88" />
          <path d="M202 132 C172 118, 156 96, 168 74 C188 86, 196 108, 202 132 Z" fill="#D58A5F" opacity="0.82" />
          <path d="M202 132 C232 118, 248 96, 236 74 C216 86, 208 108, 202 132 Z" fill="#D58A5F" opacity="0.82" />
        </svg>
      );

    case 'craft-akhmim-weave':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#F2E9DB" />
          {/* Horizontal Woven Bands */}
          <rect y="28" width="400" height="24" fill="#1B4965" />
          <rect y="58" width="400" height="8" fill="#C99738" />
          <rect y="234" width="400" height="8" fill="#C99738" />
          <rect y="248" width="400" height="24" fill="#1B4965" />
          {/* Central Akhmim Diamond Tapestry Motif */}
          <g fill="#B85D3B">
            <polygon points="80,150 120,104 160,150 120,196" />
            <polygon points="160,150 200,104 240,150 200,196" fill="#1B4965" />
            <polygon points="240,150 280,104 320,150 280,196" />
          </g>
          <g fill="#F2E9DB">
            <polygon points="104,150 120,130 136,150 120,170" />
            <polygon points="184,150 200,130 216,150 200,170" fill="#C99738" />
            <polygon points="264,150 280,130 296,150 280,170" />
          </g>
          {/* Fine Thread Texture Lines */}
          <g stroke="#1E293B" strokeOpacity="0.09" strokeWidth="1" strokeDasharray="4 4">
            <line x1="0" y1="92" x2="400" y2="92" />
            <line x1="0" y1="208" x2="400" y2="208" />
          </g>
        </svg>
      );

    case 'craft-qena-pottery':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#EFE7DA" />
          {/* Studio Horizon Shelf */}
          <rect y="226" width="400" height="74" fill="#DFD4C2" />
          {/* Soft Wall Circle Backdrop */}
          <circle cx="204" cy="146" r="88" fill="#E4D6C1" />
          {/* Tall Amphora Vessel */}
          <path
            d="M174 86 L216 86 L210 112 C236 132, 240 182, 222 232 L168 232 C150 182, 154 132, 180 112 Z"
            fill="#B85D3B"
          />
          {/* Carved Geometric Band */}
          <path d="M161 158 L229 158" stroke="#F4E7D3" strokeWidth="2.5" strokeDasharray="8 6" />
          <path d="M160 170 L230 170" stroke="#7E3B23" strokeWidth="2" />
          {/* Companion Round Clay Vessel */}
          <path
            d="M254 148 L286 148 L282 162 C304 176, 304 210, 288 234 L252 234 C236 210, 236 176, 258 162 Z"
            fill="#9B4D32"
          />
          {/* Small Nile-Blue Glazed Bowl */}
          <path d="M104 196 Q108 234 138 234 Q168 234 172 196 Z" fill="#1B4965" />
          <ellipse cx="138" cy="196" rx="34" ry="6" fill="#2A6182" />
        </svg>
      );

    case 'craft-palm-basket':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#F5EFE3" />
          {/* Concentric Woven Palm Basket Top-Down Craft Study */}
          <circle cx="200" cy="150" r="106" fill="#DFC798" stroke="#A67E43" strokeWidth="4" />
          <circle cx="200" cy="150" r="88" fill="none" stroke="#B85D3B" strokeWidth="7" strokeDasharray="16 10" />
          <circle cx="200" cy="150" r="68" fill="#EAD7B0" stroke="#1B4965" strokeWidth="5" strokeDasharray="12 8" />
          <circle cx="200" cy="150" r="46" fill="none" stroke="#A67E43" strokeWidth="4" strokeDasharray="8 6" />
          <circle cx="200" cy="150" r="26" fill="#1B4965" />
          <circle cx="200" cy="150" r="11" fill="#C99738" />
        </svg>
      );

    case 'craft-nubian-beads':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#F2ECE1" />
          <path d="M70 84 Q200 264 330 84" fill="none" stroke="#1B4965" strokeWidth="22" strokeLinecap="round" strokeDasharray="2 28" />
          <path d="M98 84 Q200 226 302 84" fill="none" stroke="#B85D3B" strokeWidth="16" strokeLinecap="round" strokeDasharray="2 22" />
          <path d="M128 84 Q200 186 272 84" fill="none" stroke="#C99738" strokeWidth="12" strokeLinecap="round" strokeDasharray="2 18" />
        </svg>
      );

    case 'coding-agri-app':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#122638" />
          {/* App Window Frame */}
          <rect x="34" y="28" width="332" height="244" rx="14" fill="#1A334A" stroke="#2F5574" strokeWidth="1.5" />
          {/* Top Bar */}
          <circle cx="56" cy="48" r="4.5" fill="#B85D3B" />
          <circle cx="72" cy="48" r="4.5" fill="#C99738" />
          <circle cx="88" cy="48" r="4.5" fill="#5FA8D3" />
          <rect x="236" y="42" width="108" height="12" rx="6" fill="#254461" />
          {/* Soil Moisture Curve Panel */}
          <rect x="52" y="74" width="196" height="114" rx="10" fill="#13293D" />
          <path d="M68 164 Q108 118 148 136 T232 98" fill="none" stroke="#5FA8D3" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="148" cy="136" r="5" fill="#C99738" />
          <circle cx="232" cy="98" r="5" fill="#5FA8D3" />
          {/* Right Sensor Cards */}
          <rect x="262" y="74" width="86" height="52" rx="10" fill="#21405C" />
          <rect x="276" y="88" width="42" height="7" rx="3.5" fill="#5FA8D3" />
          <rect x="276" y="103" width="56" height="9" rx="4.5" fill="#E2EEF7" opacity="0.85" />
          <rect x="262" y="136" width="86" height="52" rx="10" fill="#21405C" />
          <rect x="276" y="150" width="34" height="7" rx="3.5" fill="#C99738" />
          <rect x="276" y="165" width="52" height="9" rx="4.5" fill="#E2EEF7" opacity="0.85" />
          {/* Bottom Schedule Bars */}
          <rect x="52" y="202" width="296" height="52" rx="10" fill="#13293D" />
          <rect x="68" y="220" width="94" height="14" rx="7" fill="#5FA8D3" opacity="0.85" />
          <rect x="174" y="220" width="76" height="14" rx="7" fill="#B85D3B" opacity="0.85" />
          <rect x="262" y="220" width="70" height="14" rx="7" fill="#C99738" opacity="0.85" />
        </svg>
      );

    case 'coding-heritage-map':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#162A3C" />
          {/* Subtle Map Grid */}
          <g stroke="#2C4E6C" strokeWidth="1" opacity="0.55">
            <line x1="0" y1="60" x2="400" y2="60" />
            <line x1="0" y1="120" x2="400" y2="120" />
            <line x1="0" y1="180" x2="400" y2="180" />
            <line x1="0" y1="240" x2="400" y2="240" />
            <line x1="80" y1="0" x2="80" y2="300" />
            <line x1="160" y1="0" x2="160" y2="300" />
            <line x1="240" y1="0" x2="240" y2="300" />
            <line x1="320" y1="0" x2="320" y2="300" />
          </g>
          {/* Stylized Nile River Path Across Upper Egypt */}
          <path
            d="M236 0 C228 62, 174 102, 198 158 C220 206, 190 250, 178 300"
            fill="none"
            stroke="#5FA8D3"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Craft Workshop Nodes */}
          <circle cx="212" cy="72" r="11" fill="#C99738" />
          <circle cx="212" cy="72" r="20" fill="#C99738" opacity="0.22" />
          <circle cx="192" cy="148" r="12" fill="#B85D3B" />
          <circle cx="192" cy="148" r="22" fill="#B85D3B" opacity="0.24" />
          <circle cx="188" cy="228" r="10" fill="#F1F5F9" />
          {/* Floating Info Card */}
          <rect x="242" y="114" width="122" height="74" rx="12" fill="#203B54" stroke="#3D678B" strokeWidth="1.2" />
          <rect x="258" y="132" width="66" height="8" rx="4" fill="#F1F5F9" opacity="0.9" />
          <rect x="258" y="148" width="90" height="6" rx="3" fill="#94A3B8" opacity="0.7" />
          <rect x="258" y="162" width="52" height="10" rx="5" fill="#C99738" />
        </svg>
      );

    case 'coding-solar-robotics':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#132535" />
          {/* Solar Panel Grid */}
          <rect x="44" y="54" width="312" height="192" rx="12" fill="#1C3A54" stroke="#5FA8D3" strokeWidth="2" />
          <g stroke="#345E82" strokeWidth="1.5">
            <line x1="122" y1="54" x2="122" y2="246" />
            <line x1="200" y1="54" x2="200" y2="246" />
            <line x1="278" y1="54" x2="278" y2="246" />
            <line x1="44" y1="118" x2="356" y2="118" />
            <line x1="44" y1="182" x2="356" y2="182" />
          </g>
          {/* Dry-Cleaning Autonomous Rover Track */}
          <rect x="172" y="42" width="44" height="216" rx="10" fill="#C99738" />
          <rect x="182" y="64" width="24" height="172" rx="6" fill="#132535" />
          {/* Ultrasonic Sensor Nodes */}
          <circle cx="194" cy="84" r="6" fill="#5FA8D3" />
          <circle cx="194" cy="216" r="6" fill="#5FA8D3" />
          <rect x="186" y="128" width="16" height="44" rx="4" fill="#B85D3B" />
        </svg>
      );

    case 'coding-study-platform':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#152636" />
          <rect x="46" y="34" width="308" height="232" rx="14" fill="#1D354B" stroke="#315472" strokeWidth="1.5" />
          {/* Circular Focus Timer */}
          <circle cx="134" cy="148" r="52" fill="none" stroke="#2D4F6E" strokeWidth="10" />
          <circle
            cx="134"
            cy="148"
            r="52"
            fill="none"
            stroke="#C99738"
            strokeWidth="10"
            strokeDasharray="240 330"
            strokeLinecap="round"
            transform="rotate(-90 134 148)"
          />
          <rect x="112" y="143" width="44" height="10" rx="5" fill="#F1F5F9" />
          {/* Task Rows */}
          <rect x="214" y="88" width="114" height="26" rx="8" fill="#274764" />
          <circle cx="310" cy="101" r="6" fill="#5FA8D3" />
          <rect x="228" y="97" width="66" height="8" rx="4" fill="#E2EEF7" />
          <rect x="214" y="128" width="114" height="26" rx="8" fill="#274764" />
          <circle cx="310" cy="141" r="6" fill="#C99738" />
          <rect x="236" y="137" width="58" height="8" rx="4" fill="#E2EEF7" />
          <rect x="214" y="168" width="114" height="26" rx="8" fill="#274764" />
          <circle cx="310" cy="181" r="6" fill="#B85D3B" />
          <rect x="224" y="177" width="70" height="8" rx="4" fill="#E2EEF7" />
        </svg>
      );

    default:
      return (
        <div className="flex h-full w-full items-center justify-center bg-[var(--bg-subtle)] text-[var(--color-primary)]">
          {category === 'art' && <Palette className="h-12 w-12 opacity-60" />}
          {category === 'crafts' && <Scissors className="h-12 w-12 opacity-60" />}
          {category === 'writing' && <Feather className="h-12 w-12 opacity-60" />}
          {category === 'coding' && <Code2 className="h-12 w-12 opacity-60" />}
        </div>
      );
  }
}
