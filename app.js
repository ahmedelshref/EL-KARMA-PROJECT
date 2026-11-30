let projects = window.COMPANY_PROJECTS;

if (!Array.isArray(projects) || projects.length === 0) {
  throw new Error("Company project data is missing or empty.");
}

const sevanaUnitTerms = { loadingRate: 30, maintenanceDepositRate: 8 };
const projectUnitTerms = {
  "golden-home-1": { loadingRate: 25, maintenanceDepositRate: 8 },
  "golden-home-2": { loadingRate: 25, maintenanceDepositRate: 8 },
  "karma-la-vida": { loadingRate: 25, maintenanceDepositRate: 5 },
  "ibiza-bay": { loadingRate: 30, maintenanceDepositRate: 10 },
  "el-inter": { loadingRate: 30, maintenanceDepositRate: 5 },
  "al-jawhara": { loadingRate: 25, maintenanceDepositRate: 5 },
  sevana: sevanaUnitTerms,
  "سيفانا": sevanaUnitTerms,
  karnak: { loadingRate: 25, maintenanceDepositRate: 8 },
  "el-hijaz-hub": { loadingRate: 30, maintenanceDepositRate: 5 },
  "el-hadaba-point": { loadingRate: 30, maintenanceDepositRate: 5 },
};

const planImages = {
  sevana: {
    C110: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.22 PM (1).jpeg",
    CG07: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.22 PM.jpeg",
    AG08: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.23 PM (1).jpeg",
    AG02: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.23 PM (2).jpeg",
    C112: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.23 PM.jpeg",
    CG03: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.24 PM (1).jpeg",
    AG31: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.24 PM (2).jpeg",
    C120: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.24 PM.jpeg",
    CG09: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.25 PM (1).jpeg",
    C108: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.25 PM (2).jpeg",
    AG06: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.25 PM.jpeg",
    CG15: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.26 PM (1).jpeg",
    C118: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.26 PM (2).jpeg",
    C124: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.26 PM (3).jpeg",
    CG06: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.26 PM.jpeg",
    C115: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.27 PM (1).jpeg",
    AG13: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.27 PM (2).jpeg",
    AG14: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.27 PM (3).jpeg",
    C123: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.27 PM.jpeg",
    AG29: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.28 PM (1).jpeg",
    C113: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.28 PM (2).jpeg",
    AG32: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.28 PM.jpeg",
    C109: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.29 PM (1).jpeg",
    C107: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.29 PM (2).jpeg",
    CG19: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.29 PM.jpeg",
    AG18: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.30 PM (1).jpeg",
    C119: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.30 PM (2).jpeg",
    AG23: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.30 PM.jpeg",
    C404: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.31 PM (1).jpeg",
    C104: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.31 PM (1).jpeg",
    AG28: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.31 PM (2).jpeg",
    CG14: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.31 PM.jpeg",
    AG19: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.32 PM (1).jpeg",
    AG01: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.32 PM.jpeg",
    C406: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.33 PM.jpeg",
    C106: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.33 PM.jpeg",
    CG10: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.34 PM (1).jpeg",
    AG30: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.34 PM (2).jpeg",
    CG08: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.34 PM (3).jpeg",
    C114: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.34 PM.jpeg",
    AG03: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.35 PM (1).jpeg",
    C117: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.35 PM.jpeg",
    AG07: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.36 PM (1).jpeg",
    CG17: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.36 PM.jpeg",
    AG17: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.37 PM (1).jpeg",
    AG22: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.37 PM.jpeg",
    AG09: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.38 PM (1).jpeg",
    C116: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.38 PM (2).jpeg",
    CG04: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.38 PM.jpeg",
    A212: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.39 PM (1).jpeg",
    A112: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.39 PM (1).jpeg",
    CG11: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.39 PM.jpeg",
    A103: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.40 PM (1).jpeg",
    A218: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.40 PM (2).jpeg",
    A118: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.40 PM (2).jpeg",
    A138: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.40 PM.jpeg",
    A121: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.41 PM (1).jpeg",
    A104: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.41 PM (2).jpeg",
    A109: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.41 PM.jpeg",
    B106: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.42 PM (1).jpeg",
    B101: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.42 PM.jpeg",
    A107: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.43 PM (1).jpeg",
    B113: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.43 PM.jpeg",
    A130: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.44 PM (1).jpeg",
    A113: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.44 PM.jpeg",
    B112: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.45 PM (1).jpeg",
    A132: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.45 PM (2).jpeg",
    A105: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.45 PM.jpeg",
    A210: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.46 PM (1).jpeg",
    A110: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.46 PM (1).jpeg",
    B111: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.46 PM.jpeg",
    A125: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.47 PM (1).jpeg",
    A135: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.47 PM (2).jpeg",
    A114: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.47 PM.jpeg",
    A101: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.48 PM (1).jpeg",
    B109: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.48 PM.jpeg",
    A120: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.49 PM (1).jpeg",
    A128: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.49 PM (2).jpeg",
    A129: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.49 PM.jpeg",
    A127: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.50 PM (1).jpeg",
    B105: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.50 PM (2).jpeg",
    A115: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.50 PM.jpeg",
    A126: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.51 PM (1).jpeg",
    B104: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.51 PM.jpeg",
    A117: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.52 PM (1).jpeg",
    B107: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.52 PM.jpeg",
    A124: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.53 PM (1).jpeg",
    A408: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.53 PM (2).jpeg",
    A108: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.53 PM (2).jpeg",
    A137: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.53 PM.jpeg",
    B102: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.54 PM (1).jpeg",
    B108: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.54 PM (2).jpeg",
    A122: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.54 PM.jpeg",
    A116: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.55 PM (1).jpeg",
    A136: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.55 PM.jpeg",
    B103: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.56 PM (1).jpeg",
    A123: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.56 PM (2).jpeg",
    B110: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.56 PM (3).jpeg",
    A111: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.56 PM (4).jpeg",
    A431: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.57 PM (1).jpeg",
    A131: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.57 PM (1).jpeg",
    A106: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.57 PM (2).jpeg",
    A134: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.57 PM (3).jpeg",
    A102: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.57 PM.jpeg",
    A119: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.58 PM (1).jpeg",
    A139: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.58 PM (2).jpeg",
    A133: "assets/sevana-layouts2/WhatsApp Image 2026-11-25 at 5.34.58 PM.jpeg",
  },
  solaria: {
    G01: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.34 PM.jpeg",
    G02: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.34 PM (1).jpeg",
    G03: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.35 PM.jpeg",
    G04: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.35 PM (1).jpeg",
    G05: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.35 PM (2).jpeg",
    G06: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.35 PM (3).jpeg",
    G07: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.36 PM.jpeg",
    G08: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.36 PM (1).jpeg",
    G09: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.36 PM (2).jpeg",
    G10: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.36 PM (3).jpeg",
    G11: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.36 PM (4).jpeg",
    G12: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.36 PM (5).jpeg",
    G13: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.37 PM.jpeg",
    G14: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.37 PM (1).jpeg",
    G15: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.37 PM (2).jpeg",
    G16: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.37 PM (3).jpeg",
    G17: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.38 PM.jpeg",
    G18: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.38 PM (1).jpeg",
    G19: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.38 PM (2).jpeg",
    G20: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.38 PM (3).jpeg",
    G21: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.38 PM (4).jpeg",
    G22: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.39 PM.jpeg",
    G23: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.39 PM (1).jpeg",
    G24: "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.39 PM (2).jpeg",
    "101": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.39 PM (3).jpeg",
    "201": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.39 PM (3).jpeg",
    "301": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.39 PM (3).jpeg",
    "401": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.39 PM (3).jpeg",
    "102": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM.jpeg",
    "202": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM.jpeg",
    "302": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM.jpeg",
    "402": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM.jpeg",
    "103": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (1).jpeg",
    "203": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (1).jpeg",
    "303": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (1).jpeg",
    "403": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (1).jpeg",
    "104": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (2).jpeg",
    "204": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (2).jpeg",
    "304": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (2).jpeg",
    "404": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (2).jpeg",
    "105": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (3).jpeg",
    "205": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (3).jpeg",
    "305": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (3).jpeg",
    "405": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.40 PM (3).jpeg",
    "106": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM.jpeg",
    "206": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM.jpeg",
    "306": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM.jpeg",
    "406": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM.jpeg",
    "107": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM (1).jpeg",
    "207": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM (1).jpeg",
    "307": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM (1).jpeg",
    "407": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM (1).jpeg",
    "108": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM (2).jpeg",
    "208": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM (2).jpeg",
    "308": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM (2).jpeg",
    "408": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.41 PM (2).jpeg",
    "109": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM.jpeg",
    "209": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM.jpeg",
    "309": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM.jpeg",
    "409": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM.jpeg",
    "110": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (1).jpeg",
    "210": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (1).jpeg",
    "310": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (1).jpeg",
    "410": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (1).jpeg",
    "111": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (2).jpeg",
    "211": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (2).jpeg",
    "311": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (2).jpeg",
    "411": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (2).jpeg",
    "112": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (3).jpeg",
    "212": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (3).jpeg",
    "312": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (3).jpeg",
    "412": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.42 PM (3).jpeg",
    "113": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM.jpeg",
    "213": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM.jpeg",
    "313": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM.jpeg",
    "413": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM.jpeg",
    "114": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (1).jpeg",
    "214": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (1).jpeg",
    "314": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (1).jpeg",
    "414": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (1).jpeg",
    "115": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (2).jpeg",
    "215": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (2).jpeg",
    "315": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (2).jpeg",
    "415": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (2).jpeg",
    "116": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (3).jpeg",
    "216": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (3).jpeg",
    "316": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (3).jpeg",
    "416": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (3).jpeg",
    "117": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (4).jpeg",
    "217": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (4).jpeg",
    "317": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (4).jpeg",
    "417": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.43 PM (4).jpeg",
    "118": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM.jpeg",
    "218": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM.jpeg",
    "318": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM.jpeg",
    "418": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM.jpeg",
    "119": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (1).jpeg",
    "219": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (1).jpeg",
    "319": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (1).jpeg",
    "419": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (1).jpeg",
    "120": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (2).jpeg",
    "220": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (2).jpeg",
    "320": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (2).jpeg",
    "420": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (2).jpeg",
    "121": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (3).jpeg",
    "221": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (3).jpeg",
    "321": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (3).jpeg",
    "421": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (3).jpeg",
    "122": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (4).jpeg",
    "222": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (4).jpeg",
    "322": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (4).jpeg",
    "422": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (4).jpeg",
    "123": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (5).jpeg",
    "223": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (5).jpeg",
    "323": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (5).jpeg",
    "423": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.44 PM (5).jpeg",
    "124": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM.jpeg",
    "224": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM.jpeg",
    "324": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM.jpeg",
    "424": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM.jpeg",
    "125": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (1).jpeg",
    "225": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (1).jpeg",
    "325": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (1).jpeg",
    "425": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (1).jpeg",
    "126": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (2).jpeg",
    "226": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (2).jpeg",
    "326": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (2).jpeg",
    "426": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (2).jpeg",
    "127": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (3).jpeg",
    "227": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (3).jpeg",
    "327": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (3).jpeg",
    "427": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (3).jpeg",
    "128": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (4).jpeg",
    "228": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (4).jpeg",
    "328": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (4).jpeg",
    "428": "assets/solaria/WhatsApp Image 2026-11-24 at 4.25.45 PM (4).jpeg",
  },
  karnak: {
    "101": "assets/karnak/101.jpg",
    "201": "assets/karnak/101.jpg",
    "301": "assets/karnak/101.jpg",
    "401": "assets/karnak/101.jpg",
    "102": "assets/karnak/102.jpg",
    "202": "assets/karnak/102.jpg",
    "302": "assets/karnak/102.jpg",
    "402": "assets/karnak/102.jpg",
    "103": "assets/karnak/103.jpg",
    "203": "assets/karnak/103.jpg",
    "303": "assets/karnak/103.jpg",
    "403": "assets/karnak/103.jpg",
    "104": "assets/karnak/104.jpg",
    "204": "assets/karnak/104.jpg",
    "304": "assets/karnak/104.jpg",
    "404": "assets/karnak/104.jpg",
    "105": "assets/karnak/105.jpg",
    "205": "assets/karnak/105.jpg",
    "305": "assets/karnak/105.jpg",
    "405": "assets/karnak/105.jpg",
    "106": "assets/karnak/106.jpg",
    "206": "assets/karnak/106.jpg",
    "306": "assets/karnak/106.jpg",
    "406": "assets/karnak/106.jpg",
    "107": "assets/karnak/107.jpg",
    "207": "assets/karnak/107.jpg",
    "307": "assets/karnak/107.jpg",
    "407": "assets/karnak/107.jpg",
    "108": "assets/karnak/108.jpg",
    "208": "assets/karnak/108.jpg",
    "308": "assets/karnak/108.jpg",
    "408": "assets/karnak/108.jpg",
    "109": "assets/karnak/109.jpg",
    "209": "assets/karnak/109.jpg",
    "309": "assets/karnak/109.jpg",
    "409": "assets/karnak/109.jpg",
    "110": "assets/karnak/110.jpg",
    "210": "assets/karnak/110.jpg",
    "310": "assets/karnak/110.jpg",
    "410": "assets/karnak/110.jpg",
    "111": "assets/karnak/111.jpg",
    "211": "assets/karnak/111.jpg",
    "311": "assets/karnak/111.jpg",
    "411": "assets/karnak/111.jpg",
    "112": "assets/karnak/112.jpg",
    "212": "assets/karnak/112.jpg",
    "312": "assets/karnak/112.jpg",
    "412": "assets/karnak/112.jpg",
    "113": "assets/karnak/113.jpg",
    "213": "assets/karnak/113.jpg",
    "313": "assets/karnak/113.jpg",
    "413": "assets/karnak/113.jpg",
    "114": "assets/karnak/114.jpg",
    "214": "assets/karnak/114.jpg",
    "314": "assets/karnak/114.jpg",
    "414": "assets/karnak/114.jpg",
    "116": "assets/karnak/116.jpg",
    "216": "assets/karnak/116.jpg",
    "316": "assets/karnak/116.jpg",
    "416": "assets/karnak/116.jpg",
    "117": "assets/karnak/117.jpg",
    "217": "assets/karnak/117.jpg",
    "317": "assets/karnak/117.jpg",
    "417": "assets/karnak/117.jpg",
    G10: "assets/karnak/G10.jpg",
    G11: "assets/karnak/G11.jpg",
    G12: "assets/karnak/G12.jpg",
  },
  talia: {
    B001: "assets/talia/B-01.jpg",
    B002: "assets/talia/B-02.jpg",
    B003: "assets/talia/B-03.jpg",
    B004: "assets/talia/B-04.jpg",
    B005: "assets/talia/B-05.jpg",
    B006: "assets/talia/B-06.jpg",
    B007: "assets/talia/B-07.jpg",
    B008: "assets/talia/B-08.jpg",
    B01: "assets/talia/B-01.jpg",
    B02: "assets/talia/B-02.jpg",
    B03: "assets/talia/B-03.jpg",
    B04: "assets/talia/B-04.jpg",
    B05: "assets/talia/B-05.jpg",
    B06: "assets/talia/B-06.jpg",
    B07: "assets/talia/B-07.jpg",
    B08: "assets/talia/B-08.jpg",
    G1: "assets/talia/G-01.jpg",
    G2: "assets/talia/G-02.jpg",
    G3: "assets/talia/G-03.jpg",
    G4: "assets/talia/G-04.jpg",
    G5: "assets/talia/G-05.jpg",
    G6: "assets/talia/G-06.jpg",
    G7: "assets/talia/G-07.jpg",
    "101": "assets/talia/101.jpg",
    "201": "assets/talia/101.jpg",
    "301": "assets/talia/101.jpg",
    "401": "assets/talia/101.jpg",
    "102": "assets/talia/102.jpg",
    "202": "assets/talia/102.jpg",
    "302": "assets/talia/102.jpg",
    "402": "assets/talia/102.jpg",
    "103": "assets/talia/103.jpg",
    "203": "assets/talia/103.jpg",
    "303": "assets/talia/103.jpg",
    "403": "assets/talia/103.jpg",
    "104": "assets/talia/104.jpg",
    "204": "assets/talia/104.jpg",
    "304": "assets/talia/104.jpg",
    "404": "assets/talia/104.jpg",
    "105": "assets/talia/105.jpg",
    "205": "assets/talia/105.jpg",
    "305": "assets/talia/105.jpg",
    "405": "assets/talia/105.jpg",
    "106": "assets/talia/106.jpg",
    "206": "assets/talia/106.jpg",
    "306": "assets/talia/106.jpg",
    "406": "assets/talia/106.jpg",
    "107": "assets/talia/107.jpg",
    "207": "assets/talia/107.jpg",
    "307": "assets/talia/107.jpg",
    "407": "assets/talia/107.jpg",
    "108": "assets/talia/108.jpg",
    "208": "assets/talia/108.jpg",
    "308": "assets/talia/108.jpg",
    "408": "assets/talia/108.jpg",
    "109": "assets/talia/109.jpg",
    "209": "assets/talia/109.jpg",
    "309": "assets/talia/109.jpg",
    "409": "assets/talia/109.jpg",
  },
  "golden-home-2": {
    "101": "assets/golden-home-2/101.jpg",
    "102": "assets/golden-home-2/102.jpg",
    "103": "assets/golden-home-2/103.jpg",
    "104": "assets/golden-home-2/104.jpg",
    "105": "assets/golden-home-2/105.jpg",
    "106": "assets/golden-home-2/106.jpg",
  },
  "al-jawhara": {
    "12": "assets/al-jawhara/12.jpg",
    "13": "assets/al-jawhara/13.jpg",
    "14": "assets/al-jawhara/14.jpg",
    "15": "assets/al-jawhara/15.jpg",
    "16": "assets/al-jawhara/16.jpg",
  },
  "el-inter": {
    "14": "assets/el-inter/14.jpg",
    "15": "assets/el-inter/15.jpg",
    "16": "assets/el-inter/16.jpg",
    "17": "assets/el-inter/17.jpg",
    "18": "assets/el-inter/18.jpg",
    "19": "assets/el-inter/19.jpg",
    "20": "assets/el-inter/20.jpg",
    "21": "assets/el-inter/21.jpg",
    "22": "assets/el-inter/22.jpg",
    "23": "assets/el-inter/23.jpg",
    "24": "assets/el-inter/24.jpg",
    "26": "assets/el-inter/26.jpg",
    "27": "assets/el-inter/27.jpg",
  },
  "ibiza-bay": {
    "103": "assets/ibiza/layout-103.jpg",
    "105": "assets/ibiza/layout-105.jpg",
    "110": "assets/ibiza/layout-110.jpg",
    "113": "assets/ibiza/layout-113.jpg",
    "114": "assets/ibiza/layout-114.jpg",
    "116": "assets/ibiza/layout-116.jpg",
    "117": "assets/ibiza/layout-117.jpg",
    "128": "assets/ibiza/layout-128.jpg",
  },
};
const sevanaProject = projects.find((project) => project.id === "sevana");
const sevanaLayoutsByArea = {
  25: "assets/sevana-layouts/25-layout.jpg",
  49: "assets/sevana-layouts/49-layout.jpg",
  51: "assets/sevana-layouts/51-layout.jpg",
  52: "assets/sevana-layouts/52-layout.jpg",
  56: "assets/sevana-layouts/56-layout.jpg",
  59: "assets/sevana-layouts/59-layout.jpg",
  65: "assets/sevana-layouts/65-layout.jpg",
  70: "assets/sevana-layouts/70-layout.jpg",
  95: "assets/sevana-layouts/95-layout.jpg",
  139: "assets/sevana-layouts/139-layout.jpg",
};
const projectLayoutsByArea = {
  "golden-home-1": {
    90: "assets/golden-home-1/8c4fbfd3-c1d9-49b3-ac5e-59d136ff133f.jpg",
    100: "assets/golden-home-1/9371389f-ff4b-4d0e-ac74-af892f2aa7dc.jpg",
    120: "assets/golden-home-1/c64dff46-bc80-4728-9458-55c1641fab24.jpg",
  },
};
const planImagesByArea = new Map();

