// Pure JavaScript All-Ethiopia Bilingual Marketplace Search Engine (English + Amharic + Ethiopic Numerals)
// Covers all Ethiopian regions, Addis sub-cities, vehicles, real estate, agriculture, electronics, jobs & external marketplace links.

export const DEFAULT_MARKETPLACE_CATEGORIES = [
  "Cars",
  "Houses",
  "Rentals",
  "Electronics",
  "Furniture",
  "Clothes",
  "Building Materials",
  "Spare Parts",
  "Labor & Services",
  "ምንአለሽ ተራ",
];

export const ETHIOPIA_CITIES = [
  { name: "Addis Ababa", amharic: "አዲስ አበባ" },
  { name: "Adama", amharic: "አዳማ" },
  { name: "Hawassa", amharic: "ሀዋሳ" },
  { name: "Bahir Dar", amharic: "ባህር ዳር" },
  { name: "Dire Dawa", amharic: "ድሬዳዋ" },
  { name: "Mekelle", amharic: "መቐለ" },
  { name: "Bishoftu", amharic: "ቢሾፍቱ" },
  { name: "Gondar", amharic: "ጎንደር" },
  { name: "Jimma", amharic: "ጅማ" },
  { name: "Dessie", amharic: "ደሴ" },
  { name: "Kombolcha", amharic: "ኮምቦልቻ" },
  { name: "Shashemene", amharic: "ሻሸመኔ" },
  { name: "Jigjiga", amharic: "ጅግጅጋ" },
  { name: "Harar", amharic: "ሐረር" },
  { name: "Arba Minch", amharic: "አርባ ምንጭ" },
  { name: "Debre Birhan", amharic: "ደብረ ብርሃን" },
  { name: "Hosanna", amharic: "ሆሳዕና" },
  { name: "Wolaita Sodo", amharic: "ወላይታ ሶዶ" },
  { name: "Nekemte", amharic: "ነቀምቴ" },
  { name: "Ambo", amharic: "አምቦ" },
  { name: "Dilla", amharic: "ዲላ" },
  { name: "Debre Markos", amharic: "ደብረ ማርቆስ" },
  { name: "Axum", amharic: "አክሱም" },
  { name: "Assosa", amharic: "አሶሳ" },
  { name: "Semera", amharic: "ሰመራ" },
  { name: "Gambela", amharic: "ጋምቤላ" },
  { name: "Sebeta", amharic: "ሰበታ" },
  { name: "Burayu", amharic: "ቡራዩ" },
  { name: "Sululta", amharic: "ሱሉልታ" },
  { name: "Lega Tafo", amharic: "ለገጣፎ" },
];

const ADDIS_AREAS = [
  { name: "Bole", aliases: ["bole", "bole bulbula", "bole atlas", "bole medhanialem", "ቦሌ", "ቦሌ ቡልቡላ"] },
  { name: "Summit", aliases: ["summit", "ሰሚት"] },
  { name: "CMC", aliases: ["cmc", "cmc michael", "ሲኤምሲ", "ሲ ኤም ሲ"] },
  { name: "Ayat", aliases: ["ayat", "አያት"] },
  { name: "Yeka", aliases: ["yeka", "yeka abado", "የካ"] },
  { name: "Kazanchis", aliases: ["kazanchis", "ካዛንቺስ"] },
  { name: "Megenagna", aliases: ["megenagna", "መገናኛ"] },
  { name: "Gerji", aliases: ["gerji", "ገርጂ"] },
  { name: "Sarbet", aliases: ["sarbet", "ሳርቤት"] },
  { name: "Lebu", aliases: ["lebu", "ለቡ"] },
  { name: "Jemo", aliases: ["jemo", "ጀሞ"] },
  { name: "Kality", aliases: ["kality", "ቃሊቲ"] },
  { name: "Saris", aliases: ["saris", "ሳሪስ"] },
  { name: "Goro", aliases: ["goro", "ጎሮ"] },
  { name: "Jackros", aliases: ["jackros", "ጃክሮስ"] },
  { name: "Hayahulet", aliases: ["hayahulet", "22", "ሀያሁለት"] },
  { name: "Gurd Shola", aliases: ["gurd shola", "ጉርድ ሾላ"] },
  { name: "Mexico", aliases: ["mexico", "ሜክሲኮ"] },
  { name: "Lideta", aliases: ["lideta", "ልደታ"] },
  { name: "Kirkos", aliases: ["kirkos", "ቂርቆስ"] },
  { name: "Bethel", aliases: ["bethel", "ቤተል"] },
  { name: "Ayertena", aliases: ["ayertena", "አየር ጤና"] },
  { name: "Piassa", aliases: ["piassa", "arada", "ፒያሳ", "አራዳ"] },
  { name: "Merkato", aliases: ["merkato", "መርካቶ"] },
  { name: "Arat Kilo", aliases: ["arat kilo", "4 kilo", "አራት ኪሎ"] },
  { name: "Sidist Kilo", aliases: ["sidist kilo", "6 kilo", "ስድስት ኪሎ"] },
];

