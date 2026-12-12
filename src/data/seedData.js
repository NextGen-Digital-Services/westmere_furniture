export const MANUFACTURING_STAGES = [
  {
    id: 'stage-1',
    step: '01',
    title: 'Design & Proportioning',
    summary:
      'Each silhouette begins with architectural line drawings that balance visual lightness, daily ergonomics, and room scale.',
    image: '/images/manufacturing/custom-bookshelf-workshop.png',
    alt: 'Craftsmen levelling an illuminated custom walnut shelving wall in the workshop'
  },
  {
    id: 'stage-2',
    step: '02',
    title: 'Timber Selection',
    summary:
      'Boards are matched for grain continuity and natural warmth before milling, ensuring broad surfaces read as one cohesive composition.',
    image: '/images/manufacturing/teak-sofa-joinery.png',
    alt: 'Craftsmen assembling a slatted wood coffee table and seating frame in the workshop'
  },
  {
    id: 'stage-3',
    step: '03',
    title: 'Joinery & Assembly',
    summary:
      'Frames, cabinetry, and hardware channels are fitted by hand on the workshop floor for rigid alignment and quiet door action.',
    image: '/images/manufacturing/wardrobe-assembly-workshop.png',
    alt: 'Artisans fitting brass handles and glass doors on a full-height walnut wardrobe'
  },
  {
    id: 'stage-4',
    step: '04',
    title: 'Surface Finishing & Inspection',
    summary:
      'Wood surfaces are hand-sanded and sealed for a low-sheen tactile feel, followed by an end-to-end check of lighting, upholstery, and fittings.',
    image: '/images/manufacturing/walnut-desk-finishing.png',
    alt: 'Craftsmen hand-sanding and finishing a dark walnut executive desk in the workshop'
  }
];

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-sofas',
    name: 'Sofas',
    slug: 'sofas',
    description: 'Curved modular silhouettes and deep-cushioned seating in tactile neutral weaves.',
    image: '/images/products/curva-boucle-sectional-sofa.png',
    order: 1
  },
  {
    id: 'cat-beds',
    name: 'Beds',
    slug: 'beds',
    description: 'Channel-tufted upholstered bed frames built for calm, restorative bedrooms.',
    image: '/images/products/verona-channel-upholstered-bed.png',
    order: 2
  },
  {
    id: 'cat-dining',
    name: 'Dining',
    slug: 'dining',
    description: 'Sculpted walnut dining tables and curved upholstered seating for gatherings.',
    image: '/images/products/milano-walnut-dining-table-set.png',
    order: 3
  },
  {
    id: 'cat-chairs',
    name: 'Chairs',
    slug: 'chairs',
    description: 'Statement armchairs pairing sculpted timber frames with plush cushions.',
    image: '/images/products/brera-sculpted-lounge-chair.png',
    order: 4
  },
  {
    id: 'cat-tables',
    name: 'Tables',
    slug: 'tables',
    description: 'Low centre tables combining veined stone tops with carved wood bases.',
    image: '/images/products/como-marble-walnut-coffee-table.png',
    order: 5
  },
  {
    id: 'cat-storage',
    name: 'Storage',
    slug: 'storage',
    description: 'Architectural wardrobes, floating media consoles, and illuminated library walls.',
    image: '/images/products/torino-glass-walnut-wardrobe.png',
    order: 6
  },
  {
    id: 'cat-office',
    name: 'Office',
    slug: 'office',
    description: 'Executive desks with clean waterfall lines and integrated cable-ready proportions.',
    image: '/images/products/palazzo-walnut-executive-desk.png',
    order: 7
  },
  {
    id: 'cat-outdoor',
    name: 'Outdoor',
    slug: 'outdoor',
    description: 'Garden and terrace lounge suites with woven cord detailing and slatted tables.',
    image: '/images/products/sorrento-outdoor-teak-lounge-set.png',
    order: 8
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-curva-sofa',
    sku: 'AT-SOF-001',
    name: 'Curva Bouclé Sectional Sofa',
    slug: 'curva-boucle-sectional-sofa',
    category: 'Sofas',
    price: 198000,
    salePrice: 179000,
    stock: 6,
    materials: ['Textured Bouclé Fabric', 'Solid Wood Feet'],
    colours: ['Ivory Cream', 'Warm Oatmeal'],
    dimensions: '320 cm W × 165 cm D (Chaise) × 74 cm H',
    description:
      'A sweeping, curved L-shaped sectional upholstered in tactile ivory-cream bouclé fabric. Designed with deep rounded arms, continuous cushioned seating, and low turned wood feet for open living spaces.',
    images: [
      '/images/products/curva-boucle-sectional-sofa.png',
      '/images/products/como-marble-walnut-coffee-table.png'
    ],
    featured: true,
    isNew: true,
    bestseller: true,
    status: 'published',
    specs: {
      Upholstery: 'Textured cream bouclé-weave fabric',
      Configuration: 'Curved modular chaise sectional',
      Base: 'Recessed dark wood cylindrical feet',
      Assembly: 'Modular two-piece interlock'
    }
  },
  {
    id: 'prod-verona-bed',
    sku: 'AT-BED-002',
    name: 'Verona Channel-Tufted Bed',
    slug: 'verona-channel-upholstered-bed',
    category: 'Beds',
    price: 145000,
    salePrice: null,
    stock: 8,
    materials: ['Textured Woven Upholstery', 'Dark Wood Feet'],
    colours: ['Cream Ivory', 'Sandstone'],
    dimensions: '205 cm W × 222 cm L × 138 cm H (King)',
    description:
      'Low-profile upholstered platform bed featuring a tall, vertically channelled headboard with subtly curved side wings. Finished in textured cream fabric over dark recessed timber feet.',
    images: [
      '/images/products/verona-channel-upholstered-bed.png',
      '/images/products/torino-glass-walnut-wardrobe.png'
    ],
    featured: true,
    isNew: true,
    bestseller: false,
    status: 'published',
    specs: {
      Headboard: 'Vertical channel-tufted winged profile',
      Upholstery: 'Textured cream woven fabric',
      Frame: 'Low-profile padded perimeter rails',
      'Mattress Fit': 'Standard King / Queen options'
    }
  },
  {
    id: 'prod-milano-dining',
    sku: 'AT-DIN-003',
    name: 'Milano Sculpted Walnut Dining Table',
    slug: 'milano-walnut-dining-table-set',
    category: 'Dining',
    price: 162000,
    salePrice: 149000,
    stock: 5,
    materials: ['Walnut Wood', 'Brass Accents'],
    colours: ['Rich Walnut'],
    dimensions: '240 cm L × 110 cm W × 76 cm H',
    description:
      'Architectural dining table with a thick bevelled walnut-grain top, softly rounded corners, and twin sculpted curved pedestal columns. Engineered to seat six to eight guests comfortably.',
    images: [
      '/images/products/milano-walnut-dining-table-set.png'
    ],
    featured: true,
    isNew: false,
    bestseller: true,
    status: 'published',
    specs: {
      Top: 'Bevelled walnut finish with radiused corners',
      Base: 'Twin curved architectural pedestals',
      Seating: '6 to 8 guests',
      Finish: 'Low-sheen matte satin protective seal'
    }
  },
  {
    id: 'prod-brera-chair',
    sku: 'AT-CHR-004',
    name: 'Brera Sculpted Walnut Lounge Chair',
    slug: 'brera-sculpted-lounge-chair',
    category: 'Chairs',
    price: 68000,
    salePrice: null,
    stock: 11,
    materials: ['Sculpted Walnut Wood', 'Bouclé Fabric'],
    colours: ['Walnut & Ivory Cream'],
    dimensions: '84 cm W × 88 cm D × 82 cm H',
    description:
      'Reading armchair defined by continuous, fluidly carved walnut armrests that sweep into tapered legs, cradling thick cream bouclé seat and back cushions with a matching lumbar pillow.',
    images: [
      '/images/products/brera-sculpted-lounge-chair.png'
    ],
    featured: true,
    isNew: true,
    bestseller: true,
    status: 'published',
    specs: {
      Frame: 'Carved dark walnut open-loop armrests',
      Cushions: 'High-loft cream bouclé seat, back & lumbar',
      'Seat Height': '43 cm',
      Placement: 'Living room, reading nook, or study'
    }
  },
  {
    id: 'prod-como-coffee-table',
    sku: 'AT-TBL-005',
    name: 'Como Marble & Walnut Coffee Table',
    slug: 'como-marble-walnut-coffee-table',
    category: 'Tables',
    price: 89000,
    salePrice: 82000,
    stock: 4,
    materials: ['Veined Marble', 'Sculpted Walnut Wood'],
    colours: ['Cream Veined Marble & Walnut'],
    dimensions: '115 cm Diameter × 36 cm H',
    description:
      'Round centre coffee table pairing a polished cream-and-umber veined marble top with an interlocking ribbon-like sculpted walnut base that creates an airy open silhouette from every angle.',
    images: [
      '/images/products/como-marble-walnut-coffee-table.png',
      '/images/products/curva-boucle-sectional-sofa.png'
    ],
    featured: true,
    isNew: true,
    bestseller: false,
    status: 'published',
    specs: {
      Tabletop: 'Polished cream & warm-brown veined marble',
      Base: 'Interlocking curved walnut wood ribbons',
      Profile: 'Low 36 cm lounge height',
      Edge: 'Soft bullnose bevel'
    }
  },
  {
    id: 'prod-navigli-console',
    sku: 'AT-STR-006',
    name: 'Navigli Floating Walnut Media Console',
    slug: 'navigli-floating-media-console',
    category: 'Storage',
    price: 112000,
    salePrice: null,
    stock: 7,
    materials: ['Walnut Wood', 'Concealed LED Strip'],
    colours: ['Natural Walnut'],
    dimensions: '280 cm W × 45 cm D × 34 cm H',
    description:
      'Long wall-mounted floating media console with continuous horizontal walnut grain across four seamless handleless drawers and integrated warm underside accent lighting.',
    images: [
      '/images/products/navigli-floating-media-console.png'
    ],
    featured: false,
    isNew: true,
    bestseller: false,
    status: 'published',
    specs: {
      Mounting: 'Heavy-duty concealed wall bracket system',
      Fronts: '4 handleless push-to-open compartments',
      Lighting: 'Warm concealed lower perimeter LED',
      Grain: 'Book-matched horizontal walnut'
    }
  },
  {
    id: 'prod-torino-wardrobe',
    sku: 'AT-STR-007',
    name: 'Torino Glass & Walnut Wardrobe',
    slug: 'torino-glass-walnut-wardrobe',
    category: 'Storage',
    price: 265000,
    salePrice: 245000,
    stock: 3,
    materials: ['Walnut Wood', 'Tinted Glass', 'Brushed Brass'],
    colours: ['Walnut & Brushed Brass'],
    dimensions: '320 cm W × 62 cm D × 255 cm H',
    description:
      'Full-height architectural wardrobe combining four central walnut doors with tall brass vertical pulls and flanking brass-framed glass vitrines featuring integrated warm shelf lighting and lower drawers.',
    images: [
      '/images/products/torino-glass-walnut-wardrobe.png',
      '/images/manufacturing/wardrobe-assembly-workshop.png'
    ],
    featured: true,
    isNew: false,
    bestseller: false,
    status: 'published',
    specs: {
      Doors: 'Centre solid walnut + flanking glass vitrines',
      Hardware: 'Full-length brushed brass vertical handles',
      Interior: 'Hanging rails, illuminated shelves & lower drawers',
      Customisation: 'Made-to-measure width & height'
    }
  },
  {
    id: 'prod-palazzo-desk',
    sku: 'AT-OFC-008',
    name: 'Palazzo Walnut Executive Desk',
    slug: 'palazzo-walnut-executive-desk',
    category: 'Office',
    price: 158000,
    salePrice: null,
    stock: 3,
    materials: ['Walnut Wood', 'Matte Charcoal Inlay'],
    colours: ['Walnut & Espresso Matte'],
    dimensions: '220 cm W × 95 cm D × 76 cm H',
    description:
      'Commanding executive desk crafted with thick waterfall walnut side panels, a matte charcoal recessed front inlay, integrated side storage drawers, and a warm illuminated recessed plinth.',
    images: [
      '/images/products/palazzo-walnut-executive-desk.png',
      '/images/manufacturing/walnut-desk-finishing.png'
    ],
    featured: false,
    isNew: true,
    bestseller: true,
    status: 'published',
    specs: {
      Structure: 'Thick waterfall walnut slab sides & top',
      Front: 'Matte dark charcoal recessed panel + fluted detail',
      Plinth: 'Recessed base with warm accent lighting',
      Storage: 'Integrated side drawer bank'
    }
  },
  {
    id: 'prod-lombardia-bookshelf',
    sku: 'AT-STR-009',
    name: 'Lombardia Illuminated Library Wall',
    slug: 'lombardia-illuminated-library-wall',
    category: 'Storage',
    price: 235000,
    salePrice: null,
    stock: 2,
    materials: ['Walnut Wood', 'Integrated Warm LED'],
    colours: ['Warm Walnut'],
    dimensions: '300 cm W × 42 cm D × 245 cm H',
    description:
      'Asymmetric floor-to-ceiling walnut shelving wall with staggered open display bays, concealed warm LED shelf strips, fluted vertical side panelling, and seamless push-latch lower cabinets.',
    images: [
      '/images/products/lombardia-illuminated-library-wall.png',
      '/images/manufacturing/custom-bookshelf-workshop.png'
    ],
    featured: false,
    isNew: false,
    bestseller: false,
    status: 'published',
    specs: {
      Layout: 'Asymmetric staggered open display compartments',
      LowerBase: '5 handleless walnut storage doors',
      Lighting: 'Concealed warm-tone shelf strips',
      SideDetail: 'Vertical slatted walnut trim'
    }
  },
  {
    id: 'prod-sorrento-outdoor',
    sku: 'AT-OUT-010',
    name: 'Sorrento Outdoor Lounge Set',
    slug: 'sorrento-outdoor-teak-lounge-set',
    category: 'Outdoor',
    price: 215000,
    salePrice: 195000,
    stock: 4,
    materials: ['Solid Wood Frame', 'Woven Cord', 'Outdoor Cushions'],
    colours: ['Natural Honey Wood & Oatmeal'],
    dimensions: 'Sofa 220 cm + 2 Armchairs + Table 130 cm',
    description:
      'Four-piece terrace lounge suite in warm honey-toned solid wood featuring vertical woven cord side and back detailing, deep oatmeal-cream cushions, and a slatted rectangular low coffee table.',
    images: [
      '/images/products/sorrento-outdoor-teak-lounge-set.png',
      '/images/manufacturing/teak-sofa-joinery.png'
    ],
    featured: true,
    isNew: true,
    bestseller: true,
    status: 'published',
    specs: {
      Includes: '3-seater sofa, 2 armchairs, slatted coffee table',
      Detail: 'Vertical woven cord back & arm panels',
      Cushions: 'Removable oatmeal-toned outdoor fabric covers',
      Care: 'Suitable for covered patios and terraces'
    }
  }
];