function normalizeUnitNumber(value) {
  return String(value ?? "")
    .replace(/[\s_-]+/g, "")
    .toLocaleUpperCase("en");
}

function rebuildPlanLookups(projectList) {
  planImagesByArea.clear();

  for (const project of projectList) {
    const projectImages = planImages[project.id];
    if (!projectImages) continue;

    const unitsByNumber = new Map(
      project.units.map((unit) => [normalizeUnitNumber(unit.number), unit]),
    );
    const imagesByArea = new Map();
    for (const [unitNumber, imagePath] of Object.entries(projectImages)) {
      const sourceUnit = unitsByNumber.get(normalizeUnitNumber(unitNumber));
      if (!sourceUnit) {
        continue;
      }

      const area = Number(sourceUnit.area);
      if (!Number.isFinite(area) || area <= 0) {
        continue;
      }
      if (!imagesByArea.has(area)) imagesByArea.set(area, imagePath);
    }
    planImagesByArea.set(project.id, imagesByArea);
  }

  const sevanaProject = projectList.find((project) => project.id === "sevana");
  if (sevanaProject) {
    const sevanaImagesByArea = planImagesByArea.get("sevana") || new Map();
    for (const unit of sevanaProject.units) {
      const directEntry = Object.entries(planImages.sevana || {}).find(
        ([unitNumber]) => normalizeUnitNumber(unitNumber) === normalizeUnitNumber(unit.number),
      );
      const area = Number(unit.area);
      if (directEntry && Number.isFinite(area) && area > 0) {
        if (!sevanaImagesByArea.has(area)) {
          sevanaImagesByArea.set(area, directEntry[1]);
        }
      }
    }
    planImagesByArea.set("sevana", sevanaImagesByArea);
  }

  for (const [projectId, layoutsByArea] of Object.entries(projectLayoutsByArea)) {
    const existing = planImagesByArea.get(projectId) || new Map();
    for (const [area, imagePath] of Object.entries(layoutsByArea)) {
      const numericArea = Number(area);
      if (!existing.has(numericArea)) existing.set(numericArea, imagePath);
    }
    planImagesByArea.set(projectId, existing);
  }

  if (projectList.some((project) => project.id === "sevana")) {
    const sevanaImagesByArea = planImagesByArea.get("sevana") || new Map();
    for (const [area, imagePath] of Object.entries(sevanaLayoutsByArea)) {
      const numericArea = Number(area);
      if (!sevanaImagesByArea.has(numericArea)) {
        sevanaImagesByArea.set(numericArea, imagePath);
      }
    }
    planImagesByArea.set("sevana", sevanaImagesByArea);
  }
}

