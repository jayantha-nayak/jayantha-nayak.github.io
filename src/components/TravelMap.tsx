"use client";

import { useEffect, useMemo, useState } from "react";
import { MapPin, Plus, Trash2, Copy, Check } from "lucide-react";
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

const INDIA_OUTLINE_COORDS: [number, number][] = [
  [35.5, 74.5], [37.0, 74.8], [35.5, 77.8], [34.0, 79.0], [32.5, 78.6],
  [31.0, 79.0], [30.0, 80.8], [28.5, 81.2], [27.5, 84.5], [26.7, 88.2],
  [27.8, 88.8], [27.2, 89.2], [27.0, 92.0], [28.2, 94.5], [29.2, 96.5],
  [27.8, 97.3], [26.5, 95.5], [24.5, 94.5], [22.0, 93.0], [24.5, 92.3],
  [25.2, 90.0], [26.0, 89.8], [24.0, 88.6], [21.7, 88.2], [20.5, 86.8],
  [19.0, 84.8], [17.5, 83.2], [15.5, 80.2], [13.0, 80.3], [10.3, 79.8],
  [8.1, 77.5], [9.5, 76.3], [11.8, 75.3], [13.3, 74.7], [15.4, 73.8],
  [19.0, 72.8], [21.0, 72.6], [20.8, 70.4], [22.3, 69.0], [23.5, 68.5],
  [24.5, 71.0], [26.8, 70.0], [29.5, 73.8], [32.5, 74.5], [34.5, 73.8],
];

function project(lat: number, lng: number) {
  const x = 20 + ((lng - 68) / 29.5) * 360;
  const y = 20 + ((37 - lat) / 30.5) * 400;
  return { x, y };
}

function unproject(x: number, y: number) {
  const lng = 68 + ((x - 20) / 360) * 29.5;
  const lat = 37 - ((y - 20) / 400) * 30.5;
  return {
    lat: Number(lat.toFixed(4)),
    lng: Number(lng.toFixed(4)),
  };
}

