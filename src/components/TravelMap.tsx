"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Plus, Trash2, Copy, Check, Maximize2 } from "lucide-react";
import "leaflet/dist/leaflet.css";
import type * as LeafletNS from "leaflet";
import { portfolioData, type TemplateMode } from "@/data/portfolio";

export interface VisitedPlace {
  name: string;
  state: string;
  lat: number;
  lng: number;
  note?: string;
  custom?: boolean;
}

const PRESET_CITIES: Omit<VisitedPlace, "custom">[] = [
  { name: "Mumbai", state: "Maharashtra", lat: 19.076, lng: 72.8777 },
  { name: "Goa", state: "Goa", lat: 15.2993, lng: 74.124 },
  { name: "Mysuru", state: "Karnataka", lat: 12.2958, lng: 76.6394 },
  { name: "Hyderabad", state: "Telangana", lat: 17.385, lng: 78.4867 },
  { name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707 },
  { name: "Kochi", state: "Kerala", lat: 9.9312, lng: 76.2673 },
  { name: "Udaipur", state: "Rajasthan", lat: 24.5854, lng: 73.7125 },
  { name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lng: 82.9739 },
  { name: "Shimla", state: "Himachal Pradesh", lat: 31.1048, lng: 77.1734 },
  { name: "Leh", state: "Ladakh", lat: 34.1526, lng: 77.5771 },
  { name: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639 },
];

type TileStyle = "auto" | "google_streets" | "google_sat" | "dark";

