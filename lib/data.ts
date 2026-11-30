export type Item = [number | string, number];

export type Product = {
  s: string;
  n: string;
  pub: string;
  cat: string;
  unit: string;
  id2?: string;
  idLabel?: string;
  choices?: string[];
  choiceLabel?: string;
  items: Item[];
  money?: 1;
  txt?: 1;
  g?: string;
};

export const G = ["#ff5a1f,#ff5a1f", "#1b3fe0,#1b3fe0", "#140d2b,#140d2b", "#0a8f5a,#0a8f5a", "#e8b100,#e8b100", "#d7263d,#d7263d"];

export const PRODUCTS: Product[] = [
  { s: "mobile-legends", n: "Mobile Legends", pub: "Moonton", cat: "game", unit: "Diamonds", idLabel: "User ID", id2: "Zone ID", items: [[86, 19800], [172, 39500], [257, 58900], [344, 78500], [514, 114000], [706, 157000], [1412, 312000], [2195, 480000], [2909, 635000], [3532, 770000]] },
  { s: "free-fire", n: "Free Fire", pub: "Garena", cat: "game", unit: "Diamonds", idLabel: "Player ID", items: [[70, 9500], [140, 18900], [355, 47000], [720, 94000], [1450, 186000], [2180, 279000], [3640, 465000], [7290, 930000]] },
  { s: "genshin-impact", n: "Genshin Impact", pub: "HoYoverse", cat: "game", unit: "Genesis Crystals", idLabel: "UID", id2: "Server", items: [[60, 15900], [300, 75000], [330, 79000], [980, 225000], [1090, 249000], [1980, 430000], [2240, 479000], [3280, 690000], [3880, 799000], [6480, 1300000], [8080, 1599000]] },
  { s: "pubg-mobile", n: "PUBG Mobile", pub: "Tencent", cat: "game", unit: "UC", idLabel: "Player ID", items: [[60, 14500], [325, 72000], [660, 143000], [1800, 355000], [3850, 710000], [8100, 1420000], [16200, 2750000]] },
  { s: "valorant", n: "Valorant", pub: "Riot Games", cat: "game", unit: "VP", idLabel: "Riot ID", items: [[125, 15000], [420, 48000], [475, 55000], [1000, 110000], [2050, 220000], [3650, 385000], [5350, 550000], [11000, 1100000]] },
  { s: "honkai-star-rail", n: "Honkai: Star Rail", pub: "HoYoverse", cat: "game", unit: "Oneiric Shard", idLabel: "UID", id2: "Server", items: [[60, 15900], [300, 75000], [330, 79000], [980, 225000], [1090, 249000], [1980, 430000], [2240, 479000], [3280, 690000], [3880, 799000], [6480, 1300000]] },
  { s: "roblox", n: "Roblox", pub: "Roblox Corp", cat: "game", unit: "Robux", idLabel: "Username", items: [[80, 15000], [400, 72000], [800, 145000], [1700, 290000], [4500, 750000], [10000, 1650000]] },
  { s: "call-of-duty", n: "Call of Duty Mobile", pub: "Activision", cat: "game", unit: "CP", idLabel: "Player ID", items: [[31, 5000], [63, 10000], [128, 20000], [321, 50000], [645, 100000], [1280, 190000], [3210, 470000]] },
  { s: "pulsa", n: "Pulsa All Operator", pub: "Telkomsel, XL, Indosat, Tri, Smartfren", cat: "pulsa", unit: "Pulsa", idLabel: "Nomor HP", items: [[5000, 7000], [10000, 12000], [15000, 16500], [20000, 21500], [25000, 26500], [30000, 31500], [35000, 37000], [40000, 41500], [50000, 51500], [75000, 77000], [100000, 101500], [150000, 152000], [200000, 202000], [300000, 302500]], money: 1 },
  { s: "paket-data", n: "Paket Data", pub: "Semua operator", cat: "pulsa", unit: "Kuota", idLabel: "Nomor HP", items: [["1GB / 1 hari", 6000], ["2GB / 1 hari", 9000], ["3GB / 1 hari", 11000], ["5GB / 1 hari", 15000], ["10GB / 1 hari", 22000], ["1GB / 7 hari", 10000], ["2GB / 7 hari", 14000], ["3GB / 7 hari", 18000], ["5GB / 7 hari", 22000], ["10GB / 7 hari", 38000], ["1GB / 30 hari", 14000], ["2GB / 30 hari", 19000], ["3GB / 30 hari", 23000], ["5GB / 30 hari", 30000], ["10GB / 30 hari", 48000], ["15GB / 30 hari", 62000], ["20GB / 30 hari", 70000], ["25GB / 30 hari", 80000], ["30GB / 30 hari", 90000], ["50GB / 30 hari", 120000], ["75GB / 30 hari", 160000], ["100GB / 30 hari", 200000]], txt: 1 },
  { s: "token-pln", n: "Token PLN", pub: "PLN Prabayar", cat: "tagihan", unit: "Token", idLabel: "No. Meter / ID Pelanggan", items: [[5000, 7500], [10000, 12500], [15000, 17500], [20000, 22500], [25000, 27500], [50000, 52500], [100000, 103000], [200000, 203000], [500000, 503500], [1000000, 1003500]], money: 1 },
  { s: "ewallet", n: "Uang Elektronik", pub: "DANA, OVO, GoPay, ShopeePay, e-Money, Brizzi, TapCash, Flazz", cat: "ewallet", unit: "Saldo", idLabel: "Nomor HP / Nomor Kartu", choiceLabel: "Pilih layanan", choices: ["DANA", "OVO", "GoPay", "ShopeePay", "e-Money Mandiri", "Brizzi BRI", "TapCash BNI", "Flazz BCA"], items: [[20000, 21500], [50000, 51500], [100000, 101500], [200000, 201500], [500000, 501500]], money: 1 },
  { s: "bpjs", n: "BPJS Kesehatan", pub: "Iuran per kelas (1/2/3)", cat: "tagihan", unit: "Tagihan", idLabel: "No. VA / Kartu Peserta", items: [["Kelas 1 · 1 bulan", 152500], ["Kelas 1 · 3 bulan", 457500], ["Kelas 2 · 1 bulan", 102500], ["Kelas 2 · 3 bulan", 307500], ["Kelas 3 · 1 bulan", 37500], ["Kelas 3 · 3 bulan", 112500]], txt: 1 },
  { s: "pdam", n: "PDAM", pub: "Air bersih · semua wilayah", cat: "tagihan", unit: "Tagihan", idLabel: "ID Pelanggan", choiceLabel: "Pilih wilayah PDAM", choices: ["PDAM Jakarta", "PDAM Bandung", "PDAM Surabaya", "PDAM Semarang", "PDAM Yogyakarta", "PDAM Medan", "PDAM Palembang", "PDAM Makassar", "PDAM Denpasar", "PDAM Malang"], items: [["Cek & bayar tagihan (estimasi)", 87500]], txt: 1 },
  { s: "internet", n: "Internet & TV", pub: "IndiHome, Telkom, First Media, Biznet, CBN", cat: "tagihan", unit: "Tagihan", idLabel: "ID Pelanggan / No. Internet", choiceLabel: "Pilih penyedia", choices: ["IndiHome", "Telkom", "First Media", "Biznet Home", "CBN", "MyRepublic"], items: [["Cek & bayar tagihan (estimasi)", 345000]], txt: 1 },
  { s: "netflix", n: "Netflix", pub: "Voucher streaming", cat: "streaming", unit: "Voucher", idLabel: "Email penerima", items: [["Mobile 1 bulan", 54000], ["Mobile 3 bulan", 155000], ["Mobile 6 bulan", 305000], ["Mobile 12 bulan", 600000], ["Basic 1 bulan", 65000], ["Basic 3 bulan", 188000], ["Basic 6 bulan", 370000], ["Basic 12 bulan", 725000], ["Standard 1 bulan", 120000], ["Standard 3 bulan", 348000], ["Standard 6 bulan", 685000], ["Standard 12 bulan", 1350000], ["Premium 1 bulan", 186000], ["Premium 3 bulan", 540000], ["Premium 6 bulan", 1060000], ["Premium 12 bulan", 2090000]], txt: 1 },
  { s: "spotify", n: "Spotify Premium", pub: "Voucher streaming", cat: "streaming", unit: "Voucher", idLabel: "Email penerima", items: [["Individual 1 bulan", 54990], ["Individual 3 bulan", 160000], ["Individual 6 bulan", 315000], ["Individual 12 bulan", 620000], ["Duo 1 bulan", 71990], ["Duo 3 bulan", 210000], ["Duo 6 bulan", 415000], ["Duo 12 bulan", 820000], ["Family 1 bulan", 86990], ["Family 3 bulan", 255000], ["Family 6 bulan", 505000], ["Family 12 bulan", 1000000]], txt: 1 },
  { s: "vidio", n: "Vidio", pub: "Langganan streaming", cat: "streaming", unit: "Voucher", idLabel: "Email / No. HP Vidio", items: [["Platinum 30 hari", 50000], ["Platinum Extra 30 hari", 63500], ["Ultimate All Screen 30 hari", 193000], ["Platinum 1 tahun", 322000]], txt: 1 },
];