rebuildPlanLookups(projects);

const statusClassNames = {
  "متاحة": "status-available",
  "محجوزة": "status-reserved",
  "مباعة": "status-sold",
  "موقوفة": "status-stopped",
};
const viewLabels = {
  "غير محددة": "NOT SPECIFIED",
  "حديقة": "GARDEN VIEW",
  "شارع": "STREET VIEW",
  "إطلالة بحرية بانورامية": "PANORAMIC SEA VIEW",
  "إطلالة بحرية وحمام سباحة": "SEA & POOL VIEW",
  "إطلالة بحرية": "SEA VIEW",
  "إطلالة على المسبح": "POOL VIEW",
  "بانوراما": "PANORAMIC VIEW",
  "حمام السباحة": "POOL VIEW",
  "حمام سباحة": "POOL VIEW",
  "pool": "POOL VIEW",
  "أمامي": "FRONT VIEW",
  "امامي": "FRONT VIEW",
  "لاند سكيب": "LANDSCAPE VIEW",
  "شارع الكهف الرئيسي": "EL KAHF MAIN STREET VIEW",
  "شارع الحجاز الرئيسي": "EL HIJAZ MAIN STREET VIEW",
  "شارع المدرسة": "SCHOOL STREET VIEW",
  "شارع B": "STREET B VIEW",
  "شارع A": "STREET A VIEW",
  "شارع رئيسي": "MAIN STREET VIEW",
  "خلفى": "REAR VIEW",
  "إطلالة بحرية كاملة": "FULL SEA VIEW",
  "واجهة بحرية": "FULL SEA VIEW",
  "مسبح وإطلالة بحرية": "POOL & SEA VIEW",
  "إطلالة على المسبح": "POOL VIEW",
  "شارع وحمام سباحة": "STREET & POOL VIEW",
  "لاند سكيب وشارع الحجاز": "LANDSCAPE & EL HIJAZ STREET VIEW",
  "بانوراما": "PANORAMIC VIEW",
};
const numberFormatter = new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 2 });
const landingView = document.querySelector("#landing-view");
const projectView = document.querySelector("#project-view");
const projectDialog = document.querySelector("#project-dialog");
const projectSearch = document.querySelector("#project-search");
const projectOptions = document.querySelector("#project-options");
const unitDialog = document.querySelector("#unit-dialog");
const unitFacts = document.querySelector("#unit-facts");
const unitPaymentDetails = document.querySelector("#unit-payment-details");
const unitPlanImage = document.querySelector("#unit-plan-image");
const unitPlanReuseNote = document.querySelector("#unit-plan-reuse-note");
const planUnavailable = document.querySelector("#plan-unavailable");
const unitPlanAction = document.querySelector("#unit-plan-action");
const unitDetailsAction = document.querySelector("#unit-details-action");
const unitActionFeedback = document.querySelector("#unit-action-feedback");
const unitMessagePreview = document.querySelector("#unit-message-preview");
const unitSheetDialog = document.querySelector("#unit-sheet-dialog");
const unitSheetImage = document.querySelector("#unit-sheet-image");
const sheetShareStatus = document.querySelector("#sheet-share-status");
let selectedProject = null;
let activeUnit = null;
let activePlanImagePath = null;
let showAllUnits = false;
const UNIT_PAGE_SIZE = 36;
let unitRenderLimit = 0;
let visibleUnitMatches = [];
let unitLoadObserver = null;
let unitLoadFrame = null;
let unitSearchTimer = null;
let unitSheetBlob = null;
let unitSheetUrl = null;
let unitPdfBlob = null;
let unitPdfUrl = null;
let pdfLibraryPromise = null;
let developerMode = false;
const pendingStatusChanges = new Map();

unitPlanImage.addEventListener("click", () => {
  if (unitPlanImage.hidden) return;
  unitPlanImage.classList.toggle("is-expanded");
  unitPlanImage.setAttribute("aria-expanded", String(unitPlanImage.classList.contains("is-expanded")));
});

unitPlanImage.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && !unitPlanImage.hidden) {
    event.preventDefault();
    unitPlanImage.classList.toggle("is-expanded");
    unitPlanImage.setAttribute("aria-expanded", String(unitPlanImage.classList.contains("is-expanded")));
  } else if (event.key === "Escape" && unitPlanImage.classList.contains("is-expanded")) {
    unitPlanImage.classList.remove("is-expanded");
    unitPlanImage.setAttribute("aria-expanded", "false");
  }
});

function formatNumber(value) {
  return Number.isFinite(Number(value)) ? numberFormatter.format(Number(value)) : "غير متوفر";
}

function formatPrice(value) {
  return Number.isFinite(Number(value)) ? `${formatNumber(value)} ج.م` : "غير متوفر";
}

function getProjectUnitTerms(project) {
  const projectName = typeof project.name === "string" ? project.name.trim() : "";
  const staticTerms = projectUnitTerms[project.id] || projectUnitTerms[projectName] || projectUnitTerms[projectName.toLocaleLowerCase("en")] || null;
  return {
    loadingRate: project.loadingRate ?? project.unitTerms?.loadingRate ?? staticTerms?.loadingRate,
    maintenanceDepositRate:
      project.maintenanceDepositRate ??
      project.unitTerms?.maintenanceDepositRate ??
      staticTerms?.maintenanceDepositRate,
  };
}

function isValidProjectRate(value) {
  if (value === undefined || value === null || String(value).trim() === "") return false;
  const rate = Number(value);
  return Number.isFinite(rate) && rate >= 0 && rate <= 100;
}

function formatProjectRate(value) {
  return isValidProjectRate(value) ? `${formatNumber(value)}%` : "بانتظار البيانات";
}

function calculateNetArea(area, loadingRate) {
  if (area === undefined || area === null || String(area).trim() === "" || !isValidProjectRate(loadingRate)) return null;
  const grossArea = Number(area);
  if (!Number.isFinite(grossArea) || grossArea <= 0) return null;
  return grossArea * (1 - Number(loadingRate) / 100);
}

function formatView(value) {
  if (value === undefined || value === null || value === "") return "NOT SPECIFIED";
  const normalized = String(value).trim();
  return viewLabels[normalized] || (/^[\x00-\x7F]+$/.test(normalized) ? normalized.toUpperCase() : "OTHER VIEW");
}

function calculateUnitPayment(unit, paymentPlan) {
  const price = Number(unit.price);
  if (!Number.isFinite(price) || price <= 0 || !paymentPlan) return null;

  const downPaymentRate = Number(paymentPlan.downPaymentRate);
  const cashDiscountRate = Number(paymentPlan.cashDiscountRate);
  const maintenanceRate = Number(paymentPlan.maintenanceRate);
  const years = Number(paymentPlan.years);
  const paymentsPerYear = Number(paymentPlan.paymentsPerYear);
  const rates = [downPaymentRate, cashDiscountRate, maintenanceRate];
  if (
    !rates.every((rate) => Number.isFinite(rate) && rate >= 0 && rate <= 100) ||
    !Number.isFinite(years) ||
    years <= 0 ||
    !Number.isFinite(paymentsPerYear) ||
    paymentsPerYear <= 0
  ) {
    return null;
  }

  const installmentCount = years * paymentsPerYear;
  const downPaymentAmount = (price * downPaymentRate) / 100;
  const cashDiscountAmount = (price * cashDiscountRate) / 100;
  const installmentBalance = price - downPaymentAmount;
  return {
    price,
    downPaymentRate,
    downPaymentAmount,
    cashDiscountRate,
    cashDiscountAmount,
    cashPrice: price - cashDiscountAmount,
    maintenanceRate,
    maintenanceAmount: (price * maintenanceRate) / 100,
    years,
    paymentsPerYear,
    installmentCount,
    installmentBalance,
    installmentAmount: installmentBalance / installmentCount,
    monthlyInstallment: installmentBalance / (years * 12),
  };
}

function getInstallmentFrequency(paymentsPerYear) {
  if (paymentsPerYear === 12) return "الشهري";
  if (paymentsPerYear === 4) return "الربع سنوي";
  return "لكل دفعة";
}

function formatYears(value) {
  if (value === 1) return "سنة";
  if (value === 2) return "سنتان";
  const suffix =
    Number.isInteger(value) && value >= 3 && value <= 10
      ? "سنوات"
      : "سنة";
  return `${formatNumber(value)} ${suffix}`;
}

function formatInstallmentCount(value) {
  if (value === 1) return "دفعة واحدة";
  if (value === 2) return "دفعتان";
  const suffix = Number.isInteger(value) && value >= 3 && value <= 10 ? "دفعات" : "دفعة";
  return `${formatNumber(value)} ${suffix}`;
}

function getProjectDeliveryDate(project) {
  return project.deliveryDate || "يُرجى تأكيده من الشركة";
}

