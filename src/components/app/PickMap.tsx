import { useEffect, useRef } from "react";
import type { Map as LMap } from "leaflet";

type Pt = { lat: number; lng: number };
const LAGOS: [number, number] = [6.5244, 3.3792];

function pin() {
  return `<div class="sl-pin sl-pin--pick"></div>`;
}

export function PickMap({ point, onPick, className }: { point: Pt | null; onPick: (p: Pt) => void; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const L = useRef<typeof import("leaflet") | null>(null);
  const mark = useRef<ReturnType<typeof import("leaflet").marker> | null>(null);
  const cb = useRef(onPick);
  cb.current = onPick;

  useEffect(() => {
    let cancelled = false;
    import("leaflet").then((mod) => {
      if (cancelled || !el.current || map.current) return;
      L.current = mod;
      map.current = mod.map(el.current, { zoomControl: true }).setView(point ? [point.lat, point.lng] : LAGOS, point ? 15 : 11);
      map.current.attributionControl.setPrefix(false);
      mod.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", { subdomains: "abcd", maxZoom: 20, attribution: "© OpenStreetMap contributors © CARTO" }).addTo(map.current);
      map.current.on("click", (e: { latlng: { lat: number; lng: number } }) => cb.current({ lat: e.latlng.lat, lng: e.latlng.lng }));
      if (point) draw();
    });
    return () => {
      cancelled = true;
      mark.current = null;
      map.current?.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw() {
    const mod = L.current;
    if (!mod || !map.current) return;
    mark.current?.remove();
    if (!point) return;
    mark.current = mod
      .marker([point.lat, point.lng], { icon: mod.divIcon({ html: pin(), className: "", iconSize: [28, 28], iconAnchor: [14, 14] }) })
      .addTo(map.current);
  }
  useEffect(draw, [point?.lat, point?.lng]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={el} className={className} role="region" aria-label="Tap the map to choose a spot" />;
}