export function TravelMap({ variant = "creative" }: { variant?: TemplateMode }) {
  const [customPlaces, setCustomPlaces] = useState<VisitedPlace[]>([]);
  const [selectedName, setSelectedName] = useState<string>("Jaipur");
  const [showAdd, setShowAdd] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [stateInput, setStateInput] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [latInput, setLatInput] = useState("19.0760");
  const [lngInput, setLngInput] = useState("72.8777");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("jn-custom-places");
      if (saved) {
        const parsed = JSON.parse(saved) as VisitedPlace[];
        if (Array.isArray(parsed)) setCustomPlaces(parsed);
      }
    } catch {
      // ignore invalid storage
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

  const indiaPath = useMemo(() => {
    return (
      INDIA_OUTLINE_COORDS.map(([lat, lng], i) => {
        const { x, y } = project(lat, lng);
        return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(" ") + " Z"
    );
  }, []);

  const isDark = variant === "matrix" || variant === "space" || variant === "terminal";

  const saveCustom = (next: VisitedPlace[]) => {
    setCustomPlaces(next);
    localStorage.setItem("jn-custom-places", JSON.stringify(next));
  };

  const handleAddPlace = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    const lat = parseFloat(latInput);
    const lng = parseFloat(lngInput);
    if (!cleanName || Number.isNaN(lat) || Number.isNaN(lng)) return;

    const newPlace: VisitedPlace = {
      name: cleanName,
      state: stateInput.trim() || "India",
      lat,
      lng,
      note: noteInput.trim() || "Visited",
      custom: true,
    };

    const next = [...customPlaces.filter((p) => p.name.toLowerCase() !== cleanName.toLowerCase()), newPlace];
    saveCustom(next);
    setSelectedName(cleanName);
    setNameInput("");
    setStateInput("");
    setNoteInput("");
    setShowAdd(false);
  };

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!showAdd) return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 400;
    const y = ((e.clientY - rect.top) / rect.height) * 440;
    const coords = unproject(x, y);
    setLatInput(String(coords.lat));
    setLngInput(String(coords.lng));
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
      ? "border border-stone-300 bg-white p-5 text-stone-900"
      : variant === "matrix"
        ? "border border-[#00ff41]/45 bg-black/85 p-5 text-[#bbf7d0]"
        : variant === "space"
          ? "rounded-2xl border border-indigo-400/30 bg-[#080b1f]/85 p-5 text-slate-200 backdrop-blur-md"
          : variant === "nature"
            ? "rounded-3xl border border-[#2f6f44]/25 bg-white/90 p-5 text-[#173324]"
            : variant === "brutalist"
              ? "border-2 border-[#111111] bg-white p-5 text-[#111111] shadow-[6px_6px_0_#111111]"
              : variant === "terminal"
                ? "border border-[#30363d] bg-[#0d1117] p-5 text-[#c9d1d9]"
                : variant === "retro"
                  ? "border-2 border-b-[#fff] border-l-[#808080] border-r-[#fff] border-t-[#808080] bg-white p-4 text-black"
                  : "sketch-box border-[1.5px] border-[#141316] bg-[#f6f5f2] p-5 text-[#141316]";

  return (
    <div className={containerClass}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs opacity-75">PLACES VISITED ({allPlaces.length})</p>
          <h3 className="text-lg font-bold">Travel Map</h3>
        </div>
        <div className="flex flex-wrap gap-2 font-mono text-xs">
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
            onClick={handleCopyJson}
            className="inline-flex items-center gap-1 border border-current/25 px-2.5 py-1.5 opacity-80 hover:opacity-100"
            title="Copy places JSON"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : "Export"}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Interactive India SVG Map */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden border border-current/15 bg-current/[0.03] p-2">
            <svg
              viewBox="0 0 400 440"
              onClick={handleMapClick}
              className={`mx-auto h-auto w-full max-w-[380px] ${showAdd ? "cursor-crosshair" : ""}`}
              role="img"
              aria-label="Interactive map of places visited in India"
            >
              {/* India Silhouette */}
              <path
                d={indiaPath}
                fill={isDark ? "rgba(255,255,255,0.06)" : "rgba(20,19,22,0.05)"}
                stroke={accent}
                strokeOpacity="0.6"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />

              {/* Route Path connecting places */}
              {allPlaces.length > 1 && (
                <polyline
                  fill="none"
                  stroke={accent}
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  points={allPlaces
                    .map((p) => {
                      const { x, y } = project(p.lat, p.lng);
                      return `${x.toFixed(1)},${y.toFixed(1)}`;
                    })
                    .join(" ")}
                />
              )}

              {/* Draft Pin Preview when adding */}
              {showAdd && !Number.isNaN(parseFloat(latInput)) && !Number.isNaN(parseFloat(lngInput)) && (
                <circle
                  cx={project(parseFloat(latInput), parseFloat(lngInput)).x}
                  cy={project(parseFloat(latInput), parseFloat(lngInput)).y}
                  r="6"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
              )}

              {/* Visited Pins */}
              {allPlaces.map((place) => {
                const { x, y } = project(place.lat, place.lng);
                const active = selectedPlace?.name === place.name;
                return (
                  <g
                    key={place.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedName(place.name);
                    }}
                    className="cursor-pointer"
                  >
                    {active && (
                      <circle cx={x} cy={y} r="11" fill={accent} fillOpacity="0.22" />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r={active ? "5.5" : "4"}
                      fill={active ? accent : isDark ? "#ffffff" : "#141316"}
                      stroke={isDark ? "#07090d" : "#ffffff"}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 7}
                      y={y + 3}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight={active ? "700" : "500"}
                      fill="currentColor"
                    >
                      {place.name}
                    </text>
                  </g>
                );
              })}
            </svg>
            {showAdd && (
              <p className="mt-1 text-center font-mono text-[11px] opacity-75">
                Tip: Click anywhere on the map to pick coordinates, or choose a preset city.
              </p>
            )}
          </div>
        </div>

        {/* Place List & Add Place Form */}
        <div className="space-y-4 lg:col-span-5">
          {showAdd ? (
            <form onSubmit={handleAddPlace} className="space-y-3 border border-current/20 p-4 text-xs">
              <p className="font-mono font-bold">ADD A PLACE YOU VISITED</p>
              <div>
                <label className="mb-1 block font-mono opacity-75">Quick Preset</label>
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const found = PRESET_CITIES.find((c) => c.name === e.target.value);
                    if (found) {
                      setNameInput(found.name);
                      setStateInput(found.state);
                      setLatInput(String(found.lat));
                      setLngInput(String(found.lng));
                    }
                  }}
                  className="w-full border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
                >
                  <option value="">-- Select a city or enter custom --</option>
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
                  placeholder="State / Region"
                  value={stateInput}
                  onChange={(e) => setStateInput(e.target.value)}
                  className="border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Note (e.g., Dec 2025 trip)"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                className="w-full border border-current/25 bg-transparent px-2.5 py-1.5 outline-none"
              />
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <input
                  type="number"
                  step="any"
                  value={latInput}
                  onChange={(e) => setLatInput(e.target.value)}
                  aria-label="Latitude"
                  className="border border-current/25 bg-transparent px-2 py-1 outline-none"
                />
                <input
                  type="number"
                  step="any"
                  value={lngInput}
                  onChange={(e) => setLngInput(e.target.value)}
                  aria-label="Longitude"
                  className="border border-current/25 bg-transparent px-2 py-1 outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 font-mono font-bold text-white"
                style={{ backgroundColor: accent, color: variant === "matrix" ? "#000" : "#fff" }}
              >
                Save Pin to Map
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

          {/* Pin Chips */}
          <div className="flex flex-wrap gap-2">
            {allPlaces.map((place) => {
              const active = selectedPlace?.name === place.name;
              return (
                <div
                  key={place.name}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-xs transition-colors ${
                    active ? "font-bold" : "border-current/20 opacity-80 hover:opacity-100"
                  }`}
                  style={active ? { borderColor: accent } : undefined}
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
                      className="opacity-60 hover:text-red-500 hover:opacity-100"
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
