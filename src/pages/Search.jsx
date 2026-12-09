import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import {
  ETHIOPIA_CITIES,
  buildExternalMarketplaceLinks,
  buildExternalSearchContext,
  getHomeSuggestions,
  parsePrice,
  searchAds,
} from "../utils/searchEngine";
import "./Search.css";

const RECENT_STORAGE_KEY = "yg_recent_searches";
const CLOUDINARY_UPLOAD_URL = "https://api.cloudinary.com/v1_1/lisqr7zn/image/upload";
const CLOUDINARY_UPLOAD_PRESET = "yeegna_uploads";
const WORKER_BASE_URL = "https://abaybot-worker.yegna.workers.dev";

const LENS_QUICK_TAGS = [
  "Toyota",
  "Hyundai",
  "BYD",
  "Suzuki",
  "Villa",
  "Apartment",
  "iPhone",
  "Samsung",
  "Laptop",
  "Sofa",
  "Spare Parts",
];

const SAMPLE_QUERIES = [
  "Toyota HiAce Diesel",
  "2022 Hyundai Bole under 6M",
  "hiace ናፍጣ",
  "Villa Bole",
  "ለቤተሰብ የሚሆን ቶዮታ መኪና አዲስ አበባ",
];

const QUICK_ADDIS_AREAS = ["Bole", "Summit", "CMC", "Ayat", "Lebu", "Sarbet", "Kazanchis"];

function loadRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string").slice(0, 6) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(term) {
  const clean = String(term || "").trim();
  if (!clean) return loadRecentSearches();
  try {
    const prev = loadRecentSearches().filter((x) => x.toLowerCase() !== clean.toLowerCase());
    const next = [clean, ...prev].slice(0, 6);
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
}

function HighlightText({ text, terms }) {
  const value = String(text || "");
  if (!value || !terms?.length) return <>{value}</>;
  const safeTerms = terms
    .filter((t) => t.length >= 2)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!safeTerms.length) return <>{value}</>;
  const regex = new RegExp(`(${safeTerms.join("|")})`, "gi");
  return (
    <>
      {value.split(regex).map((part, i) =>
        safeTerms.some((t) => part.toLowerCase() === t.toLowerCase()) ? (
          <mark key={i} className="yg-mark">
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

function AdImage({ src, alt }) {
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setBroken(false);
  }, [src]);

  if (!src || broken) {
    return <div className="yg-no-img">No Photo</div>;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setBroken(true)}
      className="yg-card-img"
    />
  );
}

function detectColorHint(ctx, width, height) {
  try {
    const data = ctx.getImageData(0, 0, width, height).data;
    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    let count = 0;
    const step = Math.max(4, Math.floor(data.length / 4 / 400)) * 4;
    for (let i = 0; i < data.length; i += step) {
      rSum += data[i];
      gSum += data[i + 1];
      bSum += data[i + 2];
      count += 1;
    }
    if (!count) return "";
    const r = rSum / count;
    const g = gSum / count;
    const b = bSum / count;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max < 65) return "Black";
    if (min > 205) return "White";
    if (max - min < 22) return "Silver / Gray";
    if (r > g + 35 && r > b + 35) return r > 170 && g > 110 ? "Gold / Orange" : "Red";
    if (b > r + 25 && b > g + 15) return "Blue";
    if (g > r + 20 && g > b + 20) return "Green";
    return "";
  } catch {
    return "";
  }
}

