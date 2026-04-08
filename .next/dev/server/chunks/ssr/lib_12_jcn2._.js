module.exports = [
"[project]/lib/data/mock-products.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mockDashboardSnapshot",
    ()=>mockDashboardSnapshot,
    "mockProducts",
    ()=>mockProducts
]);
const mockProducts = [
    {
        asin: "B0NERDSPY01",
        title: "Magnetic Cable Management Box for Standing Desks",
        image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80",
        price: 29.99,
        rating: 4.3,
        reviews: 118,
        brand: "DeskPilot",
        category: "Office Products",
        marketplace: "US",
        salesRank: 2410,
        salesRankCategory: "Office Products",
        boughtPastMonth: 1200,
        estimatedMonthlySales: 1200,
        estimatedMonthlyRevenue: 35988,
        opportunityScore: 86,
        demandLevel: "High",
        competitionLevel: "Low",
        recommendation: "Strong",
        source: "mock"
    },
    {
        asin: "B0NERDSPY02",
        title: "Silicone Air Fryer Divider Set with Oil Flow Channels",
        image: "https://images.unsplash.com/photo-1585515656314-7e4a3882c644?auto=format&fit=crop&w=900&q=80",
        price: 19.49,
        rating: 4.0,
        reviews: 256,
        brand: "CrispForge",
        category: "Home & Kitchen",
        marketplace: "US",
        salesRank: 1948,
        salesRankCategory: "Home & Kitchen",
        boughtPastMonth: 1700,
        estimatedMonthlySales: 1700,
        estimatedMonthlyRevenue: 33133,
        opportunityScore: 82,
        demandLevel: "High",
        competitionLevel: "Medium",
        recommendation: "Strong",
        source: "mock"
    },
    {
        asin: "B0NERDSPY03",
        title: "Under Shelf LED Motion Light Bars, 2-Pack Rechargeable",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
        price: 34.0,
        rating: 4.5,
        reviews: 91,
        brand: "LumoNest",
        category: "Tools & Home Improvement",
        marketplace: "US",
        salesRank: 3660,
        salesRankCategory: "Home Improvement",
        boughtPastMonth: 860,
        estimatedMonthlySales: 860,
        estimatedMonthlyRevenue: 29240,
        opportunityScore: 79,
        demandLevel: "Medium",
        competitionLevel: "Low",
        recommendation: "Good",
        source: "mock"
    },
    {
        asin: "B0NERDSPY04",
        title: "Portable Label Storage Wallet for Small Business Shipping",
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=900&q=80",
        price: 16.99,
        rating: 3.9,
        reviews: 58,
        brand: "PackTheory",
        category: "Office Products",
        marketplace: "US",
        salesRank: 5281,
        salesRankCategory: "Office Products",
        boughtPastMonth: 420,
        estimatedMonthlySales: 420,
        estimatedMonthlyRevenue: 7136,
        opportunityScore: 69,
        demandLevel: "Medium",
        competitionLevel: "Low",
        recommendation: "Good",
        source: "mock"
    },
    {
        asin: "B0NERDSPY05",
        title: "Stackable Supplement Organizer with Weekly Refill Tray",
        image: "https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=900&q=80",
        price: 23.5,
        rating: 4.7,
        reviews: 1380,
        brand: "DailyDose",
        category: "Health & Household",
        marketplace: "US",
        salesRank: 1301,
        salesRankCategory: "Health & Household",
        boughtPastMonth: 2500,
        estimatedMonthlySales: 2500,
        estimatedMonthlyRevenue: 58750,
        opportunityScore: 58,
        demandLevel: "Very High",
        competitionLevel: "High",
        recommendation: "Watch",
        source: "mock"
    },
    {
        asin: "B0NERDSPY06",
        title: "Minimalist Monitor Stand with Drawer and Cable Dock",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
        price: 49.99,
        rating: 4.2,
        reviews: 202,
        brand: "FrameLab",
        category: "Office Products",
        marketplace: "US",
        salesRank: 1742,
        salesRankCategory: "Office Products",
        boughtPastMonth: null,
        estimatedMonthlySales: 191,
        estimatedMonthlyRevenue: 9548,
        opportunityScore: 64,
        demandLevel: "Low",
        competitionLevel: "Medium",
        recommendation: "Good",
        source: "mock"
    }
];
const mockDashboardSnapshot = {
    totalSearches: 128,
    savedProducts: 17,
    trackedProducts: 9,
    averageOpportunityScore: 73,
    topOpportunities: mockProducts.slice(0, 4),
    hotOpportunities: mockProducts.slice(1, 5),
    recentSearches: [
        {
            query: "desk accessories",
            marketplace: "US",
            createdAt: "2026-03-21T15:20:00Z",
            resultCount: 24
        },
        {
            query: "air fryer accessories",
            marketplace: "US",
            createdAt: "2026-03-20T09:05:00Z",
            resultCount: 32
        },
        {
            query: "B0NERDSPY02",
            marketplace: "US",
            createdAt: "2026-03-19T21:40:00Z",
            resultCount: 1
        }
    ],
    categoryBreakdown: [
        {
            category: "Office Products",
            count: 5
        },
        {
            category: "Home & Kitchen",
            count: 3
        },
        {
            category: "Health & Household",
            count: 2
        },
        {
            category: "Home Improvement",
            count: 2
        }
    ]
};
}),
"[project]/lib/providers/mock.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mockProvider",
    ()=>mockProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$mock$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data/mock-products.ts [app-rsc] (ecmascript)");
