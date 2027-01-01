import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
// Same deal as the main map: Leaflet's CSS rides along with this lazy chunk,
// so articles without a map never download it.
import 'leaflet/dist/leaflet.css';
import type { ArticleMapPoint } from '../../types';
import { useT } from '../../i18n';

interface ArticleMapProps {
  points: ArticleMapPoint[];
}

/** Open the pin in OpenStreetMap — our tile source, and the one map a reader
 * can hand to any navigation app. */
function osmUrl(point: ArticleMapPoint): string {
  return `https://www.openstreetmap.org/?mlat=${point.latitude}&mlon=${point.longitude}#map=15/${point.latitude}/${point.longitude}`;
}

function numberedIcon(index: number): L.DivIcon {
  return L.divIcon({
    className: '',
    html: `<span style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;background:#0284c7;color:#fff;font:700 13px/1 Inter,system-ui,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.35);border:2px solid #fff">${index + 1}</span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

/**
 * A small map inside an article, for the places it talks about. The list under
 * it is not decoration: it is what a crawler and a reader with no JavaScript
 * get, and it carries the links out to OpenStreetMap.
 */
export const ArticleMap: React.FC<ArticleMapProps> = ({ points }) => {
  const t = useT();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current || points.length === 0) return;

    const map = L.map(containerRef.current, { scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 18,
    }).addTo(map);

    points.forEach((point, index) => {
      L.marker([point.latitude, point.longitude], { icon: numberedIcon(index) })
        .addTo(map)
        .bindPopup(
          `<strong>${point.name}</strong>${point.note ? `<br/>${point.note}` : ''}` +
            (point.href ? `<br/><a href="${point.href}">${t.articles.openPlace}</a>` : ''),
        );
    });

    map.fitBounds(
      L.latLngBounds(points.map((point) => [point.latitude, point.longitude] as [number, number])),
      { padding: [36, 36], maxZoom: points.length > 1 ? 15 : 12 },
    );
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [points]);

  if (points.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
        {t.articles.mapTitle}
      </h2>
      <div
        ref={containerRef}
        className="h-72 sm:h-96 w-full rounded-2xl overflow-hidden border border-zinc-200 z-0"
      />
      <ol className="space-y-2 text-sm text-zinc-700">
        {points.map((point, index) => (
          <li key={`${point.latitude},${point.longitude}`} className="flex gap-3">
            <span className="shrink-0 w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center">
              {index + 1}
            </span>
            <span>
              {point.href ? (
                <a
                  href={point.href}
                  className="font-semibold text-zinc-900 hover:text-sky-700 underline underline-offset-2"
                >
                  {point.name}
                </a>
              ) : (
                <strong className="font-semibold text-zinc-900">{point.name}</strong>
              )}
              {point.note ? ` — ${point.note}` : ''}{' '}
              <a
                href={osmUrl(point)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 hover:text-sky-900 underline underline-offset-2 whitespace-nowrap"
              >
                {t.articles.openInOsm}
              </a>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
};