PRODUCTS.forEach((p, i) => (p.g = G[i % G.length]));

export const IMG: Record<string, string> = {
  "mobile-legends": "/img/games/mobile-legends.webp",
  "free-fire": "/img/games/free-fire.webp",
  "genshin-impact": "/img/games/genshin-impact.webp",
  "pubg-mobile": "/img/games/pubg-mobile.webp",
  "valorant": "/img/games/valorant.webp",
  "honkai-star-rail": "/img/games/honkai-star-rail.webp",
  roblox: "/img/games/roblox.webp",
  "call-of-duty": "/img/games/call-of-duty.webp",
};

export const IC: Record<string, string> = {
  ewallet: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M16 14h2"/>',
  pulsa: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/><path d="M9.5 9.5a3.5 3.5 0 0 1 5 0M8 7a6 6 0 0 1 8 0"/>',
  "paket-data": '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
  "token-pln": '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  dana: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M21 9h-5a3 3 0 0 0 0 6h5z"/><circle cx="16" cy="12" r=".8" fill="currentColor"/>',
  ovo: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/>',
  gopay: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9a3 3 0 0 0-2.8-1.5c-1.7 0-2.8.9-2.8 2.2 0 3 5.6 1.6 5.6 4.6 0 1.3-1.2 2.2-2.8 2.2a3 3 0 0 1-2.9-1.6M12 6v1.5M12 16.5V18"/>',
  bpjs: '<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11z"/><path d="M12 9.5v5M9.5 12h5"/>',
  pdam: '<path d="M12 2.5S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.5 12 2.5z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  internet: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M8.5 11a5 5 0 0 1 7 0M10.5 13.2a2 2 0 0 1 3 0"/>',
  netflix: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  spotify: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  vidio: '<rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="m16 10 6-3.5v11L16 14"/>',
};