;
const mockProvider = {
    source: "mock",
    isConfigured: true,
    async searchProducts ({ query, type, marketplace }) {
        const needle = query.trim().toLowerCase();
        const filtered = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$mock$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mockProducts"].filter((item)=>{
            if (item.marketplace !== marketplace) return false;
            if (type === "asin") return item.asin.toLowerCase().includes(needle);
            return [
                item.title,
                item.brand,
                item.category
            ].some((value)=>value?.toLowerCase().includes(needle));
        });
        return filtered.length > 0 ? filtered : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$mock$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mockProducts"].filter((item)=>item.marketplace === marketplace);
    },
    async getProductByAsin (asin, marketplace) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$mock$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mockProducts"].find((item)=>item.asin.toLowerCase() === asin.toLowerCase() && item.marketplace === marketplace) ?? null;
    }
};
}),
"[project]/lib/utils/sales-estimation.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "estimateMonthlySales",
    ()=>estimateMonthlySales
]);
function estimateMonthlySales({ boughtPastMonth, salesRank, category }) {
    if (boughtPastMonth && boughtPastMonth > 0) {
        return boughtPastMonth;
    }
    if (!salesRank || salesRank <= 0) {
        return null;
    }
    const categoryMultiplier = getCategoryMultiplier(category);
    const estimated = Math.round(8000 / Math.sqrt(salesRank) * categoryMultiplier);
    return Math.max(estimated, 15);
}
function getCategoryMultiplier(category) {
    if (!category) {
        return 1;
    }
    const normalized = category.toLowerCase();
    if (normalized.includes("home")) return 1.1;
    if (normalized.includes("beauty")) return 1.2;
    if (normalized.includes("office")) return 0.95;
    if (normalized.includes("electronics")) return 0.9;
    if (normalized.includes("kitchen")) return 1.05;
    return 1;
}
}),
"[project]/lib/utils/opportunity-score.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateOpportunityScore",
    ()=>calculateOpportunityScore,
    "getCompetitionLevel",
    ()=>getCompetitionLevel,
    "getDemandLevel",
    ()=>getDemandLevel,
    "getRecommendation",
    ()=>getRecommendation
]);
function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}
function calculateOpportunityScore(item) {
    let score = 50;
    const sales = item.estimatedMonthlySales ?? 0;
    const reviews = item.reviews ?? 0;
    const price = item.price ?? 0;
    const rating = item.rating ?? 0;
    const boughtPastMonth = item.boughtPastMonth ?? 0;
    score += clamp(sales / 45, 0, 24);
    score += clamp(boughtPastMonth / 70, 0, 16);
    score += price >= 18 && price <= 85 ? 12 : price > 0 ? -8 : 0;
    score += reviews <= 180 ? 10 : -clamp(reviews / 120, 0, 14);
    score += rating >= 4.6 ? -8 : rating >= 4.1 ? 4 : -12;
    return clamp(Math.round(score), 0, 100);
}
function getDemandLevel(monthlySales, boughtPastMonth) {
    const demand = boughtPastMonth ?? monthlySales;
    if (!demand) return null;
    if (demand >= 2000) return "Very High";
    if (demand >= 900) return "High";
    if (demand >= 300) return "Medium";
    return "Low";
}
function getCompetitionLevel(reviews) {
    if (reviews === null) return null;
    if (reviews <= 150) return "Low";
    if (reviews <= 700) return "Medium";
    return "High";
}
function getRecommendation(score) {
    if (score === null) return null;
    if (score >= 80) return "Strong";
    if (score >= 62) return "Good";
    if (score >= 45) return "Watch";
    return "Avoid";
}
}),
"[project]/lib/providers/rainforest.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "rainforestProvider",
    ()=>rainforestProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/env.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$sales$2d$estimation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/sales-estimation.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/opportunity-score.ts [app-rsc] (ecmascript)");
