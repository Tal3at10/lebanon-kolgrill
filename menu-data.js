// Auto-generated restaurant configuration & menu catalog
window.SITE_CONFIG = {
  "slug": "lebanon-kolgrill",
  "brandName": "Lebanon Kolgrill & Pizza",
  "brandShort": "Lebanon Kolgrill",
  "city": "Märsta",
  "address": "Nymärstagatan 2",
  "zipCity": "195 30 Märsta",
  "phone": "08-591 403 25",
  "swish": "123 456 78 90",
  "instagram": "",
  "defaultImg": "../assets/images/hero.jpg",
  "cookingVerb": "På kolgrillen",
  "weekData": [
    {
      "day": "Mån",
      "rev": 10400,
      "ord": 38
    },
    {
      "day": "Tis",
      "rev": 11900,
      "ord": 44
    },
    {
      "day": "Ons",
      "rev": 12800,
      "ord": 48
    },
    {
      "day": "Tor",
      "rev": 14500,
      "ord": 53
    },
    {
      "day": "Fre",
      "rev": 21600,
      "ord": 76
    },
    {
      "day": "Lör",
      "rev": 24900,
      "ord": 86
    },
    {
      "day": "Sön",
      "rev": 16800,
      "ord": 61
    }
  ],
  "baseBestSellers": [
    {
      "name": "Mixspett 1",
      "cat": "Kolgrill & Mixspett",
      "img": "assets/images/mardin-hero.jpg",
      "sold": 118,
      "rev": 25842
    },
    {
      "name": "Libanesisk Mixtallrik",
      "cat": "Kolgrill & Mixspett",
      "img": "assets/images/mardin-adana.jpg",
      "sold": 84,
      "rev": 23436
    },
    {
      "name": "Shish Taouk",
      "cat": "Kolgrill & Mixspett",
      "img": "assets/images/dish-meze.jpg",
      "sold": 95,
      "rev": 16625
    },
    {
      "name": "Hummus & Meze",
      "cat": "Kalla & Varma Meze",
      "img": "assets/images/hummus-plate.jpg",
      "sold": 108,
      "rev": 7452
    },
    {
      "name": "Kebabpizza",
      "cat": "Pizzor",
      "img": "assets/images/pizza-kebab.jpg",
      "sold": 77,
      "rev": 11473
    }
  ],
  "heatmap": [
    {
      "hour": "11:00–13:30",
      "label": "Lunch",
      "orders": 31,
      "pct": 53
    },
    {
      "hour": "16:30–18:00",
      "label": "Tidig middag",
      "orders": 39,
      "pct": 67
    },
    {
      "hour": "18:00–20:30",
      "label": "Kolgrillrush",
      "orders": 58,
      "pct": 100
    },
    {
      "hour": "20:30–22:00",
      "label": "Sen kväll",
      "orders": 24,
      "pct": 41
    }
  ],
  "defaultSettings": {
    "name": "Lebanon Kolgrill & Pizza",
    "address": "Nymärstagatan 2",
    "zipCity": "195 30 Märsta",
    "phone": "08-591 403 25",
    "swish": "123 456 78 90",
    "instagram": "",
    "waitTime": "15–20 min",
    "orderType": "Avhämtning · Nymärstagatan 2",
    "acceptOrders": true,
    "staffPin": "1234",
    "introMsg": "Tack för din beställning hos Lebanon Kolgrill & Pizza! Vi bekräftar din beställning inom kort.",
    "outroMsg": "Välkommen till Nymärstagatan 2, Märsta. Swish: 123 456 78 90"
  },
  "defaultOrders": [
    {
      "id": "#1024",
      "customer": "Jonas Dahl",
      "phone": "070-712 34 80",
      "tid": "18:05",
      "pickupTime": "18:25",
      "kanal": "Swish",
      "paymentStatus": "verified",
      "total": 288,
      "status": "cooking",
      "elapsedSec": 260,
      "note": "Bara sallad, skippa pommes",
      "items": [
        {
          "qty": 1,
          "name": "Mixspett 1",
          "price": 219,
          "mods": [
            "Extra sallad (skippa kolhydrat)"
          ]
        },
        {
          "qty": 1,
          "name": "Hummus",
          "price": 69,
          "mods": []
        }
      ]
    },
    {
      "id": "#1023",
      "customer": "Sara Al-Mansoor",
      "phone": "073-490 88 12",
      "tid": "18:11",
      "pickupTime": "Snarast",
      "kanal": "Swish",
      "paymentStatus": "unverified",
      "total": 350,
      "status": "new",
      "elapsedSec": 70,
      "note": "",
      "items": [
        {
          "qty": 2,
          "name": "Shish Kafta",
          "price": 175,
          "mods": [
            "Bulgur"
          ]
        }
      ]
    }
  ],
  "defaultHours": [
    {
      "day": "Måndag–Torsdag",
      "time": "10:00–22:00",
      "note": ""
    },
    {
      "day": "Fredag",
      "time": "10:00–23:00",
      "note": ""
    },
    {
      "day": "Lördag",
      "time": "12:00–23:00",
      "note": ""
    },
    {
      "day": "Söndag",
      "time": "12:00–22:00",
      "note": ""
    }
  ],
  "defaultCatering": [
    {
      "title": "Arlanda Kontorspark — Libanesisk Buffé",
      "meta": "20 dec · 45 personer · Arlandastad",
      "phone": "070-899 12 40",
      "status": "new"
    }
  ]
};

