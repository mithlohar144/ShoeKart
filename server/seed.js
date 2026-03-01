require("dotenv").config();
const mongoose = require("mongoose");
const connectDatabase = require("./db/connect");
const Product = require("./models/product");
const Brand = require("./models/brands");
const Category = require("./models/category");
const User = require("./models/user");

const brands = [
    {
        name: "Auronix Pro",
        description: "Professional-grade hygiene solutions engineered for commercial and industrial environments. Our flagship line for maximum cleaning performance.",
        email: "pro@auronix.com",
    },
    {
        name: "Auronix Maint",
        description: "Industrial maintenance chemicals and lubricants designed to keep heavy machinery running at peak efficiency with minimal downtime.",
        email: "maint@auronix.com",
    },
    {
        name: "Auronix Aero",
        description: "Certified cleaning solutions for transport and aviation sectors. Compliant with international safety and environmental regulations.",
        email: "aero@auronix.com",
    },
    {
        name: "Auronix Dose",
        description: "Smart dosing and dispensing systems for automated chemical dilution, waste reduction, and operational cost optimization.",
        email: "dose@auronix.com",
    },
    {
        name: "Auronix Green",
        description: "Eco-friendly, biodegradable industrial cleaning solutions. Sustainable formulations that meet environmental compliance standards.",
        email: "green@auronix.com",
    },
];

const categories = [
    { name: "hygiene", description: "Professional hygiene solutions including floor cleaners, disinfectants, and sanitation chemicals" },
    { name: "maintenance", description: "Industrial maintenance products including degreasers, lubricants, and corrosion protection" },
    { name: "transport", description: "Transport and aviation certified cleaning chemicals for aircraft, railways, and commercial fleets" },
    { name: "dosing", description: "Automated dosing and dispensing systems for chemical dilution control" },
    { name: "kitchen", description: "Commercial kitchen degreasers, dishwashing systems, and food-safe sanitizers" },
    { name: "laundry", description: "Commercial laundry detergents and fabric care solutions for hospitality and healthcare" },
];

