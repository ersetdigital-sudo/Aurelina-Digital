const G=["#ff5a1f,#ff5a1f","#1b3fe0,#1b3fe0","#140d2b,#140d2b","#0a8f5a,#0a8f5a","#e8b100,#e8b100","#d7263d,#d7263d"];
const rp=n=>"Rp"+n.toLocaleString("id-ID");
const PRODUCTS=[
 {s:"mobile-legends",n:"Mobile Legends",pub:"Moonton",cat:"game",unit:"Diamonds",id2:"Zone ID",items:[[86,19800],[172,39500],[257,58900],[344,78500],[706,157000],[1412,312000]]},
 {s:"free-fire",n:"Free Fire",pub:"Garena",cat:"game",unit:"Diamonds",items:[[70,9500],[140,18900],[355,47000],[720,94000],[1450,186000],[2180,279000]]},
 {s:"genshin-impact",n:"Genshin Impact",pub:"HoYoverse",cat:"game",unit:"Genesis Crystals",id2:"Server",items:[[60,15900],[330,79000],[1090,249000],[2240,479000],[3880,799000],[8080,1599000]]},
 {s:"pubg-mobile",n:"PUBG Mobile",pub:"Tencent",cat:"game",unit:"UC",items:[[60,14500],[325,72000],[660,143000],[1800,355000],[3850,710000],[8100,1420000]]},
 {s:"valorant",n:"Valorant",pub:"Riot Games",cat:"game",unit:"VP",items:[[475,55000],[1000,110000],[2050,220000],[3650,385000],[5350,550000],[11000,1100000]]},
 {s:"honkai-star-rail",n:"Honkai: Star Rail",pub:"HoYoverse",cat:"game",unit:"Oneiric Shard",id2:"Server",items:[[60,15900],[330,79000],[1090,249000],[2240,479000]]},
 {s:"roblox",n:"Roblox",pub:"Roblox Corp",cat:"game",unit:"Robux",items:[[80,15000],[400,72000],[800,145000],[1700,290000]]},
 {s:"call-of-duty",n:"Call of Duty Mobile",pub:"Activision",cat:"game",unit:"CP",items:[[31,5000],[63,10000],[128,20000],[321,50000],[645,100000]]},
 {s:"pulsa",n:"Pulsa All Operator",pub:"Telkomsel, XL, Indosat, Tri, Smartfren",cat:"pulsa",unit:"Pulsa",idLabel:"Nomor HP",items:[[5000,6500],[10000,11200],[20000,20900],[50000,50200],[100000,99500]],money:1},
 {s:"paket-data",n:"Paket Data",pub:"Semua operator",cat:"pulsa",unit:"Kuota",idLabel:"Nomor HP",items:[["5GB / 30 hari",27000],["10GB / 30 hari",45000],["25GB / 30 hari",78000],["50GB / 30 hari",115000]],txt:1},
 {s:"token-pln",n:"Token PLN",pub:"PLN Prabayar",cat:"tagihan",unit:"Token",idLabel:"No. Meter / ID Pelanggan",items:[[20000,21500],[50000,51500],[100000,101500],[200000,201500],[500000,501500]],money:1},
 {s:"dana",n:"DANA",pub:"Saldo e-wallet",cat:"ewallet",unit:"Saldo",idLabel:"Nomor DANA",items:[[20000,21000],[50000,51000],[100000,101000],[200000,201000]],money:1},
 {s:"ovo",n:"OVO",pub:"Saldo e-wallet",cat:"ewallet",unit:"Saldo",idLabel:"Nomor OVO",items:[[20000,21500],[50000,51500],[100000,101500],[200000,201500]],money:1},
 {s:"gopay",n:"GoPay",pub:"Saldo e-wallet",cat:"ewallet",unit:"Saldo",idLabel:"Nomor GoPay",items:[[20000,21000],[50000,51000],[100000,101000],[200000,201000]],money:1},
 {s:"bpjs",n:"BPJS Kesehatan",pub:"Bayar iuran",cat:"tagihan",unit:"Tagihan",idLabel:"No. VA Keluarga",items:[["1 bulan",152500],["3 bulan",457500]],txt:1},
 {s:"pdam",n:"PDAM",pub:"Air bersih",cat:"tagihan",unit:"Tagihan",idLabel:"ID Pelanggan",items:[["Cek & bayar tagihan",87500]],txt:1},
 {s:"internet",n:"Internet & TV",pub:"IndiHome, Biznet, First Media",cat:"tagihan",unit:"Tagihan",idLabel:"ID Pelanggan",items:[["Cek & bayar tagihan",345000]],txt:1},
 {s:"netflix",n:"Netflix",pub:"Voucher streaming",cat:"streaming",unit:"Voucher",idLabel:"Email penerima",items:[["Mobile 1 bulan",54000],["Basic 1 bulan",65000],["Premium 1 bulan",186000]],txt:1},
 {s:"spotify",n:"Spotify Premium",pub:"Voucher streaming",cat:"streaming",unit:"Voucher",idLabel:"Email penerima",items:[["Individual 1 bulan",54990],["Duo 1 bulan",71990],["Family 1 bulan",86990]],txt:1},
 {s:"vidio",n:"Vidio",pub:"Voucher streaming",cat:"streaming",unit:"Voucher",idLabel:"Email penerima",items:[["Platinum 1 bulan",39000],["Diamond 1 bulan",99000]],txt:1}
];
PRODUCTS.forEach((p,i)=>p.g=G[i%G.length]);
const initials=n=>n.replace(/[^A-Za-z ]/g,"").split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const IC={
"pulsa":'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/><path d="M9.5 9.5a3.5 3.5 0 0 1 5 0M8 7a6 6 0 0 1 8 0"/>',
"paket-data":'<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
"token-pln":'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
"dana":'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M21 9h-5a3 3 0 0 0 0 6h5z"/><circle cx="16" cy="12" r=".8" fill="currentColor"/>',
"ovo":'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/>',
"gopay":'<circle cx="12" cy="12" r="9"/><path d="M14.8 9a3 3 0 0 0-2.8-1.5c-1.7 0-2.8.9-2.8 2.2 0 3 5.6 1.6 5.6 4.6 0 1.3-1.2 2.2-2.8 2.2a3 3 0 0 1-2.9-1.6M12 6v1.5M12 16.5V18"/>',
"bpjs":'<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11z"/><path d="M12 9.5v5M9.5 12h5"/>',
"pdam":'<path d="M12 2.5S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.5 12 2.5z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
"internet":'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M8.5 11a5 5 0 0 1 7 0M10.5 13.2a2 2 0 0 1 3 0"/>',
"netflix":'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
"spotify":'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
"vidio":'<rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="m16 10 6-3.5v11L16 14"/>'};
const IMG={"mobile-legends":"/api/v2/images/ref/41c4df48-112d-40fc-a0bf-ab3e7d9ae8a1?v=ef8e3b2715bedf0c","free-fire":"/api/v2/images/ref/b87943de-1fb2-48df-931e-38c1740e0b4f?v=553795e13b035ff9","genshin-impact":"/api/v2/images/ref/c7cce9ab-a524-48ab-832e-87182579dcad?v=34da784b11ac546c","pubg-mobile":"/api/v2/images/ref/0fec10ec-3e10-48b7-b432-dd1e805a1faa?v=64a3740e16fe75cb","valorant":"/api/v2/images/ref/c3a64c87-2452-43ff-b57c-81753c194f14?v=666c7693695b4d70","honkai-star-rail":"/api/v2/images/ref/1a9adf23-9389-4bdf-9e8a-af8e59114681?v=35152d6efd6ca11e","roblox":"/api/v2/images/ref/b3e4ba5c-7fb6-4981-ae6c-748f0018b85b?v=2be1da55ff775588","call-of-duty":"/api/v2/images/ref/45246408-35ba-404e-adf5-97e3b2eb25f7?v=bbd48cbd1ac98669"};
const tile=(p,cls="")=>IMG[p.s]?`<div class="tile gi-${p.s} ${cls}"></div>`:`<div class="tile ${cls}" style="background:linear-gradient(135deg,${p.g})">${IC[p.s]?`<svg viewBox="0 0 24 24" style="width:52%;height:52%" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[p.s]}</svg>`:initials(p.n)}</div>`;
const itemLabel=(p,it)=>p.txt?it[0]:p.money?rp(it[0]):`${it[0].toLocaleString("id-ID")} ${p.unit}`;
const PAY=[
 {g:"QRIS",list:[["qris","QRIS (semua e-wallet & m-banking)",0]]},
 {g:"E-Wallet",list:[["dana","DANA",1.5],["ovo","OVO",1.5],["gopay","GoPay",2],["shopeepay","ShopeePay",2]]},
 {g:"Virtual Account",list:[["bca","BCA Virtual Account",4000],["bri","BRI Virtual Account",3500],["mandiri","Mandiri Virtual Account",3500],["bni","BNI Virtual Account",3500]]},
 {g:"Retail",list:[["alfamart","Alfamart",2500],["indomaret","Indomaret",2500]]}];