function resizeImageFileToBase64(file, maxEdge = 1024) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image format."));
      img.onload = () => {
        const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({ base64: dataUrl, mimeType: file.type || "image/jpeg", colorHint: "" });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const colorHint = detectColorHint(ctx, width, height);
        const compressed = canvas.toDataURL("image/jpeg", 0.84);
        resolve({ base64: compressed, mimeType: "image/jpeg", colorHint });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

async function uploadPhotoForGoogleLens(base64DataUrl) {
  const formData = new FormData();
  formData.append("file", base64DataUrl);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  const res = await fetch(CLOUDINARY_UPLOAD_URL, {
    method: "POST",
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.secure_url) {
    throw new Error(data?.error?.message || "Could not prepare photo for Google Lens.");
  }
  return data.secure_url;
}

function formatCompactEtb(num) {
  if (!num || num <= 0) return "0";
  if (num >= 1000000) return `${(num / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  if (num >= 1000) return `${Math.round(num / 1000)}K`;
  return num.toLocaleString("en-US");
}

export default function Search() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef(null);
  const searchBoxRef = useRef(null);
  const photoInputRef = useRef(null);

  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const [queryInput, setQueryInput] = useState(searchParams.get("search") || "");
  const [committedQuery, setCommittedQuery] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [subcategory, setSubcategory] = useState(searchParams.get("subcategory") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [subcity, setSubcity] = useState(searchParams.get("subcity") || "");
  const [condition, setCondition] = useState(searchParams.get("condition") || "");
  const [fuelType, setFuelType] = useState(searchParams.get("fuel") || "");
  const [transmission, setTransmission] = useState(searchParams.get("transmission") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [minYear, setMinYear] = useState(searchParams.get("minYear") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "relevance");
  const [useIntent, setUseIntent] = useState(true);
  const [viewMode, setViewMode] = useState("grid");

  // Instant autocomplete & history state
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState(() => loadRecentSearches());

  // Silent backend AI capability state (checks local server first, then Cloudflare Worker)
  const [aiCapabilities, setAiCapabilities] = useState({ aiSearch: false, imageSearch: false, baseUrl: "" });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiState, setAiState] = useState(null);

  // Google Lens visual search state (works everywhere, including static hosting)
  const [lensOpen, setLensOpen] = useState(false);
  const [lensLoading, setLensLoading] = useState(false);
  const [lensImageUrlInput, setLensImageUrlInput] = useState("");
  const [lensError, setLensError] = useState("");
  const [lensSession, setLensSession] = useState(null);

  // Sync URL query params when navigating from Home categories or browser history
  useEffect(() => {
    const q = searchParams.get("search") || "";
    setQueryInput(q);
    setCommittedQuery(q);
    setCategory(searchParams.get("category") || "");
    setSubcategory(searchParams.get("subcategory") || "");
    setType(searchParams.get("type") || "");
    setCity(searchParams.get("city") || "");
    setSubcity(searchParams.get("subcity") || "");
    setCondition(searchParams.get("condition") || "");
    setFuelType(searchParams.get("fuel") || "");
    setTransmission(searchParams.get("transmission") || "");
    setMinPrice(searchParams.get("minPrice") || "");
    setMaxPrice(searchParams.get("maxPrice") || "");
    setMinYear(searchParams.get("minYear") || "");
    setSort(searchParams.get("sort") || "relevance");
  }, [searchParams]);

  // Silently check if backend AI routes are available on this host or Cloudflare Worker
  useEffect(() => {
    let active = true;
    async function probeCapabilities(baseUrl) {
      try {
        const res = await fetch(`${baseUrl}/api/ai-capabilities`);
        const ct = res.headers.get("content-type") || "";
        if (!res.ok || !ct.includes("application/json")) return null;
        const data = await res.json();
        if (!data || (!data.aiSearch && !data.imageSearch)) return null;
        return {
          aiSearch: Boolean(data.aiSearch),
          imageSearch: Boolean(data.imageSearch),
          baseUrl,
        };
      } catch {
        return null;
      }
    }

    (async () => {
      const localCaps = await probeCapabilities("");
      const resolved = localCaps || (await probeCapabilities(WORKER_BASE_URL));
      if (active && resolved) {
        setAiCapabilities(resolved);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Press `/` anywhere to focus search input & click outside closes suggestions dropdown
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/") {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag !== "input" && tag !== "textarea" && tag !== "select") {
          e.preventDefault();
          inputRef.current?.focus();
          setDropdownOpen(true);
        }
      } else if (e.key === "Escape") {
        setDropdownOpen(false);
      }
    };
    const onOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onOutside);
    };
  }, []);

  // Load ads from Firebase Firestore
  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const snap = await getDocs(collection(db, "ads"));
        if (active) {
          setAds(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        }
      } catch (err) {
        console.error("Failed to load ads:", err);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const syncParams = (overrides = {}) => {
    const next = {
      search: overrides.search !== undefined ? overrides.search : committedQuery,
      category: overrides.category !== undefined ? overrides.category : category,
      subcategory: overrides.subcategory !== undefined ? overrides.subcategory : subcategory,
      type: overrides.type !== undefined ? overrides.type : type,
      city: overrides.city !== undefined ? overrides.city : city,
      subcity: overrides.subcity !== undefined ? overrides.subcity : subcity,
      condition: overrides.condition !== undefined ? overrides.condition : condition,
      fuel: overrides.fuel !== undefined ? overrides.fuel : fuelType,
      transmission: overrides.transmission !== undefined ? overrides.transmission : transmission,
      minPrice: overrides.minPrice !== undefined ? overrides.minPrice : minPrice,
      maxPrice: overrides.maxPrice !== undefined ? overrides.maxPrice : maxPrice,
      minYear: overrides.minYear !== undefined ? overrides.minYear : minYear,
      sort: overrides.sort !== undefined ? overrides.sort : sort,
    };
    const params = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v && !(k === "sort" && v === "relevance")) params.set(k, v);
    });
    setSearchParams(params, { replace: true });
  };

  const localSearch = useMemo(
    () =>
      searchAds(ads, {
        query: committedQuery,
        category,
        subcategory,
        type,
        city,
        subcity,
        condition,
        fuelType,
        transmission,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        minYear: minYear ? Number(minYear) : undefined,
        sort,
        useIntent,
      }),
    [
      ads,
      committedQuery,
      category,
      subcategory,
      type,
      city,
      subcity,
      condition,
      fuelType,
      transmission,
      minPrice,
      maxPrice,
      minYear,
      sort,
      useIntent,
    ]
  );

  // Instant suggestions as user types
  const liveSuggestions = useMemo(() => {
    if (!queryInput.trim()) return { categories: [], locations: [], queries: [], ads: [] };
    return getHomeSuggestions(ads, queryInput, 4);
  }, [ads, queryInput]);

  // Use AI-ranked results when AI search or Photo search is active, respecting sidebar facets
  const displayedResults = useMemo(() => {
    if (!aiState) return localSearch.results;

    const adById = new Map(ads.map((a) => [a.id, a]));
    const items = (aiState.items || [])
      .map((entry) => {
        const ad = entry.ad || adById.get(entry.id);
        if (!ad) return null;
        return {
          ad,
          priceNum: parsePrice(ad.price),
          score: entry.score || 100,
          matchedTerms: [],
          matchReasons: entry.reason ? [entry.reason] : [],
        };
      })
      .filter(Boolean);

    return items.filter(({ ad, priceNum }) => {
      if (category && String(ad.category || "").toLowerCase() !== category.toLowerCase()) return false;
      if (subcategory && !String(ad.subcategory || "").toLowerCase().includes(subcategory.toLowerCase())) return false;
      if (city && !`${ad.city || ""} ${ad.subcity || ""}`.toLowerCase().includes(city.toLowerCase())) return false;
      if (subcity && !`${ad.subcity || ""} ${ad.city || ""}`.toLowerCase().includes(subcity.toLowerCase())) return false;
      if (condition && !String(ad.condition || "").toLowerCase().includes(condition.toLowerCase())) return false;
      if (fuelType && !JSON.stringify(ad).toLowerCase().includes(fuelType.toLowerCase())) return false;
      if (transmission && !JSON.stringify(ad).toLowerCase().includes(transmission.toLowerCase())) return false;
      if (minPrice && (priceNum <= 0 || priceNum < Number(minPrice))) return false;
      if (maxPrice && (priceNum <= 0 || priceNum > Number(maxPrice))) return false;
      return true;
    });
  }, [aiState, localSearch.results, ads, category, subcategory, city, subcity, condition, fuelType, transmission, minPrice, maxPrice]);

  const activeMarketStats = useMemo(() => {
    if (!aiState) return localSearch.marketStats;
    const priced = displayedResults.map((r) => r.priceNum).filter((p) => p > 0).sort((a, b) => a - b);
    if (!priced.length) return null;
    return {
      count: priced.length,
      min: priced[0],
      max: priced[priced.length - 1],
      avg: Math.round(priced.reduce((sum, v) => sum + v, 0) / priced.length),
    };
  }, [aiState, localSearch.marketStats, displayedResults]);

  const externalQueryText = aiState?.externalQuery || committedQuery || queryInput;
  const externalSearchOptions = useMemo(
    () => ({
      query: externalQueryText,
      category,
      subcategory,
      city,
      subcity,
      condition,
      fuelType,
      transmission,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      minYear: minYear ? Number(minYear) : undefined,
      lensUrl: lensSession?.googleLensUrl || "",
    }),
    [
      externalQueryText,
      category,
      subcategory,
      city,
      subcity,
      condition,
      fuelType,
      transmission,
      minPrice,
      maxPrice,
      minYear,
      lensSession,
    ]
  );
  const externalContext = useMemo(
    () => buildExternalSearchContext(externalSearchOptions),
    [externalSearchOptions]
  );
  const externalLinks = useMemo(
    () => buildExternalMarketplaceLinks(externalSearchOptions),
    [externalSearchOptions]
  );

  const handleSearch = (e, override) => {
    if (e) e.preventDefault();
    const q = (typeof override === "string" ? override : queryInput).trim();
    setDropdownOpen(false);
    setAiState(null);
    setAiError("");
    setQueryInput(q);
    setCommittedQuery(q);
    setUseIntent(true);
    if (q) setRecentSearches(saveRecentSearch(q));
    syncParams({ search: q });
  };

  const handleAiTextSearch = async () => {
    const q = queryInput.trim();
    if (!q) {
      setAiError("Type a question or phrase first to run AI Search.");
      return;
    }

    setDropdownOpen(false);
    setAiLoading(true);
    setAiError("");
    setCommittedQuery(q);
    setRecentSearches(saveRecentSearch(q));
    syncParams({ search: q });

    try {
      const endpointBase = aiCapabilities.baseUrl || "";
      const resp = await fetch(`${endpointBase}/api/ai-search`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, ads }),
      });

      const contentType = resp.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        // Clean local smart-intent fallback if static host has no backend
        setAiState(null);
        setAiLoading(false);
        return;
      }

      const data = await resp.json();
      if (!resp.ok || !data?.aiResult) {
        throw new Error(data?.error || "AI search request failed.");
      }

      const aiResult = data.aiResult;
      const items = (aiResult.matchedAdIds || []).map((m) => ({
        id: m.id,
        score: m.relevanceScore || 90,
        reason: m.reason || "",
      }));

      setAiState({
        mode: "text",
        summary: aiResult.understoodSummary || `AI understood: "${q}"`,
        externalQuery: aiResult.externalSearchQuery || aiResult.searchQuery || q,
        items,
      });

      if (aiResult.category && !category) setCategory(aiResult.category);
      if (aiResult.city && !city) setCity(aiResult.city);
    } catch (err) {
      setAiError(err?.message || "Could not complete AI search.");
    } finally {
      setAiLoading(false);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setDropdownOpen(false);
    setAiLoading(true);
    setAiError("");

    try {
      const { base64, mimeType, colorHint } = await resizeImageFileToBase64(file);
      setLensError("");

      // Upload to Cloudinary so Google Lens URL search works on every device/host
      const [publicImageUrl, backendMatch] = await Promise.all([
        uploadPhotoForGoogleLens(base64).catch(() => ""),
        aiCapabilities.imageSearch
          ? fetch(`${aiCapabilities.baseUrl || ""}/api/image-search`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ imageBase64: base64, mimeType, ads }),
            })
              .then(async (resp) => {
                const ct = resp.headers.get("content-type") || "";
                if (!resp.ok || !ct.includes("application/json")) return null;
                return resp.json();
              })
              .catch(() => null)
          : Promise.resolve(null),
      ]);

      const googleLensUrl = publicImageUrl
        ? `https://lens.google.com/uploadbyurl?url=${encodeURIComponent(publicImageUrl)}`
        : "https://lens.google.com/";

      setLensSession({
        preview: base64,
        publicUrl: publicImageUrl,
        googleLensUrl,
        colorHint,
      });

      if (backendMatch?.analysis) {
        const { analysis, exactQuery, matches = [] } = backendMatch;
        const items = matches.map((m) => ({
          id: m.ad?.id,
          ad: m.ad,
          score: m.matchScore || m.matchPercentage || 90,
          reason:
            Array.isArray(m.matchReasons) && m.matchReasons.length > 0
              ? m.matchReasons.slice(0, 2).join(" · ")
              : "Visual match",
        }));

        const detectedLabel =
          [analysis.year, analysis.brand, analysis.model].filter(Boolean).join(" ") ||
          exactQuery ||
          analysis.category;

        setQueryInput(exactQuery || detectedLabel || "");
        setCommittedQuery(exactQuery || detectedLabel || "");
        setAiState({
          mode: "photo",
          photoPreview: base64,
          summary: `Photo identified: ${detectedLabel}${analysis.category ? ` (${analysis.category})` : ""}`,
          externalQuery: exactQuery || detectedLabel,
          items,
        });
      } else {
        setLensOpen(true);
      }
    } catch (err) {
      setLensError(err?.message || "Could not process photo for Google Lens.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleGoogleLensFromUrl = (e) => {
    e.preventDefault();
    const trimmed = lensImageUrlInput.trim();
    if (!/^https?:\/\/\S+/i.test(trimmed)) {
      setLensError("Enter a valid public image URL starting with https:// or http://");
      return;
    }
    setLensError("");
    setLensSession({
      preview: trimmed,
      publicUrl: trimmed,
      googleLensUrl: `https://lens.google.com/uploadbyurl?url=${encodeURIComponent(trimmed)}`,
      colorHint: "",
    });
  };

  const handleGoogleLensFile = async (e) => {
    setLensLoading(true);
    try {
      await handlePhotoUpload(e);
    } finally {
      setLensLoading(false);
    }
  };

  const clearRecentSearches = () => {
    try {
      localStorage.removeItem(RECENT_STORAGE_KEY);
    } catch {}
    setRecentSearches([]);
  };

  const resetAll = () => {
    setQueryInput("");
    setCommittedQuery("");
    setCategory("");
    setSubcategory("");
    setType("");
    setCity("");
    setSubcity("");
    setCondition("");
    setFuelType("");
    setTransmission("");
    setMinPrice("");
    setMaxPrice("");
    setMinYear("");
    setSort("relevance");
    setUseIntent(true);
    setAiState(null);
    setAiError("");
    setLensSession(null);
    setLensError("");
    setSearchParams({}, { replace: true });
  };

  const activeFilters = [
    category && {
      key: "category",
      label: `Category: ${category}`,
      clear: () => {
        setCategory("");
        setSubcategory("");
        syncParams({ category: "", subcategory: "" });
      },
    },
    subcategory && {
      key: "subcategory",
      label: `Type: ${subcategory}`,
      clear: () => {
        setSubcategory("");
        syncParams({ subcategory: "" });
      },
    },
    city && {
      key: "city",
      label: `City: ${city}`,
      clear: () => {
        setCity("");
        syncParams({ city: "" });
      },
    },
    subcity && {
      key: "subcity",
      label: `Area: ${subcity}`,
      clear: () => {
        setSubcity("");
        syncParams({ subcity: "" });
      },
    },
    condition && {
      key: "condition",
      label: `Condition: ${condition}`,
      clear: () => {
        setCondition("");
        syncParams({ condition: "" });
      },
    },
    fuelType && {
      key: "fuel",
      label: `Fuel: ${fuelType}`,
      clear: () => {
        setFuelType("");
        syncParams({ fuel: "" });
      },
    },
    transmission && {
      key: "transmission",
      label: `Transmission: ${transmission}`,
      clear: () => {
        setTransmission("");
        syncParams({ transmission: "" });
      },
    },
    minYear && {
      key: "minYear",
      label: `Year: ${minYear}+`,
      clear: () => {
        setMinYear("");
        syncParams({ minYear: "" });
      },
    },
    (minPrice || maxPrice) && {
      key: "price",
      label: `Budget: ${minPrice ? formatCompactEtb(Number(minPrice)) : "0"} - ${
        maxPrice ? formatCompactEtb(Number(maxPrice)) : "Any"
      } ETB`,
      clear: () => {
        setMinPrice("");
        setMaxPrice("");
        syncParams({ minPrice: "", maxPrice: "" });
      },
    },
  ].filter(Boolean);

  const showSuggestionsBox =
    dropdownOpen &&
    (queryInput.trim()
      ? liveSuggestions.categories.length > 0 ||
        liveSuggestions.locations.length > 0 ||
        liveSuggestions.queries.length > 0 ||
        liveSuggestions.ads.length > 0
      : recentSearches.length > 0);

  return (
    <div className="yg-search-page">
      <div className="yg-search-container">
        <header className="yg-search-header">
          <div className="yg-search-header-top">
            <h1>Marketplace Search</h1>
            <span className="yg-indexed-count">{ads.length} live listings</span>
          </div>
          <p className="yg-search-subtitle">
            Smart bilingual search in English &amp; Amharic with instant price, year, area, and spec understanding.
          </p>

          <div className="yg-search-box-wrap" ref={searchBoxRef}>
            <form className="yg-search-form" onSubmit={handleSearch}>
              <div className="yg-search-input-wrap">
                <input
                  ref={inputRef}
                  type="text"
                  className="yg-search-input"
                  value={queryInput}
                  onFocus={() => setDropdownOpen(true)}
                  onChange={(e) => {
                    setQueryInput(e.target.value);
                    setDropdownOpen(true);
                  }}
                  placeholder="Try '2022 Hyundai Bole under 6M', 'hiace ናፍጣ', or press '/'..."
                />
                {queryInput && (
                  <button
                    type="button"
                    className="yg-clear-btn"
                    onClick={() => handleSearch(null, "")}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
              <button type="submit" className="yg-submit-btn">
                Search
              </button>
              <button
                type="button"
                className={`yg-lens-btn ${lensOpen ? "active" : ""}`}
                onClick={() => {
                  setDropdownOpen(false);
                  setLensOpen((prev) => !prev);
                }}
              >
                <span>📷 Google Lens</span>
              </button>
              {aiCapabilities.aiSearch && (
                <button
                  type="button"
                  className="yg-ai-btn"
                  onClick={handleAiTextSearch}
                  disabled={aiLoading || !queryInput.trim()}
                >
                  {aiLoading ? "Thinking..." : "✨ AI Search"}
                </button>
              )}
            </form>

            {lensOpen && (
              <div className="yg-lens-panel">
                <div className="yg-lens-header">
                  <div>
                    <strong>Google Lens Visual Search</strong>
                    <p className="yg-lens-sub">
                      Upload a photo or paste an image link to search directly with Google Lens and filter matching marketplace listings.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="yg-link-btn"
                    onClick={() => setLensOpen(false)}
                  >
                    Close
                  </button>
                </div>

                <div className="yg-lens-actions">
                  <label className="yg-lens-upload-btn">
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      hidden
                      disabled={lensLoading || aiLoading}
                      onChange={handleGoogleLensFile}
                    />
                    <span>
                      {lensLoading || aiLoading
                        ? "Preparing photo..."
                        : "📸 Upload or Take Photo"}
                    </span>
                  </label>

                  <form className="yg-lens-url-form" onSubmit={handleGoogleLensFromUrl}>
                    <input
                      type="url"
                      className="yg-lens-url-input"
                      value={lensImageUrlInput}
                      onChange={(e) => setLensImageUrlInput(e.target.value)}
                      placeholder="Or paste image URL (https://...)"
                    />
                    <button type="submit" className="yg-filter-btn">
                      Load URL
                    </button>
                  </form>

                  <a
                    href="https://lens.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yg-lens-ext-link"
                  >
                    Open Google Lens →
                  </a>
                </div>

                {lensError && <div className="yg-lens-error">{lensError}</div>}

                {lensSession && (
                  <div className="yg-lens-result">
                    <img
                      src={lensSession.preview}
                      alt="Google Lens preview"
                      className="yg-lens-preview"
                    />
                    <div className="yg-lens-result-body">
                      <div className="yg-lens-result-top">
                        <a
                          href={lensSession.googleLensUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="yg-lens-open-btn"
                        >
                          Search This Photo on Google Lens →
                        </a>
                        {lensSession.colorHint && (
                          <span className="yg-lens-color-badge">
                            Color: {lensSession.colorHint}
                          </span>
                        )}
                      </div>
                      <p className="yg-lens-hint">
                        After checking the name/model on Google Lens, tap a tag or type it above to filter Yegna Gebeya listings:
                      </p>
                      <div className="yg-chip-row">
                        {LENS_QUICK_TAGS.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            className="yg-filter-btn"
                            onClick={() => handleSearch(null, tag)}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {showSuggestionsBox && (
              <div className="yg-suggest-dropdown" role="listbox">
                {!queryInput.trim() && recentSearches.length > 0 && (
                  <div className="yg-suggest-section">
                    <div className="yg-suggest-head">
                      <span>Recent Searches</span>
                      <button
                        type="button"
                        className="yg-link-btn"
                        onClick={clearRecentSearches}
                      >
                        Clear history
                      </button>
                    </div>
                    <div className="yg-suggest-chips">
                      {recentSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          className="yg-suggest-chip"
                          onClick={() => handleSearch(null, term)}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {queryInput.trim() && (
                  <>
                    {(liveSuggestions.categories.length > 0 ||
                      liveSuggestions.locations.length > 0 ||
                      liveSuggestions.queries.length > 0) && (
                      <div className="yg-suggest-section">
                        <div className="yg-suggest-head">
                          <span>Quick Matches</span>
                        </div>
                        <div className="yg-suggest-chips">
                          {liveSuggestions.categories.map((cat) => (
                            <button
                              key={`cat-${cat}`}
                              type="button"
                              className="yg-suggest-chip"
                              onClick={() => {
                                setDropdownOpen(false);
                                setCategory(cat);
                                setSubcategory("");
                                syncParams({ category: cat, subcategory: "" });
                              }}
                            >
                              Category: {cat}
                            </button>
                          ))}
                          {liveSuggestions.locations.map((loc) => (
                            <button
                              key={`loc-${loc}`}
                              type="button"
                              className="yg-suggest-chip"
                              onClick={() => {
                                setDropdownOpen(false);
                                setCity(loc);
                                syncParams({ city: loc });
                              }}
                            >
                              Location: {loc}
                            </button>
                          ))}
                          {liveSuggestions.queries.map((q) => (
                            <button
                              key={`q-${q}`}
                              type="button"
                              className="yg-suggest-chip"
                              onClick={() => handleSearch(null, q)}
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {liveSuggestions.ads.length > 0 && (
                      <div className="yg-suggest-section">
                        <div className="yg-suggest-head">
                          <span>Top Matching Listings</span>
                        </div>
                        {liveSuggestions.ads.map(({ ad, priceNum }) => {
                          const thumb =
                            Array.isArray(ad.images) && ad.images.length > 0
                              ? ad.images[0]
                              : ad.image || "";
                          return (
                            <button
                              key={ad.id}
                              type="button"
                              className="yg-suggest-item"
                              onClick={() => {
                                setDropdownOpen(false);
                                navigate(`/ad/${ad.id}`);
                              }}
                            >
                              {thumb ? (
                                <img src={thumb} alt="" className="yg-suggest-thumb" />
                              ) : (
                                <div className="yg-suggest-thumb yg-suggest-thumb-empty" />
                              )}
                              <div className="yg-suggest-info">
                                <div className="yg-suggest-title">
                                  {ad.title || "Untitled Listing"}
                                </div>
                                <div className="yg-suggest-meta">
                                  {[ad.category, ad.subcity || ad.city]
                                    .filter(Boolean)
                                    .join(" · ")}
                                </div>
                              </div>
                              <div className="yg-suggest-price">
                                {priceNum > 0
                                  ? `ETB ${priceNum.toLocaleString("en-US")}`
                                  : "Contact"}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {aiError && (
            <div className="yg-ai-error">
              <span>{aiError}</span>
              <button
                type="button"
                className="yg-link-btn"
                onClick={() => setAiError("")}
              >
                Dismiss
              </button>
            </div>
          )}

          {aiState ? (
            <div className="yg-ai-banner">
              <div className="yg-ai-banner-main">
                {aiState.photoPreview && (
                  <img
                    src={aiState.photoPreview}
                    alt="Uploaded search"
                    className="yg-ai-thumb"
                  />
                )}
                <span>
                  <strong>
                    {aiState.mode === "photo" ? "AI Photo Match:" : "AI Smart Search:"}
                  </strong>{" "}
                  {aiState.summary}
                </span>
              </div>
              <button
                type="button"
                className="yg-link-btn"
                onClick={() => setAiState(null)}
              >
                Back to smart search
              </button>
            </div>
          ) : useIntent && localSearch.intent.badges.length > 0 ? (
            <div className="yg-intent-bar">
              <span>
                <strong>Smart Understanding:</strong>{" "}
                {localSearch.intent.badges.join(" · ")}
              </span>
              <button
                type="button"
                className="yg-link-btn"
                onClick={() => setUseIntent(false)}
              >
                Search literal words instead
              </button>
            </div>
          ) : !committedQuery ? (
            <div className="yg-quick-samples">
              <span>Try searching:</span>
              {SAMPLE_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="yg-sample-link"
                  onClick={() => handleSearch(null, q)}
                >
                  {q}
                </button>
              ))}
            </div>
          ) : null}
        </header>

        <div className="yg-workspace">
          <aside className="yg-sidebar">
            <div className="yg-sidebar-head">
              <strong>Filters</strong>
              <button type="button" className="yg-link-btn" onClick={resetAll}>
                Reset all
              </button>
            </div>

            <div className="yg-facet-group">
              <p className="yg-facet-title">Category</p>
              <button
                type="button"
                className={`yg-cat-btn ${!category ? "active" : ""}`}
                onClick={() => {
                  setCategory("");
                  setSubcategory("");
                  syncParams({ category: "", subcategory: "" });
                }}
              >
                <span>All Categories</span>
                <span className="yg-count">{ads.length}</span>
              </button>
              {localSearch.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`yg-cat-btn ${
                    category.toLowerCase() === cat.toLowerCase() ? "active" : ""
                  }`}
                  onClick={() => {
                    const next =
                      category.toLowerCase() === cat.toLowerCase() ? "" : cat;
                    setCategory(next);
                    setSubcategory("");
                    syncParams({ category: next, subcategory: "" });
                  }}
                >
                  <span>{cat}</span>
                  <span className="yg-count">
                    {localSearch.categoryCounts[cat] || 0}
                  </span>
                </button>
              ))}
            </div>

            {localSearch.subcategories.length > 0 && (
              <div className="yg-facet-group">
                <p className="yg-facet-title">Subcategory / Type</p>
                <select
                  className="yg-select"
                  value={subcategory}
                  onChange={(e) => {
                    setSubcategory(e.target.value);
                    syncParams({ subcategory: e.target.value });
                  }}
                >
                  <option value="">All Types</option>
                  {localSearch.subcategories.map((sub) => (
                    <option key={sub.name} value={sub.name}>
                      {sub.name} ({sub.count})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="yg-facet-group">
              <p className="yg-facet-title">City &amp; Area</p>
              <select
                className="yg-select"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  syncParams({ city: e.target.value });
                }}
              >
                <option value="">All Cities</option>
                {ETHIOPIA_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} ({c.amharic})
                  </option>
                ))}
              </select>
              <div className="yg-chip-row yg-chip-row-spaced">
                {QUICK_ADDIS_AREAS.map((area) => {
                  const active = subcity.toLowerCase() === area.toLowerCase();
                  return (
                    <button
                      key={area}
                      type="button"
                      className={`yg-filter-btn ${active ? "active" : ""}`}
                      onClick={() => {
                        const next = active ? "" : area;
                        setSubcity(next);
                        syncParams({ subcity: next });
                      }}
                    >
                      {area}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="yg-facet-group">
              <p className="yg-facet-title">Budget (ETB)</p>
              <div className="yg-price-row">
                <input
                  type="number"
                  className="yg-num-input"
                  placeholder="Min ETB"
                  value={minPrice}
                  onChange={(e) => {
                    setMinPrice(e.target.value);
                    syncParams({ minPrice: e.target.value });
                  }}
                />
                <input
                  type="number"
                  className="yg-num-input"
                  placeholder="Max ETB"
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(e.target.value);
                    syncParams({ maxPrice: e.target.value });
                  }}
                />
              </div>
              <div className="yg-chip-row">
                {[
                  { label: "Under 500K", min: "", max: "500000" },
                  { label: "Under 2M", min: "", max: "2000000" },
                  { label: "Under 5M", min: "", max: "5000000" },
                  { label: "5M+", min: "5000000", max: "" },
                ].map((p) => {
                  const active = minPrice === p.min && maxPrice === p.max;
                  return (
                    <button
                      key={p.label}
                      type="button"
                      className={`yg-filter-btn ${active ? "active" : ""}`}
                      onClick={() => {
                        const nMin = active ? "" : p.min;
                        const nMax = active ? "" : p.max;
                        setMinPrice(nMin);
                        setMaxPrice(nMax);
                        syncParams({ minPrice: nMin, maxPrice: nMax });
                      }}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="yg-facet-group">
              <p className="yg-facet-title">Year (Vehicles)</p>
              <div className="yg-chip-row">
                {["2023", "2020", "2016", "2010"].map((yr) => {
                  const active = minYear === yr;
                  return (
                    <button
                      key={yr}
                      type="button"
                      className={`yg-filter-btn ${active ? "active" : ""}`}
                      onClick={() => {
                        const next = active ? "" : yr;
                        setMinYear(next);
                        syncParams({ minYear: next });
                      }}
                    >
                      {yr}+
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="yg-facet-group">
              <p className="yg-facet-title">Condition</p>
              <div className="yg-chip-row">
                {["New", "Used", "For Rent"].map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    className={`yg-filter-btn ${
                      condition.toLowerCase() === cond.toLowerCase() ? "active" : ""
                    }`}
                    onClick={() => {
                      const next =
                        condition.toLowerCase() === cond.toLowerCase() ? "" : cond;
                      setCondition(next);
                      syncParams({ condition: next });
                    }}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>

            <div className="yg-facet-group">
              <p className="yg-facet-title">Fuel &amp; Transmission</p>
              <div className="yg-chip-row">
                {["Diesel", "Petrol", "Electric", "Hybrid"].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`yg-filter-btn ${fuelType === f ? "active" : ""}`}
                    onClick={() => {
                      const next = fuelType === f ? "" : f;
                      setFuelType(next);
                      syncParams({ fuel: next });
                    }}
                  >
                    {f}
                  </button>
                ))}
                {["Manual", "Automatic"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`yg-filter-btn ${transmission === t ? "active" : ""}`}
                    onClick={() => {
                      const next = transmission === t ? "" : t;
                      setTransmission(next);
                      syncParams({ transmission: next });
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <main>
            <div className="yg-toolbar">
              <span>
                <strong>{loading || aiLoading ? "..." : displayedResults.length}</strong>{" "}
                {displayedResults.length === 1 ? "result" : "results"}
                {committedQuery ? ` for "${committedQuery}"` : ""}
              </span>

              <div className="yg-toolbar-controls">
                <button
                  type="button"
                  className={`yg-filter-btn ${viewMode === "grid" ? "active" : ""}`}
                  onClick={() => setViewMode("grid")}
                >
                  Grid
                </button>
                <button
                  type="button"
                  className={`yg-filter-btn ${viewMode === "list" ? "active" : ""}`}
                  onClick={() => setViewMode("list")}
                >
                  List
                </button>
                <select
                  className="yg-select"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    syncParams({ sort: e.target.value });
                  }}
                >
                  <option value="relevance">Best Match</option>
                  <option value="newest">Newest First</option>
                  <option value="year-new">Newest Year</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {!loading && activeMarketStats && activeMarketStats.count >= 2 && (
              <div className="yg-market-bar">
                <span className="yg-market-label">Market Price Guide:</span>
                <span>
                  Lowest <strong>ETB {formatCompactEtb(activeMarketStats.min)}</strong>
                </span>
                <span>
                  Average <strong>ETB {formatCompactEtb(activeMarketStats.avg)}</strong>
                </span>
                <span>
                  Highest <strong>ETB {formatCompactEtb(activeMarketStats.max)}</strong>
                </span>
              </div>
            )}

            {activeFilters.length > 0 && (
              <div className="yg-active-bar">
                {activeFilters.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    className="yg-active-remove"
                    onClick={f.clear}
                  >
                    <span>{f.label}</span>
                    <span>×</span>
                  </button>
                ))}
                <button type="button" className="yg-link-btn" onClick={resetAll}>
                  Clear all
                </button>
              </div>
            )}

            {!loading && !aiState && displayedResults.length === 0 && localSearch.didYouMean && (
              <div className="yg-toolbar">
                <span>
                  Did you mean:{" "}
                  <button
                    type="button"
                    className="yg-link-btn"
                    onClick={() => handleSearch(null, localSearch.didYouMean)}
                  >
                    {localSearch.didYouMean}
                  </button>
                  ?
                </span>
              </div>
            )}

            {loading || aiLoading ? (
              <div className="yg-empty">
                {aiLoading ? "Analyzing with Gemini AI..." : "Loading listings..."}
              </div>
            ) : displayedResults.length === 0 ? (
              <div className="yg-empty">
                <p>No matching listings found.</p>
                <button type="button" className="yg-submit-btn" onClick={resetAll}>
                  Reset filters
                </button>
              </div>
            ) : (
              <div className={viewMode === "grid" ? "yg-grid" : "yg-list"}>
                {displayedResults.map(({ ad, priceNum, matchedTerms, matchReasons }) => {
                  const thumb =
                    Array.isArray(ad.images) && ad.images.length > 0
                      ? ad.images[0]
                      : ad.image || "";
                  const specs = [
                    ad.year,
                    ad.fuelType,
                    ad.transmission,
                    ad.mileage ? `${ad.mileage} km` : "",
                  ]
                    .filter(Boolean)
                    .join(" · ");

                  return (
                    <Link key={ad.id} to={`/ad/${ad.id}`} className="yg-card">
                      <div className="yg-card-img-wrap">
                        <AdImage src={thumb} alt={ad.title || "Listing"} />
                      </div>
                      <div className="yg-card-body">
                        <p className="yg-card-meta">
                          {[
                            ad.category,
                            ad.subcity || ad.city,
                            ad.condition,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        <h3 className="yg-card-title">
                          <HighlightText
                            text={ad.title || "Untitled Listing"}
                            terms={matchedTerms}
                          />
                        </h3>
                        {specs && <p className="yg-card-specs">{specs}</p>}
                        {matchReasons && matchReasons.length > 0 && (
                          <p className="yg-card-ai-reason">
                            {matchReasons.join(" · ")}
                          </p>
                        )}
                        <div className="yg-card-price">
                          <span>
                            {priceNum > 0
                              ? `ETB ${priceNum.toLocaleString("en-US")}`
                              : "Contact Seller"}
                          </span>
                          <span className="yg-card-link">View details</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Federated Search Across External Ethiopian Marketplaces */}
            <section className="yg-external-panel">
              <div className="yg-external-head">
                <h2>Search Other Ethiopian Marketplaces</h2>
                <span>
                  {externalContext.hasUserSearch
                    ? `Searching "${externalContext.googlePhrase}" across external platforms`
                    : "Open your exact search across external platforms"}
                </span>
              </div>
              <div className="yg-external-grid">
                {externalLinks.map((site) => (
                  <a
                    key={site.id}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yg-external-link"
                  >
                    <span className="yg-external-name">{site.name} →</span>
                    <span className="yg-external-sub">{site.subtitle}</span>
                  </a>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}