function addOrbitCards() {
  const orbitContainer = document.querySelector("#project-orbits");
  const cards = projects.slice(0, 6).map((project, index) => {
    const card = document.createElement("span");
    card.className = "orbit-card";
    card.textContent = project.name;
    card.style.setProperty("--delay", `${index * -1.2}s`);
    orbitContainer.append(card);
    return card;
  });

  if (projects.length <= cards.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let nextProjectIndex = cards.length;
  let activeCardIndex = 0;
  let rotationTimeout;

  const scheduleNextSwap = () => {
    if (prefersReducedMotion.matches) return;
    rotationTimeout = window.setTimeout(() => {
      if (!prefersReducedMotion.matches) {
        cards[activeCardIndex].classList.add("orbit-card-falling");
      }
    }, 2800);
  };

  const stopRotation = () => {
    window.clearTimeout(rotationTimeout);
    cards.forEach((card) => card.classList.remove("orbit-card-falling", "orbit-card-dropping"));
  };

  cards.forEach((card) => {
    card.addEventListener("animationend", (event) => {
      if (event.target !== card || prefersReducedMotion.matches) return;

      if (event.animationName === "orbit-card-fall") {
        card.textContent = projects[nextProjectIndex].name;
        nextProjectIndex = (nextProjectIndex + 1) % projects.length;
        card.classList.remove("orbit-card-falling");
        card.classList.add("orbit-card-dropping");
      } else if (event.animationName === "orbit-card-drop") {
        card.classList.remove("orbit-card-dropping");
        activeCardIndex = (activeCardIndex + 1) % cards.length;
        scheduleNextSwap();
      }
    });
  });

  const handleMotionPreferenceChange = () => {
    stopRotation();
    if (!prefersReducedMotion.matches) scheduleNextSwap();
  };

  if (typeof prefersReducedMotion.addEventListener === "function") {
    prefersReducedMotion.addEventListener("change", handleMotionPreferenceChange);
  } else {
    prefersReducedMotion.addListener(handleMotionPreferenceChange);
  }

  scheduleNextSwap();
}

function openProjectPicker() {
  renderProjectOptions(projectSearch.value);
  projectDialog.showModal();
  projectSearch.focus();
}

function renderProjectOptions(query = "") {
  const normalizedQuery = query.trim().toLocaleLowerCase("ar");
  projectOptions.replaceChildren();

  const matches = projects.filter((project) => project.name.toLocaleLowerCase("ar").includes(normalizedQuery));
  if (matches.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-results";
    empty.textContent = "لا يوجد مشروع بهذا الاسم.";
    projectOptions.append(empty);
    return;
  }

  matches.forEach((project) => {
    const option = document.createElement("button");
    option.className = "project-option";
    option.type = "button";
    option.setAttribute("role", "listitem");

    const details = document.createElement("span");
    const name = document.createElement("strong");
    const count = document.createElement("span");
    name.textContent = project.name;
    count.textContent = `${formatNumber(project.units.length)} وحدة`;
    details.append(name, count);

    const arrow = document.createElement("span");
    arrow.className = "project-option-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↙";
    option.append(details, arrow);
    option.addEventListener("click", () => selectProject(project));
    projectOptions.append(option);
  });
}

function showView(view) {
  view.classList.remove("is-entering");
  view.hidden = false;
  requestAnimationFrame(() => view.classList.add("is-entering"));
}

for (const view of [landingView, projectView]) {
  view.addEventListener("animationend", (event) => {
    if (event.target === view && event.animationName === "view-enter") {
      view.classList.remove("is-entering");
    }
  });
}

function renderPaymentPlan(target, project, detailed = false) {
  target.replaceChildren();
  const paymentPlan = project.paymentPlan;
  const unitTerms = getProjectUnitTerms(project);

  const title = document.createElement(detailed ? "p" : "p");
  title.className = detailed ? "eyebrow" : "payment-plan-title";
  title.textContent = "معلومات المشروع والخطة المالية";
  target.append(title);

  const values = [];
  if (paymentPlan && typeof paymentPlan === "object") {
    values.push(
      ["المقدم", paymentPlan.downPaymentRate, "%"],
      ["خصم الكاش", paymentPlan.cashDiscountRate, "%"],
      ["رسوم الصيانة", paymentPlan.maintenanceRate, "%"],
      ["مدة السداد", paymentPlan.years, " سنة"],
      ["عدد الدفعات سنويًا", paymentPlan.paymentsPerYear, " دفعة"],
    );
    if (Array.isArray(paymentPlan.downPaymentAlternatives)) {
      paymentPlan.downPaymentAlternatives.forEach((alternative, index) => {
        values.push([
          `خطة السداد ${index + 1}`,
          `${formatNumber(alternative.downPaymentRate)}% مقدمًا على ${formatYears(alternative.years)} بأقساط ${alternative.paymentsPerYear ? `ربع سنوية ×${Number(alternative.years) * Number(alternative.paymentsPerYear)}` : ""}`.trim(),
          "",
        ]);
      });
    }
  }
  values.push(
    ["نسبة التحميل", formatProjectRate(unitTerms?.loadingRate), ""],
    ["وديعة الصيانة", formatProjectRate(unitTerms?.maintenanceDepositRate), ""],
  );

  values.forEach(([label, value, suffix]) => {
    if (value === undefined || value === null) return;
    const item = document.createElement("div");
    item.className = detailed ? "payment-detail" : "plan-chip";
    const caption = document.createElement("span");
    const displayedValue = document.createElement("strong");
    caption.textContent = label;
    displayedValue.textContent =
      label === "مدة السداد"
        ? formatYears(Number(value))
        : typeof value === "boolean"
          ? value
            ? "نعم"
            : "لا"
          : Number.isFinite(Number(value)) && String(value).trim() !== ""
            ? `${formatNumber(value)}${suffix}`
            : String(value);
    item.append(caption, displayedValue);
    target.append(item);
  });
}

function selectProject(project) {
  selectedProject = project;
  showAllUnits = false;
  projectDialog.close();
  landingView.hidden = true;
  showView(projectView);
  document.querySelector("#project-title").textContent = project.name;
  document.querySelector("#unit-search").value = "";
  document.querySelector("#unit-sort").value = "default";
  renderPaymentPlan(document.querySelector("#payment-plan"), project);
  renderUnitModeControls();
  renderUnits();
  window.scrollTo(0, 0);
}

function isAvailableUnit(unit) {
  return getEffectiveUnitStatus(unit) === "متاحة";
}

function getEffectiveUnitStatus(unit) {
  return pendingStatusChanges.get(unit)?.status || unit.status;
}

function updateDeveloperStatusToolbar() {
  const toolbar = document.querySelector("#developer-status-toolbar");
  const count = pendingStatusChanges.size;
  toolbar.hidden = !developerMode;
  document.querySelector("#developer-change-count").textContent =
    count === 0 ? "0 تعديلات" : `${formatNumber(count)} ${count === 1 ? "تعديل" : "تعديلات"}`;
  document.querySelector("#developer-save-button").disabled = count === 0;
}

function setDeveloperStatusFeedback(message, isError = false) {
  const feedback = document.querySelector("#developer-status-feedback");
  feedback.textContent = message;
  feedback.dataset.state = isError ? "error" : "success";
  feedback.hidden = false;
}

function enterDeveloperMode() {
  developerMode = true;
  document.querySelector("#admin-open-button").classList.add("is-developer-mode");
  document.querySelector("#admin-open-button").title = "المحرر وضع التعديل السريع";
  document.querySelector("#developer-open-button").classList.add("is-active");
  document.querySelector("#developer-open-button").title = "وضع المطور مفعل";
  updateDeveloperStatusToolbar();
  if (selectedProject) renderUnits(true);
}

function exitDeveloperMode() {
  pendingStatusChanges.clear();
  developerMode = false;
  document.querySelector("#admin-open-button").classList.remove("is-developer-mode");
  document.querySelector("#admin-open-button").title = "لوحة التحكم";
  document.querySelector("#developer-open-button").classList.remove("is-active");
  document.querySelector("#developer-open-button").title = "فتح وضع المطور";
  document.querySelector("#developer-status-feedback").hidden = true;
  updateDeveloperStatusToolbar();
  if (selectedProject) renderUnits(true);
}

function renderUnitModeControls() {
  const availableCount = selectedProject.units.filter(isAvailableUnit).length;
  document.querySelector("#project-unit-count").textContent = formatNumber(
    showAllUnits ? selectedProject.units.length : availableCount,
  );
  document.querySelector("#project-unit-count-label").textContent = showAllUnits ? "وحدة مسجلة" : "وحدة متاحة";
  document.querySelector("#units-heading").textContent = showAllUnits ? "كل وحدات المشروع" : "الوحدات المتاحة";
  document.querySelector("#unit-mode-toggle").setAttribute("aria-pressed", String(showAllUnits));
  document.querySelector("#unit-mode-label").textContent = showAllUnits ? "عرض المتاحة فقط" : "عرض كل الوحدات";
  document.querySelector("#unit-mode-count").textContent = formatNumber(
    showAllUnits ? availableCount : selectedProject.units.length,
  );
}

function createUnitCard(unit) {
  const card = document.createElement("div");
  card.className = "unit-card";
  card.setAttribute("role", "button");
  card.tabIndex = 0;
  card.setAttribute("aria-label", `عرض تفاصيل الوحدة ${unit.number} في ${selectedProject.name}`);

  const top = document.createElement("span");
  top.className = "unit-card-top";
  const nameGroup = document.createElement("span");
  const number = document.createElement("strong");
  number.className = "unit-number";
  number.textContent = `وحدة ${unit.number}`;
  const type = document.createElement("span");
  type.className = "unit-type";
  type.textContent = unit.type || "النوع غير موضح";
  nameGroup.append(number, type);

  const effectiveStatus = getEffectiveUnitStatus(unit);
  const status = document.createElement(developerMode && ["متاحة", "محجوزة"].includes(effectiveStatus) ? "button" : "span");
  status.className = `status-pill ${statusClassNames[effectiveStatus] || ""}${developerMode ? " status-edit-button" : ""}`;
  status.textContent = effectiveStatus || "الحالة غير موضحة";
  if (developerMode && ["متاحة", "محجوزة"].includes(effectiveStatus)) {
    status.type = "button";
    status.title = effectiveStatus === "متاحة" ? "تحويل إلى محجوزة" : "إرجاع إلى متاحة";
    status.addEventListener("click", (event) => {
      event.stopPropagation();
      const currentStatus = getEffectiveUnitStatus(unit);
      const nextStatus = currentStatus === "متاحة" ? "محجوزة" : "متاحة";
      if (nextStatus === unit.status) {
        pendingStatusChanges.delete(unit);
      } else {
        pendingStatusChanges.set(unit, {
          unit,
          project: selectedProject,
          originalStatus: unit.status,
          status: nextStatus,
        });
      }
      setDeveloperStatusFeedback("", false);
      updateDeveloperStatusToolbar();
      renderUnits(true);
    });
  }
  top.append(nameGroup, status);

  const meta = document.createElement("span");
  meta.className = "unit-card-meta";
  [
    ["المساحة", `${formatNumber(unit.area)} م²`],
    ["المبنى", unit.building || "غير موضح"],
    ["الدور", unit.floor || "غير موضح"],
    ["الإطلالة", formatView(unit.view)],
    ["السعر قبل الخصم", formatPrice(unit.price)],
  ].forEach(([label, value], index) => {
    const item = document.createElement("span");
    const itemLabel = document.createElement("span");
    const itemValue = document.createElement("strong");
    if (index === 3) itemValue.className = "unit-card-price";
    itemLabel.textContent = label;
    itemValue.textContent = value;
    item.append(itemLabel, itemValue);
    meta.append(item);
  });

  card.append(top, meta);
  card.addEventListener("click", () => openUnitDetails(unit));
  card.addEventListener("keydown", (event) => {
    if (event.target !== card) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openUnitDetails(unit);
    }
  });
  return card;
}

function appendNextUnitBatch() {
  const grid = document.querySelector("#units-grid");
  const sentinel = grid.querySelector(".unit-load-sentinel");
  if (!sentinel || unitRenderLimit >= visibleUnitMatches.length) return;

  const nextLimit = Math.min(unitRenderLimit + UNIT_PAGE_SIZE, visibleUnitMatches.length);
  const batch = document.createDocumentFragment();
  for (let index = unitRenderLimit; index < nextLimit; index += 1) {
    batch.append(createUnitCard(visibleUnitMatches[index]));
  }
  grid.insertBefore(batch, sentinel);
  unitRenderLimit = nextLimit;
  if (unitRenderLimit === visibleUnitMatches.length) {
    unitLoadObserver?.unobserve(sentinel);
    sentinel.remove();
  }
}

