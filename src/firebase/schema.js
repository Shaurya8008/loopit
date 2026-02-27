/**
 * LoopIt Firebase Schema Reference
 * 
 * This file documents the exact Firestore collections and their fields.
 * It serves as a reference for the frontend code — not executed directly.
 */

export const COLLECTIONS = {
    USERS: 'USERS',
    WASTE_LISTINGS: 'WASTE_LISTINGS',
    RECYCLED_PRODUCTS: 'RECYCLED_PRODUCTS',
    NOTIFICATIONS: 'NOTIFICATIONS',
    IMPACT_STATS: 'IMPACT_STATS',
};

/**
 * USERS collection
 * Document ID: uid (from Clerk auth)
 */
export const userSchema = {
    uid: '',           // string — Clerk user ID
    name: '',          // string
    email: '',         // string
    role: '',          // 'seller' | 'recycler' | 'buyer' | 'ngo'
    location: '',      // string
    totalEarnings: 0,  // number
    ecoScore: 0,       // number (0–100)
    badges: [],        // string[] — e.g. ['loop_starter', 'first_sale']
    createdAt: null,   // Timestamp
};

/**
 * WASTE_LISTINGS collection
 * Document ID: auto-generated
 */
export const wasteListingSchema = {
    sellerId: '',      // string — Clerk user ID
    sellerName: '',    // string
    itemName: '',      // string
    category: '',      // 'Books' | 'Plastic' | 'Metal' | 'Electronics' | 'Clothes' | 'Glass' | 'Other'
    quantity: 0,       // number
    unit: 'kg',        // 'kg' | 'items'
    condition: '',     // 'Good' | 'Average' | 'Poor'
    photoURL: '',      // string — Firebase Storage URL
    location: '',      // string
    status: 'listed',  // 'listed' | 'assigned' | 'pickedup' | 'recycled'
    recyclerId: '',    // string — set when recycler claims
    offeredPrice: 0,   // number — set by recycler
    createdAt: null,   // Timestamp
};

/**
 * RECYCLED_PRODUCTS collection
 * Document ID: auto-generated
 */
export const recycledProductSchema = {
    recyclerId: '',       // string
    originalWasteId: '',  // string — ref to WASTE_LISTINGS doc
    originalSellerId: '', // string
    productName: '',      // string
    description: '',      // string
    photoURL: '',         // string
    price: 0,             // number
    category: '',         // string
    status: 'pending_seller', // 'pending_seller' | 'listed' | 'sold' | 'donated'
    buyerId: '',          // string — set on purchase
    ngoId: '',            // string — set on donation claim
    ecoImpact: 0,         // number — kg saved from landfill
    createdAt: null,      // Timestamp
};

/**
 * NOTIFICATIONS collection
 * Document ID: auto-generated
 */
export const notificationSchema = {
    userId: '',        // string — recipient
    message: '',       // string
    type: '',          // string — e.g. 'offer_received', 'product_created'
    relatedId: '',     // string — ID of related doc
    isRead: false,     // boolean
    createdAt: null,   // Timestamp
};

/**
 * IMPACT_STATS collection (single document: 'global')
 * Document ID: 'global'
 */
export const impactStatsSchema = {
    totalWasteKg: 0,       // number — total waste recycled
    totalProductsMade: 0,  // number
    totalEarned: 0,        // number — total ₹ earned by sellers
    totalDonated: 0,       // number — donations to NGOs
    co2Saved: 0,           // number — estimated kg CO2 saved
};

export const WASTE_CATEGORIES = [
    'Books', 'Plastic', 'Metal', 'Electronics', 'Clothes', 'Glass', 'Other'
];

export const LISTING_STATUSES = ['listed', 'assigned', 'pickedup', 'recycled'];
export const PRODUCT_STATUSES = ['pending_seller', 'listed', 'sold', 'donated'];
export const USER_ROLES = ['seller', 'recycler', 'buyer', 'ngo'];
