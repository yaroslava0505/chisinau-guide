import React from 'react';
import type { ArticleImage } from '../../types';
import { useT } from '../../i18n';

/**
 * Real photographs under an article's text.
 *
 * Every photo carries its author and licence as a link back to the source —
 * that is the condition under which these images may be published at all, so
 * the credit is part of the figure rather than an optional decoration.
 */
interface ArticleGalleryProps {
  images: ArticleImage[];
}

export const ArticleGallery: React.FC<ArticleGalleryProps> = ({ images }) => {
  const t = useT();
  if (images.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {images.map((image) => (
        <figure key={image.src} className="space-y-2">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100">
            <img
              src={image.src}
              alt={image.caption}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="text-xs text-zinc-600 leading-relaxed">
            {image.caption}{' '}
            <a
              href={image.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-zinc-700 underline underline-offset-2"
            >
              {t.common.photo}: {image.credit.author} · {image.credit.license}
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
};