function scheduleUnitBatchLoad() {
  if (unitLoadFrame !== null) return;
  unitLoadFrame = requestAnimationFrame(() => {
    unitLoadFrame = null;
    const sentinel = document.querySelector("#units-grid .unit-load-sentinel");
    if (sentinel && sentinel.getBoundingClientRect().top <= window.innerHeight + 600) {
      appendNextUnitBatch();
    }
  });
}

function renderUnits(preserveVisibleCount = false) {
  const grid = document.querySelector("#units-grid");
  const previousRenderLimit = unitRenderLimit;
  const query = document.querySelector("#unit-search").value.trim().toLocaleLowerCase("ar");
  const matches = selectedProject.units.filter((unit) => {
    const searchable = [unit.number, unit.building, unit.type, unit.view, unit.floor, getEffectiveUnitStatus(unit), unit.area]
      .filter((value) => value !== undefined && value !== null)
      .join(" ")
      .toLocaleLowerCase("ar");
    return searchable.includes(query) && (showAllUnits || isAvailableUnit(unit));
  });
  const sortOptions = {
    "area-asc": { field: "area", direction: 1 },
    "area-desc": { field: "area", direction: -1 },
    "price-asc": { field: "price", direction: 1 },
    "price-desc": { field: "price", direction: -1 },
  };
  const sort = sortOptions[document.querySelector("#unit-sort").value];
  if (sort) {
    matches.sort((first, second) => {
      const firstValue = Number(first[sort.field]);
      const secondValue = Number(second[sort.field]);
      const hasFirstValue = Number.isFinite(firstValue) && firstValue > 0;
      const hasSecondValue = Number.isFinite(secondValue) && secondValue > 0;
      if (!hasFirstValue || !hasSecondValue) {
        return hasFirstValue === hasSecondValue ? 0 : hasFirstValue ? -1 : 1;
      }
      return (firstValue - secondValue) * sort.direction;
    });
  }

  const previousSentinel = grid.querySelector(".unit-load-sentinel");
  if (previousSentinel) unitLoadObserver?.unobserve(previousSentinel);
  grid.replaceChildren();
  visibleUnitMatches = matches;
  unitRenderLimit = 0;
  document.querySelector("#unit-results-count").textContent = showAllUnits
    ? `${formatNumber(matches.length)} من ${formatNumber(selectedProject.units.length)} وحدة`
    : `${formatNumber(matches.length)} وحدة متاحة`;
  if (matches.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-results";
    empty.textContent = showAllUnits
      ? "لا توجد وحدات مطابقة لبحثك."
      : "لا توجد وحدات متاحة مطابقة؛ اعرض كل الوحدات لرؤية بقية الحالات.";
    grid.append(empty);
    return;
  }

  const sentinel = document.createElement("div");
  sentinel.className = "unit-load-sentinel";
  sentinel.setAttribute("aria-hidden", "true");
  grid.append(sentinel);

  const initialLimit = preserveVisibleCount ? previousRenderLimit : UNIT_PAGE_SIZE;
  while (unitRenderLimit < Math.min(initialLimit, matches.length)) {
    appendNextUnitBatch();
  }
  const remainingSentinel = grid.querySelector(".unit-load-sentinel");
  if (remainingSentinel && unitLoadObserver) {
    unitLoadObserver.observe(remainingSentinel);
  } else if (remainingSentinel) {
    scheduleUnitBatchLoad();
  }
}

if ("IntersectionObserver" in window) {
  unitLoadObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting
      && entry.target === document.querySelector("#units-grid .unit-load-sentinel"))) {
      appendNextUnitBatch();
    }
  }, { rootMargin: "600px 0px" });
} else {
  window.addEventListener("scroll", scheduleUnitBatchLoad, { passive: true });
  window.addEventListener("resize", scheduleUnitBatchLoad);
}

function addFact(label, value, isPrice = false) {
  const fact = document.createElement("div");
  fact.className = `fact-card${isPrice ? " fact-price" : ""}`;
  const caption = document.createElement("span");
  const detail = document.createElement("strong");
  caption.textContent = label;
  detail.textContent = value === undefined || value === null || value === "" ? "غير متوفر في البيانات المحلية" : String(value);
  fact.append(caption, detail);
  unitFacts.append(fact);
}

function getUnitPlanImage(project, unit) {
  const projectImages = planImages[project.id];
  const normalizedNumber = normalizeUnitNumber(unit.number);
  const directEntry = projectImages
    ? Object.entries(projectImages).find(
        ([unitNumber]) => normalizeUnitNumber(unitNumber) === normalizedNumber,
      )
    : null;
  const directPath = directEntry?.[1];
  if (directPath) return { path: directPath, reusedByArea: false };

  const area = Number(unit.area);
  const areaPath = Number.isFinite(area) && area > 0 ? planImagesByArea.get(project.id)?.get(area) : null;
  return { path: areaPath || null, reusedByArea: Boolean(areaPath) };
}

function openUnitDetails(unit) {
  activeUnit = unit;
  unitPlanImage.classList.remove("is-expanded");
  unitPlanImage.setAttribute("aria-expanded", "false");
  const planImage = getUnitPlanImage(selectedProject, unit);
  activePlanImagePath = planImage.path;
  const unitTerms = getProjectUnitTerms(selectedProject);
  const netArea = calculateNetArea(unit.area, unitTerms?.loadingRate);
  const netAreaValue =
    netArea !== null
      ? `${formatNumber(netArea)} م²`
      : isValidProjectRate(unitTerms?.loadingRate)
        ? "غير متوفرة في البيانات المحلية"
        : "بانتظار نسبة التحميل";
  unitActionFeedback.hidden = true;
  unitActionFeedback.textContent = "";
  unitMessagePreview.hidden = true;
  unitMessagePreview.value = "";
  unitPlanAction.hidden = true;
  document.querySelector("#unit-dialog-title").textContent = `${selectedProject.name} · وحدة ${unit.number}`;
  unitFacts.replaceChildren();
  [
    ["المشروع", selectedProject.name],
    ["رقم الوحدة", unit.number],
    ["الحالة", unit.status],
    ["نوع الوحدة", unit.type],
    ["المساحة الإجمالية", Number.isFinite(Number(unit.area)) && Number(unit.area) > 0 ? `${formatNumber(unit.area)} م²` : null],
    ["نسبة التحميل", formatProjectRate(unitTerms?.loadingRate)],
    ["صافي المساحة بعد التحميل", netAreaValue],
    ["وديعة الصيانة", formatProjectRate(unitTerms?.maintenanceDepositRate)],
    ["المبنى", unit.building],
    ["الدور", unit.floor],
    ["الإطلالة", formatView(unit.view)],
    ["سعر المتر", Number.isFinite(Number(unit.meterPrice)) ? formatPrice(unit.meterPrice) : null],
    ["السعر الإجمالي قبل الخصم", Number.isFinite(Number(unit.price)) ? formatPrice(unit.price) : null],
  ].forEach(([label, value]) => addFact(label, value, label === "السعر الإجمالي قبل الخصم"));
  renderUnitPaymentDetails(unitPaymentDetails, selectedProject, unit);

  unitPlanImage.hidden = true;
  unitPlanReuseNote.hidden = true;
  planUnavailable.hidden = Boolean(activePlanImagePath);
  unitPlanImage.onload = () => {
    const aspectRatio = unitPlanImage.naturalWidth / unitPlanImage.naturalHeight;
    unitPlanImage.dataset.orientation =
      aspectRatio >= 1.12 ? "wide" : aspectRatio < 0.9 ? "portrait" : "square";
    unitPlanImage.hidden = false;
    unitPlanReuseNote.hidden = !planImage.reusedByArea;
    planUnavailable.hidden = true;
    unitPlanAction.hidden = false;
  };
  unitPlanImage.onerror = () => {
    unitPlanImage.hidden = true;
    unitPlanReuseNote.hidden = true;
    planUnavailable.hidden = false;
    unitPlanAction.hidden = true;
  };
  if (activePlanImagePath) {
    unitPlanImage.src = activePlanImagePath;
    unitPlanImage.alt = `المخطط والتصميم الهندسي للوحدة ${unit.number} في ${selectedProject.name}`;
  } else {
    unitPlanImage.removeAttribute("src");
    unitPlanImage.alt = "";
  }
  unitDialog.showModal();
}

function renderUnitPaymentDetails(target, project, unit) {
  target.replaceChildren();
  const title = document.createElement("p");
  title.className = "eyebrow";
  title.textContent = "تفاصيل السداد لهذه الوحدة";
  target.append(title);

  const summary = calculateUnitPayment(unit, project.paymentPlan);
  if (!summary) {
    const unavailable = document.createElement("p");
    unavailable.className = "payment-calculation-note";
    unavailable.textContent = "تعذر حساب تفاصيل السداد؛ راجع سعر الوحدة وخطة المشروع المسجلة.";
    target.append(unavailable);
  } else {
    const details = [
      [`مقدم الوحدة (${formatNumber(summary.downPaymentRate)}%)`, formatPrice(summary.downPaymentAmount)],
      [`سعر الكاش بعد خصم ${formatNumber(summary.cashDiscountRate)}%`, formatPrice(summary.cashPrice)],
      [`قيمة خصم الكاش (${formatNumber(summary.cashDiscountRate)}%)`, formatPrice(summary.cashDiscountAmount)],
      ["المتبقي للتقسيط بعد المقدم", formatPrice(summary.installmentBalance)],
      [
        "القسط الشهري",
        formatPrice(summary.monthlyInstallment),
      ],
      ["مدة السداد", formatYears(summary.years)],
    ];
    if (summary.maintenanceRate > 0) {
      details.push([
        `رسوم الصيانة (${formatNumber(summary.maintenanceRate)}%)`,
        formatPrice(summary.maintenanceAmount),
      ]);
    }

    details.forEach(([label, value]) => {
      const item = document.createElement("div");
      item.className = "payment-detail";
      const caption = document.createElement("span");
      const displayedValue = document.createElement("strong");
      caption.textContent = label;
      displayedValue.textContent = value;
      item.append(caption, displayedValue);
      target.append(item);
    });

  }

  const delivery = document.createElement("div");
  delivery.className = "payment-detail payment-delivery";
  const deliveryCaption = document.createElement("span");
  const deliveryValue = document.createElement("strong");
  deliveryCaption.textContent = "موعد تسليم المشروع";
  deliveryValue.textContent = getProjectDeliveryDate(project);
  delivery.append(deliveryCaption, deliveryValue);
  target.append(delivery);
}