;
;
;
async function requestRainforest(query, type, marketplace) {
    const base = new URL("https://api.rainforestapi.com/request");
    base.searchParams.set("api_key", __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].rainforestApiKey ?? "");
    base.searchParams.set("amazon_domain", marketplace === "US" ? "amazon.com" : `amazon.${marketplace.toLowerCase()}`);
    base.searchParams.set("type", type === "asin" ? "product" : "search");
    if (type === "asin") {
        base.searchParams.set("asin", query);
    } else {
        base.searchParams.set("search_term", query);
    }
    console.log("Rainforest API Request URL:", base.toString());
    const response = await fetch(base.toString(), {
        cache: "no-store"
    });
    console.log("Rainforest API Response Status:", response.status, response.statusText);
    if (!response.ok) {
        const errorText = await response.text();
        console.error("Rainforest API Error Response:", errorText);
        throw new Error("Failed to fetch Rainforest results");
    }
    return response.json();
}
function normalizeRainforestItem(raw, marketplace) {
    const rawPrice = raw.price;
    const price = typeof rawPrice === "object" && rawPrice && typeof rawPrice.value === "number" ? rawPrice.value : typeof rawPrice === "number" ? rawPrice : null;
    const boughtPastMonth = typeof raw.bought_in_past_month === "number" ? raw.bought_in_past_month : null;
    const salesRank = typeof raw.sales_rank === "number" ? raw.sales_rank : typeof raw.best_seller_rank === "number" ? raw.best_seller_rank : null;
    const categories = Array.isArray(raw.categories) ? raw.categories : [];
    const category = typeof categories[0]?.name === "string" ? categories[0].name : null;
    const estimatedMonthlySales = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$sales$2d$estimation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["estimateMonthlySales"])({
        boughtPastMonth,
        salesRank,
        category
    });
    const estimatedMonthlyRevenue = price && estimatedMonthlySales ? price * estimatedMonthlySales : null;
    const reviews = typeof raw.ratings_total === "number" ? raw.ratings_total : null;
    const rating = typeof raw.rating === "number" ? raw.rating : null;
    const opportunityScore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["calculateOpportunityScore"])({
        price,
        rating,
        reviews,
        boughtPastMonth,
        estimatedMonthlySales
    });
    return {
        asin: String(raw.asin ?? ""),
        title: String(raw.title ?? "Unknown product"),
        image: typeof raw.image === "string" ? raw.image : null,
        price,
        rating,
        reviews,
        brand: typeof raw.brand === "string" ? raw.brand : null,
        category,
        marketplace,
        salesRank,
        salesRankCategory: category,
        boughtPastMonth,
        estimatedMonthlySales,
        estimatedMonthlyRevenue,
        opportunityScore,
        demandLevel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDemandLevel"])(estimatedMonthlySales, boughtPastMonth),
        competitionLevel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCompetitionLevel"])(reviews),
        recommendation: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRecommendation"])(opportunityScore),
        source: "rainforest"
    };
}
const rainforestProvider = {
    source: "rainforest",
    isConfigured: Boolean(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].rainforestApiKey),
    async searchProducts ({ query, type, marketplace }) {
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].rainforestApiKey) {
            return [];
        }
        const json = await requestRainforest(query, type, marketplace);
        const payload = json;
        const items = type === "asin" ? payload?.product ? [
            payload.product
        ] : [] : Array.isArray(payload?.search_results) ? payload.search_results : [];
        return items.map((item)=>normalizeRainforestItem(item, marketplace));
    },
    async getProductByAsin (asin, marketplace) {
        const json = await requestRainforest(asin, "asin", marketplace);
        const payload = json;
        return payload?.product ? normalizeRainforestItem(payload.product, marketplace) : null;
    }
};
}),
"[project]/lib/providers/dataforseo.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dataforseoProvider",
    ()=>dataforseoProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/env.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$sales$2d$estimation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/sales-estimation.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/opportunity-score.ts [app-rsc] (ecmascript)");
