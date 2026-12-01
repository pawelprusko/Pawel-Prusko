import { useState, type Key } from 'react';
import BeforeAfterSlider from './BeforeAfterSlider';

interface SpaceShowcaseCardData {
  filename: string;
  expectedPath: string;
  title: string;
  description: string;
}

const SPACE_SHOWCASE_CARDS: SpaceShowcaseCardData[] = [
  {
    filename: 'dining-room',
    expectedPath: 'scenes/interior/dining-room.jpg',
    title: 'The Sunlit Dining Room',
    description:
      'Raking morning daylight balanced across limewash walls, aged oak tables, and raw linen - elevating raw mobile room captures into calm editorial hospitality frames.',
  },
  {
    filename: 'aperitivo-bar',
    expectedPath: 'scenes/interior/aperitivo-bar.jpg',
    title: 'The Evening Aperitivo Bar',
    description:
      'Harsh overhead bar glare replaced with intimate chiaroscuro spotlighting, deep marble reflections, and clean back-bar depth without closing service.',
  },
  {
    filename: 'chefs-pass',
    expectedPath: 'scenes/interior/chefs-pass.jpg',
    title: "The Open Chef's Pass",
    description:
      'Brushed stainless steel, stone prep counters, and rising steam rendered with commercial precision while stripping away kitchen line clutter.',
  },
];

const interiorImages = import.meta.glob(
  ['/src/scenes/interior/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}'],
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>;

function resolveInteriorImage(filename: string): string | undefined {
  const match = Object.entries(interiorImages).find(([path]) => {
    const base = path.split('/').pop()?.split('.')[0]?.toLowerCase();
    return base === filename.toLowerCase();
  });
  return match?.[1];
}

function SpaceShowcaseCard({ card }: { card: SpaceShowcaseCardData; key?: Key }) {
  const [loaded, setLoaded] = useState(false);
  const src = resolveInteriorImage(card.filename);

  return (
    <article className="flex flex-col w-full">
      <div
        className={`relative w-full overflow-hidden rounded-none bg-[#E6DBD2] ${
          loaded ? '' : 'aspect-[4/5] border border-text-darker/20'
        }`}
        style={loaded ? undefined : { aspectRatio: '4 / 5' }}
      >
        {(!src || !loaded) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8 text-center select-none pointer-events-none">
            <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#A8845A]">
              4 : 5 Editorial Frame
            </span>
            <span className="font-mono text-xs text-[#5C5A59] break-all">
              {card.expectedPath}
            </span>
          </div>
        )}

        {src && (
          <img
            src={src}
            alt={`${card.title} - Instant Interior Studio Elevation`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(false)}
            className={
              loaded
                ? 'w-full h-auto block transition-opacity duration-500 opacity-100'
                : 'absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none'
            }
          />
        )}
      </div>

      <h5 className="font-heading text-2xl text-secondary leading-snug mt-5 mb-2">
        {card.title}
      </h5>
      <p className="text-sm md:text-base font-sans text-text-muted leading-relaxed">
        {card.description}
      </p>
    </article>
  );
}

interface InstantInteriorSectionProps {
  onDiscussClick: () => void;
}