function buildUnitMessage(project, unit) {
  const hasNumber = (value) =>
    value !== undefined &&
    value !== null &&
    String(value).trim() !== "" &&
    Number.isFinite(Number(value));
  const displayValue = (value) =>
    value !== undefined && value !== null && String(value).trim() !== ""
      ? String(value)
      : "غير متوفر في البيانات المحلية";
  const unitTerms = getProjectUnitTerms(project);
  const netArea = calculateNetArea(unit.area, unitTerms?.loadingRate);
  const netAreaValue =
    netArea !== null
      ? `${formatNumber(netArea)} م²`
      : isValidProjectRate(unitTerms?.loadingRate)
        ? "غير متوفرة في البيانات المحلية"
        : "بانتظار نسبة التحميل";
  const details = [
    ["🏗️", "المشروع", displayValue(project.name)],
    ["🔢", "رقم الوحدة", displayValue(unit.number)],
    ["🔖", "الحالة", displayValue(unit.status)],
    ["🏠", "نوع الوحدة", displayValue(unit.type)],
    ["📐", "المساحة الإجمالية", hasNumber(unit.area) && Number(unit.area) > 0 ? `${formatNumber(unit.area)} م²` : "غير متوفرة في البيانات المحلية"],
    ["📊", "نسبة التحميل", formatProjectRate(unitTerms?.loadingRate)],
    ["📏", "صافي المساحة بعد التحميل", netAreaValue],
    ["🧰", "وديعة الصيانة", formatProjectRate(unitTerms?.maintenanceDepositRate)],
    ["🏢", "المبنى", displayValue(unit.building)],
    ["🪜", "الطابق", unit.floor === "غير موضح في النص" ? "غير محدد" : displayValue(unit.floor)],
    ["🌅", "الإطلالة", formatView(unit.view)],
    ["📏", "سعر المتر", hasNumber(unit.meterPrice) && Number(unit.meterPrice) > 0 ? formatPrice(unit.meterPrice) : "غير متوفر في البيانات المحلية"],
    ["🚚", "موعد تسليم المشروع", getProjectDeliveryDate(project)],
  ];
  const summary = calculateUnitPayment(unit, project.paymentPlan);
  const price = summary
    ? formatPrice(summary.price)
    : hasNumber(unit.price) && Number(unit.price) > 0
      ? formatPrice(unit.price)
      : "غير متوفر في البيانات المحلية";
  const paymentDetails = summary
    ? [
        `💳 *مقدم الوحدة (${formatNumber(summary.downPaymentRate)}%):* ${formatPrice(summary.downPaymentAmount)}`,
        `📉 *خصم الكاش (${formatNumber(summary.cashDiscountRate)}%):* ${formatPrice(summary.cashDiscountAmount)}`,
        `💰 *سعر الكاش بعد الخصم:* ${formatPrice(summary.cashPrice)}`,
        `🧾 *المتبقي للتقسيط بعد المقدم:* ${formatPrice(summary.installmentBalance)}`,
        `📅 *القسط الشهري:* ${formatPrice(summary.monthlyInstallment)}`,
        `🛠️ *رسوم الصيانة (${formatNumber(summary.maintenanceRate)}%):* ${formatPrice(summary.maintenanceAmount)}`,
        `⏳ *مدة السداد:* ${formatYears(summary.years)}`,
      ]
    : ["⚠️ تعذر حساب تفاصيل السداد؛ راجع سعر الوحدة وخطة المشروع المسجلة."];

  return [
    "🏘️ *EL KARMA | تفاصيل الوحدة*",
    "━━━━━━━━━━━━━━━━━━━━",
    ...details.map(([icon, label, value]) => `${icon} *${label}:* ${value}`),
    "",
    "💳 *خطة السداد*",
    "━━━━━━━━━━━━━━━━━━━━",
    `💵 *سعر الوحدة قبل الخصم:* ${price}`,
    ...paymentDetails,
    "",
    "⚠️ الأسعار والتوافر يخضعان للتأكيد وقت الحجز.",
  ].join("\n");
}

function setUnitActionFeedback(message, isError = false) {
  unitActionFeedback.textContent = message;
  unitActionFeedback.dataset.state = isError ? "error" : "success";
  unitActionFeedback.hidden = false;
}

function showUnitMessageForManualCopy(message) {
  unitMessagePreview.value = message;
  unitMessagePreview.hidden = false;
  unitMessagePreview.focus();
  unitMessagePreview.select();
}

function isDefinedShareValue(value) {
  if (value === undefined || value === null || value === "") return false;
  const normalized = String(value).trim();
  return ![
    "غير محدد",
    "غير محددة",
    "غير موضح",
    "غير موضحة",
    "غير موضح في النص",
    "غير موضحة في النص",
    "غير محدد في النص",
    "غير محددة في النص",
    "غير متوفر",
    "غير متوفر في البيانات المحلية",
  ].includes(normalized);
}

function loadSheetImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function drawSheetCard(context, x, y, width, height, label, value, goldValue = false) {
  context.beginPath();
  context.moveTo(x + 10, y);
  context.arcTo(x + width, y, x + width, y + height, 10);
  context.arcTo(x + width, y + height, x, y + height, 10);
  context.arcTo(x, y + height, x, y, 10);
  context.arcTo(x, y, x + width, y, 10);
  context.closePath();
  context.fillStyle = goldValue ? "rgba(211, 181, 116, 0.075)" : "rgba(255, 255, 255, 0.035)";
  context.fill();
  context.strokeStyle = goldValue ? "rgba(211, 181, 116, 0.22)" : "rgba(221, 211, 182, 0.16)";
  context.stroke();
  context.textAlign = "center";
  context.fillStyle = "#9fa79b";
  context.font = "500 21px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  context.fillText(label, x + width / 2, y + 38);
  context.fillStyle = goldValue ? "#d3b574" : "#f2f0e9";
  fitSheetText(context, String(value), width - 24, 27, 18, "700");
  context.fillText(value, x + width / 2, y + 80);
}

function fitSheetText(context, text, maxWidth, startSize, minimumSize, weight = "600") {
  let size = startSize;
  while (size > minimumSize) {
    context.font = `${weight} ${size}px 'IBM Plex Sans Arabic', Tahoma, sans-serif`;
    if (context.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

async function createUnitShareSheet(project, unit) {
  const canvas = document.createElement("canvas");
  canvas.width = 2400;
  canvas.height = 1697;
  const context = canvas.getContext("2d");
  context.direction = "rtl";
  context.fillStyle = "#0d1711";
  context.fillRect(0, 0, canvas.width, canvas.height);

  const brandImage = await loadSheetImage("assets/brand/el-karma-mark.png");
  const summary = calculateUnitPayment(unit, project.paymentPlan);

  context.fillStyle = "#131f18";
  context.fillRect(0, 0, canvas.width, 210);
  context.fillStyle = "#d3b574";
  context.fillRect(70, 55, 8, 100);

  if (brandImage) context.drawImage(brandImage, 110, 55, 115, 115);
  context.textAlign = "left";
  context.fillStyle = "#f2f0e9";
  context.font = "700 38px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  context.fillText("EL KARMA", 255, 103);
  context.fillStyle = "#9fa79b";
  context.font = "500 22px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  context.fillText("PROJECTS DIRECTORY", 255, 142);

  context.textAlign = "right";
  context.fillStyle = "#f2f0e9";
  context.font = "700 58px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  context.fillText(`وحدة ${unit.number}`, 2330, 105);
  context.fillStyle = "#d3b574";
  context.font = "700 28px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  fitSheetText(context, project.name, 760, 28, 18, "700");
  context.fillText(project.name, 2330, 150);
  if (isDefinedShareValue(unit.status)) {
    context.fillStyle = "#9fb091";
    context.font = "600 20px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
    context.fillText(unit.status, 2330, 184);
  }

  const planBox = { x: 70, y: 250, width: 1050, height: 1235 };
  context.fillStyle = "#f7f7f3";
  context.beginPath();
  context.roundRect(planBox.x, planBox.y, planBox.width, planBox.height, 18);
  context.fill();
  context.strokeStyle = "rgba(211, 181, 116, 0.55)";
  context.lineWidth = 3;
  context.stroke();

  context.textAlign = "right";
  context.fillStyle = "#d3b574";
  context.font = "700 30px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  context.fillText("المخطط الهندسي", 1120, 230);

  const planImage = activePlanImagePath ? await loadSheetImage(activePlanImagePath) : null;
  if (planImage) {
    const innerWidth = planBox.width - 70;
    const innerHeight = planBox.height - 70;
    const scale = Math.min(innerWidth / planImage.naturalWidth, innerHeight / planImage.naturalHeight);
    const width = planImage.naturalWidth * scale;
    const height = planImage.naturalHeight * scale;
    context.drawImage(
      planImage,
      planBox.x + (planBox.width - width) / 2,
      planBox.y + (planBox.height - height) / 2,
      width,
      height,
    );
  } else {
    context.textAlign = "center";
    context.fillStyle = "#7d887e";
    context.font = "700 34px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
    context.fillText("المخطط غير متوفر", planBox.x + planBox.width / 2, planBox.y + planBox.height / 2);
  }

  context.textAlign = "right";
  context.fillStyle = "#d3b574";
  context.font = "700 30px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  context.fillText("بيانات الوحدة", 2330, 250);

  const basicFacts = [
    ["المشروع", project.name],
    ["رقم الوحدة", unit.number],
    ["الحالة", unit.status],
    ["نوع الوحدة", isDefinedShareValue(unit.type) ? unit.type : null],
    ["المساحة الإجمالية", Number.isFinite(Number(unit.area)) ? `${formatNumber(unit.area)} م²` : null],
    ["المبنى", isDefinedShareValue(unit.building) ? unit.building : null],
    ["الدور", isDefinedShareValue(unit.floor) ? unit.floor : null],
    ["الإطلالة", isDefinedShareValue(unit.view) ? formatView(unit.view) : null],
    ["سعر المتر", Number.isFinite(Number(unit.meterPrice)) ? formatPrice(unit.meterPrice) : null],
    ["السعر قبل الخصم", summary ? formatPrice(summary.price) : null],
  ].filter(([, value]) => isDefinedShareValue(value));

  const cardWidth = 380;
  const cardHeight = 118;
  const cardGapX = 18;
  const cardGapY = 14;
  basicFacts.forEach(([label, value], index) => {
    const column = index % 3;
    const row = Math.floor(index / 3);
    const cardRight = 2330 - column * (cardWidth + cardGapX);
    const cardX = cardRight - cardWidth;
    drawSheetCard(context, cardX, 278 + row * (cardHeight + cardGapY), cardWidth, cardHeight, label, value, label === "السعر قبل الخصم");
  });

  context.fillStyle = "#d3b574";
  context.font = "700 30px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  context.textAlign = "right";
  context.fillText("خطة السداد", 2330, 830);

  const paymentFacts = summary ? [
    ["المقدم", `${formatNumber(summary.downPaymentRate)}%`],
    ["مقدم الوحدة", formatPrice(summary.downPaymentAmount)],
    ["خصم الكاش", `${formatNumber(summary.cashDiscountRate)}%`],
    ["سعر الكاش", formatPrice(summary.cashPrice)],
    ["مدة السداد", formatYears(summary.years)],
    ["القسط الشهري", formatPrice(summary.installmentBalance / (summary.years * 12))],
    ["رسوم الصيانة", summary.maintenanceRate > 0 ? formatPrice(summary.maintenanceAmount) : null],
    ["تاريخ التسليم", getProjectDeliveryDate(project)],
  ].filter(([, value]) => isDefinedShareValue(value)) : [];

  paymentFacts.forEach(([label, value], index) => {
    const column = index % 3;
    const row = Math.floor(index / 3);
    const cardRight = 2330 - column * (380 + 18);
    const cardX = cardRight - 380;
    drawSheetCard(context, cardX, 858 + row * 132, 380, 118, label, value, true);
  });

  return canvas;
}

async function openUnitShareSheet() {
  if (!selectedProject || !activeUnit) return;
  sheetShareStatus.textContent = "";
  const canvas = await createUnitShareSheet(selectedProject, activeUnit);
  unitSheetBlob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png", 1));
  if (!unitSheetBlob) {
    sheetShareStatus.textContent = "تعذر إنشاء صورة الوحدة.";
    unitSheetDialog.showModal();
    return;
  }
  if (unitSheetUrl) URL.revokeObjectURL(unitSheetUrl);
  unitSheetUrl = URL.createObjectURL(unitSheetBlob);
  unitSheetImage.src = unitSheetUrl;
  unitPdfBlob = null;
  if (unitPdfUrl) {
    URL.revokeObjectURL(unitPdfUrl);
    unitPdfUrl = null;
  }
  const downloadButton = document.querySelector("#download-unit-sheet");
  const shareButton = document.querySelector("#share-unit-sheet");
  downloadButton.disabled = true;
  shareButton.disabled = true;
  unitSheetDialog.showModal();
  sheetShareStatus.textContent = "جارٍ تجهيز ملف المشاركة...";
  try {
    await createUnitPdf(canvas);
    downloadButton.disabled = !unitPdfBlob;
    shareButton.disabled = !unitPdfBlob;
    sheetShareStatus.textContent = "";
  } catch {
    sheetShareStatus.textContent = "تعذر تحميل PDF؛ أغلق النافذة وحاول مرة أخرى.";
  }
}

async function shareUnitDetails() {
  await openUnitShareSheet();
}

function loadJsPDF() {
  if (window.jspdf?.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
  if (pdfLibraryPromise) return pdfLibraryPromise;

  pdfLibraryPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL("node_modules/jspdf/dist/jspdf.umd.min.js", window.location.href).href;
    script.async = true;
    script.onload = () => {
      if (window.jspdf?.jsPDF) {
        resolve(window.jspdf.jsPDF);
      } else {
        pdfLibraryPromise = null;
        reject(new Error("PDF library did not initialize."));
      }
    };
    script.onerror = () => {
      pdfLibraryPromise = null;
      reject(new Error("PDF library could not be loaded."));
    };
    document.head.append(script);
  });

  return pdfLibraryPromise;
}

async function createUnitPdf(canvas) {
  const JsPDF = await loadJsPDF();
  const pdf = new JsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });
  const imageData = canvas.toDataURL("image/png", 1);
  pdf.addImage(imageData, "PNG", 0, 0, 297, 210);
  unitPdfBlob = pdf.output("blob");
  if (unitPdfUrl) URL.revokeObjectURL(unitPdfUrl);
  unitPdfUrl = URL.createObjectURL(unitPdfBlob);
}

