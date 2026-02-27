import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ===== Mongoose Schemas =====

const userSchema = new mongoose.Schema({
    clerkId: { type: String, unique: true, required: true },
    name: String,
    email: String,
    role: { type: String, enum: ['seller', 'recycler', 'buyer', 'ngo'], default: 'seller' },
    location: String,
    avatar: String,
    totalEarnings: { type: Number, default: 0 },
    ecoScore: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    badges: [String],
    lastActive: Date,
    createdAt: { type: Date, default: Date.now },
});

const wasteListingSchema = new mongoose.Schema({
    sellerId: { type: String, required: true },
    sellerName: String,
    itemName: { type: String, required: true },
    category: { type: String, enum: ['Books', 'Plastic', 'Metal', 'Electronics', 'Clothes', 'Glass', 'Other'] },
    quantity: Number,
    unit: { type: String, enum: ['kg', 'items'] },
    condition: { type: String, enum: ['Good', 'Average', 'Poor'] },
    photoURL: String,
    location: String,
    status: { type: String, enum: ['listed', 'assigned', 'pickedup', 'recycled', 'done'], default: 'listed' },
    recyclerId: String,
    offeredPrice: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    // Track Your Waste Fields
    trackingCode: { type: String, unique: true },
    timeline: { type: Array, default: [] },
    recyclerViewCount: { type: Number, default: 0 },
    pickupLocation: { type: Object },
    deliveryLocation: { type: Object },
});

const productSchema = new mongoose.Schema({
    recyclerId: { type: String, required: true },
    originalWasteId: String,
    originalSellerId: String,
    productName: { type: String, required: true },
    description: String,
    photoURL: String,
    price: { type: Number, required: true },
    category: String,
    status: { type: String, enum: ['listed', 'pending_seller', 'sold', 'donated', 'sold_fmcg'], default: 'listed' },
    buyerId: String,
    ngoId: String,
    fmcgPrice: Number,
    ecoImpact: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    // Track Your Waste Fields
    originStory: { type: Object },
    deliveryStatus: { type: String, enum: ['preparing', 'dispatched', 'delivered'], default: 'preparing' },
});

const notificationSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    message: String,
    type: String,
    relatedId: String,
    isRead: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});

const impactStatsSchema = new mongoose.Schema({
    totalWasteKg: { type: Number, default: 0 },
    totalProductsMade: { type: Number, default: 0 },
    totalEarned: { type: Number, default: 0 },
    totalDonated: { type: Number, default: 0 },
    co2Saved: { type: Number, default: 0 },
});

const carbonCreditSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    wasteListingId: String,
    wasteType: String,
    weightKg: { type: Number, required: true },
    creditsEarned: { type: Number, required: true },
    creditRate: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
});

const partnerInquirySchema = new mongoose.Schema({
    companyName: { type: String, required: true },
    contactPerson: String,
    email: { type: String, required: true },
    phone: String,
    monthlyBudget: String,
    status: { type: String, enum: ['new', 'contacted', 'active'], default: 'new' },
    createdAt: { type: Date, default: Date.now },
});

const corporatePartnerSchema = new mongoose.Schema({
    companyName: { type: String, required: true },
    logoURL: String,
    tier: { type: String, enum: ['bronze', 'silver', 'gold', 'platinum'] },
    totalCredits: { type: Number, default: 0 },
    totalKgFunded: { type: Number, default: 0 },
    partnerSince: Date,
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
});

// Models
const User = mongoose.model('User', userSchema);
const WasteListing = mongoose.model('WasteListing', wasteListingSchema);
const Product = mongoose.model('Product', productSchema);
const Notification = mongoose.model('Notification', notificationSchema);
const ImpactStats = mongoose.model('ImpactStats', impactStatsSchema);
const CarbonCredit = mongoose.model('CarbonCredit', carbonCreditSchema);
const PartnerInquiry = mongoose.model('PartnerInquiry', partnerInquirySchema);
const CorporatePartner = mongoose.model('CorporatePartner', corporatePartnerSchema);

// Credit rates per waste type
const CREDIT_RATES = { plastic: 2.5, metal: 1.8, paper: 1.2, glass: 0.8, cardboard: 1.0, organic: 0.5, ewaste: 3.0, other: 0.5 };
const CATEGORY_TO_TYPE = { 'Plastic': 'plastic', 'Metal': 'metal', 'Books': 'paper', 'Glass': 'glass', 'Electronics': 'ewaste', 'Clothes': 'other', 'Other': 'other' };

