import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import {
  ETHIOPIA_CITIES,
  buildExternalMarketplaceLinks,
  searchAds,
} from "../utils/searchEngine";
import "./Search.css";

const SAMPLE_QUERIES = [
  "Toyota HiAce Diesel",
  "2022 Hyundai Bole under 6M",
  "hiace ናፍጣ",
  "Villa Bole",
  "iPhone",
];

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

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef(null);

  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const [queryInput, setQueryInput] = useState(searchParams.get("search") || "");
  const [committedQuery, setCommittedQuery] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [subcategory, setSubcategory] = useState(searchParams.get("subcategory") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [condition, setCondition] = useState(searchParams.get("condition") || "");
  const [fuelType, setFuelType] = useState(searchParams.get("fuel") || "");
  const [transmission, setTransmission] = useState(searchParams.get("transmission") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "relevance");
  const [useIntent, setUseIntent] = useState(true);
  const [viewMode, setViewMode] = useState("grid");

  // Sync URL query params when navigating from Home categories or browser history
  useEffect(() => {
    const q = searchParams.get("search") || "";
    setQueryInput(q);
    setCommittedQuery(q);
    setCategory(searchParams.get("category") || "");
    setSubcategory(searchParams.get("subcategory") || "");
    setType(searchParams.get("type") || "");
    setCity(searchParams.get("city") || "");
    setCondition(searchParams.get("condition") || "");
    setFuelType(searchParams.get("fuel") || "");
    setTransmission(searchParams.get("transmission") || "");
    setMinPrice(searchParams.get("minPrice") || "");
    setMaxPrice(searchParams.get("maxPrice") || "");
    setSort(searchParams.get("sort") || "relevance");
  }, [searchParams]);

  // Press `/` anywhere to focus search input
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/") {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag !== "input" && tag !== "textarea" && tag !== "select") {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
      condition: overrides.condition !== undefined ? overrides.condition : condition,
      fuel: overrides.fuel !== undefined ? overrides.fuel : fuelType,
      transmission: overrides.transmission !== undefined ? overrides.transmission : transmission,
      minPrice: overrides.minPrice !== undefined ? overrides.minPrice : minPrice,
      maxPrice: overrides.maxPrice !== undefined ? overrides.maxPrice : maxPrice,
      sort: overrides.sort !== undefined ? overrides.sort : sort,
    };
    const params = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v && !(k === "sort" && v === "relevance")) params.set(k, v);
    });
    setSearchParams(params, { replace: true });
  };

  const { results, intent, categories, categoryCounts, didYouMean } = useMemo(
    () =>
      searchAds(ads, {
        query: committedQuery,
        category,
        subcategory,
        type,
        city,
        condition,
        fuelType,
        transmission,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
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
      condition,
      fuelType,
      transmission,
      minPrice,
      maxPrice,
      sort,
      useIntent,
    ]
  );

  const externalLinks = useMemo(
    () => buildExternalMarketplaceLinks(committedQuery || queryInput, city, category),
    [committedQuery, queryInput, city, category]
  );

  const handleSearch = (e, override) => {
    if (e) e.preventDefault();
    const q = (typeof override === "string" ? override : queryInput).trim();
    setQueryInput(q);
    setCommittedQuery(q);
    setUseIntent(true);
    syncParams({ search: q });
  };

  const resetAll = () => {
    setQueryInput("");
    setCommittedQuery("");
    setCategory("");
    setSubcategory("");
    setType("");
    setCity("");
    setCondition("");
    setFuelType("");
    setTransmission("");
    setMinPrice("");
    setMaxPrice("");
    setSort("relevance");
    setUseIntent(true);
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
      label: `Subcategory: ${subcategory}`,
      clear: () => {
        setSubcategory("");
        syncParams({ subcategory: "" });
      },
    },
    city && {
      key: "city",
      label: `Location: ${city}`,
      clear: () => {
        setCity("");
        syncParams({ city: "" });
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
    (minPrice || maxPrice) && {
      key: "price",
      label: `Budget: ${minPrice || "0"} - ${maxPrice || "Any"} ETB`,
      clear: () => {
        setMinPrice("");
        setMaxPrice("");
        syncParams({ minPrice: "", maxPrice: "" });
      },
    },
  ].filter(Boolean);

  return (
    <div className="yg-search-page">
      <div className="yg-search-container">
        <header className="yg-search-header">
          <div className="yg-search-header-top">
            <h1>Marketplace Search</h1>
            <span className="yg-indexed-count">{ads.length} listings</span>
          </div>
          <p className="yg-search-subtitle">
            Search in English or Amharic by model, location, specs, or budget (press / to focus).
          </p>

          <form className="yg-search-form" onSubmit={handleSearch}>
            <div className="yg-search-input-wrap">
              <input
                ref={inputRef}
                type="text"
                className="yg-search-input"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Search cars, houses, spare parts, locations, or budget..."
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
          </form>

          {useIntent && intent.badges.length > 0 ? (
            <div className="yg-intent-bar">
              <span>
                <strong>Understood:</strong> {intent.badges.join(" · ")}
              </span>
              <button
                type="button"
                className="yg-link-btn"
                onClick={() => setUseIntent(false)}
              >
                Search literal text instead
              </button>
            </div>
          ) : !committedQuery ? (
            <div className="yg-quick-samples">
              <span>Popular searches:</span>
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
              {categories.map((cat) => (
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
                  <span className="yg-count">{categoryCounts[cat] || 0}</span>
                </button>
              ))}
            </div>

            <div className="yg-facet-group">
              <p className="yg-facet-title">City / Location</p>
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
                {["Diesel", "Petrol", "Electric"].map((f) => (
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
                <strong>{loading ? "..." : results.length}</strong>{" "}
                {results.length === 1 ? "result" : "results"}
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
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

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

            {!loading && results.length === 0 && didYouMean && (
              <div className="yg-toolbar">
                <span>
                  Did you mean:{" "}
                  <button
                    type="button"
                    className="yg-link-btn"
                    onClick={() => handleSearch(null, didYouMean)}
                  >
                    {didYouMean}
                  </button>
                  ?
                </span>
              </div>
            )}

            {loading ? (
              <div className="yg-empty">Loading listings...</div>
            ) : results.length === 0 ? (
              <div className="yg-empty">
                <p>No matching listings found.</p>
                <button type="button" className="yg-submit-btn" onClick={resetAll}>
                  Reset filters
                </button>
              </div>
            ) : (
              <div className={viewMode === "grid" ? "yg-grid" : "yg-list"}>
                {results.map(({ ad, priceNum, matchedTerms }) => {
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
                  Open your exact search across external platforms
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