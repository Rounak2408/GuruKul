import { SCHOOL_ASSETS, type SchoolAssetKey } from '../../data/schoolAssets';
import { useSiteContent } from '../../context/SiteContentContext';

interface HeritageImageProps {
  assetKey?: SchoolAssetKey;
  customUrl?: string;
  customAlt?: string;
  caption?: string;
  showCaption?: boolean;
  aspect?: '16/9' | '4/3' | '3/4' | '16/10' | '1/1' | '21/9' | 'auto';
  objectPosition?: 'center' | 'top' | 'bottom';
  framed?: boolean;
  className?: string;
  priority?: boolean;
}

const ASPECT_CLASSES: Record<NonNullable<HeritageImageProps['aspect']>, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  '16/10': 'aspect-[16/10]',
  '1/1': 'aspect-square',
  '21/9': 'aspect-[21/9]',
  auto: '',
};

const POS_CLASSES = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
};

export function HeritageImage({
  assetKey,
  customUrl,
  customAlt,
  caption,
  showCaption = true,
  aspect = '4/3',
  objectPosition = 'center',
  framed = false,
  className = '',
  priority = false,
}: HeritageImageProps) {
  const { content } = useSiteContent();
  const asset = assetKey ? SCHOOL_ASSETS[assetKey] : undefined;
  const overrideUrl = assetKey ? content.mediaOverrides?.[assetKey] : undefined;
  const resolvedUrl = customUrl || overrideUrl || asset?.sourceUrl || '';
  const resolvedAlt = customAlt || asset?.altText || 'Gurukul Central School, Ghosi, Jehanabad';
  const resolvedCaption = caption ?? asset?.caption;

  return (
    <figure className={`group relative overflow-hidden bg-[#14243A] ${ASPECT_CLASSES[aspect]} ${className}`}>
      {framed && (
        <span
          className="pointer-events-none absolute inset-2.5 z-10 border border-[#F7F5EF]/35 transition-colors duration-500 group-hover:border-[#B89A60]/70"
          aria-hidden="true"
        />
      )}
      <img
        src={resolvedUrl}
        alt={resolvedAlt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`h-full w-full object-cover ${POS_CLASSES[objectPosition]} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
      />
      {showCaption && resolvedCaption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0D1827]/90 via-[#0D1827]/55 to-transparent px-4 sm:px-5 pt-10 pb-3.5 text-xs leading-snug text-[#F7F5EF]/95">
          {resolvedCaption}
        </figcaption>
      )}
    </figure>
  );
}