function downloadUnitShareSheet() {
  if (!unitPdfUrl || !activeUnit) return;
  const safeNumber = String(activeUnit.number).replace(/[^a-z0-9_-]/gi, "-");
  const link = document.createElement("a");
  link.href = unitPdfUrl;
  link.download = `${safeNumber}.pdf`;
  document.body.append(link);
  link.click();
  link.remove();
  sheetShareStatus.textContent = `تم تجهيز ملف الوحدة ${safeNumber}.pdf للتنزيل.`;
}

async function shareUnitShareSheet() {
  if (!unitPdfBlob || !selectedProject || !activeUnit) return;
  const safeNumber = String(activeUnit.number).replace(/[^a-z0-9_-]/gi, "-");
  const file = new File([unitPdfBlob], `${safeNumber}.pdf`, { type: "application/pdf" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: `تفاصيل وحدة ${activeUnit.number} - ${selectedProject.name}`,
      });
      sheetShareStatus.textContent = "تم فتح المشاركة.";
      return;
    } catch (error) {
      if (error?.name === "AbortError") {
        sheetShareStatus.textContent = "تم إلغاء المشاركة.";
        return;
      }
    }
  }
  downloadUnitShareSheet();
  sheetShareStatus.textContent = "المشاركة المباشرة غير مدعومة؛ تم تنزيل ملف PDF.";
}

function triggerUnitPlanDownload(url, filename) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();
}

function getUnitPlanFilename(project, unit, imagePath) {
  const extension = imagePath.match(/\.([a-z0-9]+)(?:[?#].*)?$/i)?.[1] || "jpg";
  return `el-karma-${project.id}-unit-${unit.number}.${extension}`;
}

async function shareUnitPlan() {
  if (!selectedProject || !activeUnit || !activePlanImagePath) return;

  const filename = getUnitPlanFilename(selectedProject, activeUnit, activePlanImagePath);
  if (window.location.protocol === "file:") {
    triggerUnitPlanDownload(activePlanImagePath, filename);
    setUnitActionFeedback("بدأ تنزيل المخطط؛ ستجده في التنزيلات لإرفاقه عند المشاركة.");
    return;
  }

  try {
    const response = await fetch(activePlanImagePath);
    if (!response.ok) throw new Error(`Plan image request failed: ${response.status}`);
    const blob = await response.blob();
    if (typeof File === "function") {
      const file = new File([blob], filename, { type: blob.type || "image/jpeg" });
      if (
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            files: [file],
            title: `${selectedProject.name} · وحدة ${activeUnit.number}`,
            text: `مخطط ${selectedProject.name} - الوحدة ${activeUnit.number}`,
          });
          setUnitActionFeedback("تم فتح قائمة مشاركة المخطط.");
        } catch (error) {
          if (error.name === "AbortError") {
            setUnitActionFeedback("تم إلغاء مشاركة المخطط.");
            return;
          }
          throw error;
        }
        return;
      }
    }

    const downloadUrl = URL.createObjectURL(blob);
    triggerUnitPlanDownload(downloadUrl, filename);
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);
    setUnitActionFeedback("المشاركة المباشرة للصور غير مدعومة؛ بدأ تنزيل المخطط لإرفاقه يدويًا.");
  } catch (error) {
    const detail = error instanceof Error ? ` (${error.message})` : "";
    setUnitActionFeedback(`تعذر تجهيز المخطط للمشاركة أو التنزيل${detail}. أعد تحميل الصفحة وحاول مرة أخرى.`, true);
  }
}

function returnToHome() {
  selectedProject = null;
  activeUnit = null;
  activePlanImagePath = null;
  projectView.hidden = true;
  showView(landingView);
  document.querySelector("#project-picker-trigger").focus();
  window.scrollTo(0, 0);
}

function closeDialogOnBackdrop(dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

document.querySelector("#landing-project-count").textContent = formatNumber(projects.length);
document.querySelector("#landing-unit-count").textContent = formatNumber(
  projects.reduce((total, project) => total + project.units.length, 0),
);
addOrbitCards();
document.querySelector("#project-picker-trigger").addEventListener("click", openProjectPicker);
projectSearch.addEventListener("input", () => renderProjectOptions(projectSearch.value));
projectDialog.addEventListener("close", () => { projectSearch.value = ""; });
document.querySelectorAll("[data-close-project]").forEach((button) => button.addEventListener("click", () => projectDialog.close()));
document.querySelectorAll("[data-close-unit]").forEach((button) => button.addEventListener("click", () => unitDialog.close()));
document.querySelector("#back-to-home").addEventListener("click", returnToHome);

const adminDialog = document.querySelector("#admin-dialog");
const adminLoginForm = document.querySelector("#admin-login-form");
const adminEditor = document.querySelector("#admin-editor");
const adminProjectSelect = document.querySelector("#admin-project-select");
const adminUnitSelect = document.querySelector("#admin-unit-select");
let editingProjectIndex = 0;
let editingUnitIndex = 0;

document.querySelector("#admin-open-button").addEventListener("click", () => {
  if (developerMode) {
    openAdminEditor();
  }
  adminDialog.showModal();
});
document.querySelector("#developer-open-button").addEventListener("click", async () => {
  if (developerMode) {
    document.querySelector("#developer-status-toolbar").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  try {
    const response = await fetch("/api/admin/status", { cache: "no-store" });
    const status = await response.json();
    if (response.ok && status.authorized) {
      enterDeveloperMode();
      if (selectedProject) {
        document.querySelector("#developer-status-toolbar").scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        openProjectPicker();
      }
      return;
    }
  } catch {}

  adminLoginForm.hidden = false;
  adminEditor.hidden = true;
  adminDialog.showModal();
  document.querySelector("#admin-password").focus();
});
document.querySelector("[data-close-admin]").addEventListener("click", () => adminDialog.close());
closeDialogOnBackdrop(adminDialog);

function setAdminFeedback(message, isError = false) {
  const target = document.querySelector("#admin-editor-feedback");
  target.textContent = message;
  target.dataset.state = isError ? "error" : "success";
  target.hidden = false;
}

function fillProjectSelect() {
  adminProjectSelect.replaceChildren();
  projects.forEach((project, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = project.name;
    adminProjectSelect.append(option);
  });
}

function fillUnitSelect() {
  const project = projects[editingProjectIndex];
  adminUnitSelect.replaceChildren();
  project.units.forEach((unit, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `${unit.number} — ${unit.area || "-"} م²`;
    adminUnitSelect.append(option);
  });
  editingUnitIndex = Math.min(editingUnitIndex, project.units.length - 1);
  adminUnitSelect.value = String(Math.max(editingUnitIndex, 0));
}

function fillProjectForm() {
  const project = projects[editingProjectIndex];
  const payment = project.paymentPlan || {};
  const unitTerms = getProjectUnitTerms(project);
  document.querySelector("#admin-project-name").value = project.name || "";
  document.querySelector("#admin-down-payment").value = payment.downPaymentRate ?? "";
  document.querySelector("#admin-cash-discount").value = payment.cashDiscountRate ?? "";
  document.querySelector("#admin-maintenance-rate").value = payment.maintenanceRate ?? "";
  document.querySelector("#admin-years").value = payment.years ?? "";
  document.querySelector("#admin-payments-per-year").value = payment.paymentsPerYear ?? "";
  document.querySelector("#admin-loading-rate").value = unitTerms.loadingRate ?? "";
  document.querySelector("#admin-maintenance-deposit").value = unitTerms.maintenanceDepositRate ?? "";
}

function fillUnitForm() {
  const unit = projects[editingProjectIndex].units[editingUnitIndex];
  if (!unit) return;
  [
    ["#admin-unit-number", "number"],
    ["#admin-unit-area", "area"],
    ["#admin-unit-type", "type"],
    ["#admin-unit-floor", "floor"],
    ["#admin-unit-building", "building"],
    ["#admin-unit-view", "view"],
    ["#admin-unit-meter-price", "meterPrice"],
    ["#admin-unit-price", "price"],
  ].forEach(([selector, field]) => {
    document.querySelector(selector).value = unit[field] ?? "";
  });
  document.querySelector("#admin-unit-status").value = unit.status || "متاحة";
}

function openAdminEditor() {
  adminLoginForm.hidden = true;
  adminEditor.hidden = false;
  fillProjectSelect();
  fillUnitSelect();
  fillProjectForm();
  fillUnitForm();
}

adminLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const feedback = document.querySelector("#admin-login-feedback");
  feedback.hidden = true;
  try {
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: document.querySelector("#admin-password").value }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "تعذر تسجيل الدخول.");
    enterDeveloperMode();
    openAdminEditor();
  } catch (error) {
    feedback.textContent = error.message;
    feedback.dataset.state = "error";
    feedback.hidden = false;
  }
});