;
;
;
async function requestDataForSeo(params) {
    const auth = Buffer.from(`${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].dataforseoLogin}:${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].dataforseoPassword}`).toString("base64");
    const endpoint = params.type === "asin" ? "https://api.dataforseo.com/v3/merchant/amazon/product_info/live/advanced" : "https://api.dataforseo.com/v3/merchant/amazon/products/search/live/advanced";
    const body = params.type === "asin" ? [
        {
            asin: params.query,
            location_code: 2840,
            language_code: "en",
            marketplace: params.marketplace.toLowerCase()
        }
    ] : [
        {
            keyword: params.query,
            location_code: 2840,
            language_code: "en",
            marketplace: params.marketplace.toLowerCase()
        }
    ];
    const response = await fetch(endpoint, {
        method: "POST",
        headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body),
        cache: "no-store"
    });
    if (!response.ok) {
        throw new Error("Failed to fetch DataForSEO results");
    }
    return response.json();
}
function normalizeDataForSeoItem(raw, marketplace) {
    const price = typeof raw.price === "number" ? raw.price : null;
    const boughtPastMonth = typeof raw.bought_past_month === "number" ? raw.bought_past_month : typeof raw.bought_past_month === "string" ? Number.parseInt(raw.bought_past_month, 10) : null;
    const salesRank = typeof raw.sales_rank === "number" ? raw.sales_rank : null;
    const category = typeof raw.category === "string" ? raw.category : null;
    const estimatedMonthlySales = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$sales$2d$estimation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["estimateMonthlySales"])({
        boughtPastMonth,
        salesRank,
        category
    });
    const estimatedMonthlyRevenue = price && estimatedMonthlySales ? price * estimatedMonthlySales : null;
    const opportunityScore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["calculateOpportunityScore"])({
        price,
        rating: typeof raw.rating === "number" ? raw.rating : null,
        reviews: typeof raw.reviews_count === "number" ? raw.reviews_count : null,
        boughtPastMonth,
        estimatedMonthlySales
    });
    return {
        asin: String(raw.asin ?? ""),
        title: String(raw.title ?? "Unknown product"),
        image: typeof raw.image === "string" ? raw.image : null,
        price,
        rating: typeof raw.rating === "number" ? raw.rating : null,
        reviews: typeof raw.reviews_count === "number" ? raw.reviews_count : null,
        brand: typeof raw.manufacturer === "string" ? raw.manufacturer : null,
        category,
        marketplace,
        salesRank,
        salesRankCategory: typeof raw.sales_rank_category === "string" ? raw.sales_rank_category : category,
        boughtPastMonth,
        estimatedMonthlySales,
        estimatedMonthlyRevenue,
        opportunityScore,
        demandLevel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDemandLevel"])(estimatedMonthlySales, boughtPastMonth),
        competitionLevel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCompetitionLevel"])(typeof raw.reviews_count === "number" ? raw.reviews_count : null),
        recommendation: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$opportunity$2d$score$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRecommendation"])(opportunityScore),
        source: "dataforseo"
    };
}
const dataforseoProvider = {
    source: "dataforseo",
    isConfigured: Boolean(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].dataforseoLogin && __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].dataforseoPassword),
    async searchProducts (params) {
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].dataforseoLogin || !__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].dataforseoPassword) {
            return [];
        }
        const json = await requestDataForSeo(params);
        const payload = json;
        const items = Array.isArray(payload?.tasks?.[0]?.result?.[0]?.items) ? payload.tasks[0].result[0].items : [];
        return items.map((item)=>normalizeDataForSeoItem(item, params.marketplace));
    },
    async getProductByAsin (asin, marketplace) {
        const results = await dataforseoProvider.searchProducts({
            query: asin,
            type: "asin",
            marketplace
        });
        return results[0] ?? null;
    }
};
}),
"[project]/lib/providers/index.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getActiveProvider",
    ()=>getActiveProvider,
    "getProductByAsin",
    ()=>getProductByAsin,
    "getProviderStatus",
    ()=>getProviderStatus,
    "searchProducts",
    ()=>searchProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/env.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/providers/mock.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$rainforest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/providers/rainforest.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$dataforseo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/providers/dataforseo.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const providerMap = {
    mock: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mockProvider"],
    dataforseo: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$dataforseo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dataforseoProvider"],
    rainforest: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$rainforest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rainforestProvider"]
};
function getActiveProvider() {
    const configuredMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProviderMode"])();
    const selected = providerMap[configuredMode];
    if (selected.isConfigured) {
        return selected;
    }
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$rainforest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rainforestProvider"].isConfigured) return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$rainforest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rainforestProvider"];
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$dataforseo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dataforseoProvider"].isConfigured) return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$dataforseo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dataforseoProvider"];
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$mock$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mockProvider"];
}
function getProviderStatus() {
    return {
        selected: getActiveProvider().source,
        dataforseo: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$dataforseo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dataforseoProvider"].isConfigured,
        rainforest: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$providers$2f$rainforest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rainforestProvider"].isConfigured,
        mock: true,
        supabase: Boolean(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].nextPublicSupabaseUrl && __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].nextPublicSupabaseAnonKey)
    };
}
async function searchProducts(params) {
    const provider = getActiveProvider();
    const key = [
        `research-${provider.source}`,
        params.query,
        params.type,
        params.marketplace
    ];
    const cached = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["unstable_cache"])(async ()=>provider.searchProducts(params), key, {
        revalidate: 60 * 30
    });
    return cached();
}
async function getProductByAsin(asin, marketplace) {
    return getActiveProvider().getProductByAsin(asin, marketplace);
}
}),
];

//# sourceMappingURL=lib_12_jcn2._.js.map