export function TravelMap({ variant = "creative" }: { variant?: TemplateMode }) {
  const [customPlaces, setCustomPlaces] = useState<VisitedPlace[]>([]);
  const [selectedName, setSelectedName] = useState<string>("");
  const [tileStyle, setTileStyle] = useState<TileStyle>("auto");
  const [showAdd, setShowAdd] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [stateInput, setStateInput] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [coordsInput, setCoordsInput] = useState<{ lat: number; lng: number } | null>(null);
  const [lookingUp, setLookingUp] = useState(false);
  const [addError, setAddError] = useState("");
  const [copied, setCopied] = useState(false);

  const mapDivRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const layerGroupRef = useRef<LeafletNS.LayerGroup | null>(null);
  const tileLayerRef = useRef<LeafletNS.TileLayer | null>(null);
  const leafletRef = useRef<typeof LeafletNS | null>(null);
  const showAddRef = useRef(showAdd);
  showAddRef.current = showAdd;

  useEffect(() => {
    try {
      const savedPlaces = localStorage.getItem("jn-custom-places");
      if (savedPlaces) {
        const parsed = JSON.parse(savedPlaces) as VisitedPlace[];
        if (Array.isArray(parsed)) setCustomPlaces(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const allPlaces: VisitedPlace[] = useMemo(
    () => [
      ...portfolioData.visitedPlaces.map((p) => ({ ...p, custom: false })),
      ...customPlaces,
    ],
    [customPlaces]
  );

  const selectedPlace =
    allPlaces.find((p) => p.name === selectedName) ?? null;

  const isDarkTemplate = variant === "matrix" || variant === "space" || variant === "terminal";

  const accent =
    variant === "matrix"
      ? "#00ff41"
      : variant === "space"
        ? "#818cf8"
        : variant === "nature"
          ? "#2f6f44"
          : variant === "brutalist"
            ? "#ff3b1d"
            : variant === "professional"
              ? "#1c1917"
              : "#6b4fd8";

  const getTileConfig = (style: TileStyle) => {
    const resolved =
      style === "auto" ? (isDarkTemplate ? "dark" : "voyager") : style;
    switch (resolved) {
      case "dark":
        return {
          url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
          attribution: "&copy; OpenStreetMap &copy; CARTO",
        };
      case "google_streets":
        return {
          url: "https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",
          attribution: "&copy; Google Maps",
        };
      case "google_sat":
        return {
          url: "https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",
          attribution: "&copy; Google Satellite",
        };
      case "voyager":
      default:
        return {
          url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
          attribution: "&copy; OpenStreetMap &copy; CARTO",
        };
    }
  };

  // Initialize Leaflet map once on client
  useEffect(() => {
    let mounted = true;

    (async () => {
      if (!mapDivRef.current || mapRef.current) return;
      const L = await import("leaflet");
      if (!mounted || !mapDivRef.current) return;
      leafletRef.current = L;

      const map = L.map(mapDivRef.current, {
        center: [21.5, 76.5],
        zoom: 5,
        scrollWheelZoom: false,
        attributionControl: true,
      });

      const cfg = getTileConfig(tileStyle);
      tileLayerRef.current = L.tileLayer(cfg.url, {
        attribution: cfg.attribution,
        maxZoom: 18,
      }).addTo(map);

      layerGroupRef.current = L.layerGroup().addTo(map);

      map.on("click", async (ev: LeafletNS.LeafletMouseEvent) => {
        if (!showAddRef.current) return;
        const { lat, lng } = ev.latlng;
        setCoordsInput({ lat, lng });
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10`
          );
          if (res.ok) {
            const data = (await res.json()) as {
              address?: { city?: string; town?: string; village?: string; state?: string; country?: string };
            };
            const city = data.address?.city || data.address?.town || data.address?.village || "";
            const state = data.address?.state || data.address?.country || "";
            if (city) setNameInput(city);
            if (state) setStateInput(state);
          }
        } catch {
          // ignore reverse lookup failure
        }
      });

      mapRef.current = map;
      // Trigger marker render immediately
      setSelectedName((prev) => prev || "");
    })();

    return () => {
      mounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update tile layer when template or tile style changes
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = getTileConfig(tileStyle);
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: 18,
    }).addTo(map);
  }, [tileStyle, variant]);

  // Render markers & connecting route polyline whenever places or active selection changes
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!L || !map || !group) return;

    group.clearLayers();

    if (allPlaces.length > 1) {
      L.polyline(
        allPlaces.map((p) => [p.lat, p.lng] as [number, number]),
        {
          color: accent,
          weight: 2,
          opacity: 0.55,
          dashArray: "6 6",
        }
      ).addTo(group);
    }

    allPlaces.forEach((place) => {
      const isActive = selectedName === place.name;
      const icon = L.divIcon({
        className: "jn-map-pin-wrap",
        html: `<div style="display:flex;align-items:center;gap:6px;transform:translate(-7px,-7px);">
          <span style="width:${isActive ? 14 : 11}px;height:${isActive ? 14 : 11}px;border-radius:9999px;background:${isActive ? accent : "#ffffff"};border:2.5px solid ${isActive ? "#ffffff" : accent};box-shadow:0 0 12px ${accent};display:inline-block;"></span>
          <span style="background:rgba(15,15,20,0.85);color:#fff;padding:2px 7px;border-radius:6px;font-family:monospace;font-size:11px;font-weight:${isActive ? "700" : "500"};white-space:nowrap;border:1px solid ${isActive ? accent : "rgba(255,255,255,0.2)"};">${place.name}</span>
        </div>`,
        iconSize: [0, 0],
      });

      const marker = L.marker([place.lat, place.lng], { icon }).addTo(group);
      marker.on("click", () => {
        setSelectedName(place.name);
        map.flyTo([place.lat, place.lng], 8, { duration: 0.9 });
      });
    });

    if (coordsInput && showAdd) {
      const draftIcon = L.divIcon({
        className: "jn-map-pin-wrap",
        html: `<span style="width:14px;height:14px;border-radius:9999px;background:#f59e0b;border:2px solid #fff;display:inline-block;transform:translate(-7px,-7px);"></span>`,
        iconSize: [0, 0],
      });
      L.marker([coordsInput.lat, coordsInput.lng], { icon: draftIcon }).addTo(group);
    }
  }, [allPlaces, selectedName, accent, coordsInput, showAdd]);

  const handleFitAll = () => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map || allPlaces.length === 0) return;
    setSelectedName("");
    const bounds = L.latLngBounds(allPlaces.map((p) => [p.lat, p.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [45, 45], maxZoom: 6 });
  };

  const handleSelectPlace = (place: VisitedPlace) => {
    setSelectedName(place.name);
    if (mapRef.current) {
      mapRef.current.flyTo([place.lat, place.lng], 8, { duration: 0.9 });
    }
  };

  const saveCustom = (next: VisitedPlace[]) => {
    setCustomPlaces(next);
    localStorage.setItem("jn-custom-places", JSON.stringify(next));
  };

  const handleAddPlace = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    if (!cleanName) return;
    setAddError("");
    setLookingUp(true);

    try {
      const preset = PRESET_CITIES.find(
        (c) => c.name.toLowerCase() === cleanName.toLowerCase()
      );
      let lat = coordsInput?.lat ?? preset?.lat;
      let lng = coordsInput?.lng ?? preset?.lng;
      let resolvedState = stateInput.trim() || preset?.state || "";

      if (lat === undefined || lng === undefined) {
        const query = resolvedState ? `${cleanName}, ${resolvedState}` : cleanName;
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`
        );
        if (res.ok) {
          const data = (await res.json()) as { lat: string; lon: string; display_name?: string }[];
          if (data.length > 0) {
            lat = parseFloat(data[0].lat);
            lng = parseFloat(data[0].lon);
            if (!resolvedState && data[0].display_name) {
              const parts = data[0].display_name.split(",").map((s) => s.trim());
              resolvedState = parts[parts.length - 2] || parts[parts.length - 1] || "Visited";
            }
          }
        }
      }

      if (lat === undefined || lng === undefined || Number.isNaN(lat) || Number.isNaN(lng)) {
        setAddError("Could not locate that city. Try clicking the map or adding the state/country.");
        setLookingUp(false);
        return;
      }

      const newPlace: VisitedPlace = {
        name: cleanName,
        state: resolvedState || "India",
        lat,
        lng,
        note: noteInput.trim() || "Visited",
        custom: true,
      };

      const next = [
        ...customPlaces.filter((p) => p.name.toLowerCase() !== cleanName.toLowerCase()),
        newPlace,
      ];
      saveCustom(next);
      setSelectedName(cleanName);
      setCoordsInput(null);
      setNameInput("");
      setStateInput("");
      setNoteInput("");
      setShowAdd(false);
      if (mapRef.current) {
        mapRef.current.flyTo([lat, lng], 8, { duration: 1.0 });
      }
    } catch {
      setAddError("Location lookup failed. Please try again.");
    } finally {
      setLookingUp(false);
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(allPlaces, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const containerClass =
    variant === "professional"
      ? "border border-stone-300 bg-white p-4 text-stone-900"
      : variant === "matrix"
        ? "border border-[#00ff41]/45 bg-black/85 p-4 text-[#bbf7d0]"
        : variant === "space"
          ? "rounded-2xl border border-indigo-400/30 bg-[#080b1f]/85 p-4 text-slate-200 backdrop-blur-md"
          : variant === "nature"
            ? "rounded-3xl border border-[#2f6f44]/25 bg-white/90 p-4 text-[#173324]"
            : variant === "brutalist"
              ? "border-2 border-[#111111] bg-white p-4 text-[#111111] shadow-[5px_5px_0_#111111]"
              : variant === "terminal"
                ? "border border-[#30363d] bg-[#0d1117] p-4 text-[#c9d1d9]"
                : variant === "retro"
                  ? "border-2 border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] bg-white p-3.5 text-black"
                  : "sketch-box border-[1.5px] border-[#141316] bg-[#f6f5f2] p-4 text-[#141316]";

  return (
    <div className={containerClass}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] opacity-75">INTERACTIVE MAP &bull; {allPlaces.length} PLACES PINNED</p>
          <h3 className="text-base font-bold">Places Visited</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <select
            value={tileStyle}
            onChange={(e) => setTileStyle(e.target.value as TileStyle)}
            aria-label="Map tile style"
            className="border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
          >
            <option value="auto" className="text-black">Style: Auto (Theme)</option>
            <option value="google_streets" className="text-black">Google Streets</option>
            <option value="google_sat" className="text-black">Google Satellite</option>
            <option value="dark" className="text-black">Dark Matter</option>
          </select>

          <button
            type="button"
            onClick={handleFitAll}
            className="inline-flex items-center gap-1 border border-current/25 px-2.5 py-1.5 opacity-85 hover:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            All Pins
          </button>

          <button
            type="button"
            onClick={() => {
              setShowAdd((s) => !s);
              setCoordsInput(null);
            }}
            className="inline-flex items-center gap-1 border px-3 py-1.5 font-semibold transition-colors"
            style={{
              borderColor: accent,
              backgroundColor: showAdd ? accent : "transparent",
              color: showAdd ? (variant === "matrix" ? "#000" : "#fff") : "inherit",
            }}
          >
            <Plus className="h-3.5 w-3.5" />
            {showAdd ? "Close Form" : "Add Place"}
          </button>

          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-1 border border-current/25 px-2.5 py-1.5 opacity-80 hover:opacity-100"
            title="Copy places JSON"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : "Export"}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
        {/* Multi-pin Interactive Map */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden border border-current/20">
            <div ref={mapDivRef} className="h-[220px] w-full sm:h-[240px]" />
          </div>
          {showAdd && (
            <p className="mt-1.5 font-mono text-[11px] opacity-80">
              Tip: Click anywhere on the map to drop a pin &amp; auto-fill city/state, or type a city name.
            </p>
          )}
        </div>

        {/* Right Controls: Add Form + Selected Pin + City Chips */}
        <div className="space-y-3 lg:col-span-6">
          {showAdd ? (
            <form onSubmit={handleAddPlace} className="space-y-3 border border-current/20 p-4 text-xs">
              <p className="font-mono font-bold">ADD A VISITED PLACE</p>
              <select
                defaultValue=""
                onChange={(e) => {
                  const found = PRESET_CITIES.find((c) => c.name === e.target.value);
                  if (found) {
                    setNameInput(found.name);
                    setStateInput(found.state);
                    setCoordsInput({ lat: found.lat, lng: found.lng });
                  }
                }}
                className="w-full border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
              >
                <option value="">-- Quick city preset --</option>
                {PRESET_CITIES.map((c) => (
                  <option key={c.name} value={c.name} className="text-black">
                    {c.name}, {c.state}
                  </option>
                ))}
              </select>

              <input
                type="text"
                required
                placeholder="City name *"
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  setCoordsInput(null);
                }}
                className="w-full border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
              />
              <input
                type="text"
                placeholder="State / Country"
                value={stateInput}
                onChange={(e) => setStateInput(e.target.value)}
                className="w-full border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
              />
              <input
                type="text"
                placeholder="Note (e.g., Road trip)"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                className="w-full border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
              />
              {addError && <p className="text-[11px] text-red-500">{addError}</p>}
              <button
                type="submit"
                disabled={lookingUp}
                className="w-full py-2 font-mono font-bold text-white disabled:opacity-60"
                style={{ backgroundColor: accent, color: variant === "matrix" ? "#000" : "#fff" }}
              >
                {lookingUp ? "Locating..." : "Pin to Map"}
              </button>
            </form>
          ) : selectedPlace ? (
            <div className="border border-current/20 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold">
                  <MapPin className="h-3.5 w-3.5" style={{ color: accent }} />
                  {selectedPlace.name}, {selectedPlace.state}
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${selectedPlace.lat},${selectedPlace.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] underline opacity-80 hover:opacity-100"
                >
                  Google Maps ↗
                </a>
              </div>
              {selectedPlace.note && <p className="mt-1.5 text-xs opacity-80">{selectedPlace.note}</p>}
            </div>
          ) : (
            <div className="border border-current/20 p-4 text-xs opacity-80">
              Showing all {allPlaces.length} visited places across India. Click any pin or city chip below to zoom in.
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {allPlaces.map((place) => {
              const active = selectedName === place.name;
              return (
                <div
                  key={place.name}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-xs transition-colors ${
                    active ? "font-bold" : "border-current/20 opacity-80 hover:opacity-100"
                  }`}
                  style={
                    active
                      ? {
                          borderColor: accent,
                          backgroundColor: accent,
                          color: variant === "matrix" ? "#000" : "#fff",
                        }
                      : undefined
                  }
                >
                  <button
                    type="button"
                    onClick={() => handleSelectPlace(place)}
                    className="text-left"
                  >
                    {place.name}
                  </button>
                  {place.custom && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = customPlaces.filter((c) => c.name !== place.name);
                        saveCustom(next);
                        if (selectedName === place.name) handleFitAll();
                      }}
                      title={`Remove ${place.name}`}
                      className="opacity-75 hover:opacity-100"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