adminProjectSelect.addEventListener("change", () => {
  editingProjectIndex = Number(adminProjectSelect.value);
  editingUnitIndex = 0;
  fillUnitSelect();
  fillProjectForm();
  fillUnitForm();
});

adminUnitSelect.addEventListener("change", () => {
  editingUnitIndex = Number(adminUnitSelect.value);
  fillUnitForm();
});

document.querySelector("#admin-project-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const project = projects[editingProjectIndex];
  project.name = document.querySelector("#admin-project-name").value.trim();
  project.loadingRate = Number(document.querySelector("#admin-loading-rate").value);
  project.maintenanceDepositRate = Number(document.querySelector("#admin-maintenance-deposit").value);
  project.paymentPlan = {
    ...(project.paymentPlan || {}),
    downPaymentRate: Number(document.querySelector("#admin-down-payment").value),
    cashDiscountRate: Number(document.querySelector("#admin-cash-discount").value),
    maintenanceRate: Number(document.querySelector("#admin-maintenance-rate").value),
    years: Number(document.querySelector("#admin-years").value),
    paymentsPerYear: Number(document.querySelector("#admin-payments-per-year").value),
  };
  await saveProjectsFromAdmin();
  fillProjectSelect();
  adminProjectSelect.value = String(editingProjectIndex);
});

document.querySelector("#admin-unit-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const unit = projects[editingProjectIndex].units[editingUnitIndex];
  unit.number = document.querySelector("#admin-unit-number").value.trim();
  unit.area = Number(document.querySelector("#admin-unit-area").value);
  unit.type = document.querySelector("#admin-unit-type").value.trim();
  unit.status = document.querySelector("#admin-unit-status").value;
  unit.floor = document.querySelector("#admin-unit-floor").value.trim();
  unit.building = document.querySelector("#admin-unit-building").value.trim();
  unit.view = document.querySelector("#admin-unit-view").value.trim();
  unit.meterPrice = Number(document.querySelector("#admin-unit-meter-price").value);
  unit.price = Number(document.querySelector("#admin-unit-price").value);
  await saveProjectsFromAdmin();
  fillUnitSelect();
  adminUnitSelect.value = String(editingUnitIndex);
});

document.querySelector("#admin-add-unit").addEventListener("click", async () => {
  const project = projects[editingProjectIndex];
  const unit = {
    number: `UNIT-${project.units.length + 1}`,
    area: 0,
    type: "",
    view: "غير محددة",
    meterPrice: 0,
    floor: "",
    building: "",
    status: "متاحة",
    price: 0,
  };
  project.units.push(unit);
  editingUnitIndex = project.units.length - 1;
  await saveProjectsFromAdmin();
  fillUnitSelect();
  fillUnitForm();
});

document.querySelector("#admin-delete-unit").addEventListener("click", async () => {
  const project = projects[editingProjectIndex];
  if (!confirm(`حذف وحدة ${project.units[editingUnitIndex].number}؟`)) return;
  project.units.splice(editingUnitIndex, 1);
  editingUnitIndex = Math.max(0, editingUnitIndex - 1);
  await saveProjectsFromAdmin();
  fillUnitSelect();
  fillUnitForm();
});

document.querySelector("#admin-add-project").addEventListener("click", async () => {
  const project = {
    id: `project-${Date.now()}`,
    name: "مشروع جديد",
    paymentPlan: {
      downPaymentRate: 0,
      cashDiscountRate: 0,
      maintenanceRate: 0,
      years: 1,
      paymentsPerYear: 12,
    },
    units: [],
  };
  projects.push(project);
  editingProjectIndex = projects.length - 1;
  editingUnitIndex = 0;
  await saveProjectsFromAdmin();
  fillProjectSelect();
  adminProjectSelect.value = String(editingProjectIndex);
  fillUnitSelect();
  fillProjectForm();
  fillUnitForm();
});

document.querySelector("#admin-import-button").addEventListener("click", async () => {
  const nameInput = document.querySelector("#admin-import-project-name");
  const fileInput = document.querySelector("#admin-import-file");
  const name = nameInput.value.trim();
  const file = fileInput.files[0];
  if (!name) {
    setAdminFeedback("أدخل اسم المشروع الجديد أولًا.", true);
    nameInput.focus();
    return;
  }
  if (!file) {
    setAdminFeedback("اختر ملف السعر القائمة أولًا.", true);
    fileInput.focus();
    return;
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }
  const data = btoa(binary);

  try {
    const response = await fetch("/api/admin/import-project", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        filename: file.name,
        data,
        downPaymentRate: 0,
        cashDiscountRate: 0,
        maintenanceRate: 0,
        years: 1,
        paymentsPerYear: 12,
        loadingRate: Number(document.querySelector("#admin-import-loading-rate").value),
        maintenanceDepositRate: Number(document.querySelector("#admin-import-maintenance-rate").value),
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "تعذر استيراد المشروع.");
    projects.push(result.project);
    editingProjectIndex = projects.length - 1;
    editingUnitIndex = 0;
    await loadProjectsFromServer();
    fillProjectSelect();
    adminProjectSelect.value = String(editingProjectIndex);
    fillUnitSelect();
    fillProjectForm();
    fillUnitForm();
    nameInput.value = "";
    fileInput.value = "";
    setAdminFeedback(`تم إنشاء المشروع واستيراد ${formatNumber(result.count)} وحدة.`);
  } catch (error) {
    setAdminFeedback(error instanceof Error ? error.message : "تعذر استيراد المشروع.", true);
  }
});

document.querySelector("#admin-delete-project").addEventListener("click", async () => {
  const project = projects[editingProjectIndex];
  if (!project || !confirm(`حذف مشروع "${project.name}" وكل وحداته؟`)) return;
  projects.splice(editingProjectIndex, 1);
  editingProjectIndex = Math.max(0, editingProjectIndex - 1);
  editingUnitIndex = 0;
  await saveProjectsFromAdmin();
  fillProjectSelect();
  adminProjectSelect.value = String(editingProjectIndex);
  fillUnitSelect();
  fillProjectForm();
  fillUnitForm();
});

document.querySelector("#admin-logout").addEventListener("click", async () => {
  await fetch("/api/admin/logout", { method: "POST" });
  adminEditor.hidden = true;
  adminLoginForm.hidden = false;
  document.querySelector("#admin-password").value = "";
  exitDeveloperMode();
});

async function saveDeveloperStatusChanges() {
  if (pendingStatusChanges.size === 0) return;

  const changes = [...pendingStatusChanges.values()];
  changes.forEach(({ unit, status }) => {
    unit.status = status;
  });

  try {
    const response = await fetch("/api/admin/projects", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projects),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "تعذر حفظ حالات الوحدات.");

    pendingStatusChanges.clear();
    window.COMPANY_PROJECTS = projects;
    setDeveloperStatusFeedback("تم حفظ التعديلات على الموقع لجميع الزوار.");
    updateDeveloperStatusToolbar();
    if (selectedProject) {
      renderUnitModeControls();
      renderUnits(true);
    }
  } catch (error) {
    changes.forEach(({ unit, originalStatus }) => {
      unit.status = originalStatus;
    });
    setDeveloperStatusFeedback(error instanceof Error ? error.message : "تعذر حفظ حالات الوحدات.", true);
    updateDeveloperStatusToolbar();
    if (selectedProject) renderUnits(true);
  }
}

document.querySelector("#developer-save-button").addEventListener("click", saveDeveloperStatusChanges);
document.querySelector("#developer-exit-button").addEventListener("click", exitDeveloperMode);

async function saveProjectsFromAdmin() {
  try {
    const response = await fetch("/api/admin/projects", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projects),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "تعذر حفظ التعديلات.");
    window.COMPANY_PROJECTS = projects;
    document.querySelector("#landing-project-count").textContent = formatNumber(projects.length);
    document.querySelector("#landing-unit-count").textContent = formatNumber(projects.reduce((sum, project) => sum + project.units.length, 0));
    if (selectedProject) {
      renderPaymentPlan(document.querySelector("#payment-plan"), selectedProject);
      renderUnitModeControls();
      renderUnits(true);
    }
    setAdminFeedback("تم الحفظ. التغييرات متاحة الآن لجميع الزوار.");
  } catch (error) {
    setAdminFeedback(error.message, true);
  }
}

async function loadProjectsFromServer() {
  if (window.location.protocol === "file:") return;
  try {
    const response = await fetch("/api/projects", { cache: "no-store" });
    if (!response.ok) return;
    const remoteProjects = await response.json();
    if (!Array.isArray(remoteProjects) || remoteProjects.length === 0) return;
    projects = remoteProjects;
    window.COMPANY_PROJECTS = remoteProjects;
    rebuildPlanLookups(projects);
    document.querySelector("#landing-project-count").textContent = formatNumber(projects.length);
    document.querySelector("#landing-unit-count").textContent = formatNumber(projects.reduce((sum, project) => sum + project.units.length, 0));
  } catch {}
}

loadProjectsFromServer();
document.querySelector("#unit-search").addEventListener("input", () => {
  clearTimeout(unitSearchTimer);
  unitSearchTimer = setTimeout(renderUnits, 100);
});
document.querySelector("#unit-sort").addEventListener("change", () => {
  renderUnits();
});
unitDetailsAction.addEventListener("click", shareUnitDetails);
unitPlanAction.addEventListener("click", shareUnitPlan);
document.querySelector("#download-unit-sheet").addEventListener("click", downloadUnitShareSheet);
document.querySelector("#share-unit-sheet").addEventListener("click", shareUnitShareSheet);
document.querySelectorAll("[data-close-unit-sheet]").forEach((button) => {
  button.addEventListener("click", () => unitSheetDialog.close());
});
document.querySelector("#unit-mode-toggle").addEventListener("click", () => {
  showAllUnits = !showAllUnits;
  renderUnitModeControls();
  renderUnits();
});
closeDialogOnBackdrop(projectDialog);
closeDialogOnBackdrop(unitDialog);
closeDialogOnBackdrop(unitSheetDialog);

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!projectDialog.open) openProjectPicker();
  }
});