export const INITIAL_COUPONS = [
  {
    id: 'cpn-atelier10',
    code: 'ATELIER10',
    type: 'percent',
    value: 10,
    minOrder: 50000,
    expiry: '2027-12-31',
    active: true
  },
  {
    id: 'cpn-welcome5k',
    code: 'WELCOME5000',
    type: 'flat',
    value: 5000,
    minOrder: 60000,
    expiry: '2027-12-31',
    active: true
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-DEMO-1041',
    isDemo: true,
    createdAt: '2026-11-18T10:30:00.000Z',
    customerName: 'Demo Customer — Aarav Mehta',
    customerEmail: 'demo.aarav@example.com',
    customerPhone: '+91 90000 11111',
    address: '14 Residency Road, Demo Quarter',
    city: 'Bengaluru',
    pincode: '560025',
    deliveryMethod: 'White-Glove Installation',
    paymentMethod: 'UPI (Demo)',
    status: 'In Production',
    items: [
      {
        productId: 'prod-curva-sofa',
        name: 'Curva Bouclé Sectional Sofa',
        sku: 'AT-SOF-001',
        price: 179000,
        qty: 1,
        variant: 'Ivory Cream / Textured Bouclé Fabric',
        image: '/images/products/curva-boucle-sectional-sofa.png'
      }
    ],
    subtotal: 179000,
    discount: 17900,
    couponCode: 'ATELIER10',
    shipping: 0,
    tax: 28998,
    total: 190098
  },
  {
    id: 'ORD-DEMO-1042',
    isDemo: true,
    createdAt: '2026-12-01T14:15:00.000Z',
    customerName: 'Demo Customer — Meera Kapoor',
    customerEmail: 'demo.meera@example.com',
    customerPhone: '+91 90000 22222',
    address: '82 Pali Hill, Demo Avenue',
    city: 'Mumbai',
    pincode: '400050',
    deliveryMethod: 'White-Glove Installation',
    paymentMethod: 'Card (Demo)',
    status: 'Delivered',
    items: [
      {
        productId: 'prod-brera-chair',
        name: 'Brera Sculpted Walnut Lounge Chair',
        sku: 'AT-CHR-004',
        price: 68000,
        qty: 2,
        variant: 'Walnut & Ivory Cream',
        image: '/images/products/brera-sculpted-lounge-chair.png'
      }
    ],
    subtotal: 136000,
    discount: 0,
    couponCode: '',
    shipping: 0,
    tax: 24480,
    total: 160480
  },
  {
    id: 'ORD-DEMO-1043',
    isDemo: true,
    createdAt: '2026-12-09T09:05:00.000Z',
    customerName: 'Demo Customer — Rohan Nair',
    customerEmail: 'demo.rohan@example.com',
    customerPhone: '+91 90000 33333',
    address: '7 Jubilee Hills, Demo Lane',
    city: 'Hyderabad',
    pincode: '500033',
    deliveryMethod: 'Standard Scheduled Freight',
    paymentMethod: 'COD (Demo)',
    status: 'Confirmed',
    items: [
      {
        productId: 'prod-como-coffee-table',
        name: 'Como Marble & Walnut Coffee Table',
        sku: 'AT-TBL-005',
        price: 82000,
        qty: 1,
        variant: 'Cream Veined Marble & Walnut',
        image: '/images/products/como-marble-walnut-coffee-table.png'
      }
    ],
    subtotal: 82000,
    discount: 5000,
    couponCode: 'WELCOME5000',
    shipping: 0,
    tax: 13860,
    total: 90860
  }
];

