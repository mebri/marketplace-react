// Pure JavaScript Advanced All-Ethiopia Bilingual Marketplace Search Engine
// Covers English + Amharic + Ethiopic Numerals, Intent Parsing, Fuzzy Matching, Facets & Market Price Analytics.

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

export const ADDIS_AREAS = [
  { name: "Bole", aliases: ["bole", "bole bulbula", "bole atlas", "bole medhanialem", "bole arabsa", "ቦሌ", "ቦሌ ቡልቡላ", "ቦሌ አራብሳ"] },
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
  { name: "Kality", aliases: ["kality", "akaki", "ቃሊቲ", "አቃቂ"] },
  { name: "Saris", aliases: ["saris", "ሳሪስ"] },
  { name: "Goro", aliases: ["goro", "ጎሮ"] },
  { name: "Jackros", aliases: ["jackros", "ጃክሮስ"] },
  { name: "Hayahulet", aliases: ["hayahulet", "22", "22 mazoria", "ሀያሁለት", "ሃያ ሁለት"] },
  { name: "Gurd Shola", aliases: ["gurd shola", "ጉርድ ሾላ"] },
  { name: "Mexico", aliases: ["mexico", "ሜክሲኮ"] },
  { name: "Lideta", aliases: ["lideta", "ልደታ"] },
  { name: "Kirkos", aliases: ["kirkos", "ቂርቆስ"] },
  { name: "Bethel", aliases: ["bethel", "ቤተል"] },
  { name: "Ayertena", aliases: ["ayertena", "አየር ጤና"] },
  { name: "Piassa", aliases: ["piassa", "piazza", "arada", "ፒያሳ", "አራዳ"] },
  { name: "Merkato", aliases: ["merkato", "መርካቶ"] },
  { name: "Arat Kilo", aliases: ["arat kilo", "4 kilo", "አራት ኪሎ"] },
  { name: "Sidist Kilo", aliases: ["sidist kilo", "6 kilo", "ስድስት ኪሎ"] },
];

const POPULAR_BRAND_QUERIES = [
  "Toyota Corolla",
  "Toyota RAV4",
  "Toyota HiAce Diesel",
  "Toyota Vitz",
  "Hyundai Elantra",
  "Hyundai Tucson",
  "BYD Sealion 06 EV",
  "BYD Seagull",
  "Suzuki Dzire",
  "Suzuki Swift",
  "Volkswagen ID.4",
  "Bole Villa",
  "CMC Apartment",
  "iPhone 16 Pro Max",
  "Samsung Galaxy S24",
];

