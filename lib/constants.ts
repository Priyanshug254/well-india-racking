export const SITE_CONFIG = {
    name: "R Storage",
    description: "Manufacturer of Industrial Storage Racks, Mezzanine Floors, and Display Racks.",
    url: "https://www.rstorage.com", // Placeholder
    contact: {
        phone: "+91 99999 99999",
        email: "info@rstorage.com",
        address: "Khasra No 150, Village Sobhapur, Delhi Meerut Road Muradnagar - 201206, Ghaziabad, Uttar Pradesh, India",
        mapUrl: "https://maps.google.com?q=28.75776000,77.48339000"
    },
    socials: {
        facebook: "#",
        twitter: "#",
        instagram: "#",
        linkedin: "#"
    }
};

export const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
];

export const PRODUCTS = [
    {
        id: "industrial-storage-rack",
        title: "Industrial Storage Rack",
        description: "Leading manufacturer of high-grade Industrial Storage Racks designed for warehousing and logistics. Our range includes heavy-duty pallet racks, cantilever racks, and specialized storage systems that maximize vertical space utilization.",
        image: "/images/products/industrial-storage.jpg",
        href: "/products/industrial-storage-rack",
        features: ["Heavy Duty Construction", "Customizable Loading Capacity", "Corrosion Resistant Finish", "Easy Assembly & Maintenance", "Optimized Space Utilization"],
        subProducts: [
            { title: "Industrial Storage Pallet Rack", price: "₹ 90 / Kg", description: "Robust pallet storage solution for warehouses." },
            { title: "Cantilever Industrial Storage Racks", price: "₹ 5000 / Piece", description: "Ideal for storing long and bulky items like pipes and lumber." },
            { title: "Warehouse Storage Rack", price: "₹ 95 / Kg", description: "General purpose warehousing racks for versatile usage." },
            { title: "Industrial FIFO Flow Storage Rack", price: "₹ 750 / Piece", description: "First-In-First-Out storage system for perishable goods." },
            { title: "Slotted Angle Rack", price: "₹ 85 / Kg", description: "Adjustable light to medium duty storage." },
            { title: "Assembly Storage Racks", price: "₹ 2500 / Piece", description: "Specialized racks for assembly line components." },
            { title: "Movable Storage Racks", price: "₹ 5460 / Piece", description: "Mobile racking systems for dynamic space management." },
            { title: "Warehouse Loading Rack", price: "₹ 9000 / Piece", description: "Heavy duty loading area racks." },
            { title: "MS Slotted Angle Racks", price: "₹ 3338.00 / Piece", minOrder: "15 Piece" },
            { title: "Heavy Duty Pallet Rack", price: "₹ 8343.00 / Piece" },
            { title: "Steel Industrial Storage Rack", price: "₹ 15000 / Piece", minOrder: "100 Piece" },
            { title: "Gravity Flow Racks", price: "₹ 8500 / Piece" },
            { title: "Fifo Storage Rack", price: "₹ 17500 / Piece" },
            { title: "Roll Storage Rack", price: "₹ 17000 / Piece" }
        ]
    },
    {
        id: "storage-rack",
        title: "Storage Rack",
        description: "Versatile storage solutions suitable for retail, offices, and light industrial use. Featuring Pigeon Hole Racks, Supermarket Racks, and Wall Display units.",
        image: "/images/products/storage-rack.jpg",
        href: "/products/storage-rack",
        features: ["Versatile Designs", "Retail & Industrial Applications", "Space Efficient", "Durable Material", "Aesthetic Finishes"],
        subProducts: [
            { title: "Pigeon Hole Storage Racks", price: "₹ 3500 / Piece", description: "Compartmentalized storage for sorting small items." },
            { title: "Supermarket Storage Racks", price: "₹ 3500 / Piece", description: "Retail shelving for efficient product display." },
            { title: "Wall Display Racks", price: "₹ 2400.00 / Piece", description: "Space-saving wall mounted display units." },
            { title: "Slotted Angle Shelf Racks", price: "₹ 85 / Kg", minOrder: "250 Kg" },
            { title: "Chemical Storage Rack", price: "₹ 100 / Kg", minOrder: "250 Kg" },
            { title: "Industrial Pallet Racks", price: "₹ 1006 / Unit", minOrder: "16 Unit" },
            { title: "Warehouse Mezzanine Rack", price: "₹ 1015 / Unit", minOrder: "25 Unit" },
            { title: "Bulk Storage Racks", price: "₹ 6550 / Unit", minOrder: "19 Unit" },
            { title: "Fabric Storage Rack", price: "₹ 85 / Kg", minOrder: "34 Kg" },
            { title: "Cantilever Storage Rack", price: "₹ 1010 / Unit", minOrder: "20 Unit" },
            { title: "Light Duty Storage Rack", price: "₹ 85 / Kg", minOrder: "48 Kg" },
            { title: "Drum Storage Racks", price: "₹ 1012 / Unit", minOrder: "22 Unit" }
        ]
    },
    {
        id: "display-rack",
        title: "Display Rack",
        description: "Premium display racks for supermarkets, departmental stores, and retail outlets. Enhancement product visibility with our Double Sided and Wall Mount solutions.",
        image: "/images/products/display-rack.jpg",
        href: "/products/display-rack",
        features: ["High Visibility Design", "Modular Configuration", "Retail Optimized", "Sturdy Construction", "Easy Product Access"],
        subProducts: [
            { title: "Double Side Supermarket Display Rack", price: "₹ 6500 / Piece", description: "Maximize aisle merchandising with double-sided display." },
            { title: "Double Sided Supermarket Rack", price: "₹ 6250 / Piece" },
            { title: "Double Sided Departmental Store Rack", price: "₹ 5500 / Piece" },
            { title: "Supermarket Display Rack", price: "₹ 130 / sq ft" },
            { title: "Pigeon Hole Rack", price: "₹ 5926.00 / Piece", minOrder: "13 Piece" },
            { title: "Metal Storage Rack", price: "₹ 2693.00 / Piece" },
            { title: "Retail Display Rack", price: "₹ 6250 / Piece" },
            { title: "Mild Steel Wall Mount Rack", price: "₹ 2250 / Piece" },
            { title: "MS Wall Mount Racks", price: "₹ 2240 / Unit", minOrder: "31 Unit" },
            { title: "Stainless Steel Wall Mount Racks", price: "₹ 3950 / Piece", description: "Hygienic and corrosion-resistant premium racks." },
            { title: "Can Racks", price: "₹ 1014 / Unit", minOrder: "24 Unit" }
        ]
    },
    {
        id: "heavy-duty-racks",
        title: "Heavy Duty Racks",
        description: "Engineered for massive loads, our Heavy Duty Racks are the backbone of industrial warehousing. Safe, reliable, and built to withstand rigorous use.",
        image: "/images/products/heavy-duty.jpg",
        href: "/products/heavy-duty-racks",
        features: ["Extreme Load Capacity", "Industrial Grade Steel", "Seismic Safe Design", "Impact Resistant", "Long Span Capabilities"],
        subProducts: [
            { title: "Heavy Duty Pallet Beam Rack", price: "₹ 95 / Kg", minOrder: "250 Kg" },
            { title: "Heavy Duty Racks", price: "₹ 80 / Kg", minOrder: "45 Kg" },
            { title: "Heavy Duty Storage Racks", price: "₹ 100 / Kg", minOrder: "100 Kg" },
            { title: "Heavy Duty Industrial Storage Racks", price: "₹ 23242.00 / Piece", minOrder: "5 Piece" },
            { title: "MS Heavy Duty Racks", price: "₹ 85 / Kg", minOrder: "29 Kg" },
            { title: "Industrial Warehouse Storage Rack", price: "₹ 80 / Kg", minOrder: "30 Kg" },
            { title: "Sheet Metal Racks", price: "₹ 1008 / Unit", minOrder: "18 Unit" },
            { title: "Heavy Duty Rack", price: "₹ 80 / Kg", minOrder: "250 Kg" }
        ]
    },
    {
        id: "mezzanine-floor",
        title: "Mezzanine Floor",
        description: "Double your floor space effectively with our Modular Mezzanine Floors. Cost-effective and custom-built to fit your warehouse dimensions.",
        image: "/images/products/mezzanine.jpg",
        href: "/products/mezzanine-floor",
        features: ["Double Usable Area", "Modular Structure", "High Weight Bearing", "Integrated Staircases", "Quick Installation"],
        subProducts: [
            { title: "Industrial Mezzanine Floor", price: "₹ 450 / sq ft" },
            { title: "Mezzanine Storage Rack", price: "₹ 450 / sq ft" },
            { title: "Modular Mezzanine Floors", price: "₹ 390 / sq ft" },
            { title: "Warehouse Mezzanine Floor", price: "₹ 390 / sq ft" },
            { title: "Slotted Angle Mezzanine Floor", price: "₹ 400 / sq ft", description: "Cost-effective versatile storage solution using pre-punched metal angles." }
        ]
    },
    {
        id: "slotted-angle-racks",
        title: "Slotted Angle Racks",
        description: "The most versatile and cost-effective storage system. Slotted Angle Racks are fully adjustable and perfect for everything from light storage to mezzanine support.",
        image: "/images/products/slotted-angle.jpg",
        href: "/products/slotted-angle-racks",
        features: ["Fully Adjustable", "Cost Effective", "Easy to Assemble", "Multi-purpose", "Durable Finish"],
        subProducts: [
            { title: "Slotted Angle Racks (Standard)", price: "₹ 2400 / Piece" },
            { title: "Slotted Angle Racks (Heavy)", price: "₹ 2492.00 / Piece", minOrder: "50 Piece" },
            { title: "Material Handling Racks", price: "₹ 85 / Kg", minOrder: "23 Kg" },
            { title: "Mezzanine Floor For Cold Storage", price: "₹ 1250 / sq ft", description: "Space-efficient solution for temperature-controlled areas." },
            { title: "Ms Industrial Storage Rack", price: "₹ 13155 / Piece", minOrder: "5 Piece" },
            { title: "Cold Storage Racks", price: "₹ 1041 / Unit", minOrder: "51 Unit" },
            { title: "Drum Storage Racks", price: "₹ 1027 / Unit", minOrder: "37 Unit" }
        ]
    },
    {
        id: "supermarket-racks",
        title: "Supermarket Racks & Trolleys",
        description: "Complete retail solutions including Shopping Trolleys and Baskets. Designed for customer convenience and durability in high-traffic retail environments.",
        image: "/images/products/supermarket.jpg",
        href: "/products/supermarket-racks",
        features: ["Customer Friendly", "Smooth Mobility", "Durable Coating", "Stackable Designs", "Ergonomic Handles"],
        subProducts: [
            { title: "SS Shopping Trolley", price: "₹ 3500 / Piece", description: "Stainless steel shopping trolley for supermarkets." },
            { title: "Plastic Shopping Basket", price: "₹ 240 / Piece", description: "Lightweight and durable shopping baskets." }
        ]
    },
    {
        id: "cable-tray",
        title: "Cable Tray",
        description: "Organize and protect electrical cables with our GI Perforated Cable Trays. Essential for industrial and commercial building infrastructure.",
        image: "/images/products/cable-tray.jpg",
        href: "/products/cable-tray",
        features: ["Cable Protection", "Heat Dissipation", "Easy Access", "Standard Compliance", "Corrosion Resistant"],
        subProducts: [
            { title: "Gi Perforated Cable Trays", price: "₹ 155 / Meter" },
            { title: "Perforated Cable Trays", price: "₹ 1100 / Meter" }
        ]
    }
];
