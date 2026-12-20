import { useEffect, useRef } from "react";
import type { Map as LMap, LayerGroup } from "leaflet";

type Pt = { lat: number; lng: number };
type Props = { pickup?: Pt | null; dropoff?: Pt | null; hauler?: Pt | null; className?: string };

const LAGOS: [number, number] = [6.5244, 3.3792];

function pin(kind: string, label: string) {
  return `<div class="sl-pin sl-pin--${kind}">${label}</div>`;
}

export function TripMap({ pickup, dropoff, hauler, className }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const L = useRef<typeof import("leaflet") | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("leaflet").then((mod) => {
      if (cancelled || !el.current || map.current) return;
      L.current = mod;
      map.current = mod.map(el.current, { zoomControl: false, attributionControl: true }).setView(LAGOS, 11);
      map.current.attributionControl.setPrefix(false);
      mod.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        subdomains: "abcd",
        maxZoom: 20,
        attribution: "© OpenStreetMap contributors © CARTO",
      }).addTo(map.current);
      layer.current = mod.layerGroup().addTo(map.current);
      draw();
    });
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw() {
    const mod = L.current;
    if (!mod || !map.current || !layer.current) return;
    layer.current.clearLayers();
    const pts: [number, number][] = [];
    const add = (p: Pt, html: string) => {
      mod.marker([p.lat, p.lng], { icon: mod.divIcon({ html, className: "", iconSize: [28, 28], iconAnchor: [14, 14] }) }).addTo(layer.current!);
      pts.push([p.lat, p.lng]);
    };
    if (pickup && dropoff) {
      const route: [number, number][] = [[pickup.lat, pickup.lng], [dropoff.lat, dropoff.lng]];
      mod.polyline(route, { color: "#ffffff", weight: 6, opacity: 0.8, lineCap: "round", lineJoin: "round" }).addTo(layer.current);
      mod.polyline(route, { color: "#566b30", weight: 3, dashArray: "2 7", lineCap: "round", lineJoin: "round" }).addTo(layer.current);
    }
    if (pickup) add(pickup, pin("pickup", "A"));
    if (dropoff) add(dropoff, pin("dropoff", "B"));
    if (hauler) add(hauler, pin("hauler", "H"));
    if (pts.length === 1) map.current.setView(pts[0]!, 13);
    else if (pts.length > 1) map.current.fitBounds(pts, { padding: [60, 60] });
  }

  useEffect(draw, [pickup?.lat, pickup?.lng, dropoff?.lat, dropoff?.lng, hauler?.lat, hauler?.lng]);

  return <div ref={el} className={className} aria-label="Map" role="region" />;
}