const products = [
    // ===== PROFESSIONAL HYGIENE SOLUTIONS =====
    {
        sku: "ax-fc-2000",
        name: "FloorGuard 2000",
        brand: "Auronix Pro",
        category: "hygiene",
        image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=600&h=600&fit=crop",
        description: "Heavy-duty industrial floor cleaner concentrate. Formulated for concrete, epoxy, and tile surfaces in manufacturing plants, warehouses, and commercial facilities. Dilution ratio 1:50. Removes oil, grease, and stubborn industrial stains.",
        sizeQuantity: [
            { size: 5, quantity: 200 }, { size: 10, quantity: 150 }, { size: 20, quantity: 100 },
            { size: 50, quantity: 50 },
        ],
        price: 2450,
        color: "Blue",
        material: "Liquid Concentrate",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Taj Hotels", rating: 5, review: "Exceptional floor cleaning performance across all our properties." },
            { name: "Mahindra Logistics", rating: 4, review: "Excellent results on warehouse floors." },
        ],
        ratingScore: 9,
    },
    {
        sku: "ax-sd-500",
        name: "SaniShield 500",
        brand: "Auronix Pro",
        category: "hygiene",
        image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=600&fit=crop",
        description: "Hospital-grade surface disinfectant effective against 99.99% bacteria and viruses. Ideal for healthcare facilities, food processing units, and cleanroom environments. WHO-recommended formulation with rapid contact time.",
        sizeQuantity: [
            { size: 1, quantity: 500 }, { size: 5, quantity: 300 }, { size: 10, quantity: 200 },
            { size: 25, quantity: 80 },
        ],
        price: 1850,
        color: "Green",
        material: "Liquid Solution",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Apollo Hospitals", rating: 5, review: "Meets all our infection control standards." },
            { name: "ITC Hotels", rating: 5, review: "Reliable disinfection for guest rooms and public areas." },
        ],
        ratingScore: 10,
    },
    {
        sku: "ax-wr-300",
        name: "WashRoom Pro 300",
        brand: "Auronix Pro",
        category: "hygiene",
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&h=600&fit=crop",
        description: "Complete washroom sanitation system including toilet bowl cleaner, urinal blocks, and air freshening concentrate. Designed for high-traffic commercial washrooms in malls, airports, and office complexes.",
        sizeQuantity: [
            { size: 5, quantity: 300 }, { size: 10, quantity: 200 }, { size: 20, quantity: 100 },
        ],
        price: 1650,
        color: "White",
        material: "Liquid Concentrate",
        isActive: true,
        isFeatured: false,
        ratings: [
            { name: "DLF Malls", rating: 4, review: "Great washroom maintenance results." },
        ],
        ratingScore: 4,
    },
    {
        sku: "ax-hs-100",
        name: "HandSafe 100",
        brand: "Auronix Green",
        category: "hygiene",
        image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=600&fit=crop",
        description: "Industrial hand sanitizer with moisturizing formula. Alcohol-based antiseptic with 80% ethanol content. Bulk dispensing compatible. FDA compliant for food handling areas.",
        sizeQuantity: [
            { size: 1, quantity: 500 }, { size: 5, quantity: 300 }, { size: 20, quantity: 100 },
        ],
        price: 980,
        color: "Clear",
        material: "Gel",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Marriott India", rating: 5, review: "Excellent quality, perfect for our F&B staff." },
        ],
        ratingScore: 5,
    },

    // ===== INDUSTRIAL MAINTENANCE =====
    {
        sku: "ax-dg-800",
        name: "PowerDegrease 800",
        brand: "Auronix Maint",
        category: "maintenance",
        image: "https://images.unsplash.com/photo-1581093458791-9f3c3250a8b0?w=600&h=600&fit=crop",
        description: "Ultra-strength industrial degreaser for heavy machinery, engines, and manufacturing equipment. Cuts through petroleum-based grime, hydraulic oil, and carbon deposits. Non-corrosive on metal surfaces.",
        sizeQuantity: [
            { size: 5, quantity: 150 }, { size: 20, quantity: 100 }, { size: 50, quantity: 40 },
            { size: 200, quantity: 10 },
        ],
        price: 3200,
        color: "Orange",
        material: "Liquid Concentrate",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Tata Motors", rating: 5, review: "Reduced our maintenance downtime by 40%." },
            { name: "L&T Engineering", rating: 4, review: "Excellent degreasing performance on CNC machines." },
        ],
        ratingScore: 9,
    },
    {
        sku: "ax-lb-600",
        name: "LubeMax 600",
        brand: "Auronix Maint",
        category: "maintenance",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=600&fit=crop",
        description: "Multi-purpose industrial lubricant spray for conveyors, bearings, chains, and precision machinery. Temperature resistant up to 280°C. Reduces friction coefficient by 65%. Water-displacing formula.",
        sizeQuantity: [
            { size: 1, quantity: 400 }, { size: 5, quantity: 200 }, { size: 20, quantity: 80 },
        ],
        price: 2800,
        color: "Black",
        material: "Spray/Liquid",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "JSW Steel", rating: 5, review: "Superior lubricant for rolling mill equipment." },
        ],
        ratingScore: 5,
    },
    {
        sku: "ax-cp-400",
        name: "CorroShield 400",
        brand: "Auronix Maint",
        category: "maintenance",
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=600&fit=crop",
        description: "Advanced corrosion protection coating for metal structures, pipelines, and industrial equipment. Creates a micro-thin protective film lasting up to 12 months. Ideal for coastal and high-humidity environments.",
        sizeQuantity: [
            { size: 5, quantity: 120 }, { size: 20, quantity: 60 }, { size: 50, quantity: 25 },
        ],
        price: 4500,
        color: "Grey",
        material: "Liquid Coating",
        isActive: true,
        isFeatured: false,
        ratings: [
            { name: "ONGC", rating: 5, review: "Exceptional corrosion protection for offshore equipment." },
        ],
        ratingScore: 5,
    },
    {
        sku: "ax-ad-250",
        name: "BondForce 250",
        brand: "Auronix Maint",
        category: "maintenance",
        image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=600&h=600&fit=crop",
        description: "Industrial-grade adhesive and sealant system for metal, concrete, and composite bonding. 2-component epoxy with 4500 PSI tensile strength. Chemical resistant and vibration dampening.",
        sizeQuantity: [
            { size: 1, quantity: 200 }, { size: 5, quantity: 100 }, { size: 10, quantity: 50 },
        ],
        price: 3800,
        color: "Grey",
        material: "Epoxy Paste",
        isActive: true,
        isFeatured: false,
        ratings: [
            { name: "Bharat Forge", rating: 4, review: "Excellent bonding strength for our assembly line." },
        ],
        ratingScore: 4,
    },

    // ===== TRANSPORT & AVIATION =====
    {
        sku: "ax-ac-1000",
        name: "AeroClean 1000",
        brand: "Auronix Aero",
        category: "transport",
        image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=600&h=600&fit=crop",
        description: "IATA-certified aircraft cabin cleaning solution. Safe for all interior surfaces including leather, plastics, and composites. Quick-dry, non-residue formula with pleasant fragrance. Used by major Indian and international carriers.",
        sizeQuantity: [
            { size: 5, quantity: 200 }, { size: 20, quantity: 100 }, { size: 50, quantity: 30 },
        ],
        price: 5500,
        color: "Blue",
        material: "Liquid Solution",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Air India", rating: 5, review: "Meets all our aviation cleaning standards." },
            { name: "IndiGo", rating: 4, review: "Fast turnaround cleaning with excellent results." },
        ],
        ratingScore: 9,
    },
    {
        sku: "ax-rc-750",
        name: "RailShine 750",
        brand: "Auronix Aero",
        category: "transport",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&h=600&fit=crop",
        description: "Railway coach cleaning system for Indian Railways and metro corporations. Covers seats, flooring, windows, and exterior body wash. Biodegradable formula compliant with IR specifications.",
        sizeQuantity: [
            { size: 20, quantity: 100 }, { size: 50, quantity: 60 }, { size: 200, quantity: 20 },
        ],
        price: 3200,
        color: "Green",
        material: "Liquid Concentrate",
        isActive: true,
        isFeatured: false,
        ratings: [
            { name: "Delhi Metro", rating: 5, review: "Consistent quality for our daily coach cleaning." },
        ],
        ratingScore: 5,
    },
    {
        sku: "ax-fw-500",
        name: "FleetWash 500",
        brand: "Auronix Aero",
        category: "transport",
        image: "https://images.unsplash.com/photo-1449965408869-ebd13bc0c322?w=600&h=600&fit=crop",
        description: "Commercial vehicle fleet wash concentrate for trucks, buses, and logistics fleets. Removes road grime, diesel soot, and insect residue. Touchless wash compatible. 1:100 dilution ratio for cost efficiency.",
        sizeQuantity: [
            { size: 20, quantity: 150 }, { size: 50, quantity: 80 }, { size: 200, quantity: 25 },
        ],
        price: 2100,
        color: "Yellow",
        material: "Liquid Concentrate",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "BlueDart Logistics", rating: 4, review: "Cost-effective fleet maintenance solution." },
        ],
        ratingScore: 4,
    },

    // ===== DOSING & DISPENSING SYSTEMS =====
    {
        sku: "ax-ds-pro",
        name: "SmartDose Pro",
        brand: "Auronix Dose",
        category: "dosing",
        image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=600&h=600&fit=crop",
        description: "Automated chemical dosing system with IoT-enabled monitoring. 4-product dispenser with programmable dilution ratios. Cloud dashboard for usage tracking. Reduces chemical waste by up to 30%.",
        sizeQuantity: [
            { size: 1, quantity: 50 },
        ],
        price: 45000,
        color: "White",
        material: "Hardware Unit",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Oberoi Hotels", rating: 5, review: "Transformed our housekeeping chemical management." },
            { name: "Max Healthcare", rating: 5, review: "Precise dosing critical for our infection control." },
        ],
        ratingScore: 10,
    },
    {
        sku: "ax-ds-lite",
        name: "SmartDose Lite",
        brand: "Auronix Dose",
        category: "dosing",
        image: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=600&h=600&fit=crop",
        description: "Compact 2-product dosing unit for small to medium commercial setups. Wall-mountable with manual push-button activation. Low maintenance, no electricity required. Ideal for restaurants and small hotels.",
        sizeQuantity: [
            { size: 1, quantity: 100 },
        ],
        price: 12000,
        color: "Grey",
        material: "Hardware Unit",
        isActive: true,
        isFeatured: false,
        ratings: [
            { name: "Barbeque Nation", rating: 4, review: "Simple and effective for our kitchen operations." },
        ],
        ratingScore: 4,
    },

    // ===== KITCHEN & LAUNDRY =====
    {
        sku: "ax-kd-350",
        name: "KitchenForce 350",
        brand: "Auronix Pro",
        category: "kitchen",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop",
        description: "Commercial kitchen degreaser for hoods, exhaust systems, ovens, and cooking surfaces. Cuts through carbonized grease and baked-on food residue. FSSAI compliant. Safe for stainless steel and aluminum.",
        sizeQuantity: [
            { size: 5, quantity: 250 }, { size: 10, quantity: 150 }, { size: 20, quantity: 80 },
        ],
        price: 1950,
        color: "Orange",
        material: "Liquid Concentrate",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Haldiram's", rating: 5, review: "Essential for our commercial kitchen hygiene." },
            { name: "Jubilant FoodWorks", rating: 4, review: "Great results on pizza oven cleaning." },
        ],
        ratingScore: 9,
    },
    {
        sku: "ax-dw-200",
        name: "DishPro 200",
        brand: "Auronix Pro",
        category: "kitchen",
        image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=600&h=600&fit=crop",
        description: "Machine dishwashing detergent for commercial warewashers. Low-foam, high-efficiency formula optimized for hard water conditions. Rinse aid included. Spotless results on glassware and crockery.",
        sizeQuantity: [
            { size: 5, quantity: 300 }, { size: 20, quantity: 120 }, { size: 50, quantity: 40 },
        ],
        price: 1200,
        color: "Clear",
        material: "Liquid",
        isActive: true,
        isFeatured: false,
        ratings: [
            { name: "Leela Palace", rating: 5, review: "Crystal clear results on fine dining glassware." },
        ],
        ratingScore: 5,
    },
    {
        sku: "ax-ld-450",
        name: "LaundryMax 450",
        brand: "Auronix Green",
        category: "laundry",
        image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=600&h=600&fit=crop",
        description: "Commercial laundry detergent system with built-in fabric softener and optical brightener. Designed for industrial washing machines processing 50-200 kg loads. Removes tough stains at low temperatures.",
        sizeQuantity: [
            { size: 10, quantity: 200 }, { size: 20, quantity: 120 }, { size: 50, quantity: 50 },
        ],
        price: 2800,
        color: "Blue",
        material: "Liquid Concentrate",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Radisson Hotels", rating: 5, review: "Pristine linen quality for our 500+ room hotel." },
            { name: "Fortis Healthcare", rating: 4, review: "Excellent for hospital linen disinfection and cleaning." },
        ],
        ratingScore: 9,
    },
    {
        sku: "ax-sb-150",
        name: "StainBuster 150",
        brand: "Auronix Green",
        category: "laundry",
        image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&h=600&fit=crop",
        description: "Pre-treatment stain remover for commercial laundry operations. Effective on blood, food, oil, and ink stains. Enzyme-based biodegradable formula. Compatible with all fabric types and commercial machines.",
        sizeQuantity: [
            { size: 5, quantity: 250 }, { size: 10, quantity: 150 }, { size: 20, quantity: 80 },
        ],
        price: 1600,
        color: "Green",
        material: "Liquid",
        isActive: true,
        isFeatured: false,
        ratings: [
            { name: "IRCTC Catering", rating: 4, review: "Handles railway linen stains effectively." },
        ],
        ratingScore: 4,
    },
    // ===== ECO / GREEN PRODUCTS =====
    {
        sku: "ax-ec-bio",
        name: "BioClean Eco",
        brand: "Auronix Green",
        category: "hygiene",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=600&fit=crop",
        description: "100% biodegradable all-purpose cleaner made from plant-based surfactants. Zero VOC, phosphate-free. GRIHA and IGBC green building certification compatible. Carbon-neutral production.",
        sizeQuantity: [
            { size: 5, quantity: 300 }, { size: 10, quantity: 200 }, { size: 20, quantity: 100 },
        ],
        price: 1450,
        color: "Green",
        material: "Liquid",
        isActive: true,
        isFeatured: true,
        ratings: [
            { name: "Infosys Green Campus", rating: 5, review: "Aligns perfectly with our sustainability goals." },
            { name: "Godrej Properties", rating: 5, review: "Essential for our green building certifications." },
        ],
        ratingScore: 10,
    },
];