const MENU = [
  {
    "id": "kolgrill",
    "label": "Kolgrill & Mixspett",
    "desc": "Libanesiska spett grillade över äkta träkol – serveras med valfritt tillbehör.",
    "optGroup": "kolgrill",
    "items": [
      {
        "id": "mixspett-1",
        "name": "Mixspett 1",
        "price": 219,
        "desc": "Serveras med tillbehör",
        "img": "assets/images/mardin-hero.jpg"
      },
      {
        "id": "shish-kafta",
        "name": "Shish Kafta",
        "price": 175,
        "desc": "Nötfärsspett. Välj tillbehör i nästa steg.",
        "img": "assets/images/dish-shish.jpg"
      },
      {
        "id": "lamm-kafta",
        "name": "Lamm Kafta",
        "price": 175,
        "desc": "Lammfärsspett. Välj tillbehör i nästa steg.",
        "img": "assets/images/mardin-adana.jpg"
      },
      {
        "id": "shish-taouk",
        "name": "Shish Taouk",
        "price": 175,
        "desc": "Kycklingspett. Välj tillbehör i nästa steg.",
        "img": "assets/images/dish-meze.jpg"
      },
      {
        "id": "flaskfilespett",
        "name": "Fläskfiléspett",
        "price": 179,
        "desc": "Välj tillbehör i nästa steg.",
        "img": "assets/images/dish-meze.jpg"
      },
      {
        "id": "oxfilespett",
        "name": "Oxfiléspett",
        "price": 239,
        "desc": "Välj tillbehör i nästa steg.",
        "img": "assets/images/mardin-adana.jpg"
      },
      {
        "id": "kastaletta-ghanam",
        "name": "Kastaletta Ghanam",
        "price": 249,
        "desc": "Marinerade lammracks. Välj tillbehör i nästa steg.",
        "img": "assets/images/mardin-adana.jpg"
      },
      {
        "id": "scampispett",
        "name": "Scampispett",
        "price": 199,
        "desc": "Välj tillbehör i nästa steg.",
        "img": "assets/images/dish-shish.jpg"
      },
      {
        "id": "vegetarisk-halloumispett",
        "name": "Vegetarisk Halloumispett",
        "price": 179,
        "desc": "Halloumi, champinjon, paprika, zucchini och aubergine på spett. Välj tillbehör i nästa steg.",
        "img": "assets/images/dish-halloumi.jpg"
      },
      {
        "id": "laxfilespett",
        "name": "Laxfiléspett",
        "price": 199,
        "desc": "Serveras med tillbehör",
        "img": "assets/images/dish-shish.jpg"
      },
      {
        "id": "libanesisk-avsmakningsmeny",
        "name": "Libanesisk Avsmakningsmeny",
        "price": 395,
        "desc": "Välj 6 meze i nästa steg.",
        "img": "assets/images/mardin-hero.jpg"
      },
      {
        "id": "mixspett-2",
        "name": "Mixspett 2",
        "price": 229,
        "desc": "Kycklingspett och lammracks. Välj tillbehör i nästa steg.",
        "img": "assets/images/mardin-hero.jpg"
      },
      {
        "id": "mixspett-3",
        "name": "Mixspett 3",
        "price": 299,
        "desc": "Kycklingspett, Oxfilé, Lammracks",
        "img": "assets/images/mardin-hero.jpg"
      },
      {
        "id": "libanesisk-mixtallrik",
        "name": "Libanesisk Mixtallrik",
        "price": 279,
        "desc": "Kycklingspett, oxfiléspett och lammkafta. Välj tillbehör i nästa steg.",
        "img": "assets/images/mardin-hero.jpg"
      }
    ]
  },
  {
    "id": "meze",
    "label": "Kalla & Varma Meze",
    "desc": "Färska röror, frasiga piroger och hemlagad falafel.",
    "optGroup": "meze",
    "items": [
      {
        "id": "sambousak-bellahme",
        "name": "Sambousak Bellahme",
        "price": 69,
        "desc": "3 stycken friterade köttpiroger.",
        "img": "assets/images/dish-sambousak.jpg"
      },
      {
        "id": "fatayer",
        "name": "Fatayer",
        "price": 69,
        "desc": "3 stycken friterade spenatpiroger.",
        "img": "assets/images/dish-fatayer.jpg"
      },
      {
        "id": "rakakat-jabne",
        "name": "Rakakat Jabne",
        "price": 69,
        "desc": "3 stycken friterade ostfyllda filodegsrullar.",
        "img": "assets/images/dish-fatayer.jpg"
      },
      {
        "id": "kebbeh-trabolsieh",
        "name": "Kebbeh Trabolsieh",
        "price": 69,
        "desc": "3 stycken friterade nötfärsfyllda borgholvetebollar.",
        "img": "assets/images/dish-kebbeh.jpg"
      },
      {
        "id": "hummus",
        "name": "Hummus",
        "price": 69,
        "desc": "Kikärtsröra",
        "img": "assets/images/hummus-plate.jpg"
      },
      {
        "id": "baba-ganoush",
        "name": "Baba Ganoush",
        "price": 69,
        "desc": "Aubergineröra",
        "img": "assets/images/dish-baba.jpg"
      },
      {
        "id": "muhammara",
        "name": "Muhammara",
        "price": 69,
        "desc": "Chiliröra garnerad",
        "img": "assets/images/dish-muhammara.jpg"
      },
      {
        "id": "labneh",
        "name": "Labneh",
        "price": 69,
        "desc": "Yoghurtdipp med mynta och vitlök.",
        "img": "assets/images/hummus-plate.jpg"
      },
      {
        "id": "cr-me-toum",
        "name": "Crème Toum",
        "price": 69,
        "desc": "Vitlökskräm",
        "img": "assets/images/hummus-plate.jpg"
      },
      {
        "id": "tabbouleh",
        "name": "Tabbouleh",
        "price": 69,
        "desc": "Persiljasallad med citron, tomat, lök och olivolja.",
        "img": "assets/images/dish-tabbouleh.jpg"
      },
      {
        "id": "vitloksbrod",
        "name": "Vitlöksbröd",
        "price": 65,
        "desc": "Bröd med vitlök.",
        "img": "assets/images/garlicbread.jpg"
      },
      {
        "id": "falafelrulle",
        "name": "Falafelrulle",
        "price": 129,
        "desc": "Falafel, vitlökssås, lök, feferoni, tomater och isbergssallad.",
        "img": "assets/images/dish-falafel.jpg"
      },
      {
        "id": "cr-me-toum",
        "name": "Crème toum",
        "price": 20,
        "desc": "",
        "img": "assets/images/hummus-plate.jpg"
      }
    ]
  },
  {
    "id": "pizzor",
    "label": "Pizzor & Menyer",
    "desc": "Klassiska och specialpizzor direkt ur stenugnen.",
    "optGroup": "pizza",
    "items": [
      {
        "id": "vesuvio-dryck",
        "name": "Vesuvio + Dryck",
        "price": 165,
        "desc": "Tomatsås, ost och skinka + dryck.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "kebabpizza-dryck",
        "name": "Kebabpizza + Dryck",
        "price": 179,
        "desc": "Tomatsås, ost, kebabkött, lök, feferoni och kebabsås + dryck.",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "margherita-dryck",
        "name": "Margherita + Dryck",
        "price": 160,
        "desc": "Tomatsås och ost + dryck.",
        "img": "assets/images/pizza-margherita.jpg"
      },
      {
        "id": "calzone",
        "name": "Calzone",
        "price": 140,
        "desc": "Inbakad. Tomatsås, ost och skinka.",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "opera",
        "name": "Opera",
        "price": 140,
        "desc": "Tomatsås, ost, skinka och tonfisk.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "bananpizza",
        "name": "Bananpizza",
        "price": 140,
        "desc": "Tomatsås, ost, skinka, banan och curry.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "romana",
        "name": "Romana",
        "price": 140,
        "desc": "Tomatsås, ost, salami, paprika och lök.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "bussola",
        "name": "Bussola",
        "price": 140,
        "desc": "Tomatsås, ost, skinka och räkor.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "apollo",
        "name": "Apollo",
        "price": 140,
        "desc": "Tomatsås, ost, ananas, skinka och räkor.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "adriana",
        "name": "Adriana",
        "price": 149,
        "desc": "Tomatsås, ost, champinjoner, skinka och räkor.",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "gorgozola",
        "name": "Gorgozola",
        "price": 140,
        "desc": "Tomatsås, ost, skinka och gorgonzolaost.",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "maestro",
        "name": "Maestro",
        "price": 145,
        "desc": "Tomatsås, ost, bacon, paprika, salami och champinjoner.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "quattro-stagioni",
        "name": "Quattro Stagioni",
        "price": 145,
        "desc": "Tomatsås, ost, räkor, skinka, musslor, oliver, kronärtskocka och champinjoner.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vegetariana",
        "name": "Vegetariana",
        "price": 145,
        "desc": "Tomatsås, ost, paprika, ananas, oliver, lök, kronärtskocka och champinjoner.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "husets-pizza",
        "name": "Husets Pizza",
        "price": 145,
        "desc": "Tomatsås, ost, bacon, salami, ägg och lök.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "calzone-special",
        "name": "Calzone Special",
        "price": 145,
        "desc": "Inbakad. Tomatsås, ost, räkor, champinjoner och skinka.",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "margherita",
        "name": "Margherita",
        "price": 130,
        "desc": "Tomatsås och ost.",
        "img": "assets/images/pizza-margherita.jpg"
      },
      {
        "id": "hawaii",
        "name": "Hawaii",
        "price": 140,
        "desc": "Tomatsås, ost, skinka och ananas.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "campagnola",
        "name": "Campagnola",
        "price": 140,
        "desc": "Tomatsås, ost, salami och lök.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "orientalet",
        "name": "Orientalet",
        "price": 149,
        "desc": "Tomatsås, ost, köttfärssås och lök.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "pompeii",
        "name": "Pompeii",
        "price": 149,
        "desc": "Tomatsås, ost, bacon, champinjoner och lök.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "al-tonno",
        "name": "Al Tonno",
        "price": 140,
        "desc": "Tomatsås, ost, tonfisk och lök.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "capricciosa",
        "name": "Capricciosa",
        "price": 109,
        "desc": "Tomatsås, ost, champinjoner och skinka.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "vesuvio",
        "name": "Vesuvio",
        "price": 135,
        "desc": "Tomatsås, ost och skinka.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "flygande-tefat",
        "name": "Flygande Tefat",
        "price": 145,
        "desc": "Dubbelinbakad. Tomatsås, ost, räkor och skinka.",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "karlek",
        "name": "Kärlek",
        "price": 149,
        "desc": "Tomatsås, ost, fläskfilé, skinka, champinjoner och vitlök.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "ciao-ciao",
        "name": "Ciao Ciao",
        "price": 145,
        "desc": "Tomatsås, ost, fläskfilé, lök, champinjoner och vitlök.",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "favorit",
        "name": "Favorit",
        "price": 145,
        "desc": "Tomatsås, ost, kyckling, paprika, lök och curry.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "sigtuna-special",
        "name": "Sigtuna Special",
        "price": 149,
        "desc": "Tomatsås, ost, oxfilé, champinjoner och bearnaisesås.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "marsta-special",
        "name": "Märsta Special",
        "price": 149,
        "desc": "Halvinbakad. Tomatsås, ost, oxfilé, paprika, lök och bearnaisesås.",
        "img": "assets/images/calzone.jpg"
      }
    ]
  },
  {
    "id": "kebab",
    "label": "Kebab, Rullar & Sidor",
    "desc": "Rullar, tallrikar och nyfriterade pommes.",
    "optGroup": "kebab",
    "items": [
      {
        "id": "pommes-frites",
        "name": "Pommes Frites",
        "price": 49,
        "desc": "Pommes frites.",
        "img": "assets/images/pommes.jpg"
      },
      {
        "id": "klyftpotatis",
        "name": "Klyftpotatis",
        "price": 49,
        "desc": "",
        "img": "assets/images/pommes.jpg"
      },
      {
        "id": "kebabbat",
        "name": "Kebabbåt",
        "price": 149,
        "desc": "Tomatsås, ost, kebabkött, lök, tomat och kebabsås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "kebab-med-brod",
        "name": "Kebab Med Bröd",
        "price": 110,
        "desc": "Kebabkött, isbergssallad, tomat, lök, tomat, feferoni och kebabsås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "kebabrulle",
        "name": "Kebabrulle",
        "price": 129,
        "desc": "Kebabkött, isbergssallad, tomat, lök, tomat, feferoni och kebabsås.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "kebabtallrik",
        "name": "Kebabtallrik",
        "price": 139,
        "desc": "Kebabkött, isbergssallad, tomat, lök, tomat, feferoni och kebabsås. Välj tillbehör i nästa steg.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "shawarma-med-brod",
        "name": "Shawarma Med Bröd",
        "price": 110,
        "desc": "Kycklingkebab, isbergssallad, tomat, lök, tomat, feferoni och kebabsås.",
        "img": "assets/images/shawarma.jpg"
      },
      {
        "id": "shawarmarulle",
        "name": "Shawarmarulle",
        "price": 129,
        "desc": "Kycklingkebab, isbergssallad, tomat, lök, tomat, feferoni och kebabsås.",
        "img": "assets/images/shawarma.jpg"
      },
      {
        "id": "shawrmatallrik",
        "name": "Shawrmatallrik",
        "price": 139,
        "desc": "Kycklingkebab, isbergssallad, tomat, lök, tomat, feferoni och kebabsås. Välj tillbehör i nästa steg.",
        "img": "assets/images/dish-meze.jpg"
      },
      {
        "id": "chicken-bits",
        "name": "Chicken Bits",
        "price": 120,
        "desc": "7 stycken kyckling nuggets. Serveras med pommes frites.",
        "img": "assets/images/chicken.jpg"
      },
      {
        "id": "hamburgertallrik-150-gr",
        "name": "Hamburgertallrik 150 gr",
        "price": 165,
        "desc": "Serveras med pommes frites.",
        "img": "assets/images/burger.jpg"
      },
      {
        "id": "kycklingsallad",
        "name": "Kycklingsallad",
        "price": 160,
        "desc": "Kyckling, majs och ägg.",
        "img": "assets/images/dish-meze.jpg"
      },
      {
        "id": "grekisk-sallad",
        "name": "Grekisk Sallad",
        "price": 160,
        "desc": "Fetaost, lök och oliver.",
        "img": "assets/images/dish-meze.jpg"
      },
      {
        "id": "kebabsallad",
        "name": "Kebabsallad",
        "price": 160,
        "desc": "Kebabkött, lök, majs och feferoni.",
        "img": "assets/images/kebabtallrik.jpg"
      }
    ]
  },
  {
    "id": "dryck",
    "label": "Dryck",
    "desc": "Kall läsk, Ayran och mineralvatten.",
    "optGroup": "drink",
    "items": [
      {
        "id": "coca-cola-original-taste-33-cl",
        "name": "Coca-Cola Original Taste 33 cl",
        "price": 30,
        "desc": "En klassisk favorit för alla tillfällen sedan 1886.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "coca-cola-zero-33-cl",
        "name": "Coca-Cola Zero 33 cl",
        "price": 30,
        "desc": "Snygg favorit, original Cola smak, noll socker.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "fanta-orange-33-cl",
        "name": "Fanta Orange 33 cl",
        "price": 30,
        "desc": "Fantastisk apelsinsmak!",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "fanta-exotic-33-cl",
        "name": "Fanta Exotic 33 cl",
        "price": 30,
        "desc": "Kolsyrad läskedryck med tropisk fruktsmak.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "sprite-33-cl",
        "name": "Sprite 33 cl",
        "price": 30,
        "desc": "Kolsyrad läskedryck med citron- och limesmak.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "trocadero-33-cl",
        "name": "Trocadero 33 cl",
        "price": 30,
        "desc": "Dryck med smaken av blandningen apelsin och äpple.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "coca-cola-original-taste-1-5-liter",
        "name": "Coca-Cola Original Taste 1,5 liter",
        "price": 49,
        "desc": "En klassisk favorit för alla tillfällen sedan 1886.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "coca-cola-zero-1-5-liter",
        "name": "Coca-Cola Zero 1,5 liter",
        "price": 49,
        "desc": "Snygg favorit, original Cola smak, noll socker.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "fanta-orange-1-5-liter",
        "name": "Fanta Orange 1,5 liter",
        "price": 49,
        "desc": "Fantastisk apelsinsmak!",
        "img": "assets/images/drinks-assorted.jpg"
      }
    ]
  }
];