export const INITIAL_CUSTOMERS = [
  {
    id: 'CUST-DEMO-01',
    name: 'Demo Customer — Aarav Mehta',
    email: 'demo.aarav@example.com',
    phone: '+91 90000 11111',
    city: 'Bengaluru',
    joinedAt: '2026-11-18T10:30:00.000Z'
  },
  {
    id: 'CUST-DEMO-02',
    name: 'Demo Customer — Meera Kapoor',
    email: 'demo.meera@example.com',
    phone: '+91 90000 22222',
    city: 'Mumbai',
    joinedAt: '2026-12-01T14:15:00.000Z'
  },
  {
    id: 'CUST-DEMO-03',
    name: 'Demo Customer — Rohan Nair',
    email: 'demo.rohan@example.com',
    phone: '+91 90000 33333',
    city: 'Hyderabad',
    joinedAt: '2026-12-09T09:05:00.000Z'
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    productId: 'prod-curva-sofa',
    author: 'Demo Reviewer — Priya S.',
    rating: 5,
    comment: 'Generous proportions and a calm, sculptural presence in our living room.',
    createdAt: '2026-11-22T12:00:00.000Z',
    status: 'approved'
  },
  {
    id: 'rev-2',
    productId: 'prod-brera-chair',
    author: 'Demo Reviewer — Vikram D.',
    rating: 5,
    comment: 'The sculpted walnut arms feel smooth to the touch and the cushions hold their shape well.',
    createdAt: '2026-12-04T15:30:00.000Z',
    status: 'approved'
  },
  {
    id: 'rev-3',
    productId: 'prod-como-coffee-table',
    author: 'Demo Reviewer — Elena M.',
    rating: 4,
    comment: 'Lovely contrast between the veined marble slab and curved timber base.',
    createdAt: '2026-12-06T11:20:00.000Z',
    status: 'pending'
  }
];