export const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");

export const initials = (n: string) =>
  n.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

const OPERATOR_CODES: Record<string, string> = {
  "0811": "Telkomsel", "0812": "Telkomsel", "0813": "Telkomsel",
  "0821": "Telkomsel", "0822": "Telkomsel", "0823": "Telkomsel",
  "0851": "Telkomsel", "0852": "Telkomsel", "0853": "Telkomsel",
  "0814": "Indosat", "0815": "Indosat", "0816": "Indosat",
  "0855": "Indosat", "0856": "Indosat", "0857": "Indosat", "0858": "Indosat",
  "0817": "XL", "0818": "XL", "0819": "XL", "0859": "XL", "0877": "XL", "0878": "XL",
  "0831": "Axis", "0832": "Axis", "0833": "Axis", "0838": "Axis",
  "0895": "Tri", "0896": "Tri", "0897": "Tri", "0898": "Tri", "0899": "Tri",
  "0881": "Smartfren", "0882": "Smartfren", "0883": "Smartfren", "0884": "Smartfren",
  "0885": "Smartfren", "0886": "Smartfren", "0887": "Smartfren", "0888": "Smartfren", "0889": "Smartfren",
};

export function detectOperator(input: string): string | null {
  let d = input.replace(/\D/g, "");
  if (!d) return null;
  if (d.startsWith("62")) d = "0" + d.slice(2);
  else if (!d.startsWith("0")) d = "0" + d;
  if (d.length < 4) return null;
  return OPERATOR_CODES[d.slice(0, 4)] || null;
}

export const itemLabel = (p: Product, it: Item) =>
  p.txt ? String(it[0]) : p.money ? rp(it[0] as number) : `${(it[0] as number).toLocaleString("id-ID")} ${p.unit}`;

export type Order = { s: string; item: string; price: number; uid: string; uid2: string };

export type Tx = Order & { inv: string; method: string; methodName: string; fee: number; disc: number; total: number; created: number; va: string; status?: string };

export type PayMethod = [string, string, number];

export const PAY: { g: string; list: PayMethod[] }[] = [
  { g: "QRIS", list: [["qris", "QRIS (semua e-wallet & m-banking)", 0]] },
];

export const fee = (m: PayMethod, price: number) =>
  m[2] === 0 ? Math.round(price * 0.007) : m[2] < 10 ? Math.round((price * m[2]) / 100) : m[2];

export const findPay = (id: string) => PAY.flatMap((g) => g.list).find((m) => m[0] === id);