const SYNONYM_GROUPS = [
  // Vehicles & Ethiopian Car Terms
  ["car", "cars", "auto", "vehicle", "vehicles", "sedan", "suv", "ev", "electric", "hybrid", "መኪና", "መኪኖች", "አውቶሞቢል", "ተሽከርካሪ", "ኤሌክትሪክ"],
  ["toyota", "ቶዮታ", "corolla", "ኮሮላ", "rav4", "ራቭ4", "vitz", "ቪትዝ", "yaris", "ያሪስ", "hilux", "ሀይሉክስ", "prado", "ፕራዶ", "land cruiser", "ላንድ ክሩዘር", "camry", "platz"],
  ["hiace", "dolphin", "minibus", "van", "2kd", "1kz", "xh10", "xh20", "ሀይስ", "ዶልፊን", "ሚኒባስ", "ቫን"],
  ["hyundai", "ሂዩንዳይ", "ሀዩንዳይ", "elantra", "ኤላንትራ", "tucson", "ቱክሰን", "creta", "santa fe", "i10", "staria", "atos"],
  ["suzuki", "ሱዙኪ", "swift", "ስዊፍት", "dzire", "ዲዛየር", "alto", "አልቶ", "ertiga", "vitara", "celerio"],
  ["byd", "ባይድ", "ቢዋይዲ", "sealion", "seagull", "atto", "song plus"],
  ["volkswagen", "vw", "id4", "id.4", "id6", "tiguan", "ቮልስዋገን"],
  ["isuzu", "npr", "fsr", "fuso", "sinotruk", "howo", "truck", "pickup", "damas", "bajaj", "ኢሱዙ", "ሲኖትራክ", "ጭነት", "ዳማስ", "ባጃጅ"],
  ["kia", "nissan", "mitsubishi", "ford", "lifan", "geely", "changan", "ኪያ", "ኒሳን", "ሚትሱቢሺ"],
  ["diesel", "d4d", "d-4d", "turbo diesel", "ናፍጣ"],
  ["petrol", "benzin", "gasoline", "ቤንዚን"],
  ["manual", "stick", "ማኑዋል"],
  ["automatic", "auto", "tiptronic", "አውቶማቲክ"],
  ["plate", "code 1", "code 2", "code 3", "code 4", "duty free", "ታርጋ", "ኮድ 1", "ኮድ 2", "ኮድ 3", "ኮድ 4", "ዲውቲ ፍሪ"],
  // Real Estate & Ethiopian Condos
  ["house", "houses", "villa", "condo", "condominium", "apartment", "home", "compound", "real estate", "20/80", "40/60", "10/90", "g+1", "g+2", "g+3", "ቤት", "ቤቶች", "ቪላ", "ኮንዶ", "ኮንዶሚኒየም", "አፓርታማ", "ግቢ", "ካርታ"],
  ["1 bedroom", "2 bedroom", "3 bedroom", "studio", "ባለ 1 መኝታ", "ባለ 2 መኝታ", "ባለ 3 መኝታ", "ስቱዲዮ"],
  ["rent", "rental", "rentals", "lease", "shop", "office", "warehouse", "ኪራይ", "የሚከራይ", "ለኪራይ", "ሱቅ", "ቢሮ", "መጋዘን"],
  // Electronics & Energy
  ["phone", "phones", "smartphone", "iphone", "mobile", "samsung", "galaxy", "xiaomi", "tecno", "pixel", "ስልክ", "ሞባይል", "አይፎን", "ሳምሰንግ"],
  ["laptop", "computer", "computers", "pc", "macbook", "dell", "hp", "lenovo", "ላፕቶፕ", "ኮምፒውተር"],
  ["tv", "tvs", "television", "lg", "sony", "fridge", "refrigerator", "washer", "mitad", "ቴሌቪዥን", "ቲቪ", "ፍሪጅ", "ማጠቢያ", "ምጣድ"],
  ["generator", "solar", "inverter", "battery", "ጀነሬተር", "ሶላር", "ኢንቨርተር", "ባትሪ"],
  // Furniture, Fashion & Building Materials
  ["furniture", "sofa", "sofas", "bed", "beds", "mattress", "table", "chair", "cabinet", "cabinets", "ፈርኒቸር", "ሶፋ", "አልጋ", "ፍራሽ", "ጠረጴዛ", "ወንበር"],
  ["clothes", "men", "women", "shoes", "dress", "jacket", "ልብስ", "ጫማ", "ቀሚስ", "ጃኬት"],
  ["granite", "marble", "ceramic", "tile", "cement", "rebar", "steel", "roto", "tank", "ግንባታ", "ግራናይት", "ማርብል", "ሴራሚክ", "ሲሚንቶ", "ብረት", "ሮቶ"],
  ["spare", "parts", "tire", "tyre", "rim", "brake", "oil", "filter", "መለዋወጫ", "ጎማ", "ፍሬን"],
  // Agriculture, Livestock, Jobs & Payment
  ["tractor", "farm", "teff", "coffee", "honey", "cow", "ox", "sheep", "goat", "chicken", "ትራክተር", "ጤፍ", "ቡና", "ማር", "ላም", "በሬ", "በግ", "ዶሮ"],
  ["labor", "service", "services", "job", "jobs", "electrician", "plumber", "painter", "cleaning", "moving", "አገልግሎት", "ሠራተኛ", "ስራ", "ቅጥር", "ቧንቧ", "ጥገና"],
  ["bank", "loan", "cash", "negotiable", "fixed", "በባንክ", "ብድር", "ካሽ", "ድርድር", "ቁርጥ"],
  // Locations
  ["addis ababa", "addis", "አዲስ አበባ", "finfinne"],
  ["bole", "ቦሌ"],
  ["summit", "ሰሚት"],
  ["adama", "nazret", "አዳማ", "ናዝሬት"],
  ["hawassa", "awassa", "ሀዋሳ", "አዋሳ"],
  ["bahir dar", "ባህር ዳር"],
  ["dire dawa", "ድሬዳዋ"],
  ["mekelle", "መቐለ", "መቀሌ"],
];

