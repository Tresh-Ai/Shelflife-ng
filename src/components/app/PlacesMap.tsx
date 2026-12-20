import { useEffect, useRef } from "react";
import type { Map as LMap, LayerGroup } from "leaflet";

export type MapPlace = { id: string; name: string; lat: number; lng: number };
type Props = { places: MapPlace[]; selected?: string | null; me?: { lat: number; lng: number } | null; onSelect?: (id: string) => void; className?: string };

export function PlacesMap({ places, selected, me, onSelect, className }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const L = useRef<typeof import("leaflet") | null>(null);
  const sel = useRef(onSelect); sel.current = onSelect;

  useEffect(() => {
    let off = false;
    import("leaflet").then((mod) => {
      if (off || !el.current || map.current) return;
      L.current = mod;
      map.current = mod.map(el.current, { zoomControl: false }).setView([6.5244, 3.3792], 10);
      map.current.attributionControl.setPrefix(false);
      mod.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", { subdomains: "abcd", maxZoom: 20, attribution: "© OpenStreetMap contributors © CARTO" }).addTo(map.current);
      layer.current = mod.layerGroup().addTo(map.current);
      draw(true);
    });
    return () => { off = true; map.current?.remove(); map.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw(fit = false) {
    const mod = L.current;
    if (!mod || !map.current || !layer.current) return;
    layer.current.clearLayers();
    for (const p of places) {
      const on = p.id === selected;
      const html = `<div class="sl-pin ${on ? "sl-pin--hub-selected" : "sl-pin--hub"}"></div>`;
      mod.marker([p.lat, p.lng], { title: p.name, icon: mod.divIcon({ html, className: "", iconSize: [28, 28], iconAnchor: [14, 14] }) })
        .on("click", () => sel.current?.(p.id)).bindTooltip(p.name).addTo(layer.current);
    }
    if (me) mod.marker([me.lat, me.lng], { icon: mod.divIcon({ html: `<div class="sl-pin sl-pin--me"></div>`, className: "", iconSize: [28, 28], iconAnchor: [14, 14] }) }).addTo(layer.current);
    const s = places.find((p) => p.id === selected);
    if (s) map.current.setView([s.lat, s.lng], 13);
    else if (fit && places.length) map.current.fitBounds(places.map((p) => [p.lat, p.lng] as [number, number]), { padding: [40, 40] });
  }
  useEffect(() => draw(), [places, selected, me?.lat, me?.lng]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={el} className={className} role="region" aria-label="Map" />;
}
