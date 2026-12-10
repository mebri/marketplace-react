import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { collection, query, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { getHomeSuggestions } from "../utils/searchEngine";
import AnimatedCar from "./AnimatedCar";
import "./Search.css";

function Home() {
  const navigate = useNavigate();
  const [openCategory, setOpenCategory] = useState(null);
  const [latestAds, setLatestAds] = useState([]);
  const [adsLoading, setAdsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchWrapperRef = useRef(null);

  const categories = [
    { id: "cars", icon: "🚗", title: "Cars", description: "New, used, electric cars and car rental", options: [
      { name: "🚗 New Cars", link: "/cars?condition=new" },
      { name: "🚙 Used Cars", link: "/cars?condition=used" },
      { name: "⚡ Electric Cars", link: "/cars?condition=electric" },
      { name: "🚘 Cars for Rent", link: "/cars?condition=rent" },
    ]},
    { id: "houses", icon: "🏠", title: "Houses", description: "Houses for sale and rent", options: [
      { name: "🏠 Houses for Sale", link: "/houses?type=sale" },
      { name: "🏠 Houses for Rent", link: "/houses?type=rent" },
    ]},
    { id: "rentals", icon: "🏢", title: "Rentals", description: "Apartments, shops and offices", options: [
      { name: "🏢 Apartments", link: "/rentals?type=apartment" },
      { name: "🏪 Shops", link: "/rentals?type=shop" },
      { name: "🏢 Offices", link: "/rentals?type=office" },
    ]},
    { id: "electronics", icon: "📱", title: "Electronics", description: "Phones, computers, TVs and more", options: [
      { name: "📱 New Phones", link: "/search?category=Electronics&subcategory=Phones&condition=new" },
      { name: "📱 Used Phones", link: "/search?category=Electronics&subcategory=Phones&condition=used" },
      { name: "💻 New Computers & Laptops", link: "/search?category=Electronics&subcategory=Computers&condition=new" },
      { name: "💻 Used Computers & Laptops", link: "/search?category=Electronics&subcategory=Computers&condition=used" },
      { name: "📺 New TVs", link: "/search?category=Electronics&subcategory=TVs&condition=new" },
      { name: "📺 Used TVs", link: "/search?category=Electronics&subcategory=TVs&condition=used" },
      { name: "🎧 Audio & Accessories", link: "/search?category=Electronics&subcategory=Audio" },
      { name: "🔌 Other Electronics", link: "/search?category=Electronics&subcategory=Other" },
    ]},
    { id: "furniture", icon: "🛋️", title: "Furniture", description: "New and used furniture", options: [
      { name: "🛋️ Sofas", link: "/search?category=Furniture&subcategory=Sofas" },
      { name: "🛏️ Beds", link: "/search?category=Furniture&subcategory=Beds" },
      { name: "🪑 Chairs & Tables", link: "/search?category=Furniture&subcategory=Chairs%20and%20Tables" },
      { name: "🗄️ Cabinets", link: "/search?category=Furniture&subcategory=Cabinets" },
      { name: "🪞 Other Furniture", link: "/search?category=Furniture&subcategory=Other" },
    ]},
    { id: "clothes", icon: "👗", title: "Clothes", description: "Men's and Women's fashion", options: [
      { name: "👕 Men's Clothing", link: "/search?category=Clothes&subcategory=Men" },
      { name: "👗 Women's Clothing", link: "/search?category=Clothes&subcategory=Women" },
      { name: "👟 Shoes", link: "/search?category=Clothes&subcategory=Shoes" },
      { name: "👜 Bags & Accessories", link: "/search?category=Clothes&subcategory=Accessories" },
    ]},
    { id: "labor", icon: "👷", title: "Labor & Services", description: "Find skilled workers and services", options: [
      { name: "👷 Construction Worker", link: "/search?category=Labor%20%26%20Services&subcategory=Construction" },
      { name: "⚡ Electrician", link: "/search?category=Labor%20%26%20Services&subcategory=Electrician" },
      { name: "🚰 Plumber", link: "/search?category=Labor%20%26%20Services&subcategory=Plumber" },
      { name: "🎨 Painter", link: "/search?category=Labor%20%26%20Services&subcategory=Painter" },
      { name: "🧹 Cleaning", link: "/search?category=Labor%20%26%20Services&subcategory=Cleaning" },
      { name: "🚚 Moving & Transport", link: "/search?category=Labor%20%26%20Services&subcategory=Moving" },
      { name: "🔧 Other Services", link: "/search?category=Labor%20%26%20Services&subcategory=Other" },
    ]},
    { id: "min-alish-tera", icon: "🏪", title: "ምንአለሽ ተራ", description: "Used and second-hand items", options: [
      { name: "📦 Used Items", link: "/search?category=ምንአለሽ%20ተራ&subcategory=Items" },
      { name: "♻️ Second-Hand Goods", link: "/search?category=ምንአለሽ%20ተራ&subcategory=Other" },
    ]},
  ];

  // REAL-TIME FIRESTORE LISTENER
  useEffect(() => {
    const q = query(collection(db, "ads"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ads = snapshot.docs.map((document) => ({ id: document.id, ...document.data() }));

      ads.sort((a, b) => {
        const aFeat = a.featured ? 1 : 0;
        const bFeat = b.featured ? 1 : 0;
        if (aFeat !== bFeat) return bFeat - aFeat;
        return getAdTime(b) - getAdTime(a);
      });

      setLatestAds(ads);
      setAdsLoading(false);
    }, (error) => {
      console.error("Error listening to ads:", error);
      setAdsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Close instant search dropdown on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const getAdTime = (ad) => {
    if (!ad?.createdAt) return 0;
    if (typeof ad.createdAt.toMillis === "function") return ad.createdAt.toMillis();
    if (typeof ad.createdAt === "object" && ad.createdAt.seconds) return ad.createdAt.seconds * 1000;
    if (ad.createdAt instanceof Date) return ad.createdAt.getTime();
    const date = new Date(ad.createdAt).getTime();
    return Number.isNaN(date) ? 0 : date;
  };

  const getPostedTime = (createdAt) => {
    if (!createdAt) return "";
    let postedDate;
    if (typeof createdAt.toDate === "function") postedDate = createdAt.toDate();
    else if (createdAt.seconds) postedDate = new Date(createdAt.seconds * 1000);
    else if (createdAt instanceof Date) postedDate = createdAt;
    else postedDate = new Date(createdAt);
    if (Number.isNaN(postedDate.getTime())) return "";

    const now = new Date();
    const difference = now.getTime() - postedDate.getTime();
    const seconds = Math.floor(difference / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (difference < 0) return "Just now";
    if (seconds < 60) return "Just now";
    if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
    if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
    return postedDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  const toggleCategory = (id) => {
    setOpenCategory(openCategory === id ? null : id);
  };

  const submitSearch = (override) => {
    const value = (typeof override === "string" ? override : searchText).trim();
    setDropdownOpen(false);
    navigate(value ? `/search?search=${encodeURIComponent(value)}` : "/search");
  };

  const openGoogleLens = () => {
    const value = searchText.trim();
    setDropdownOpen(false);
    navigate(
      value
        ? `/search?lens=1&search=${encodeURIComponent(value)}`
        : "/search?lens=1"
    );
  };

  const openAiSearch = () => {
    const value = searchText.trim();
    setDropdownOpen(false);
    navigate(
      value
        ? `/search?ai=1&search=${encodeURIComponent(value)}`
        : "/search?ai=1"
    );
  };

  const suggestions = useMemo(() => {
    if (!searchText.trim()) return { categories: [], locations: [], ads: [] };
    return getHomeSuggestions(latestAds, searchText, 5);
  }, [latestAds, searchText]);

  const hasSuggestions =
    suggestions.categories.length > 0 ||
    suggestions.locations.length > 0 ||
    suggestions.ads.length > 0;

  return (
    <main className="home-page">
      {/* BLUE HERO SECTION */}
      <section className="home-hero" style={{ overflow: "hidden", padding: "20px 0" }}>
        <div className="hero-marquee">
          <div className="hero-marquee-content">
            <h1>የኛ ገበያ</h1>
            <h2>Buy • Sell • Rent Across Ethiopia</h2>
            <p>Find cars, houses, rentals, electronics, furniture, labor and more anywhere in Ethiopia.</p>
          </div>
        </div>
      </section>

      <AnimatedCar />

      <div className="home-search-wrapper" ref={searchWrapperRef}>
        <div className="home-search">
          <input
            type="text"
            value={searchText}
            onFocus={() => {
              if (searchText.trim()) setDropdownOpen(true);
            }}
            onChange={(e) => {
              setSearchText(e.target.value);
              setDropdownOpen(Boolean(e.target.value.trim()));
            }}
            placeholder="🔎 Search cars, houses, furniture, labor and more..."
            onKeyDown={(e) => {
              if (e.key === "Enter") submitSearch();
              if (e.key === "Escape") setDropdownOpen(false);
            }}
          />
          <button
            type="button"
            className="home-search-camera-btn home-search-lens-btn"
            onClick={openGoogleLens}
            aria-label="Search with Google Lens"
            title="Search with Google Lens"
          >
            <span aria-hidden="true">📷</span>
            <span className="home-search-btn-label">Google Lens</span>
          </button>
          <button
            type="button"
            className="home-search-ai-btn"
            onClick={openAiSearch}
            aria-label="AI Search"
            title="Smart AI Search"
          >
            <span aria-hidden="true">✨</span>
            <span className="home-search-btn-label">AI Search</span>
          </button>
          <button
            type="button"
            className="home-search-icon"
            onClick={() => submitSearch()}
            aria-label="Search"
          >
            🔎
          </button>

          {dropdownOpen && searchText.trim() && (
            <div className="home-search-dropdown" role="listbox">
              {(suggestions.categories.length > 0 || suggestions.locations.length > 0) && (
                <div className="home-dropdown-section">
                  <div className="home-dropdown-label">Matching Categories &amp; Locations</div>
                  <div className="home-dropdown-chips">
                    {suggestions.categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        className="home-dropdown-chip"
                        onClick={() => {
                          setDropdownOpen(false);
                          navigate(`/search?category=${encodeURIComponent(cat)}`);
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                    {suggestions.locations.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        className="home-dropdown-chip"
                        onClick={() => {
                          setDropdownOpen(false);
                          navigate(`/search?city=${encodeURIComponent(loc)}`);
                        }}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {hasSuggestions ? (
                suggestions.ads.map(({ ad, priceNum }) => {
                  const thumb = Array.isArray(ad.images) && ad.images.length > 0 ? ad.images[0] : ad.image || "";
                  return (
                    <button
                      key={ad.id}
                      type="button"
                      className="home-dropdown-item"
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate(`/ad/${ad.id}`);
                      }}
                    >
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={ad.title || "Listing"}
                          referrerPolicy="no-referrer"
                          className="home-dropdown-thumb"
                        />
                      ) : (
                        <div className="home-dropdown-thumb" />
                      )}
                      <div className="home-dropdown-info">
                        <div className="home-dropdown-title">{ad.title || "Untitled Listing"}</div>
                        <div className="home-dropdown-meta">
                          {[ad.category, ad.subcity || ad.city].filter(Boolean).join(" · ")}
                        </div>
                      </div>
                      <span className="home-dropdown-price">
                        {priceNum > 0 ? `ETB ${priceNum.toLocaleString("en-US")}` : "Contact"}
                      </span>
                    </button>
                  );
                })
              ) : (
                <button
                  type="button"
                  className="home-dropdown-item"
                  onClick={() => submitSearch()}
                >
                  <div className="home-dropdown-info">
                    <div className="home-dropdown-title">Search for &ldquo;{searchText}&rdquo;</div>
                    <div className="home-dropdown-meta">Press Enter to view all search results</div>
                  </div>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <section className="home-categories">
        <h2 className="home-section-title">All Categories</h2>
        <div className="home-category-scroll">
          {categories
            .filter((c) => ["cars", "houses", "rentals", "electronics", "furniture", "clothes", "labor", "min-alish-tera"].includes(c.id))
            .map((category) => (
              <button
                key={category.id}
                type="button"
                className={`home-category-circle-item ${openCategory === category.id ? "active" : ""}`}
                onClick={() => toggleCategory(category.id)}
              >
                <div className="home-main-circle">{category.icon}</div>
                <div className="home-main-category-name">{category.title}</div>
              </button>
            ))}
        </div>

        {openCategory && (
          <div className="home-selected-options">
            {categories.filter((c) => c.id === openCategory).map((category) => (
              <div key={category.id} className="home-options-box">
                <h3>{category.title}</h3>
                <div className="home-options-list">
                  {category.options.map((option) => (
                    <Link key={option.name} to={option.link} className="home-option-button">{option.name}</Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ADVERTISING BANNER SPACE */}
      <section className="promoted-ad-section">
        <Link to="/post-ad" className="promoted-ad-banner">
          <div className="promoted-ad-content">
            <h3>📢 Want to sell something fast?</h3>
            <p>Post your ad on የኛ ገበያ today and reach thousands of buyers across Ethiopia!</p>
            <span className="promoted-ad-btn">Post Free Ad Now →</span>
          </div>
          <div className="promoted-ad-icon">🚀</div>
        </Link>
      </section>

      <section className="latest-ads-section">
        <div className="latest-ads-header">
          <h2>🆕 Latest Advertisements</h2>
          <Link to="/search" className="view-all-ads">View All →</Link>
        </div>

        {adsLoading ? (
          <div className="latest-ads-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div className="skeleton-card" key={i}>
                <div className="skeleton-img" />
                <div className="skeleton-info">
                  <div className="skeleton-line short" />
                  <div className="skeleton-line long" />
                  <div className="skeleton-line medium" />
                </div>
              </div>
            ))}
          </div>
        ) : latestAds.length === 0 ? (
          <div className="latest-ads-empty">
            <h3>No advertisements yet.</h3>
            <p>Be the first person to post an advertisement.</p>
            <Link to="/post-ad">📢 Post Advertisement</Link>
          </div>
        ) : (
          <div className="latest-ads-grid">
            {latestAds.map((ad) => {
              const adImage = Array.isArray(ad.images) && ad.images.length > 0 ? ad.images[0] : ad.image;
              const shortDescription = ad.description
                ? ad.description.length > 100
                  ? `${ad.description.substring(0, 100)}...`
                  : ad.description
                : "No description available.";
              const postedTime = getPostedTime(ad.createdAt);
              const isSold = ad.status === "sold";
              const isFeatured = ad.featured === true;

              return (
                <div className="latest-ad-card" key={ad.id}>
                  <Link to={`/ad/${ad.id}`} className="latest-ad-image-link">
                    <div className="latest-ad-image">
                      {isFeatured && <div className="card-featured-badge">⭐ FEATURED</div>}
                      {isSold && <div className="card-sold-badge">SOLD</div>}
                      {adImage ? (
                        <img
                          src={adImage}
                          alt={ad.title || "Advertisement"}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`latest-ad-photo ${isSold ? "sold-card-image" : ""}`}
                          onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                      ) : (
                        <div className="latest-no-image">📷 No Image</div>
                      )}
                    </div>
                  </Link>

                  <div className="latest-ad-info">
                    <span className="latest-ad-category">{ad.category || "Advertisement"}</span>
                    <h3>{ad.title || "Untitled Advertisement"}</h3>
                    <h4>ETB {ad.price}</h4>

                    {postedTime && <p className="latest-ad-posted-time">🕒 Posted {postedTime}</p>}
                    {ad.city && <p>📍 {ad.city}</p>}
                    {ad.condition && <p>🔄 {ad.condition}</p>}
                    {ad.subcategory && <p>📂 {ad.subcategory}</p>}

                    <p className="latest-ad-views">👁 {ad.views || 0} views</p>

                    <p className="latest-ad-description">{shortDescription}</p>

                    {Array.isArray(ad.images) && ad.images.length > 1 && (
                      <p className="image-count">🖼️ {ad.images.length} images</p>
                    )}
                    <Link to={`/ad/${ad.id}`} className="latest-view-button">👁 View Details</Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;