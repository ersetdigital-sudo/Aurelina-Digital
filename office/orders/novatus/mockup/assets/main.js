const ICON={
pulsa:'<path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 17h2"/>',
data:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
pln:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
plnpasca:'<path d="M6 2h9l5 5v15H6zM14 2v6h6M13 11l-3 4h4l-3 4"/>',
bpjs:'<path d="M12 21s-8-4.5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6.5-8 11-8 11zM12 8v6M9 11h6"/>',
pdam:'<path d="M12 2s7 7.5 7 13a7 7 0 0 1-14 0c0-5.5 7-13 7-13z"/>',
ewallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zm14 7h.01"/>',
game:'<path d="M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.5h-6A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4zM7 11v3M5.5 12.5h3M16 12h.01M18 13.5h.01"/>',
internet:'<path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
tv:'<path d="M3 6h18v12H3zM8 22h8M12 18v4M8 2l4 4 4-4"/>'};
const ic=(k,c='currentColor',s=26)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const SVC={
pulsa:{n:'Pulsa',c:'#14140F',bg:'#E6EEFF',f:'Nomor HP',ph:'0812 3456 7890',type:'pre',items:[5,10,20,25,50,100,150,200].map(v=>({l:rp(v*1000),s:'Semua operator',p:v*1000+1500}))},
data:{n:'Paket Data',c:'#7C4DFF',bg:'#F0EAFF',f:'Nomor HP',ph:'0812 3456 7890',type:'pre',items:[['5 GB','30 hari',25000],['12 GB','30 hari',50000],['25 GB','30 hari',85000],['50 GB','30 hari',125000],['Unlimited Harian','7 hari',35000],['100 GB','30 hari',199000]].map(a=>({l:a[0],s:a[1],p:a[2]}))},
pln:{n:'Token PLN',c:'#F59F00',bg:'#FFF4DB',f:'Nomor Meter / ID Pelanggan',ph:'5123 4567 8901',type:'pre',items:[20,50,100,200,500,1000].map(v=>({l:rp(v*1000),s:'Token listrik',p:v*1000+2500}))},
plnpasca:{n:'Tagihan PLN',c:'#E8590C',bg:'#FFEBDD',f:'ID Pelanggan',ph:'5300 1234 5678',type:'bill',bill:{name:'BUDI SANTOSO',per:'November 2026',amt:487350,fee:2500}},
bpjs:{n:'BPJS Kesehatan',c:'#12B886',bg:'#DDF7EE',f:'Nomor VA Keluarga',ph:'8888 8012 3456 7890',type:'bill',bill:{name:'SITI RAHMA (3 org)',per:'Desember 2026',amt:105000,fee:2500}},
pdam:{n:'PDAM',c:'#1098AD',bg:'#DDF4F8',f:'ID Pelanggan PDAM',ph:'0012 3456',type:'bill',bill:{name:'AGUS WIJAYA',per:'November 2026',amt:132800,fee:2500}},
ewallet:{n:'E-Wallet',c:'#0CA678',bg:'#DCF5EC',f:'Nomor HP Terdaftar',ph:'0812 3456 7890',type:'pre',sub:['GoPay','OVO','DANA','ShopeePay'],items:[20,50,100,200,300,500].map(v=>({l:rp(v*1000),s:'Saldo',p:v*1000+1000}))},
game:{n:'Voucher Game',c:'#D6336C',bg:'#FDE4EE',f:'User ID (Zone ID)',ph:'12345678 (1234)',type:'pre',sub:['Mobile Legends','Free Fire','PUBG Mobile','Genshin Impact'],items:[['86 Diamonds','',22000],['172 Diamonds','',44000],['257 Diamonds','',65000],['514 Diamonds','',129000],['Weekly Pass','',28500],['Starlight','',149000]].map(a=>({l:a[0],s:'Instan',p:a[2]}))},
internet:{n:'Internet',c:'#3B5BDB',bg:'#E5EAFF',f:'ID Pelanggan',ph:'1220 0034 5678',type:'bill',sub:['IndiHome','Biznet','First Media','MyRepublic'],bill:{name:'DEWI LESTARI',per:'Desember 2026',amt:345000,fee:2500}},
tv:{n:'TV Kabel',c:'#495057',bg:'#ECEEF1',f:'Nomor Pelanggan',ph:'4012 3456 78',type:'bill',sub:['Transvision','K-Vision','Nex Parabola'],bill:{name:'RUDI HARTONO',per:'Desember 2026',amt:189000,fee:2500}}};
const PAY=[
{g:'QRIS',items:[{id:'qris',n:'QRIS',d:'Semua e-wallet & m-banking',fee:0}]}];
const DEMO={svc:'pln',svcName:'Token PLN',sub:null,num:'5123 4567 8901',item:'Rp100.000',price:102500,fee:0,cust:null,id:'LNS482910375',pay:{id:'qris',n:'QRIS',fee:0},disc:10250,total:92250,created:Date.now(),paid:Date.now()};
const ORDER={get:()=>{try{return JSON.parse(localStorage.getItem('bn_order')||'null')||DEMO}catch(e){return window._ord||DEMO}},set:o=>{window._ord=o;try{localStorage.setItem('bn_order',JSON.stringify(o))}catch(e){}}};
function steps(on){const L=['Pilih Produk','Ringkasan','Pembayaran','Selesai'];return `<div class="flex items-center gap-2 md:gap-4 overflow-x-auto">${L.map((l,i)=>`<div class="step ${i+1<on?'done':i+1==on?'on':''}"><b>${i+1<on?'✓':i+1}</b><span class="${i+1==on?'':'max-md:hidden'}">${l}</span></div>${i<3?'<div class="h-px w-6 md:w-10 bg-slate-300"></div>':''}`).join('')}</div>`}
function header(){return `<header class="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-[#E4E1D8]"><div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between"><a href="/" class="flex items-center gap-2.5" aria-label="novatus"><svg class="w-10 h-10 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#14140F"/><path d="M21 47V30a11 11 0 0 1 22 0v3" fill="none" stroke="#C6F432" stroke-width="8" stroke-linecap="round"/><circle cx="43" cy="45.5" r="4.6" fill="#C6F432"/></svg><span class="disp text-[22px]">novatus</span></a><nav class="hidden md:flex gap-7 text-sm font-semibold text-[#6B6A63]"><a href="/#layanan" class="hover:text-[#14140F]">Layanan</a><a href="/#cara" class="hover:text-[#14140F]">Cara Bayar</a><a href="/#promo" class="hover:text-[#14140F]">Promo</a><a href="/#faq" class="hover:text-[#14140F]">Bantuan</a></nav><a href="/#layanan" class="btn !py-2.5 !px-4 text-sm">Bayar Sekarang</a></div></header>`}
function footer(){return `<footer class="border-t border-[#E4E1D8] bg-white mt-20"><div class="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row justify-between gap-6 text-sm text-[#6B6A63]"><div><div class="flex items-center gap-2"><svg class="w-8 h-8 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#14140F"/><path d="M21 47V30a11 11 0 0 1 22 0v3" fill="none" stroke="#C6F432" stroke-width="8" stroke-linecap="round"/><circle cx="43" cy="45.5" r="4.6" fill="#C6F432"/></svg><span class="disp text-lg text-[#14140F]">novatus</span></div><p class="mt-1">Bayar tagihan & isi ulang, beres dalam hitungan detik.</p></div><p>© 2026 novatus. Transaksi diamankan enkripsi SSL 256-bit.</p></div></footer>`}
document.addEventListener('DOMContentLoaded',()=>{const h=document.getElementById('hdr');if(h)h.innerHTML=header();const f=document.getElementById('ftr');if(f)f.innerHTML=footer();});