export const INITIAL_ENQUIRIES = [
  {
    id: 'ENQ-DEMO-01',
    type: 'Custom Quote',
    name: 'Demo Enquiry — Studio Arch',
    email: 'demo.studio@example.com',
    phone: '+91 90000 44444',
    furnitureType: 'Wardrobe',
    dimensions: '360 cm W × 260 cm H',
    material: 'Walnut Wood & Tinted Glass',
    budget: '2,50,000 – 3,50,000',
    message: 'Looking for a custom-width dressing room wardrobe with warm integrated shelf lighting.',
    referenceImage: '',
    status: 'New',
    notes: '',
    createdAt: '2026-12-08T16:10:00.000Z'
  },
  {
    id: 'ENQ-DEMO-02',
    type: 'Contact',
    name: 'Demo Enquiry — Kabir V.',
    email: 'demo.kabir@example.com',
    phone: '+91 90000 55555',
    message: 'Requesting wood finish swatches and showroom appointment details.',
    status: 'Contacted',
    notes: 'Shared digital finish guide.',
    createdAt: '2026-12-05T11:40:00.000Z'
  }
];

export const INITIAL_SUBSCRIBERS = [
  { id: 'sub-1', email: 'demo.reader@example.com', subscribedAt: '2026-11-28T09:00:00.000Z' }
];

