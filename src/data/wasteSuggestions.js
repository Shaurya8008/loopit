/**
 * Waste Suggestions Knowledge Base
 * For each waste category: organic/inorganic classification, eco alternatives, and DIY product ideas.
 */

const wasteSuggestions = {
    Books: {
        type: 'Organic (Paper-based)',
        typeColor: '#34d399',
        icon: '📚',
        alternatives: [
            'Switch to e-books or Kindle to reduce paper waste',
            'Use a library or book-swap instead of buying new',
            'Buy second-hand books from thrift stores',
        ],
        diyIdeas: [
            { name: 'Paper Mache Bowl', desc: 'Tear pages, soak in glue-water mix, mold into decorative bowls', difficulty: 'Easy', icon: '🍲' },
            { name: 'Origami Wall Art', desc: 'Fold old pages into geometric shapes for framed wall decor', difficulty: 'Medium', icon: '🎨' },
            { name: 'Book Page Coasters', desc: 'Layer and varnish book pages onto coaster bases', difficulty: 'Easy', icon: '☕' },
            { name: 'Journal / Sketchbook', desc: 'Rebind blank-backed pages into a new handmade journal', difficulty: 'Medium', icon: '📓' },
        ],
    },
    Plastic: {
        type: 'Inorganic (Non-biodegradable)',
        typeColor: '#f87171',
        icon: '🧴',
        alternatives: [
            'Use steel or glass bottles instead of plastic',
            'Carry cloth bags for shopping',
            'Switch to bamboo toothbrushes and wooden utensils',
            'Buy refillable containers for cleaning products',
        ],
        diyIdeas: [
            { name: 'Bottle Planters', desc: 'Cut bottles in half, paint them, and use as cute desktop planters', difficulty: 'Easy', icon: '🌱' },
            { name: 'Pen/Brush Holder', desc: 'Decorate a large bottle as an organizer for pens and brushes', difficulty: 'Easy', icon: '✏️' },
            { name: 'Bird Feeder', desc: 'Cut openings in a bottle, fill with seeds, hang outdoors', difficulty: 'Easy', icon: '🐦' },
            { name: 'Plastic Brick (Ecobrick)', desc: 'Stuff a bottle tightly with non-recyclable plastic for construction', difficulty: 'Hard', icon: '🧱' },
        ],
    },
    Metal: {
        type: 'Inorganic (Recyclable)',
        typeColor: '#94a3b8',
        icon: '🔩',
        alternatives: [
            'Repair metal items instead of replacing them',
            'Buy products with less metal packaging',
            'Choose reusable metal straws and cutlery',
        ],
        diyIdeas: [
            { name: 'Tin Can Lanterns', desc: 'Punch patterns in tin cans, add tea lights for ambient lighting', difficulty: 'Easy', icon: '🕯️' },
            { name: 'Wind Chimes', desc: 'Thread metal scraps and old keys into beautiful wind chimes', difficulty: 'Medium', icon: '🎐' },
            { name: 'Jewelry', desc: 'Bend thin metal wire into rings, earrings, or pendants', difficulty: 'Hard', icon: '💍' },
            { name: 'Industrial Bookends', desc: 'Weld or glue heavy scrap metal pieces into bookends', difficulty: 'Medium', icon: '📕' },
        ],
    },
    Electronics: {
        type: 'Inorganic (E-Waste — Hazardous)',
        typeColor: '#f472b6',
        icon: '💻',
        alternatives: [
            'Repair devices instead of replacing them',
            'Buy refurbished electronics',
            'Donate working electronics to schools or NGOs',
            'Use cloud storage instead of buying new hard drives',
        ],
        diyIdeas: [
            { name: 'Circuit Board Art', desc: 'Frame old circuit boards as geeky wall art or coasters', difficulty: 'Easy', icon: '🖼️' },
            { name: 'USB LED Lamp', desc: 'Repurpose USB cables and LEDs into a mini desk lamp', difficulty: 'Medium', icon: '💡' },
            { name: 'Keyboard Key Magnets', desc: 'Glue magnets to old keyboard keys for fridge decor', difficulty: 'Easy', icon: '🧲' },
            { name: 'Retro Clock', desc: 'Mount clock mechanism on an old hard drive platter', difficulty: 'Hard', icon: '⏰' },
        ],
    },
    Clothes: {
        type: 'Organic (Textile — Biodegradable if natural)',
        typeColor: '#fb923c',
        icon: '👕',
        alternatives: [
            'Buy from thrift stores or second-hand platforms',
            'Choose organic cotton or hemp fabrics',
            'Repair and alter clothes instead of discarding',
            'Participate in clothing swaps with friends',
        ],
        diyIdeas: [
            { name: 'Tote Bag', desc: 'Sew old t-shirts into reusable shopping tote bags', difficulty: 'Easy', icon: '👜' },
            { name: 'Patchwork Cushion', desc: 'Cut squares from old clothes, stitch into colorful cushion covers', difficulty: 'Medium', icon: '🛋️' },
            { name: 'Braided Rug', desc: 'Braid strips of old fabric into a round floor rug', difficulty: 'Medium', icon: '🔵' },
            { name: 'Phone Pouch', desc: 'Sew a small pouch from jeans or shirt fabric for your phone', difficulty: 'Easy', icon: '📱' },
        ],
    },
    Glass: {
        type: 'Inorganic (100% Recyclable, Infinitely)',
        typeColor: '#2dd4bf',
        icon: '🫙',
        alternatives: [
            'Reuse glass jars for storage instead of throwing away',
            'Buy products in glass instead of plastic packaging',
            'Return glass bottles to collection centers',
        ],
        diyIdeas: [
            { name: 'Fairy Light Jar', desc: 'Fill glass jars with fairy lights for magical room decor', difficulty: 'Easy', icon: '✨' },
            { name: 'Terrarium', desc: 'Layer soil, pebbles, and tiny plants inside a glass jar', difficulty: 'Medium', icon: '🌿' },
            { name: 'Candle Holder', desc: 'Paint or wrap twine around jars for rustic candle holders', difficulty: 'Easy', icon: '🕯️' },
            { name: 'Mosaic Frame', desc: 'Break glass safely, arrange colored pieces into a photo frame mosaic', difficulty: 'Hard', icon: '🖼️' },
        ],
    },
    Other: {
        type: 'Mixed (Check specific material)',
        typeColor: '#a1a1aa',
        icon: '📦',
        alternatives: [
            'Separate waste into organic and inorganic before disposing',
            'Look for specialized recycling centers for unusual materials',
            'Compost organic waste at home',
        ],
        diyIdeas: [
            { name: 'Compost Bin', desc: 'Use a bucket with holes to start composting kitchen waste at home', difficulty: 'Easy', icon: '🪴' },
            { name: 'Storage Organizer', desc: 'Repurpose containers and boxes into drawer organizers', difficulty: 'Easy', icon: '🗃️' },
            { name: 'Art Supplies', desc: 'Use miscellaneous waste as raw material for collages and sculptures', difficulty: 'Easy', icon: '🎨' },
            { name: 'Gift Wrapping', desc: 'Use old newspapers, maps, or fabric as eco gift wrap', difficulty: 'Easy', icon: '🎁' },
        ],
    },
};

export default wasteSuggestions;