const SYNONYM_MAP = new Map();
for (const group of SYNONYM_GROUPS) {
  for (const term of group) {
    const prev = SYNONYM_MAP.get(term) || [];
    SYNONYM_MAP.set(term, Array.from(new Set([...prev, ...group])));
  }
}

const ETHIOPIC_NUMERALS = {
  "፩": 1, "፪": 2, "፫": 3, "፬": 4, "፭": 5,
  "፮": 6, "፯": 7, "፰": 8, "፱": 9, "፲": 10,
  "፳": 20, "፴": 30, "፵": 40, "፶": 50, "፷": 60,
  "፸": 70, "፹": 80, "፺": 90, "፻": 100, "፼": 10000,
};

export function normalizeEthiopicNumerals(text) {
  return String(text || "").replace(/[፩-፼]+/g, (seq) => {
    let total = 0;
    let current = 0;
    for (const ch of seq) {
      const val = ETHIOPIC_NUMERALS[ch] || 0;
      if (val === 100 || val === 10000) {
        current = (current || 1) * val;
        if (val === 10000) {
          total += current;
          current = 0;
        }
      } else {
        current += val;
      }
    }
    return String(total + current);
  });
}

const STOP_WORDS = new Set([
  "in", "at", "on", "for", "with", "to", "from", "and", "or",
  "under", "below", "less", "than", "above", "over", "more", "max", "min", "between",
  "etb", "birr", "ብር", "በታች", "በላይ", "ከ", "በ", "ለ", "እና", "ውስጥ",
]);