// ===== API Routes =====

// -- Users --
app.post('/api/users', async (req, res) => {
    try {
        const user = await User.findOneAndUpdate({ clerkId: req.body.clerkId }, req.body, { upsert: true, new: true });
        res.json(user);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/users/:clerkId', async (req, res) => {
    try {
        const user = await User.findOne({ clerkId: req.params.clerkId });
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.patch('/api/users/:clerkId', async (req, res) => {
    try {
        const user = await User.findOneAndUpdate({ clerkId: req.params.clerkId }, req.body, { new: true });
        res.json(user);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// -- Waste Listings --
app.get('/api/waste/track/:code', async (req, res) => {
    try {
        const listing = await WasteListing.findOne({ trackingCode: req.params.code });
        if (!listing) return res.status(404).json({ error: 'Tracking code not found' });

        // Find if a product was created from this
        const product = await Product.findOne({ originalWasteId: listing._id.toString() });

        res.json({ listing, product });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/waste', async (req, res) => {
    try {
        const filter = {};
        if (req.query.status) filter.status = req.query.status;
        if (req.query.sellerId) filter.sellerId = req.query.sellerId;
        if (req.query.recyclerId) filter.recyclerId = req.query.recyclerId;
        const listings = await WasteListing.find(filter).sort({ createdAt: -1 });
        res.json(listings);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/waste', async (req, res) => {
    try {
        const trackingCode = "LPT-2026-" + Math.random().toString(36).substring(2, 7).toUpperCase();
        const timeline = [{
            step: 1,
            title: "Waste Listed",
            completedAt: new Date(),
            note: "Waste successfully registered on LoopIt"
        }];

        const listing = await WasteListing.create({
            ...req.body,
            trackingCode,
            timeline
        });
        res.status(201).json(listing);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Waste listing update — includes AUTO-CREDIT LOGIC
app.patch('/api/waste/:id', async (req, res) => {
    try {
        const listing = await WasteListing.findByIdAndUpdate(req.params.id, req.body, { new: true });

        // AUTO-CREDIT: when status changes to 'recycled', award carbon credits
        if (req.body.status === 'recycled' && listing) {
            const wasteType = CATEGORY_TO_TYPE[listing.category] || 'other';
            const rate = CREDIT_RATES[wasteType] || 0.5;
            const kg = listing.quantity || 0;
            const creditsEarned = parseFloat((kg * rate).toFixed(2));

            if (creditsEarned > 0) {
                await CarbonCredit.create({
                    userId: listing.sellerId,
                    wasteListingId: listing._id.toString(),
                    wasteType, weightKg: kg,
                    creditsEarned, creditRate: rate,
                });
                await User.findOneAndUpdate(
                    { clerkId: listing.sellerId },
                    { $inc: { ecoScore: Math.round(creditsEarned / 2) } }
                );
                await Notification.create({
                    userId: listing.sellerId,
                    message: `🌿 You earned ${creditsEarned} carbon credits for recycling ${kg}kg of ${wasteType}!`,
                    type: 'carbon_credit',
                    relatedId: listing._id.toString(),
                });
                await ImpactStats.findOneAndUpdate({}, { $inc: { co2Saved: creditsEarned * 0.5, totalWasteKg: kg } }, { upsert: true });
            }
        }

        res.json(listing);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// -- Products --
app.get('/api/products', async (req, res) => {
    try {
        const filter = {};
        if (req.query.status) filter.status = req.query.status;
        if (req.query.recyclerId) filter.recyclerId = req.query.recyclerId;
        const products = await Product.find(filter).sort({ createdAt: -1 });
        res.json(products);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/products', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.patch('/api/products/:id', async (req, res) => {
    try {
        const oldProduct = await Product.findById(req.params.id);
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });

        // AUTO-CREDIT for BUYERS: when status changes to 'sold'
        if (req.body.status === 'sold' && oldProduct?.status !== 'sold' && product?.buyerId) {
            // Reward: 1 credit per ₹50 spent + bonus for ecoImpact
            const spendCredits = Math.floor(product.price / 50);
            const impactBonus = Math.floor(product.ecoImpact || 0);
            const totalCredits = spendCredits + impactBonus;

            if (totalCredits > 0) {
                await CarbonCredit.create({
                    userId: product.buyerId,
                    wasteListingId: product.originalWasteId,
                    wasteType: 'recycled_product',
                    weightKg: product.ecoImpact || 1,
                    creditsEarned: totalCredits,
                    creditRate: 1, // Buyer rate
                });

                await User.findOneAndUpdate(
                    { clerkId: product.buyerId },
                    { $inc: { ecoScore: Math.round(totalCredits / 2) } }
                );

                await Notification.create({
                    userId: product.buyerId,
                    message: `🌱 You earned ${totalCredits} carbon credits for choosing a recycled product! Thank you for supporting the circular economy.`,
                    type: 'carbon_credit',
                    relatedId: product._id.toString(),
                });
            }
        }

        res.json(product);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// -- Notifications --
app.get('/api/notifications/:userId', async (req, res) => {
    try {
        const notifs = await Notification.find({ userId: req.params.userId }).sort({ createdAt: -1 }).limit(20);
        res.json(notifs);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/notifications', async (req, res) => {
    try {
        const notif = await Notification.create(req.body);
        res.status(201).json(notif);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.patch('/api/notifications/read/:userId', async (req, res) => {
    try {
        await Notification.updateMany({ userId: req.params.userId, isRead: false }, { isRead: true });
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// -- Impact Stats --
app.get('/api/impact', async (req, res) => {
    try {
        let stats = await ImpactStats.findOne();
        if (!stats) stats = await ImpactStats.create({ totalWasteKg: 250, totalProductsMade: 48, totalEarned: 12400, totalDonated: 15, co2Saved: 125 });
        res.json(stats);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.patch('/api/impact', async (req, res) => {
    try {
        const stats = await ImpactStats.findOneAndUpdate({}, { $inc: req.body }, { new: true, upsert: true });
        res.json(stats);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// -- Carbon Credits --
app.get('/api/carbon-credits/:userId', async (req, res) => {
    try {
        const credits = await CarbonCredit.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        const total = credits.reduce((a, c) => a + c.creditsEarned, 0);
        res.json({ credits, total });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/carbon-credits', async (req, res) => {
    try {
        const credit = await CarbonCredit.create(req.body);
        res.status(201).json(credit);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// -- Partner Inquiries --
app.post('/api/partner-inquiries', async (req, res) => {
    try {
        const inquiry = await PartnerInquiry.create(req.body);
        res.status(201).json(inquiry);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/partner-inquiries', async (req, res) => {
    try {
        const inquiries = await PartnerInquiry.find().sort({ createdAt: -1 });
        res.json(inquiries);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// -- Corporate Partners --
app.get('/api/corporate-partners', async (req, res) => {
    try {
        const partners = await CorporatePartner.find({ isActive: true }).sort({ totalCredits: -1 });
        res.json(partners);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// -- FMCG Auto-sell --
app.post('/api/fmcg/sell/:productId', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.productId, { status: 'sold_fmcg', fmcgPrice: req.body.fmcgPrice }, { new: true });
        if (product) {
            await Notification.create({ userId: product.recyclerId, message: `Your "${product.productName}" was sold to FMCG partner for ₹${req.body.fmcgPrice}`, type: 'fmcg_sold', relatedId: product._id });
        }
        res.json(product);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI || process.env.VITE_MONGODB_URI;

async function start() {
    if (MONGO_URI) {
        try {
            await mongoose.connect(MONGO_URI);
            console.log('✅ Connected to MongoDB Atlas');
        } catch (err) {
            console.error('❌ MongoDB connection failed:', err.message);
            console.log('⚠️  Running without database — API endpoints will fail');
        }
    } else {
        console.log('⚠️  No MONGODB_URI found — running in demo mode');
        console.log('   Set MONGODB_URI in .env to connect to MongoDB Atlas');
    }

    app.listen(PORT, () => {
        console.log(`🚀 LoopIt API running on http://localhost:${PORT}`);
        console.log('   Endpoints: /api/users, /api/waste, /api/products, /api/notifications, /api/impact, /api/carbon-credits, /api/partner-inquiries, /api/corporate-partners');
    });
}

start();