const SYNONYM_GROUPS = [
  // Vehicles & Ethiopian Car Terms
  ["car", "cars", "auto", "vehicle", "vehicles", "sedan", "suv", "ev", "electric", "hybrid", "መኪና", "መኪኖች", "አውቶሞቢል", "ተሽከርካሪ", "ኤሌክትሪክ"],
  ["toyota", "ቶዮታ", "ቶዬታ", "corolla", "ኮሮላ", "rav4", "ራቭ4", "vitz", "ቪትዝ", "yaris", "ያሪስ", "hilux", "ሀይሉክስ", "ሃይሉክስ", "prado", "ፕራዶ", "land cruiser", "ላንድ ክሩዘር", "camry", "ካምሪ", "platz", "rush", "fortuner"],
  ["hiace", "dolphin", "minibus", "van", "2kd", "1kz", "xh10", "xh20", "ሀይስ", "ሀይአይስ", "ሃይኤስ", "ዶልፊን", "ሚኒባስ", "ቫን"],
  ["hyundai", "ሂዩንዳይ", "ሀዩንዳይ", "ሃዩንዳይ", "elantra", "ኤላንትራ", "ኢላንትራ", "tucson", "ቱክሰን", "ቱሰን", "creta", "ክሬታ", "santa fe", "ሳንታፌ", "i10", "staria", "avante", "kona", "ioniq"],
  ["suzuki", "ሱዙኪ", "ሱዚኪ", "swift", "ስዊፍት", "dzire", "ዲዛየር", "ድዛየር", "alto", "አልቶ", "ertiga", "ኤርቲጋ", "vitara", "celerio", "jimny", "s-presso"],
  ["byd", "ባይድ", "ቢዋይዲ", "sealion", "ሲላየን", "seagull", "ሲገል", "atto", "song plus", "dolphin", "tang", "qin"],
  ["volkswagen", "vw", "id4", "id.4", "id6", "tiguan", "ቮልስዋገን", "ፎልክስዋገን", "ቮልክስዋገን", "አይዲ"],
  ["isuzu", "npr", "fsr", "fuso", "sinotruk", "howo", "truck", "pickup", "damas", "bajaj", "ኢሱዙ", "ሲኖትራክ", "ጭነት", "ዳማስ", "ባጃጅ"],
  ["kia", "nissan", "mitsubishi", "ford", "lifan", "geely", "changan", "jetour", "chery", "zeekr", "mercedes", "bmw", "land rover", "range rover", "ኪያ", "ኒሳን", "ሚትሱቢሺ", "ጂሊ", "ቼሪ", "ጄቱር", "መርሴዲስ", "ሬንጅ ሮቨር"],
  ["diesel", "d4d", "d-4d", "turbo diesel", "ናፍጣ"],
  ["petrol", "benzin", "gasoline", "ቤንዚን"],
  ["hybrid", "ሃይብሪድ"],
  ["electric", "ev", "kwh", "ኤሌክትሪክ", "ቻርጅ"],
  ["manual", "stick", "ማኑዋል"],
  ["automatic", "tiptronic", "አውቶማቲክ", "ኦቶማቲክ"],
  ["new", "brand new", "zero km", "0 km", "አዲስ"],
  ["used", "ያገለገለ"],
  ["plate", "code 1", "code 2", "code 3", "code 4", "duty free", "ታርጋ", "ኮድ 1", "ኮድ 2", "ኮድ 3", "ኮድ 4", "ዲውቲ ፍሪ", "ቀረጥ ነጻ"],
  // Real Estate & Ethiopian Condos
  ["house", "houses", "villa", "condo", "condominium", "apartment", "home", "compound", "real estate", "20/80", "40/60", "10/90", "g+1", "g+2", "g+3", "ቤት", "ቤቶች", "ቪላ", "ኮንዶ", "ኮንዶሚኒየም", "አፓርታማ", "ግቢ", "ካርታ"],
  ["1 bedroom", "2 bedroom", "3 bedroom", "4 bedroom", "studio", "ባለ 1 መኝታ", "ባለ 2 መኝታ", "ባለ 3 መኝታ", "ስቱዲዮ", "መኝታ"],
  ["rent", "rental", "rentals", "lease", "shop", "office", "warehouse", "ኪራይ", "የሚከራይ", "ለኪራይ", "ሱቅ", "ቢሮ", "መጋዘን"],
  // Electronics & Energy
  ["phone", "phones", "smartphone", "iphone", "mobile", "samsung", "galaxy", "xiaomi", "tecno", "pixel", "ስልክ", "ሞባይል", "አይፎን", "ሳምሰንግ"],
  ["laptop", "computer", "computers", "pc", "macbook", "dell", "hp", "lenovo", "ipad", "ላፕቶፕ", "ኮምፒውተር", "አይፓድ"],
  ["tv", "tvs", "television", "lg", "sony", "fridge", "refrigerator", "washer", "mitad", "ቴሌቪዥን", "ቲቪ", "ፍሪጅ", "ማጠቢያ", "ምጣድ"],
  ["generator", "solar", "inverter", "battery", "ጀነሬተር", "ሶላር", "ኢንቨርተር", "ባትሪ"],
  // Furniture, Fashion & Building Materials
  ["furniture", "sofa", "sofas", "bed", "beds", "mattress", "table", "chair", "cabinet", "cabinets", "wardrobe", "ፈርኒቸር", "ሶፋ", "አልጋ", "ፍራሽ", "ጠረጴዛ", "ወንበር", "ቁምሳጥን"],
  ["clothes", "men", "women", "shoes", "dress", "jacket", "habesha", "ልብስ", "ጫማ", "ቀሚስ", "ጃኬት"],
  ["granite", "marble", "ceramic", "tile", "cement", "rebar", "steel", "roto", "tank", "ግንባታ", "ግራናይት", "ማርብል", "ሴራሚክ", "ሲሚንቶ", "ብረት", "ሮቶ"],
  ["spare", "parts", "tire", "tyre", "rim", "brake", "oil", "filter", "መለዋወጫ", "ጎማ", "ፍሬን"],
  // Agriculture, Livestock, Jobs & Payment
  ["tractor", "farm", "teff", "coffee", "honey", "cow", "ox", "sheep", "goat", "chicken", "ትራክተር", "ጤፍ", "ቡና", "ማር", "ላም", "በሬ", "በግ", "ዶሮ"],
  ["labor", "service", "services", "job", "jobs", "electrician", "plumber", "painter", "cleaning", "moving", "driver", "አገልግሎት", "ሠራተኛ", "ስራ", "ቅጥር", "ቧንቧ", "ጥገና", "ሹፌር"],
  ["bank", "loan", "cash", "negotiable", "fixed", "በባንክ", "ብድር", "ካሽ", "ድርድር", "ተደራዳሪ", "ቁርጥ", "ፊክስድ"],
  // Locations
  ["addis ababa", "addis", "አዲስ አበባ", "finfinne"],
  ["bole", "ቦሌ"],
  ["summit", "ሰሚት"],
  ["cmc", "ሲኤምሲ"],
  ["ayat", "አያት"],
  ["lebu", "ለቡ"],
  ["sarbet", "ሳርቤት"],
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
  "in", "at", "on", "for", "with", "to", "from", "and", "or", "the", "a", "an",
  "under", "below", "less", "than", "above", "over", "more", "max", "min", "between",
  "looking", "want", "need", "find", "show", "me", "please", "best", "good", "nice", "clean", "family",
  "etb", "birr", "ብር", "በታች", "በላይ", "ከ", "በ", "ለ", "እና", "ውስጥ",
  "ለቤተሰብ", "የሚሆን", "የሚሸጥ", "ጥሩ", "ንጹህ", "ፈልጌ", "ነበር", "አስቸኳይ", "ሽያጭ", "ለሽያጭ",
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

function parseYearNumber(yearVal) {
  const match = String(yearVal || "").match(/\b(199\d|20[0-3]\d)\b/);
  return match ? parseInt(match[1], 10) : 0;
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
  let minYear;
  let maxYear;
  let city = "";
  let subcity = "";
  let fuelType = "";
  let transmission = "";
  let condition = "";
  let inferredCategory = "";

  const UNIT = "(?:million|mil|mln|m|k|thousand|ሚሊዮን|ሚሊየን|ሺህ|ሺ)";
  const NUM = "([0-9]+(?:[.,][0-9]+)?)";

  // 1. Price Ranges
  const rangeRe = new RegExp(
    `(?:between|from|ከ)?\\s*${NUM}\\s*(${UNIT})?\\s*(?:etb|birr|ብር)?\\s*(?:and|to|-|እስከ)\\s*${NUM}\\s*(${UNIT})?\\s*(?:etb|birr|ብር)?`,
    "i"
  );
  const rangeMatch = working.match(rangeRe);
  if (rangeMatch) {
    const lowRaw = parseFloat(rangeMatch[1].replace(/,/g, ""));
    const highRaw = parseFloat(rangeMatch[3].replace(/,/g, ""));
    // Distinguish year ranges (e.g. 2018-2023) from price ranges
    if (!rangeMatch[2] && !rangeMatch[4] && lowRaw >= 1995 && highRaw <= 2030) {
      minYear = Math.round(lowRaw);
      maxYear = Math.round(highRaw);
      badges.push(`Years: ${minYear}-${maxYear}`);
      working = working.replace(rangeMatch[0], " ");
    } else {
      const low = scaleAmount(rangeMatch[1], rangeMatch[2] || rangeMatch[4]);
      const high = scaleAmount(rangeMatch[3], rangeMatch[4]);
      if (low > 0 && high >= low && high >= 1000) {
        minPrice = low;
        maxPrice = high;
        badges.push(`${low.toLocaleString("en-US")} - ${high.toLocaleString("en-US")} ETB`);
        working = working.replace(rangeMatch[0], " ");
      }
    }
  }

  // 2. Year filters (e.g. "2020+", "after 2021", "ከ2020 በላይ")
  if (!minYear) {
    const minYearMatch =
      working.match(/\b(199\d|20[0-2]\d)\s*\+/i) ||
      working.match(/(?:after|from|newer\s+than|min\s+year)\s*(199\d|20[0-2]\d)\b/i) ||
      working.match(/ከ\s*(199\d|20[0-2]\d)\s*በላይ/i);
    if (minYearMatch) {
      minYear = parseInt(minYearMatch[1], 10);
      badges.push(`Year: ${minYear}+`);
      working = working.replace(minYearMatch[0], " ");
    }
  }

  // 3. Max / Min Price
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

  // 4. City & Addis Area Extraction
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

  // 5. Fuel, Transmission & Condition
  if (/(?:^|\s)(?:diesel|ናፍጣ)(?=$|\s)/i.test(working)) {
    fuelType = "Diesel";
    badges.push("Fuel: Diesel");
    working = working.replace(/(?:^|\s)(?:diesel|ናፍጣ)(?=$|\s)/gi, " ");
  } else if (/(?:^|\s)(?:petrol|benzin|gasoline|ቤንዚን)(?=$|\s)/i.test(working)) {
    fuelType = "Petrol";
    badges.push("Fuel: Petrol");
    working = working.replace(/(?:^|\s)(?:petrol|benzin|gasoline|ቤንዚን)(?=$|\s)/gi, " ");
  } else if (/(?:^|\s)(?:hybrid|ሃይብሪድ)(?=$|\s)/i.test(working)) {
    fuelType = "Hybrid";
    badges.push("Fuel: Hybrid");
    working = working.replace(/(?:^|\s)(?:hybrid|ሃይብሪድ)(?=$|\s)/gi, " ");
  } else if (/(?:^|\s)(?:electric|ev|ኤሌክትሪክ)(?=$|\s)/i.test(working)) {
    fuelType = "Electric";
    badges.push("Fuel: Electric");
  }

  if (/(?:^|\s)(?:automatic|አውቶማቲክ|ኦቶማቲክ)(?=$|\s)/i.test(working)) {
    transmission = "Automatic";
    badges.push("Automatic");
    working = working.replace(/(?:^|\s)(?:automatic|አውቶማቲክ|ኦቶማቲክ)(?=$|\s)/gi, " ");
  } else if (/(?:^|\s)(?:manual|ማኑዋል)(?=$|\s)/i.test(working)) {
    transmission = "Manual";
    badges.push("Manual");
    working = working.replace(/(?:^|\s)(?:manual|ማኑዋል)(?=$|\s)/gi, " ");
  }

  if (/(?:^|\s)(?:for\s+rent|rental|ኪራይ|ለኪራይ|የሚከራይ)(?=$|\s)/i.test(working)) {
    condition = "For Rent";
    inferredCategory = "Rentals";
    badges.push("For Rent");
  } else if (/(?:^|\s)(?:brand\s*new|zero\s*km|0\s*km|አዲስ)(?=$|\s)/i.test(working)) {
    condition = "New";
    badges.push("Condition: New");
  }

  // 6. Soft Category Intent Detection (boosts matching category in relevance scoring)
  if (!inferredCategory) {
    if (/(?:car|cars|suv|sedan|hiace|toyota|hyundai|byd|suzuki|corolla|elantra|vitz|rav4|መኪና|ተሽከርካሪ|ቶዮታ|ሀይስ|ቪትዝ)/i.test(rawQuery)) {
      inferredCategory = "Cars";
    } else if (/(?:house|villa|condo|condominium|apartment|g\+\d|ቤት|ቪላ|ኮንዶ|አፓርታማ)/i.test(rawQuery)) {
      inferredCategory = "Houses";
    } else if (/(?:iphone|samsung|laptop|macbook|computer|phone|tv|fridge|ስልክ|ሞባይል|ላፕቶፕ|ቴሌቪዥን)/i.test(rawQuery)) {
      inferredCategory = "Electronics";
    } else if (/(?:sofa|bed|mattress|furniture|table|chair|ሶፋ|አልጋ|ፍራሽ|ፈርኒቸር)/i.test(rawQuery)) {
      inferredCategory = "Furniture";
    }
  }

  const tokens = normalizeText(working)
    .split(/\s+/)
    .filter((t) => t.length > 0 && !STOP_WORDS.has(t));

  return {
    cleanQuery: tokens.join(" "),
    tokens,
    minPrice,
    maxPrice,
    minYear,
    maxYear,
    city,
    subcity,
    fuelType,
    transmission,
    condition,
    inferredCategory,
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
    subcity = "",
    condition = "",
    fuelType = "",
    transmission = "",
    minPrice,
    maxPrice,
    minYear,
    sort = "relevance",
    useIntent = true,
  } = filters;

  const intent = parseSearchIntent(query);
  const tokens = useIntent ? intent.tokens : normalizeText(query).split(/\s+/).filter(Boolean);
  const activeCity = city || (useIntent ? intent.subcity || intent.city : "");
  const activeSubcity = subcity || "";
  const activeFuel = fuelType || (useIntent ? intent.fuelType : "");
  const activeTrans = transmission || (useIntent ? intent.transmission : "");
  const activeCond = condition || (useIntent ? intent.condition : "");
  const activeMin = minPrice > 0 ? minPrice : useIntent ? intent.minPrice : undefined;
  const activeMax = maxPrice > 0 ? maxPrice : useIntent ? intent.maxPrice : undefined;
  const activeMinYear = minYear > 0 ? minYear : useIntent ? intent.minYear : undefined;
  const activeMaxYear = useIntent ? intent.maxYear : undefined;

  const cityVariants = activeCity ? expandToken(activeCity) : [];
  const subcityVariants = activeSubcity ? expandToken(activeSubcity) : [];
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
    const yearNum = parseYearNumber(ad.year || title);

    const specs = [
      ad.makeModel, ad.brand, ad.model, ad.year, ad.trim, ad.bodyType,
      ad.engine, adFuel, adTrans, ad.drivetrain, ad.steering,
      ad.plateNumber, ad.mileage, ad.color, ad.priceType,
      Array.isArray(ad.keyFeatures) ? ad.keyFeatures.join(" ") : "",
    ].filter(Boolean).join(" ");

    const titleNorm = normalizeText(title);
    const specsNorm = normalizeText(specs);
    const catNorm = normalizeText(cat);
    const subcatNorm = normalizeText(subcat);
    const locNorm = normalizeText(`${adCity} ${adSubcity}`);
    const fullNorm = normalizeText(`${title} ${cat} ${subcat} ${adType} ${locNorm} ${adCond} ${specs} ${desc}`);

    if (category && catNorm !== normalizeText(category)) continue;
    if (subcategory && !subcatNorm.includes(normalizeText(subcategory)) && !fullNorm.includes(normalizeText(subcategory))) continue;
    if (type && !normalizeText(adType).includes(normalizeText(type)) && !fullNorm.includes(normalizeText(type))) continue;
    if (activeCond && !normalizeText(adCond).includes(normalizeText(activeCond))) continue;
    if (activeCity && !cityVariants.some((v) => locNorm.includes(v) || fullNorm.includes(v))) continue;
    if (activeSubcity && !subcityVariants.some((v) => locNorm.includes(v) || fullNorm.includes(v))) continue;
    if (activeFuel && !fullNorm.includes(normalizeText(activeFuel))) continue;
    if (activeTrans && !fullNorm.includes(normalizeText(activeTrans))) continue;
    if (activeMin && (priceNum <= 0 || priceNum < activeMin)) continue;
    if (activeMax && (priceNum <= 0 || priceNum > activeMax)) continue;
    if (activeMinYear && (yearNum <= 0 || yearNum < activeMinYear)) continue;
    if (activeMaxYear && (yearNum <= 0 || yearNum > activeMaxYear)) continue;

    let score = 0;
    const matchedTerms = [];
    const matchReasons = [];

    if (useIntent && intent.inferredCategory && catNorm === normalizeText(intent.inferredCategory)) {
      score += 20;
    }

    if (tokens.length > 0) {
      let hits = 0;
      const candidateWords = fullNorm.split(/\s+/).filter((w) => w.length >= 4 && /^[a-z0-9]+$/.test(w));

      // Phrase match boost in title
      if (intent.cleanQuery.length >= 4 && titleNorm.includes(intent.cleanQuery)) {
        score += 35;
        matchReasons.push("Exact title match");
      }

      for (const token of tokens) {
        let best = 0;
        let matchedWord = "";
        for (const variant of expandToken(token)) {
          if (titleNorm.includes(variant)) {
            if (32 > best) { best = 32; matchedWord = variant; }
          } else if (specsNorm.includes(variant)) {
            if (24 > best) { best = 24; matchedWord = variant; }
          } else if (catNorm.includes(variant) || subcatNorm.includes(variant) || locNorm.includes(variant)) {
            if (18 > best) { best = 18; matchedWord = variant; }
          } else if (fullNorm.includes(variant)) {
            if (14 > best) { best = 14; matchedWord = variant; }
          }
        }
        // Prefix match fallback
        if (best === 0 && token.length >= 3) {
          const prefixHit = candidateWords.find((w) => w.startsWith(token));
          if (prefixHit) {
            best = 16;
            matchedWord = prefixHit;
          }
        }
        // Fuzzy typo tolerance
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
      if (hits === tokens.length && tokens.length > 1) {
        score += 24;
      }
    }

    if (activeCity) matchReasons.push(activeCity);
    if (activeFuel) matchReasons.push(activeFuel);
    if (activeTrans) matchReasons.push(activeTrans);
    if (activeMax) matchReasons.push(`≤ ${(activeMax / 1000000 >= 1 ? `${(activeMax / 1000000).toFixed(1).replace(/\.0$/, "")}M` : activeMax.toLocaleString("en-US"))} ETB`);
    if (ad.featured) score += 3;

    results.push({
      ad,
      priceNum,
      yearNum,
      score,
      matchedTerms: Array.from(new Set(matchedTerms)),
      matchReasons: Array.from(new Set(matchReasons)).slice(0, 3),
    });
  }

  results.sort((a, b) => {
    if (sort === "price-low") return (a.priceNum || Infinity) - (b.priceNum || Infinity);
    if (sort === "price-high") return b.priceNum - a.priceNum;
    if (sort === "year-new") return (b.yearNum || 0) - (a.yearNum || 0);
    if (sort === "newest") return getAdTime(b.ad) - getAdTime(a.ad);
    if (tokens.length > 0 && b.score !== a.score) return b.score - a.score;
    const featDiff = Number(Boolean(b.ad.featured)) - Number(Boolean(a.ad.featured));
    if (featDiff !== 0) return featDiff;
    return getAdTime(b.ad) - getAdTime(a.ad);
  });

  // Dynamic facets: Categories + Subcategories + Market Price Analytics
  const categorySet = new Set(DEFAULT_MARKETPLACE_CATEGORIES);
  const categoryCounts = {};
  const subcategoryCounts = {};
  for (const ad of ads) {
    if (ad.category) {
      categorySet.add(ad.category);
      categoryCounts[ad.category] = (categoryCounts[ad.category] || 0) + 1;
      if (!category || normalizeText(ad.category) === normalizeText(category)) {
        if (ad.subcategory) {
          subcategoryCounts[ad.subcategory] = (subcategoryCounts[ad.subcategory] || 0) + 1;
        }
      }
    }
  }
  const categories = Array.from(categorySet);
  const subcategories = Object.entries(subcategoryCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));

  const pricedValues = results.map((r) => r.priceNum).filter((p) => p > 0).sort((a, b) => a - b);
  const marketStats = pricedValues.length > 0
    ? {
        count: pricedValues.length,
        min: pricedValues[0],
        max: pricedValues[pricedValues.length - 1],
        avg: Math.round(pricedValues.reduce((sum, v) => sum + v, 0) / pricedValues.length),
      }
    : null;

  let didYouMean = null;
  if (results.length === 0 && tokens.length > 0) {
    const vocab = new Set(["toyota", "hyundai", "suzuki", "byd", "hiace", "corolla", "elantra", "tucson", "iphone", "samsung", "villa", "bole", "apartment", "condo"]);
    ads.forEach((ad) => {
      normalizeText(`${ad.title || ""} ${ad.makeModel || ""} ${ad.brand || ""} ${ad.model || ""}`).split(/\s+/).forEach((w) => {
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

  return { results, intent, categories, categoryCounts, subcategories, marketStats, didYouMean };
}

const AMHARIC_EXTERNAL_MAP = {
  "መኪና": "car",
  "መኪኖች": "cars",
  "አውቶሞቢል": "car",
  "ተሽከርካሪ": "vehicle",
  "ቶዮታ": "Toyota",
  "ቶዬታ": "Toyota",
  "ኮሮላ": "Corolla",
  "ራቭ4": "RAV4",
  "ቪትዝ": "Vitz",
  "ያሪስ": "Yaris",
  "ሀይሉክስ": "Hilux",
  "ሃይሉክስ": "Hilux",
  "ፕራዶ": "Prado",
  "ላንድ": "Land",
  "ክሩዘር": "Cruiser",
  "ካምሪ": "Camry",
  "ሀይስ": "HiAce",
  "ሀይአይስ": "HiAce",
  "ሃይኤስ": "HiAce",
  "ዶልፊን": "HiAce",
  "ሚኒባስ": "minibus",
  "ቫን": "van",
  "ሂዩንዳይ": "Hyundai",
  "ሀዩንዳይ": "Hyundai",
  "ሃዩንዳይ": "Hyundai",
  "ኤላንትራ": "Elantra",
  "ኢላንትራ": "Elantra",
  "ቱክሰን": "Tucson",
  "ቱሰን": "Tucson",
  "ክሬታ": "Creta",
  "ሳንታፌ": "Santa Fe",
  "ሱዙኪ": "Suzuki",
  "ሱዚኪ": "Suzuki",
  "ስዊፍት": "Swift",
  "ዲዛየር": "Dzire",
  "ድዛየር": "Dzire",
  "አልቶ": "Alto",
  "ኤርቲጋ": "Ertiga",
  "ባይድ": "BYD",
  "ቢዋይዲ": "BYD",
  "ሲላየን": "Sealion",
  "ሲገል": "Seagull",
  "ቮልስዋገን": "Volkswagen",
  "ፎልክስዋገን": "Volkswagen",
  "ቮልክስዋገን": "Volkswagen",
  "አይዲ": "ID4",
  "ኢሱዙ": "Isuzu",
  "ሲኖትራክ": "Sinotruk",
  "ጭነት": "truck",
  "ዳማስ": "Damas",
  "ባጃጅ": "Bajaj",
  "ኪያ": "Kia",
  "ኒሳን": "Nissan",
  "ሚትሱቢሺ": "Mitsubishi",
  "ጂሊ": "Geely",
  "ቼሪ": "Chery",
  "ጄቱር": "Jetour",
  "መርሴዲስ": "Mercedes",
  "ሬንጅ": "Range",
  "ሮቨር": "Rover",
  "ናፍጣ": "diesel",
  "ቤንዚን": "petrol",
  "ሃይብሪድ": "hybrid",
  "ኤሌክትሪክ": "electric",
  "ቻርጅ": "electric",
  "ማኑዋል": "manual",
  "አውቶማቲክ": "automatic",
  "ኦቶማቲክ": "automatic",
  "አዲስ": "new",
  "ያገለገለ": "used",
  "ታርጋ": "plate",
  "ኮድ": "code",
  "ዲውቲ": "duty",
  "ፍሪ": "free",
  "ቤት": "house",
  "ቤቶች": "houses",
  "ቪላ": "villa",
  "ኮንዶ": "condominium",
  "ኮንዶሚኒየም": "condominium",
  "አፓርታማ": "apartment",
  "ግቢ": "compound",
  "መኝታ": "bedroom",
  "ስቱዲዮ": "studio",
  "ኪራይ": "for rent",
  "የሚከራይ": "for rent",
  "ለኪራይ": "for rent",
  "ሱቅ": "shop",
  "ቢሮ": "office",
  "መጋዘን": "warehouse",
  "ስልክ": "phone",
  "ሞባይል": "mobile phone",
  "አይፎን": "iPhone",
  "ሳምሰንግ": "Samsung",
  "ላፕቶፕ": "laptop",
  "ኮምፒውተር": "computer",
  "አይፓድ": "iPad",
  "ቴሌቪዥን": "TV",
  "ቲቪ": "TV",
  "ፍሪጅ": "fridge",
  "ማጠቢያ": "washing machine",
  "ምጣድ": "mitad",
  "ጀነሬተር": "generator",
  "ሶላር": "solar",
  "ኢንቨርተር": "inverter",
  "ባትሪ": "battery",
  "ፈርኒቸር": "furniture",
  "ሶፋ": "sofa",
  "አልጋ": "bed",
  "ፍራሽ": "mattress",
  "ጠረጴዛ": "table",
  "ወንበር": "chair",
  "ቁምሳጥን": "cabinet",
  "ልብስ": "clothes",
  "ጫማ": "shoes",
  "ቀሚስ": "dress",
  "ጃኬት": "jacket",
  "ግንባታ": "building materials",
  "ግራናይት": "granite",
  "ማርብል": "marble",
  "ሴራሚክ": "ceramic",
  "ሲሚንቶ": "cement",
  "ብረት": "steel",
  "ሮቶ": "water tank",
  "መለዋወጫ": "spare parts",
  "ጎማ": "tire",
  "ፍሬን": "brake",
  "ትራክተር": "tractor",
  "ጤፍ": "teff",
  "ቡና": "coffee",
  "ማር": "honey",
  "አገልግሎት": "service",
  "ስራ": "job",
  "ቅጥር": "job",
  "ሹፌር": "driver",
  "ምንአለሽ": "Ethiopia",
  "ተራ": "marketplace",
};

const JIJI_CATEGORY_SLUGS = {
  cars: "cars",
  houses: "houses-apartments-for-sale",
  rentals: "houses-apartments-for-rent",
  electronics: "electronics",
  furniture: "furniture",
  clothes: "fashion-and-beauty",
  "building materials": "repair-and-construction",
  "spare parts": "vehicle-parts-and-accessories",
  "labor & services": "services",
};

const FB_CITY_SLUGS = {
  "addis ababa": "addisababa",
  adama: "adama",
  hawassa: "hawassa",
  "bahir dar": "bahirdar",
  "dire dawa": "diredawa",
  mekelle: "mekelle",
  bishoftu: "bishoftu",
  gondar: "gondar",
  jimma: "jimma",
};

function translateTokenForExternal(token) {
  const clean = normalizeText(token);
  if (!clean) return "";
  if (AMHARIC_EXTERNAL_MAP[clean]) return AMHARIC_EXTERNAL_MAP[clean];
  // Strip any remaining Amharic words we couldn't map cleanly so literal external queries don't fail
  if (/[\u1200-\u137F]/.test(clean)) return "";
  return clean;
}

export function buildExternalSearchContext(rawQueryOrOptions, legacyCity = "", legacyCategory = "") {
  const opts =
    rawQueryOrOptions && typeof rawQueryOrOptions === "object"
      ? rawQueryOrOptions
      : {
          query: rawQueryOrOptions || "",
          city: legacyCity || "",
          category: legacyCategory || "",
        };

  const rawQuery = String(opts.query || "").trim();
  const intent = parseSearchIntent(rawQuery);

  const effectiveCity = String(opts.city || intent.city || "").trim();
  const effectiveSubcity = String(opts.subcity || intent.subcity || "").trim();
  const effectiveCategory = String(opts.category || intent.inferredCategory || "").trim();
  const effectiveSubcategory = String(opts.subcategory || "").trim();
  const effectiveFuel = String(opts.fuelType || intent.fuelType || "").trim();
  const effectiveTrans = String(opts.transmission || intent.transmission || "").trim();
  const effectiveCond = String(opts.condition || intent.condition || "").trim();

  const parsedMinPrice = opts.minPrice ? Number(opts.minPrice) : intent.minPrice;
  const parsedMaxPrice = opts.maxPrice ? Number(opts.maxPrice) : intent.maxPrice;
  let parsedMinYear = opts.minYear ? Number(opts.minYear) : intent.minYear;

  const translatedTokens = intent.tokens
    .map(translateTokenForExternal)
    .flatMap((part) => part.split(/\s+/))
    .filter((w) => w && !STOP_WORDS.has(w));

  if (!parsedMinYear) {
    const yearToken = translatedTokens.find((t) => /^(?:199\d|20[0-2]\d)$/.test(t));
    if (yearToken) parsedMinYear = Number(yearToken);
  }

  const keywordParts = [...translatedTokens];
  if (effectiveSubcategory) keywordParts.push(effectiveSubcategory);
  if (effectiveFuel && !keywordParts.some((k) => k.toLowerCase() === effectiveFuel.toLowerCase())) {
    keywordParts.push(effectiveFuel.toLowerCase());
  }
  if (effectiveTrans && !keywordParts.some((k) => k.toLowerCase() === effectiveTrans.toLowerCase())) {
    keywordParts.push(effectiveTrans.toLowerCase());
  }
  if (
    effectiveCond &&
    effectiveCond.toLowerCase() === "for rent" &&
    !keywordParts.some((k) => k.toLowerCase().includes("rent"))
  ) {
    keywordParts.push("for rent");
  }

  // Deduplicate tokens case-insensitively while preserving order
  const seen = new Set();
  const dedupedKeywords = [];
  for (const part of keywordParts) {
    const cleanPart = part.trim();
    const key = cleanPart.toLowerCase();
    if (cleanPart && !seen.has(key)) {
      seen.add(key);
      dedupedKeywords.push(cleanPart);
    }
  }

  const categoryFallbackMap = {
    cars: "car",
    houses: "house",
    rentals: "for rent",
    electronics: "electronics",
    furniture: "furniture",
    clothes: "clothes",
    "building materials": "building materials",
    "spare parts": "spare parts",
    "labor & services": "services",
    "ምንአለሽ ተራ": "Ethiopia marketplace",
  };

  let coreQuery = dedupedKeywords.join(" ").trim();
  if (!coreQuery && effectiveCategory) {
    coreQuery = categoryFallbackMap[normalizeText(effectiveCategory)] || effectiveCategory;
  }

  const locationLabel = [effectiveSubcity, effectiveCity]
    .filter((v, idx, arr) => v && arr.indexOf(v) === idx)
    .join(" ");

  const googlePhrase = [coreQuery, locationLabel].filter(Boolean).join(" ").trim() || "Ethiopia marketplace";

  return {
    coreQuery: coreQuery || "Ethiopia marketplace",
    hasUserSearch: Boolean(coreQuery || locationLabel || parsedMinPrice || parsedMaxPrice || parsedMinYear),
    locationLabel,
    effectiveCity,
    effectiveCategory,
    minPrice: parsedMinPrice && parsedMinPrice > 0 ? Math.round(parsedMinPrice) : undefined,
    maxPrice: parsedMaxPrice && parsedMaxPrice > 0 ? Math.round(parsedMaxPrice) : undefined,
    minYear: parsedMinYear && parsedMinYear > 1980 ? Math.round(parsedMinYear) : undefined,
    lensUrl: String(opts.lensUrl || "").trim(),
    googlePhrase,
  };
}

export function buildExternalMarketplaceLinks(rawQueryOrOptions, city = "", category = "") {
  const ctx = buildExternalSearchContext(rawQueryOrOptions, city, category);
  const queryLabel = ctx.coreQuery;

  const cityKey = normalizeText(ctx.effectiveCity);
  const fbCitySlug = FB_CITY_SLUGS[cityKey] || "addisababa";
  const fbParams = new URLSearchParams();
  fbParams.set("query", ctx.coreQuery);
  if (ctx.minPrice) fbParams.set("minPrice", String(ctx.minPrice));
  if (ctx.maxPrice) fbParams.set("maxPrice", String(ctx.maxPrice));
  if (ctx.minYear) fbParams.set("minYear", String(ctx.minYear));

  const catKey = normalizeText(ctx.effectiveCategory);
  let jijiSlug = JIJI_CATEGORY_SLUGS[catKey] || "search";
  if (catKey === "electronics" && /\b(iphone|samsung|galaxy|phone|xiaomi|tecno|pixel)\b/i.test(ctx.coreQuery)) {
    jijiSlug = "mobile-phones";
  }
  const jijiParams = new URLSearchParams();
  jijiParams.set("query", ctx.coreQuery);
  if (ctx.minPrice) jijiParams.set("price_min", String(ctx.minPrice));
  if (ctx.maxPrice) jijiParams.set("price_max", String(ctx.maxPrice));

  const lensLink = ctx.lensUrl
    ? ctx.lensUrl
    : ctx.hasUserSearch
      ? `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(`${ctx.googlePhrase} Ethiopia`)}`
      : "https://lens.google.com/";

  return [
    {
      id: "facebook",
      name: "Facebook Marketplace",
      subtitle: `Search "${queryLabel}" on Meta${ctx.maxPrice ? ` (≤ ${Math.round(ctx.maxPrice).toLocaleString("en-US")} ETB)` : ""}`,
      url: `https://www.facebook.com/marketplace/${fbCitySlug}/search/?${fbParams.toString()}`,
    },
    {
      id: "jiji",
      name: "Jiji Ethiopia",
      subtitle: `Search "${queryLabel}" on Jiji`,
      url: `https://jiji.com.et/${jijiSlug}?${jijiParams.toString()}`,
    },
    {
      id: "mekina",
      name: "Mekina.net",
      subtitle: `Search "${queryLabel}" Ethiopian cars`,
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:mekina.net ${ctx.googlePhrase}`)}`,
    },
    {
      id: "qefira",
      name: "Qefira",
      subtitle: `Search "${queryLabel}" on Qefira`,
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:qefira.com ${ctx.googlePhrase}`)}`,
    },
    {
      id: "telegram",
      name: "Telegram Channels",
      subtitle: `Search "${queryLabel}" on Ethiopian Telegram`,
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:t.me Ethiopia ${ctx.googlePhrase}`)}`,
    },
    {
      id: "google-lens",
      name: "Google Lens Visual Search",
      subtitle: ctx.lensUrl
        ? "Open your uploaded photo in Google Lens"
        : `Visual & photo match for "${queryLabel}"`,
      url: lensLink,
    },
  ];
}

export function getHomeSuggestions(ads, query, limit = 5) {
  const clean = normalizeText(query);
  if (!clean) return { categories: [], locations: [], queries: [], ads: [] };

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
    .slice(0, 4);

  const matchingQueries = POPULAR_BRAND_QUERIES
    .filter((pq) => tokens.some((t) => normalizeText(pq).includes(t)))
    .slice(0, 4);

  const rankedAds = searchAds(ads, { query, sort: "relevance" }).results.slice(0, limit);
  return { categories: matchingCategories, locations: matchingLocations, queries: matchingQueries, ads: rankedAds };
}