export const INITIAL_STOCK_LOG = [
  {
    id: 'LOG-1',
    productId: 'prod-curva-sofa',
    productName: 'Curva Bouclé Sectional Sofa',
    delta: 6,
    newStock: 6,
    reason: 'Initial showroom & workshop allocation (Demo)',
    createdAt: '2026-11-15T10:00:00.000Z'
  },
  {
    id: 'LOG-2',
    productId: 'prod-torino-wardrobe',
    productName: 'Torino Glass & Walnut Wardrobe',
    delta: 3,
    newStock: 3,
    reason: 'Initial atelier allocation (Demo)',
    createdAt: '2026-11-15T10:00:00.000Z'
  }
];

export const INITIAL_SETTINGS = {
  brandName: 'Your Brand Name',
  tagline: 'Architectural Timber & Tailored Upholstery',
  logoUrl: '',
  phone: '+91 00000 00000',
  whatsapp: '910000000000',
  email: 'concierge@yourbrand.com',
  address: 'Showroom Street, Design District, Your City',
  hours: 'Monday – Saturday, 10:00 AM – 7:30 PM',
  instagram: 'https://instagram.com',
  pinterest: 'https://pinterest.com',
  currency: 'INR',
  gstPercent: 18,
  freeShippingThreshold: 75000,
  shippingFee: 2500,
  lowStockThreshold: 4,
  seoTitle: 'Your Brand Name — Italian Atelier Furniture',
  seoDescription: 'Architectural walnut cabinetry, sculpted seating, veined stone tables, and outdoor suites crafted to order.',
  announcementBar: 'Complimentary white-glove delivery on orders above ₹75,000 · Use code ATELIER10 (Demo)',
  hero: {
    eyebrow: 'Milanese Editorial Collection',
    headlineLine1: 'Quiet Luxury,',
    headlineLine2: 'Architectural',
    headlineItalic: 'Form.',
    subtext:
      'Sculpted walnut, tactile bouclé upholstery, and veined stone silhouettes made to order for calm, enduring interiors.',
    ctaText: 'Explore Collection',
    ctaLink: '/shop',
    image: '/images/products/curva-boucle-sectional-sofa.png'
  },
  stats: [
    { id: 'stat-1', label: 'Signature Silhouettes', value: 10 },
    { id: 'stat-2', label: 'Workshop Craft Stages', value: 4 },
    { id: 'stat-3', label: 'Room Collections', value: 8 }
  ],
  testimonials: [
    {
      id: 'test-1',
      quote:
        'Demo Testimonial — Every proportion feels deliberate. The walnut grain and bouclé texture transformed our living room without overwhelming it.',
      author: 'Sample Client — Living Room Project',
      location: 'Demo Residence'
    },
    {
      id: 'test-2',
      quote:
        'Demo Testimonial — From custom wardrobe sizing to quiet brass hardware, the finish and installation team were attentive throughout.',
      author: 'Sample Client — Bedroom Suite',
      location: 'Demo Residence'
    },
    {
      id: 'test-3',
      quote:
        'Demo Testimonial — The sculpted dining table and lounge chairs arrived neatly crated and ready for immediate placement.',
      author: 'Sample Client — Dining & Study',
      location: 'Demo Residence'
    }
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Are pieces kept in stock or made to order?',
      answer:
        'Selected signature silhouettes are held in limited studio quantities, while bespoke dimensions and tailored upholstery options are crafted to order in our workshop.'
    },
    {
      id: 'faq-2',
      question: 'Can I request custom dimensions for wardrobes, desks, or library walls?',
      answer:
        'Yes. Visit our Custom Quote page to specify your room dimensions, preferred timber or upholstery finish, and upload reference sketches for an estimate.'
    },
    {
      id: 'faq-3',
      question: 'How does delivery and placement work?',
      answer:
        'Orders ship via scheduled freight or white-glove installation, where our team uncrates, positions, and levels each piece inside your room.'
    },
    {
      id: 'faq-4',
      question: 'How do I care for walnut finishes, bouclé fabric, and veined marble?',
      answer:
        'Dust timber gently with a dry microfibre cloth, blot upholstery spills promptly without harsh solvents, and use coasters on natural marble surfaces.'
    }
  ]
};