const seedDatabase = async () => {
    try {
        await connectDatabase(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        await Product.deleteMany({});
        await Brand.deleteMany({});
        await Category.deleteMany({});
        console.log("Cleared existing data");

        await Category.insertMany(categories);
        console.log(`Added ${categories.length} categories`);

        const createdBrands = await Brand.insertMany(brands);
        console.log(`Added ${createdBrands.length} brands`);

        const createdProducts = await Product.insertMany(products);
        console.log(`Added ${createdProducts.length} products`);

        for (const brand of createdBrands) {
            const count = await Product.countDocuments({ brand: brand.name, isActive: true });
            const total = await Product.countDocuments({ brand: brand.name });
            brand.activeProducts = count;
            brand.totalProducts = total;
            await brand.save();
        }
        console.log("Updated brand product counts");

        const adminExists = await User.findOne({ role: "admin" });
        if (!adminExists) {
            await User.create({
                name: "Admin",
                email: "admin@auronix.com",
                password: "admin123",
                role: "admin",
            });
            console.log("Created admin: admin@auronix.com / admin123");
        } else {
            console.log("Admin already exists:", adminExists.email);
        }

        const userExists = await User.findOne({ email: "partner@auronix.com" });
        if (!userExists) {
            await User.create({
                name: "Demo Partner",
                email: "partner@auronix.com",
                password: "partner123",
                role: "user",
            });
            console.log("Created demo partner: partner@auronix.com / partner123");
        } else {
            console.log("Demo partner already exists");
        }

        console.log("\nDatabase seeded successfully!");
        console.log("\nCredentials:");
        console.log("   Admin:   admin@auronix.com / admin123");
        console.log("   Partner: partner@auronix.com / partner123");

        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDatabase();
