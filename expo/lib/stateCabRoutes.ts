// Curated state-wise outstation cab routes copied read-only from
// D:\AntiGravity-Workspace\wings\src\lib\defaultOutstationRoutes.json.

export type CabRouteStateKey =
  | "karnataka"
  | "tamilnadu"
  | "kerala"
  | "andhra"
  | "telangana"
  | "goa"
  | "maharashtra";

export interface StateCabRoute {
  id: string;
  state: CabRouteStateKey;
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  distanceKm: number;
  placeType: string;
}

export const CAB_ROUTE_STATES: readonly { key: CabRouteStateKey; label: string }[] = [
  { key: "karnataka", label: "Karnataka" },
  { key: "tamilnadu", label: "Tamil Nadu" },
  { key: "kerala", label: "Kerala" },
  { key: "andhra", label: "Andhra" },
  { key: "telangana", label: "Telangana" },
  { key: "goa", label: "Goa" },
  { key: "maharashtra", label: "Maharashtra" },
];

export const STATE_CAB_ROUTES: Record<CabRouteStateKey, readonly StateCabRoute[]> = {
  "karnataka": [
    {
      "id": "bangalore-karnataka-mys-0",
      "state": "karnataka",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "MYS",
      "toCity": "Mysuru",
      "distanceKm": 145,
      "placeType": "City / Heritage"
    },
    {
      "id": "bangalore-karnataka-cgr-1",
      "state": "karnataka",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "CGR",
      "toCity": "Coorg / Madikeri",
      "distanceKm": 270,
      "placeType": "Hills / Leisure"
    },
    {
      "id": "bangalore-karnataka-ckm-2",
      "state": "karnataka",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "CKM",
      "toCity": "Chikmagalur",
      "distanceKm": 245,
      "placeType": "Hills / Leisure"
    },
    {
      "id": "bangalore-karnataka-hmp-3",
      "state": "karnataka",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "HMP",
      "toCity": "Hampi",
      "distanceKm": 350,
      "placeType": "Heritage"
    },
    {
      "id": "bangalore-karnataka-gka-4",
      "state": "karnataka",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "GKA",
      "toCity": "Gokarna",
      "distanceKm": 490,
      "placeType": "Beach"
    },
    {
      "id": "bangalore-karnataka-ddl-5",
      "state": "karnataka",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "DDL",
      "toCity": "Dandeli",
      "distanceKm": 460,
      "placeType": "Adventure"
    },
    {
      "id": "bangalore-karnataka-bdm-6",
      "state": "karnataka",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "BDM",
      "toCity": "Badami",
      "distanceKm": 490,
      "placeType": "Heritage"
    },
    {
      "id": "bangalore-karnataka-blh-7",
      "state": "karnataka",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "BLH",
      "toCity": "Belur & Halebidu",
      "distanceKm": 230,
      "placeType": "Heritage"
    }
  ],
  "tamilnadu": [
    {
      "id": "bangalore-tamilnadu-che-20",
      "state": "tamilnadu",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "CHE",
      "toCity": "Chennai",
      "distanceKm": 345,
      "placeType": "Major City"
    },
    {
      "id": "bangalore-tamilnadu-oty-21",
      "state": "tamilnadu",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "OTY",
      "toCity": "Ooty",
      "distanceKm": 270,
      "placeType": "Hills"
    },
    {
      "id": "bangalore-tamilnadu-cbe-22",
      "state": "tamilnadu",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "CBE",
      "toCity": "Coimbatore",
      "distanceKm": 365,
      "placeType": "Major City"
    },
    {
      "id": "bangalore-tamilnadu-kdk-23",
      "state": "tamilnadu",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "KDK",
      "toCity": "Kodaikanal",
      "distanceKm": 465,
      "placeType": "Hills"
    },
    {
      "id": "bangalore-tamilnadu-vlr-24",
      "state": "tamilnadu",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "VLR",
      "toCity": "Vellore",
      "distanceKm": 212,
      "placeType": "City / Medical"
    },
    {
      "id": "bangalore-tamilnadu-ycd-25",
      "state": "tamilnadu",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "YCD",
      "toCity": "Yercaud",
      "distanceKm": 215,
      "placeType": "Hills"
    },
    {
      "id": "bangalore-tamilnadu-mdu-26",
      "state": "tamilnadu",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "MDU",
      "toCity": "Madurai",
      "distanceKm": 435,
      "placeType": "City / Pilgrimage"
    },
    {
      "id": "bangalore-tamilnadu-rmm-27",
      "state": "tamilnadu",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "RMM",
      "toCity": "Rameswaram",
      "distanceKm": 590,
      "placeType": "Pilgrimage"
    }
  ],
  "goa": [
    {
      "id": "bangalore-goa_maharashtra-goa-30",
      "state": "goa",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "GOA",
      "toCity": "Goa",
      "distanceKm": 570,
      "placeType": "Beach / Leisure"
    },
    {
      "id": "bangalore-goa_maharashtra-pnj-31",
      "state": "goa",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "PNJ",
      "toCity": "Panaji",
      "distanceKm": 585,
      "placeType": "City / Leisure"
    },
    {
      "id": "bangalore-goa_maharashtra-mrg-32",
      "state": "goa",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "MRG",
      "toCity": "Margao",
      "distanceKm": 560,
      "placeType": "City"
    },
    {
      "id": "bangalore-goa_maharashtra-clg-33",
      "state": "goa",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "CLG",
      "toCity": "Calangute",
      "distanceKm": 595,
      "placeType": "Beach"
    },
    {
      "id": "bangalore-goa_maharashtra-plm-34",
      "state": "goa",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "PLM",
      "toCity": "Palolem",
      "distanceKm": 550,
      "placeType": "Beach"
    }
  ],
  "maharashtra": [
    {
      "id": "bangalore-goa_maharashtra-kop-35",
      "state": "maharashtra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "KOP",
      "toCity": "Kolhapur",
      "distanceKm": 610,
      "placeType": "City / Pilgrimage"
    },
    {
      "id": "bangalore-goa_maharashtra-mhb-36",
      "state": "maharashtra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "MHB",
      "toCity": "Mahabaleshwar",
      "distanceKm": 785,
      "placeType": "Hills"
    },
    {
      "id": "bangalore-goa_maharashtra-pne-37",
      "state": "maharashtra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "PNE",
      "toCity": "Pune",
      "distanceKm": 840,
      "placeType": "Major City"
    },
    {
      "id": "bangalore-goa_maharashtra-lnl-38",
      "state": "maharashtra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "LNL",
      "toCity": "Lonavala",
      "distanceKm": 900,
      "placeType": "Hills"
    },
    {
      "id": "bangalore-goa_maharashtra-aur-39",
      "state": "maharashtra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "AUR",
      "toCity": "Chhatrapati Sambhajinagar",
      "distanceKm": 930,
      "placeType": "Heritage"
    },
    {
      "id": "bangalore-goa_maharashtra-nsh-40",
      "state": "maharashtra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "NSH",
      "toCity": "Nashik",
      "distanceKm": 980,
      "placeType": "City / Pilgrimage"
    },
    {
      "id": "bangalore-goa_maharashtra-bom-41",
      "state": "maharashtra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "BOM",
      "toCity": "Mumbai",
      "distanceKm": 985,
      "placeType": "Major City"
    }
  ],
  "telangana": [
    {
      "id": "bangalore-telangana_andhra-hyd-42",
      "state": "telangana",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "HYD",
      "toCity": "Hyderabad",
      "distanceKm": 570,
      "placeType": "Major City"
    },
    {
      "id": "bangalore-telangana_andhra-wgl-44",
      "state": "telangana",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "WGL",
      "toCity": "Warangal",
      "distanceKm": 715,
      "placeType": "Heritage / City"
    },
    {
      "id": "bangalore-telangana_andhra-ngr-45",
      "state": "telangana",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "NGR",
      "toCity": "Nagarjuna Sagar",
      "distanceKm": 530,
      "placeType": "Leisure"
    },
    {
      "id": "bangalore-telangana_andhra-ydg-46",
      "state": "telangana",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "YDG",
      "toCity": "Yadadri",
      "distanceKm": 635,
      "placeType": "Pilgrimage"
    },
    {
      "id": "bangalore-telangana_andhra-bhc-47",
      "state": "telangana",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "BHC",
      "toCity": "Bhadrachalam",
      "distanceKm": 810,
      "placeType": "Pilgrimage"
    },
    {
      "id": "hyderabad-telangana-wgl-63",
      "state": "telangana",
      "fromCode": "HYD",
      "fromCity": "Hyderabad",
      "toCode": "WGL",
      "toCity": "Warangal",
      "distanceKm": 150,
      "placeType": "Outstation"
    },
    {
      "id": "hyderabad-telangana-ngs-64",
      "state": "telangana",
      "fromCode": "HYD",
      "fromCity": "Hyderabad",
      "toCode": "NGS",
      "toCity": "Nagarjuna Sagar",
      "distanceKm": 165,
      "placeType": "Outstation"
    },
    {
      "id": "hyderabad-telangana-krm-65",
      "state": "telangana",
      "fromCode": "HYD",
      "fromCity": "Hyderabad",
      "toCode": "KRM",
      "toCity": "Karimnagar",
      "distanceKm": 165,
      "placeType": "Outstation"
    }
  ],
  "andhra": [
    {
      "id": "bangalore-telangana_andhra-tpt-43",
      "state": "andhra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "TPT",
      "toCity": "Tirupati",
      "distanceKm": 250,
      "placeType": "Pilgrimage"
    },
    {
      "id": "bangalore-telangana_andhra-vsk-48",
      "state": "andhra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "VSK",
      "toCity": "Visakhapatnam",
      "distanceKm": 1000,
      "placeType": "Major City / Beach"
    },
    {
      "id": "bangalore-telangana_andhra-vja-49",
      "state": "andhra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "VJA",
      "toCity": "Vijayawada",
      "distanceKm": 650,
      "placeType": "Major City"
    },
    {
      "id": "bangalore-telangana_andhra-nlp-50",
      "state": "andhra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "NLP",
      "toCity": "Nellore",
      "distanceKm": 385,
      "placeType": "City"
    },
    {
      "id": "bangalore-telangana_andhra-atp-51",
      "state": "andhra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "ATP",
      "toCity": "Anantapur",
      "distanceKm": 215,
      "placeType": "City"
    },
    {
      "id": "bangalore-telangana_andhra-lep-52",
      "state": "andhra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "LEP",
      "toCity": "Lepakshi",
      "distanceKm": 125,
      "placeType": "Heritage"
    },
    {
      "id": "bangalore-telangana_andhra-gdk-53",
      "state": "andhra",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "GDK",
      "toCity": "Gandikota",
      "distanceKm": 280,
      "placeType": "Adventure / Heritage"
    },
    {
      "id": "hyderabad-andhra-sslm-78",
      "state": "andhra",
      "fromCode": "HYD",
      "fromCity": "Hyderabad",
      "toCode": "SSLM",
      "toCity": "Srisailam",
      "distanceKm": 230,
      "placeType": "Outstation"
    }
  ],
  "kerala": [
    {
      "id": "bangalore-kerala-wnd-54",
      "state": "kerala",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "WND",
      "toCity": "Wayanad",
      "distanceKm": 280,
      "placeType": "Hills / Leisure"
    },
    {
      "id": "bangalore-kerala-koc-55",
      "state": "kerala",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "KOC",
      "toCity": "Kochi",
      "distanceKm": 530,
      "placeType": "Major City"
    },
    {
      "id": "bangalore-kerala-mnr-56",
      "state": "kerala",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "MNR",
      "toCity": "Munnar",
      "distanceKm": 475,
      "placeType": "Hills"
    },
    {
      "id": "bangalore-kerala-alp-57",
      "state": "kerala",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "ALP",
      "toCity": "Alappuzha",
      "distanceKm": 580,
      "placeType": "Backwaters"
    },
    {
      "id": "bangalore-kerala-tvm-58",
      "state": "kerala",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "TVM",
      "toCity": "Thiruvananthapuram",
      "distanceKm": 680,
      "placeType": "Major City"
    },
    {
      "id": "bangalore-kerala-kzh-59",
      "state": "kerala",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "KZH",
      "toCity": "Kozhikode",
      "distanceKm": 360,
      "placeType": "City / Beach"
    },
    {
      "id": "bangalore-kerala-tcr-60",
      "state": "kerala",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "TCR",
      "toCity": "Thrissur",
      "distanceKm": 460,
      "placeType": "City / Pilgrimage"
    },
    {
      "id": "bangalore-kerala-tkt-61",
      "state": "kerala",
      "fromCode": "BLR",
      "fromCity": "Bangalore",
      "toCode": "TKT",
      "toCity": "Thekkady",
      "distanceKm": 510,
      "placeType": "Wildlife"
    }
  ]
};

/**
 * Matches `wings/src/lib/olaMaps.ts` one-way Sedan outstation formula:
 * - min billable km: 150 km
 * - Sedan one-way rate: ₹16/km (base min ₹2,200)
 * - Driver bata: ₹500/day
 * - Platform fee: 5%
 */
export function estimateOneWaySedanFare(distanceKm: number): number {
  const billableKm = Math.max(distanceKm, 150);
  const base = Math.max(Math.round(billableKm * 16), 2200);
  const subtotal = base + 500;
  return subtotal + Math.round(subtotal * 0.05);
}