const MODIFIER_GROUPS = {
  "kolgrill": [
    {
      "label": "Välj tillbehör (ingår)",
      "type": "radio",
      "choices": [
        {
          "label": "Bulgur",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Ris",
          "price": 0
        },
        {
          "label": "Pommes frites",
          "price": 0
        },
        {
          "label": "Klyftpotatis",
          "price": 0
        },
        {
          "label": "Extra sallad (skippa kolhydrat)",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillval",
      "type": "checkbox",
      "choices": [
        {
          "label": "Crème Toum (vitlökskräm)",
          "price": 15
        },
        {
          "label": "Hummus-skål",
          "price": 35
        },
        {
          "label": "Libanesiskt tunnbröd extra",
          "price": 15
        }
      ]
    }
  ],
  "meze": [
    {
      "label": "Extra bröd & dipp",
      "type": "checkbox",
      "choices": [
        {
          "label": "Extra libabröd",
          "price": 15
        },
        {
          "label": "Vitlökskräm Toum",
          "price": 15
        }
      ]
    }
  ],
  "pizza": [
    {
      "label": "Storlek & Botten",
      "type": "radio",
      "choices": [
        {
          "label": "Normal storlek",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Familjepizza",
          "price": 145
        },
        {
          "label": "Glutenfri botten",
          "price": 25
        }
      ]
    },
    {
      "label": "Extra tillval",
      "type": "checkbox",
      "choices": [
        {
          "label": "Vitlökssås i bägare",
          "price": 15
        },
        {
          "label": "Bearnaisesås",
          "price": 15
        },
        {
          "label": "Kebabsås mild / stark",
          "price": 15
        },
        {
          "label": "Extra mozzarellaost",
          "price": 20
        },
        {
          "label": "Pizzasallad",
          "price": 20
        }
      ]
    }
  ],
  "kebab": [
    {
      "label": "Val av sås",
      "type": "radio",
      "choices": [
        {
          "label": "Mild sås",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Blandad sås (mild + stark)",
          "price": 0
        },
        {
          "label": "Vitlökssås",
          "price": 0
        },
        {
          "label": "Stark sås",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Fårost / fetaost",
          "price": 15
        },
        {
          "label": "Extra kött",
          "price": 30
        },
        {
          "label": "Peperoni & feferoni extra",
          "price": 10
        }
      ]
    }
  ],
  "drink": [
    {
      "label": "Servering",
      "type": "radio",
      "choices": [
        {
          "label": "Kylskåpskall",
          "price": 0,
          "includedLabel": "Standard"
        }
      ]
    }
  ]
};