export default function InstantInteriorSection({ onDiscussClick }: InstantInteriorSectionProps) {
  const rawSpaceImg = resolveInteriorImage('interior-raw');
  const afterSpaceImg = resolveInteriorImage('interior-after');

  return (
    <>
      <span id="instant-interior-studio" className="block relative -top-24 pointer-events-none" />
      <section id="06-instant-interior-studio" className="mb-24 scroll-mt-24">
        <h2 className="text-xs font-mono font-semibold tracking-widest text-text-muted mb-6 uppercase">
          06 / INSTANT INTERIOR STUDIO
        </h2>

        <h3 className="font-heading text-4xl md:text-5xl lg:text-6xl text-secondary leading-tight mb-4">
          Reference-to-Editorial Space Elevation
        </h3>

        <p className="text-lg text-text-main font-sans leading-relaxed max-w-2xl mb-8">
          A specialized art direction service for restaurants, cocktail bars, boutique hotels, and hospitality groups. Start from raw smartphone captures of your actual dining room, bar, or open kitchen - we eliminate operational clutter, correct lens distortion, and replace harsh mixed lighting with Quiet Luxury editorial daylight while preserving 100% of your venue&apos;s real architecture and furniture.
        </p>

        {/* Interactive Before / After Comparison Slider */}
        <div className="mb-10 w-full">
          <BeforeAfterSlider
            beforeSrc={rawSpaceImg}
            afterSrc={afterSpaceImg}
            beforeLabel="RAW SPACE"
            afterLabel="INSTANT STUDIO"
            beforePlaceholder="scenes/interior/interior-raw.jpg"
            afterPlaceholder="scenes/interior/interior-after.jpg"
          />
        </div>

        {/* 3 Vertical Feature Pillars - matching Section 05 */}
        <div className="flex flex-col divide-y divide-text-darker/40 border-y border-text-darker/40 mb-12">
          <div className="py-6 md:py-8 flex flex-col md:flex-row md:items-baseline justify-between gap-3 md:gap-8">
            <h4 className="font-heading text-xl sm:text-2xl md:text-[25px] text-secondary md:w-[44%] flex-shrink-0 leading-snug">
              100% Architectural Identity Preserved
            </h4>
            <p className="text-sm md:text-base font-sans text-text-muted leading-relaxed flex-1">
              No fabricated rooms or fake layouts. Your real floor plan, windows, bar structure, seating, and signature materials remain completely faithful to the physical venue.
            </p>
          </div>
          <div className="py-6 md:py-8 flex flex-col md:flex-row md:items-baseline justify-between gap-3 md:gap-8">
            <h4 className="font-heading text-xl sm:text-2xl md:text-[25px] text-secondary md:w-[44%] flex-shrink-0 leading-snug">
              Decluttered &amp; Re-Lit for Editorial
            </h4>
            <p className="text-sm md:text-base font-sans text-text-muted leading-relaxed flex-1">
              Cables, plastic containers, harsh downlights, and wide-angle phone distortion are removed - replaced with directional window light, rich shadows, and tactile material depth.
            </p>
          </div>
          <div className="py-6 md:py-8 flex flex-col md:flex-row md:items-baseline justify-between gap-3 md:gap-8">
            <h4 className="font-heading text-xl sm:text-2xl md:text-[25px] text-secondary md:w-[44%] flex-shrink-0 leading-snug">
              Zero Service Disruption
            </h4>
            <p className="text-sm md:text-base font-sans text-text-muted leading-relaxed flex-1">
              Elevate your entire hospitality space without shutting down dining service, hiring lighting grip crews, or scheduling multi-day interior shoots.
            </p>
          </div>
        </div>

        {/* CTA Row - matching Section 05 */}
        <div className="mt-10 max-w-xl">
          <p className="text-sm md:text-base text-text-muted font-sans leading-relaxed mb-5">
            Have raw smartphone photos of your restaurant, bar, or kitchen? Send a sample frame for a tailored consultation.
          </p>
          <button
            type="button"
            onClick={onDiscussClick}
            className="bg-[#181716] text-[#F9F2EA] px-6 py-3 font-mono text-xs tracking-wider uppercase font-semibold hover:bg-[#A8845A] transition-colors cursor-pointer select-none inline-block whitespace-nowrap"
          >
            DISCUSS YOUR SPACE
          </button>
        </div>

        {/* PART B: Vertical Stack Showcase - Standalone "After" Spaces matching Section 04 */}
        <div className="mt-16 pt-12 border-t border-text-darker/20">
          <h4 className="text-xs font-mono font-semibold tracking-widest text-text-muted mb-8 uppercase">
            CURATED SPACE ELEVATIONS
          </h4>

          <div className="flex flex-col items-center gap-12 md:gap-16">
            {SPACE_SHOWCASE_CARDS.map((card) => (
              <SpaceShowcaseCard key={card.filename} card={card} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
