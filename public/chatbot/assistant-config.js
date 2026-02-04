/**
 * KBB - Assistant Configuration
 * Konfigurasi chatbot untuk industri konstruksi
 */
window.ASSISTANT_CONFIG = {
    // A. Contact Information - WhatsApp redirect
    whatsappNumber: '6285219762885',

    // Crawler Configuration
    autoCrawl: true,
    crawlMaxDepth: 2,
    crawlMaxPages: 50,

    // B. Sales Triggers (Industri Konstruksi)
    salesTriggers: {
        'beli': ['order', 'pesan', 'mau', 'booking', 'butuh', 'perlu', 'cari'],
        'harga': ['biaya', 'price', 'budget', 'tarif', 'estimasi', 'rab', 'anggaran', 'berapa'],
        'promo': ['diskon', 'hemat', 'potongan', 'murah', 'special']
    },

    // C. Comparison Features
    comparisonTriggers: [
        // Indonesian
        'bandingkan', 'banding', 'perbandingan', 'beda', 'perbedaan', 'lebih bagus',
        'mana yang', 'pilih mana', 'vs', 'versus', 'mending', 'bagusan',
        // Recommendation
        'rekomendasi', 'saran', 'paling', 'terbaik', 'top', 'rekomended', 'recommended',
        // English
        'compare', 'comparison', 'difference', 'best', 'better'
    ],
    comparisonLabels: {
        title: 'Layanan',
        price: 'Harga Mulai',
        recommendation: '🏆 Rekomendasi',
        bestChoice: 'Pilihan Terbaik',
        reasons: 'Kenapa pilih ini?',
        noProducts: 'Maaf, tidak ada layanan yang cocok untuk dibandingkan.',
    },

    // D. NLP & Correction (Industri Konstruksi)
    phoneticMap: {
        "renovasi": ["renov", "renovassi", "renovas"],
        "konstruksi": ["kontruksi", "konstraksi", "konstruks"],
        "keramik": ["kramik", "kramic", "keramk"],
        "bangunan": ["bangunn", "bangnan", "bangunann"],
        "lantai": ["lante", "lantay", "lanti"],
        "pagar": ["pagr", "pager"],
        "kanopi": ["canopy", "kanopy", "canopi"],
        "interior": ["interir", "interiur", "intrior"],
        "taman": ["tamn", "gardenn"],
        "listrik": ["lstrik", "listirk", "listirk"],
        "konsultasi": ["konsul", "konsltasi", "konsul"],
        "garansi": ["garans", "waranty", "garanti"],
        "bandung": ["bandng", "bdg", "bdung"]
    },
    semanticMap: {
        "murah": ["hemat", "terjangkau", "ekonomis", "budget", "affordable"],
        "bagus": ["terbaik", "keren", "mantap", "recommended", "berkualitas"],
        "rumah": ["hunian", "tempat tinggal", "residence", "home"],
        "gedung": ["building", "bangunan", "kantor", "office"],
        "cepat": ["kilat", "express", "segera", "urgent"]
    },

    // E. Advanced Business Logic
    entityDefinitions: {
        "isPremium": ["premium", "luxury", "mewah", "exclusive", "vip"],
        "isDiscount": ["promo", "diskon", "hemat", "sale", "potongan"],
        "isUrgent": ["cepat", "segera", "urgent", "darurat", "bocor"],
        "isResidential": ["rumah", "hunian", "apartemen", "residence"],
        "isCommercial": ["gedung", "kantor", "toko", "ruko", "cafe", "kafe"]
    },
    intentRules: [
        {
            intent: "layanan_premium",
            conditions: {
                entities: ["isPremium"],
                tokens: ["exclusive", "mewah", "high-end"]
            }
        },
        {
            intent: "mencari_promo",
            conditions: {
                entities: ["isDiscount"],
                tokens: ["murah", "potongan", "hemat"]
            }
        },
        {
            intent: "darurat",
            conditions: {
                entities: ["isUrgent"],
                tokens: ["bocor", "rusak", "darurat"]
            }
        }
    ],

    // F. Conjunctions for compound queries
    conjunctions: ['trus', 'dan', 'lalu', 'plus', 'sama', 'terus', 'kemudian'],

    // G. Internal Schema & Extraction
    schema: {
        PRICE: 'harga',
        PRICE_PROMO: 'harga_promo',
        BADGE: 'badge',
        RECOMMENDED: 'direkomendasikan',
        FEATURES: 'fitur'
    },
    featurePatterns: [
        /(?:fitur|feature|keunggulan|detail|termasuk|meliputi)[:\s]*([^.]+)/gi,
        /(?:•|✓|★|-)([^•✓★\-\n]+)/g
    ],

    // H. Attribute Labels
    attributeLabels: {
        'harga': 'Estimasi Biaya',
        'garansi': 'Garansi',
        'durasi': 'Waktu Pengerjaan'
    }
};