const fee=(m,price)=>m[2]===0?Math.round(price*0.007):m[2]<10?Math.round(price*m[2]/100):m[2];
const findPay=id=>PAY.flatMap(g=>g.list).find(m=>m[0]===id);
const NAV=`<header class="sticky top-0 z-40 bg-[#fff8ef]/90 backdrop-blur border-b-2 border-[#140d2b]">
<div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
<a href="/" class="flex items-center gap-2 font-display font-extrabold text-xl"><span class="w-9 h-9 rounded-xl grid place-items-center text-white border-2 border-[#140d2b]" style="background:#ff5a1f">A</span>aurelina<span class="text-[#ff5a1f]">digital</span></a>
<nav class="hidden md:flex items-center gap-6 font-semibold text-sm"><a href="/#game">Top Up Game</a><a href="/#ppob">PPOB</a><a href="/cek-transaksi">Cek Transaksi</a><a href="/cek-transaksi#faq">FAQ</a></nav>
<a href="/cek-transaksi" class="btn btn-primary !py-2 !px-4 text-sm">Cek Pesanan</a></div></header>`;
const FOOT=`<footer class="mt-20 bg-[#140d2b] text-white"><div class="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-4 text-sm">
<div class="md:col-span-2"><div class="font-display font-extrabold text-2xl">aurelina<span class="text-[#ff5a1f]">digital</span></div><p class="mt-3 text-white/70 max-w-sm">Top up game & bayar kebutuhan digital dalam hitungan detik. Proses otomatis 24 jam, harga bersahabat.</p></div>
<div><div class="font-bold mb-3">Layanan</div><ul class="space-y-2 text-white/70"><li><a href="/#game">Top Up Game</a></li><li><a href="/#ppob">Pulsa & Data</a></li><li><a href="/#ppob">Token PLN</a></li><li><a href="/#ppob">Voucher Streaming</a></li></ul></div>
<div><div class="font-bold mb-3">Bantuan</div><ul class="space-y-2 text-white/70"><li><a href="/cek-transaksi">Cek Transaksi</a></li><li><a href="/cek-transaksi#faq">FAQ</a></li><li><a href="/cek-transaksi#kontak">Hubungi Kami</a></li></ul></div></div>
<div class="border-t border-white/10 py-5 text-center text-xs text-white/50">© 2026 aurelinadigital.com · Semua merek dagang milik pemiliknya masing-masing.</div></footer>`;
document.addEventListener("DOMContentLoaded",()=>{const h=document.getElementById("nav");if(h)h.outerHTML=NAV;const f=document.getElementById("foot");if(f)f.outerHTML=FOOT;});
