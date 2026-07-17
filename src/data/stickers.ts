import { Sticker } from "./types";
import worldCupData from "./world_cup_2026_by_team.json";

const worldCupTeams = [
  "FIFA World Cup 2026",

  // Group A
  "Mexico",
  "South Africa",
  "South Korea",
  "Czechia",

  // Group B
  "Canada",
  "Bosnia and Herzegovina",
  "Qatar",
  "Switzerland",

  // Group C
  "Brazil",
  "Morocco",
  "Haiti",
  "Scotland",

  // Group D
  "USA",
  "Paraguay",
  "Australia",
  "Türkiye",

  // Group E
  "Germany",
  "Curaçao",
  "Ivory Coast",
  "Ecuador",

  // Group F
  "Netherlands",
  "Japan",
  "Sweden",
  "Tunisia",

  // Group G
  "Belgium",
  "Egypt",
  "Iran",
  "New Zealand",

  // Group H
  "Spain",
  "Cape Verde",
  "Saudi Arabia",
  "Uruguay",

  // Group I
  "France",
  "Senegal",
  "Iraq",
  "Norway",

  // Group J
  "Argentina",
  "Algeria",
  "Austria",
  "Jordan",

  // Group K
  "Portugal",
  "Congo DR",
  "Uzbekistan",
  "Colombia",

  // Group L
  "England",
  "Croatia",
  "Ghana",
  "Panama",

  "FIFA World Cup History",
  "Coca-Cola",
];

const cocaColaStickers = [
  "Lamine Yamal",
  "Joshua Kimmich",
  "Harry Kane",
  "Santiago Giménez",
  "Antonee Robinson",
  "Jefferson Lerma",
  "Edson Álvarez",
  "Virgil van Dijk",
  "Alphonso Davies",
  "Weston McKennie",
  "Lautaro Martínez",
  "Gabriel Magalhaes",
];

interface Player {
  name: string;
  image: string;
}

type WorldCupData = Record<string, Player[]>;

const sectionIds: Record<string, string> = {
  "FIFA World Cup 2026": "FWC",

  Mexico: "MEX",
  "South Africa": "RSA",
  "South Korea": "KOR",
  Czechia: "CZE",

  Canada: "CAN",
  "Bosnia and Herzegovina": "BIH",
  Qatar: "QAT",
  Switzerland: "SUI",

  Brazil: "BRA",
  Morocco: "MAR",
  Haiti: "HAI",
  Scotland: "SCO",

  USA: "USA",
  Paraguay: "PAR",
  Australia: "AUS",
  Türkiye: "TUR",

  Germany: "GER",
  Curaçao: "CUW",
  "Ivory Coast": "CIV",
  Ecuador: "ECU",

  Netherlands: "NED",
  Japan: "JPN",
  Sweden: "SWE",
  Tunisia: "TUN",

  Belgium: "BEL",
  Egypt: "EGY",
  Iran: "IRN",
  "New Zealand": "NZL",

  Spain: "ESP",
  "Cape Verde": "CPV",
  "Saudi Arabia": "KSA",
  Uruguay: "URU",

  France: "FRA",
  Senegal: "SEN",
  Iraq: "IRQ",
  Norway: "NOR",

  Argentina: "ARG",
  Algeria: "ALG",
  Austria: "AUT",
  Jordan: "JOR",

  Portugal: "POR",
  "Congo DR": "COD",
  Uzbekistan: "UZB",
  Colombia: "COL",

  England: "ENG",
  Croatia: "CRO",
  Ghana: "GHA",
  Panama: "PAN",

  "FIFA World Cup History": "HIS",
  "Coca-Cola": "CC",
};
const stickers: Sticker[] = [];

const sortedTeams = Object.entries(worldCupData as WorldCupData).sort(
  ([a], [b]) => worldCupTeams.indexOf(a) - worldCupTeams.indexOf(b),
);

for (const [team, players] of sortedTeams) {
  players.sort((a, b) => {
    const numA = Number(a.image.split("=").pop());
    const numB = Number(b.image.split("=").pop());
    return numA - numB;
  });

  // Insert badge for first section
  if (team === "FIFA World Cup 2026") {
    players.unshift({
      name: "Badge",
      image:
        "https://cdn.shopify.com/s/files/1/0728/1688/6088/files/01_FWC_EMBL_005.webp?v=1777743620",
    });
  }

  const sectionId = sectionIds[team] ?? team.slice(0, 3).toUpperCase();

  players.forEach((player, index) => {
    stickers.push({
      id: `${sectionId} ${String(index + 1).padStart(3, "0")}`,
      number: index + 1,
      sectionId,
      name: player.name,
      image: player.image,
    });
  });
}

// Coca-Cola section
cocaColaStickers.forEach((name, index) => {
  stickers.push({
    id: `CC ${String(index + 1).padStart(3, "0")}`,
    number: index + 1,
    sectionId: "CC",
    name,
    image: "",
  });
});

export { stickers };