export function normalizeText(str) {
  return normalizeEthiopicNumerals(String(str || ""))
    .toLowerCase()
    .replace(/[_/\\|,+&•·.-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function parsePrice(price) {
  if (typeof price === "number" && Number.isFinite(price)) return Math.round(price);
  const str = normalizeEthiopicNumerals(String(price || "")).trim();
  if (!str) return 0;

  const mil = str.match(/([0-9]+(?:[.,][0-9]+)?)\s*(?:(?:million|mil|mln|m)\b|ሚሊዮን|ሚሊየን)/i);
  if (mil) {
    const val = parseFloat(mil[1].replace(/,/g, ""));
    return Number.isFinite(val) ? Math.round(val < 1000 ? val * 1000000 : val) : 0;
  }

  const thou = str.match(/([0-9]+(?:[.,][0-9]+)?)\s*(?:(?:k|thousand)\b|ሺህ|ሺ)/i);
  if (thou) {
    const val = parseFloat(thou[1].replace(/,/g, ""));
    return Number.isFinite(val) ? Math.round(val < 10000 ? val * 1000 : val) : 0;
  }

  const num = parseInt(str.replace(/[^0-9]/g, ""), 10);
  return Number.isFinite(num) ? num : 0;
}

function scaleAmount(numStr, unitStr) {
  const num = parseFloat(String(numStr || "").replace(/,/g, ""));
  if (!Number.isFinite(num) || num <= 0) return 0;
  const u = (unitStr || "").toLowerCase();
  if (/(?:million|mil|mln|m|ሚሊዮን|ሚሊየን)/.test(u)) return Math.round(num < 1000 ? num * 1000000 : num);
  if (/(?:k|thousand|ሺህ|ሺ)/.test(u)) return Math.round(num < 10000 ? num * 1000 : num);
  return Math.round(num);
}

function expandToken(token) {
  const clean = normalizeText(token);
  if (!clean) return [];
  const set = new Set([clean]);
  const direct = SYNONYM_MAP.get(clean);
  if (direct) direct.forEach((s) => set.add(s));
  return Array.from(set);
}

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (__, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }
  return dp[a.length][b.length];
}

export function parseSearchIntent(rawQuery) {
  let working = normalizeEthiopicNumerals(String(rawQuery || "").trim());
  const badges = [];
  let minPrice;
  let maxPrice;
  let city = "";
  let subcity = "";
  let fuelType = "";
  let transmission = "";
  let condition = "";

  const UNIT = "(?:million|mil|mln|m|k|thousand|ሚሊዮን|ሚሊየን|ሺህ|ሺ)";
  const NUM = "([0-9]+(?:[.,][0-9]+)?)";

  const rangeRe = new RegExp(
    `(?:between|from|ከ)?\\s*${NUM}\\s*(${UNIT})?\\s*(?:etb|birr|ብር)?\\s*(?:and|to|-|እስከ)\\s*${NUM}\\s*(${UNIT})?\\s*(?:etb|birr|ብር)?`,
    "i"
  );
  const rangeMatch = working.match(rangeRe);
  if (rangeMatch) {
    const low = scaleAmount(rangeMatch[1], rangeMatch[2] || rangeMatch[4]);
    const high = scaleAmount(rangeMatch[3], rangeMatch[4]);
    if (low > 0 && high >= low && high >= 1000) {
      minPrice = low;
      maxPrice = high;
      badges.push(`${low.toLocaleString("en-US")} - ${high.toLocaleString("en-US")} ETB`);
      working = working.replace(rangeMatch[0], " ");
    }
  }

  if (!maxPrice) {
    const maxEn = working.match(new RegExp(`(?:under|below|less\\s+than|max|<|<=)\\s*${NUM}\\s*(${UNIT})?\\s*(?:etb|birr|ብር)?`, "i"));
    const maxAm = working.match(new RegExp(`(?:ከ|በ)?\\s*${NUM}\\s*(${UNIT})?\\s*(?:etb|birr|ብር)?\\s*(?:በታች|ያነሰ)`, "i"));
    const maxMatch = maxEn || maxAm;
    if (maxMatch) {
      const val = scaleAmount(maxMatch[1], maxMatch[2]);
      if (val >= 500) {
        maxPrice = val;
        badges.push(`Under ${val.toLocaleString("en-US")} ETB`);
        working = working.replace(maxMatch[0], " ");
      }
    }
  }

  if (!minPrice) {
    const minEn = working.match(new RegExp(`(?:above|over|more\\s+than|min|>=|>)\\s*${NUM}\\s*(${UNIT})?\\s*(?:etb|birr|ብር)?`, "i"));
    const minAm = working.match(new RegExp(`(?:ከ|በ)?\\s*${NUM}\\s*(${UNIT})?\\s*(?:etb|birr|ብር)?\\s*(?:በላይ)`, "i"));
    const minMatch = minEn || minAm;
    if (minMatch) {
      const val = scaleAmount(minMatch[1], minMatch[2]);
      if (val >= 500) {
        minPrice = val;
        badges.push(`Over ${val.toLocaleString("en-US")} ETB`);
        working = working.replace(minMatch[0], " ");
      }
    }
  }

  if (/(?:^|\s)(?:addis\s+ababa|addis|አዲስ\s*አበባ)(?=$|\s)/i.test(working)) {
    city = "Addis Ababa";
    working = working.replace(/(?:^|\s)(?:addis\s+ababa|addis|አዲስ\s*አበባ)(?=$|\s)/gi, " ");
  } else {
    for (const c of ETHIOPIA_CITIES) {
      if (c.name === "Addis Ababa") continue;
      const re = new RegExp(`(?:^|\\s)(?:in\\s+|በ)?(?:${c.name}|${c.amharic})(?=$|\\s)`, "i");
      if (re.test(working)) {
        city = c.name;
        working = working.replace(re, " ");
        break;
      }
    }
  }

  for (const area of ADDIS_AREAS) {
    const matched = area.aliases.find((a) => new RegExp(`(?:^|\\s)(?:in\\s+|በ)?${a}(?=$|\\s)`, "i").test(working));
    if (matched) {
      subcity = area.name;
      if (!city) city = "Addis Ababa";
      working = working.replace(new RegExp(`(?:^|\\s)(?:in\\s+|በ)?${matched}(?=$|\\s)`, "gi"), " ");
      break;
    }
  }

  if (subcity) badges.push(`Area: ${subcity}`);
  else if (city) badges.push(`City: ${city}`);

  if (/(?:^|\s)(?:diesel|ናፍጣ)(?=$|\s)/i.test(working)) {
    fuelType = "Diesel";
    badges.push("Fuel: Diesel");
    working = working.replace(/(?:^|\s)(?:diesel|ናፍጣ)(?=$|\s)/gi, " ");
  } else if (/(?:^|\s)(?:petrol|benzin|gasoline|ቤንዚን)(?=$|\s)/i.test(working)) {
    fuelType = "Petrol";
    badges.push("Fuel: Petrol");
    working = working.replace(/(?:^|\s)(?:petrol|benzin|gasoline|ቤንዚን)(?=$|\s)/gi, " ");
  } else if (/(?:^|\s)(?:electric|ev|ኤሌክትሪክ)(?=$|\s)/i.test(working)) {
    fuelType = "Electric";
    badges.push("Fuel: Electric");
  }

  if (/(?:^|\s)(?:automatic|አውቶማቲክ)(?=$|\s)/i.test(working)) {
    transmission = "Automatic";
    badges.push("Automatic");
    working = working.replace(/(?:^|\s)(?:automatic|አውቶማቲክ)(?=$|\s)/gi, " ");
  } else if (/(?:^|\s)(?:manual|ማኑዋል)(?=$|\s)/i.test(working)) {
    transmission = "Manual";
    badges.push("Manual");
    working = working.replace(/(?:^|\s)(?:manual|ማኑዋል)(?=$|\s)/gi, " ");
  }

  if (/(?:^|\s)(?:for\s+rent|rental|ኪራይ|ለኪራይ)(?=$|\s)/i.test(working)) {
    condition = "For Rent";
    badges.push("For Rent");
  }

  const tokens = normalizeText(working)
    .split(/\s+/)
    .filter((t) => t.length > 0 && !STOP_WORDS.has(t));

  return {
    cleanQuery: tokens.join(" "),
    tokens,
    minPrice,
    maxPrice,
    city,
    subcity,
    fuelType,
    transmission,
    condition,
    badges,
  };
}

function getAdTime(ad) {
  const c = ad?.createdAt;
  if (!c) return 0;
  if (typeof c === "number") return c;
  if (typeof c?.toMillis === "function") return c.toMillis();
  if (typeof c?.seconds === "number") return c.seconds * 1000;
  const parsed = new Date(c).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function searchAds(ads, filters = {}) {
  const {
    query = "",
    category = "",
    subcategory = "",
    type = "",
    city = "",
    condition = "",
    fuelType = "",
    transmission = "",
    minPrice,
    maxPrice,
    sort = "relevance",
    useIntent = true,
  } = filters;

  const intent = parseSearchIntent(query);
  const tokens = useIntent ? intent.tokens : normalizeText(query).split(/\s+/).filter(Boolean);
  const activeCity = city || (useIntent ? intent.subcity || intent.city : "");
  const activeFuel = fuelType || (useIntent ? intent.fuelType : "");
  const activeTrans = transmission || (useIntent ? intent.transmission : "");
  const activeCond = condition || (useIntent ? intent.condition : "");
  const activeMin = minPrice > 0 ? minPrice : useIntent ? intent.minPrice : undefined;
  const activeMax = maxPrice > 0 ? maxPrice : useIntent ? intent.maxPrice : undefined;

  const cityVariants = activeCity ? expandToken(activeCity) : [];
  const results = [];

  for (const ad of ads) {
    const title = String(ad.title || "Untitled Listing");
    const desc = String(ad.description || "");
    const cat = String(ad.category || "");
    const subcat = String(ad.subcategory || "");
    const adType = String(ad.type || "");
    const adCity = String(ad.city || "");
    const adSubcity = String(ad.subcity || "");
    const adCond = String(ad.condition || "");
    const adFuel = String(ad.fuelType || "");
    const adTrans = String(ad.transmission || "");
    const priceNum = parsePrice(ad.price);

    const specs = [
      ad.makeModel, ad.brand, ad.model, ad.year, ad.bodyType,
      ad.engine, adFuel, adTrans, ad.drivetrain, ad.steering,
      ad.plateNumber, ad.mileage, ad.color, ad.priceType,
      Array.isArray(ad.keyFeatures) ? ad.keyFeatures.join(" ") : "",
    ].filter(Boolean).join(" ");

    const titleNorm = normalizeText(title);
    const catNorm = normalizeText(cat);
    const subcatNorm = normalizeText(subcat);
    const locNorm = normalizeText(`${adCity} ${adSubcity}`);
    const fullNorm = normalizeText(`${title} ${cat} ${subcat} ${adType} ${locNorm} ${adCond} ${specs} ${desc}`);

    if (category && catNorm !== normalizeText(category)) continue;
    if (subcategory && !subcatNorm.includes(normalizeText(subcategory)) && !fullNorm.includes(normalizeText(subcategory))) continue;
    if (type && !normalizeText(adType).includes(normalizeText(type)) && !fullNorm.includes(normalizeText(type))) continue;
    if (activeCond && !normalizeText(adCond).includes(normalizeText(activeCond))) continue;
    if (activeCity && !cityVariants.some((v) => locNorm.includes(v) || fullNorm.includes(v))) continue;
    if (activeFuel && !fullNorm.includes(normalizeText(activeFuel))) continue;
    if (activeTrans && !fullNorm.includes(normalizeText(activeTrans))) continue;
    if (activeMin && (priceNum <= 0 || priceNum < activeMin)) continue;
    if (activeMax && (priceNum <= 0 || priceNum > activeMax)) continue;

    let score = 0;
    const matchedTerms = [];

    if (tokens.length > 0) {
      let hits = 0;
      const candidateWords = fullNorm.split(/\s+/).filter((w) => w.length >= 4 && /^[a-z0-9]+$/.test(w));

      for (const token of tokens) {
        let best = 0;
        let matchedWord = "";
        for (const variant of expandToken(token)) {
          if (titleNorm.includes(variant)) {
            if (30 > best) { best = 30; matchedWord = variant; }
          } else if (normalizeText(specs).includes(variant)) {
            if (22 > best) { best = 22; matchedWord = variant; }
          } else if (catNorm.includes(variant) || subcatNorm.includes(variant) || locNorm.includes(variant)) {
            if (18 > best) { best = 18; matchedWord = variant; }
          } else if (fullNorm.includes(variant)) {
            if (14 > best) { best = 14; matchedWord = variant; }
          }
        }
        if (best === 0 && /^[a-z][a-z0-9]{3,}$/.test(token)) {
          const maxDist = token.length >= 6 ? 2 : 1;
          for (const w of candidateWords) {
            if (editDistance(token, w) <= maxDist) {
              best = 14;
              matchedWord = w;
              break;
            }
          }
        }
        if (best > 0) {
          hits += 1;
          score += best;
          if (matchedWord) matchedTerms.push(matchedWord);
        }
      }

      if (hits === 0) continue;
      if (hits === tokens.length && tokens.length > 1) score += 20;
    }

    if (ad.featured) score += 3;
    results.push({
      ad,
      priceNum,
      score,
      matchedTerms: Array.from(new Set(matchedTerms)),
    });
  }

  results.sort((a, b) => {
    if (sort === "price-low") return (a.priceNum || Infinity) - (b.priceNum || Infinity);
    if (sort === "price-high") return b.priceNum - a.priceNum;
    if (sort === "newest") return getAdTime(b.ad) - getAdTime(a.ad);
    if (tokens.length > 0 && b.score !== a.score) return b.score - a.score;
    const featDiff = Number(Boolean(b.ad.featured)) - Number(Boolean(a.ad.featured));
    if (featDiff !== 0) return featDiff;
    return getAdTime(b.ad) - getAdTime(a.ad);
  });

  // Merge default categories + any custom categories found in Firestore ads dynamically
  const categorySet = new Set(DEFAULT_MARKETPLACE_CATEGORIES);
  const categoryCounts = {};
  for (const ad of ads) {
    if (ad.category) {
      categorySet.add(ad.category);
      categoryCounts[ad.category] = (categoryCounts[ad.category] || 0) + 1;
    }
  }
  const categories = Array.from(categorySet);

  let didYouMean = null;
  if (results.length === 0 && tokens.length > 0) {
    const vocab = new Set(["toyota", "hyundai", "suzuki", "byd", "hiace", "corolla", "elantra", "iphone", "samsung", "villa", "bole"]);
    ads.forEach((ad) => {
      normalizeText(`${ad.title || ""} ${ad.makeModel || ""}`).split(/\s+/).forEach((w) => {
        if (/^[a-z]{4,}$/.test(w)) vocab.add(w);
      });
    });
    let changed = false;
    const fixed = tokens.map((t) => {
      if (!/^[a-z]{4,}$/.test(t) || vocab.has(t)) return t;
      for (const w of vocab) {
        if (editDistance(t, w) <= (t.length >= 6 ? 2 : 1)) {
          changed = true;
          return w;
        }
      }
      return t;
    });
    if (changed) didYouMean = fixed.join(" ");
  }

  return { results, intent, categories, categoryCounts, didYouMean };
}

export function buildExternalMarketplaceLinks(rawQuery, city = "", category = "") {
  const qParts = [String(rawQuery || "").trim(), city, category].filter(Boolean);
  const fullQuery = qParts.join(" ").trim() || "Ethiopia marketplace";
  const shortQuery = String(rawQuery || "").trim() || category || city || "Toyota";
  const encodedFull = encodeURIComponent(fullQuery);
  const encodedShort = encodeURIComponent(shortQuery);

  const fbCitySlug = city && city.toLowerCase().includes("adama")
    ? "adama"
    : city && city.toLowerCase().includes("hawassa")
      ? "hawassa"
      : "addisababa";

  return [
    {
      id: "facebook",
      name: "Facebook Marketplace",
      subtitle: "Live Ethiopia listings on Meta",
      url: `https://www.facebook.com/marketplace/${fbCitySlug}/search/?query=${encodedShort}`,
    },
    {
      id: "mekinanet",
      name: "MekinaNet",
      subtitle: "Ethiopian cars & vehicles",
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:mekinanet.com ${fullQuery}`)}`,
    },
    {
      id: "gari",
      name: "Gari.et",
      subtitle: "Ethiopian automotive market",
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:gari.et ${fullQuery}`)}`,
    },
    {
      id: "jiji",
      name: "Jiji Ethiopia",
      subtitle: "All categories across Ethiopia",
      url: `https://jiji.com.et/search?query=${encodedFull}`,
    },
    {
      id: "qefira",
      name: "Qefira",
      subtitle: "Real estate, cars & electronics",
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:qefira.com ${fullQuery}`)}`,
    },
    {
      id: "telegram",
      name: "Telegram Channels",
      subtitle: "Ethiopian Telegram buy/sell posts",
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:t.me Ethiopia ${fullQuery}`)}`,
    },
  ];
}

export function getHomeSuggestions(ads, query, limit = 5) {
  const clean = normalizeText(query);
  if (!clean) return { categories: [], locations: [], ads: [] };

  const tokens = clean.split(/\s+/).filter(Boolean);
  const allCats = Array.from(
    new Set([...DEFAULT_MARKETPLACE_CATEGORIES, ...ads.map((a) => a.category).filter(Boolean)])
  );

  const matchingCategories = allCats.filter((cat) => {
    const cNorm = normalizeText(cat);
    return tokens.some((t) => expandToken(t).some((v) => cNorm.includes(v)));
  }).slice(0, 3);

  const matchingLocations = [...ETHIOPIA_CITIES.map((c) => c.name), ...ADDIS_AREAS.map((a) => a.name)]
    .filter((loc, idx, arr) => arr.indexOf(loc) === idx)
    .filter((loc) => {
      const lNorm = normalizeText(loc);
      return tokens.some((t) => expandToken(t).some((v) => lNorm.includes(v)));
    })
    .slice(0, 3);

  const rankedAds = searchAds(ads, { query, sort: "relevance" }).results.slice(0, limit);
  return { categories: matchingCategories, locations: matchingLocations, ads: rankedAds };
}