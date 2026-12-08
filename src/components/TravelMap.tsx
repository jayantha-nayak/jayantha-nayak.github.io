"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Plus, Trash2, Copy, Check, Globe, KeyRound } from "lucide-react";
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

declare global {
  interface Window {
    google?: {
      maps: {
        Map: new (el: HTMLElement, opts: Record<string, unknown>) => unknown;
        Marker: new (opts: Record<string, unknown>) => {
          addListener: (ev: string, cb: () => void) => void;
        };
        LatLngBounds: new () => {
          extend: (pos: { lat: number; lng: number }) => void;
        };
      };
    };
  }
}

export function TravelMap({ variant = "creative" }: { variant?: TemplateMode }) {
  const [customPlaces, setCustomPlaces] = useState<VisitedPlace[]>([]);
  const [selectedName, setSelectedName] = useState<string>("Jaipur");
  const [mapType, setMapType] = useState<"m" | "k">("m"); // m = roadmap, k = satellite
  const [showAdd, setShowAdd] = useState(false);
  const [showKeyBox, setShowKeyBox] = useState(false);
  const [apiKey, setApiKey] = useState<string>(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "");
  const [keyDraft, setKeyDraft] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [stateInput, setStateInput] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [lookingUp, setLookingUp] = useState(false);
  const [addError, setAddError] = useState("");
  const [copied, setCopied] = useState(false);
  const gmapContainerRef = useRef<HTMLDivElement | null>(null);
  const [jsMapReady, setJsMapReady] = useState(false);

  useEffect(() => {
    try {
      const savedPlaces = localStorage.getItem("jn-custom-places");
      if (savedPlaces) {
        const parsed = JSON.parse(savedPlaces) as VisitedPlace[];
        if (Array.isArray(parsed)) setCustomPlaces(parsed);
      }
      const savedKey = localStorage.getItem("jn-gmaps-key");
      if (savedKey) setApiKey(savedKey);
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
    allPlaces.find((p) => p.name === selectedName) ?? allPlaces[0];

  // Optional multi-pin Google Maps JS API when user provides an API key
  useEffect(() => {
    if (!apiKey || !gmapContainerRef.current) {
      setJsMapReady(false);
      return;
    }

    const initMap = () => {
      if (!window.google?.maps || !gmapContainerRef.current) return;
      const map = new window.google.maps.Map(gmapContainerRef.current, {
        center: { lat: selectedPlace.lat, lng: selectedPlace.lng },
        zoom: 5,
        mapTypeId: mapType === "k" ? "hybrid" : "roadmap",
      });
      const bounds = new window.google.maps.LatLngBounds();
      allPlaces.forEach((p) => {
        const pos = { lat: p.lat, lng: p.lng };
        bounds.extend(pos);
        const marker = new window.google!.maps.Marker({
          position: pos,
          map,
          title: `${p.name}, ${p.state}${p.note ? ` — ${p.note}` : ""}`,
        });
        marker.addListener("click", () => setSelectedName(p.name));
      });
      setJsMapReady(true);
    };

    if (window.google?.maps) {
      initMap();
      return;
    }

    const existing = document.getElementById("jn-gmaps-sdk");
    if (!existing) {
      const script = document.createElement("script");
      script.id = "jn-gmaps-sdk";
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
      script.async = true;
      script.onload = initMap;
      document.head.appendChild(script);
    }
  }, [apiKey, allPlaces, mapType, selectedPlace.lat, selectedPlace.lng]);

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
      let lat = preset?.lat;
      let lng = preset?.lng;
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
        setAddError("Could not find coordinates for that place. Try including the state or country.");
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
      setNameInput("");
      setStateInput("");
      setNoteInput("");
      setShowAdd(false);
    } catch {
      setAddError("Network lookup failed. Please try again.");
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
      // ignore clipboard errors
    }
  };

  const embedQuery = encodeURIComponent(
    `${selectedPlace.name}, ${selectedPlace.state}`
  );
  const googleEmbedUrl = `https://maps.google.com/maps?q=${embedQuery}&t=${mapType}&z=10&ie=UTF8&iwloc=&output=embed`;
  const googleOpenUrl = `https://www.google.com/maps/search/?api=1&query=${selectedPlace.lat},${selectedPlace.lng}`;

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
          <p className="font-mono text-[11px] opacity-75">GOOGLE MAPS &bull; PLACES VISITED ({allPlaces.length})</p>
          <h3 className="text-base font-bold">Travel Map</h3>
        </div>
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => setMapType((m) => (m === "m" ? "k" : "m"))}
            className="inline-flex items-center gap-1 border border-current/25 px-2.5 py-1.5 opacity-85 hover:opacity-100"
          >
            <Globe className="h-3.5 w-3.5" />
            {mapType === "m" ? "Satellite" : "Road Map"}
          </button>
          <button
            type="button"
            onClick={() => setShowAdd((s) => !s)}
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
            onClick={() => setShowKeyBox((k) => !k)}
            className="inline-flex items-center gap-1 border border-current/25 px-2.5 py-1.5 opacity-75 hover:opacity-100"
            title="Optional Google Maps API key for multi-pin view"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">API Key</span>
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

      {showKeyBox && (
        <div className="mb-4 flex flex-wrap items-center gap-2 border border-current/20 p-3 font-mono text-xs">
          <input
            type="password"
            placeholder="Optional Google Maps JS API Key for multi-pin view"
            value={keyDraft}
            onChange={(e) => setKeyDraft(e.target.value)}
            className="min-w-[240px] flex-1 border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
          />
          <button
            type="button"
            onClick={() => {
              const trimmed = keyDraft.trim();
              setApiKey(trimmed);
              if (trimmed) localStorage.setItem("jn-gmaps-key", trimmed);
              else localStorage.removeItem("jn-gmaps-key");
              setShowKeyBox(false);
            }}
            className="px-3 py-1.5 font-bold text-white"
            style={{ backgroundColor: accent, color: variant === "matrix" ? "#000" : "#fff" }}
          >
            Apply Key
          </button>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
        {/* Real Google Maps Embed / Multi-Pin JS Map */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden border border-current/20 bg-black/5">
            {apiKey && jsMapReady ? (
              <div ref={gmapContainerRef} className="h-[200px] w-full sm:h-[220px]" />
            ) : (
              <>
                {apiKey && <div ref={gmapContainerRef} className="hidden" />}
                <iframe
                  title={`Google Map of ${selectedPlace.name}`}
                  src={googleEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[200px] w-full border-0 sm:h-[220px]"
                />
              </>
            )}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] opacity-75">
            <span>
              {selectedPlace.name}, {selectedPlace.state}
            </span>
            <a href={googleOpenUrl} target="_blank" rel="noopener noreferrer" className="underline">
              Open in Google Maps &nearr;
            </a>
          </div>
        </div>

        {/* Place Selector & Add Place Form */}
        <div className="space-y-3 lg:col-span-6">
          {showAdd ? (
            <form onSubmit={handleAddPlace} className="space-y-3 border border-current/20 p-4 text-xs">
              <p className="font-mono font-bold">ADD A VISITED PLACE</p>
              <div>
                <label className="mb-1 block font-mono opacity-75">Quick Preset</label>
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const found = PRESET_CITIES.find((c) => c.name === e.target.value);
                    if (found) {
                      setNameInput(found.name);
                      setStateInput(found.state);
                    }
                  }}
                  className="w-full border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
                >
                  <option value="">-- Select a preset or type any city --</option>
                  {PRESET_CITIES.map((c) => (
                    <option key={c.name} value={c.name} className="text-black">
                      {c.name}, {c.state}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="City name *"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
                />
                <input
                  type="text"
                  placeholder="State / Country"
                  value={stateInput}
                  onChange={(e) => setStateInput(e.target.value)}
                  className="border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Note (e.g., Solo trip)"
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
                {lookingUp ? "Locating on Map..." : "Add Place to Google Map"}
              </button>
            </form>
          ) : (
            selectedPlace && (
              <div className="border border-current/20 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold">
                    <MapPin className="h-3.5 w-3.5" style={{ color: accent }} />
                    {selectedPlace.name}, {selectedPlace.state}
                  </span>
                  <span className="font-mono text-[11px] opacity-70">
                    {selectedPlace.lat.toFixed(2)}°N, {selectedPlace.lng.toFixed(2)}°E
                  </span>
                </div>
                {selectedPlace.note && (
                  <p className="mt-1.5 text-xs opacity-80">{selectedPlace.note}</p>
                )}
              </div>
            )
          )}

          {/* Place Chips */}
          <div>
            <p className="mb-2 font-mono text-[11px] opacity-70">CLICK A PLACE TO VIEW ON GOOGLE MAPS:</p>
            <div className="flex flex-wrap gap-2">
              {allPlaces.map((place) => {
                const active = selectedPlace?.name === place.name;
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
                      onClick={() => setSelectedName(place.name)}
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
                          if (selectedName === place.name) setSelectedName("Jaipur");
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
    </div>
  );
}
