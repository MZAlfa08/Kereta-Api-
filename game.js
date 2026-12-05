const $=id=>document.getElementById(id),cv=$('c'),XM=cv.getContext('2d',{alpha:false});let x=XM,OFFC=null,OFX=null,LIMX=null,HXV=null,WARM=0,HC=Object.create(null),QCAP=1.5,QMIN=1,LNC=0,slowN=0,QL=0,QLt=0,QLfl=0,QLup=-999,fastN=0,LQF=0,UEFF=0,QLV=[{cap:2.5,os:2.5,lq:0},{cap:2,os:2,lq:1},{cap:1.5,os:1.5,lq:1},{cap:1.25,os:1.25,lq:1}];
let HXF=.8,CAMM=0,CPAN=0,CPANc=0,CZc=0;const SP=1100,TSC=1.18,LANEY=30,WLEN=130,
TSTY=[{h:['#8fb56c','#5f8c49','#3a5834'],b:['#2e7d32','#3f9a3f'],bd:'#0d47a1',lamp:'#ffe9a8'},
 {h:['#7fae8c','#4f8a63','#2f5a45'],b:['#2f6f4a','#4c9a6a'],bd:'#1b5e20',lamp:'#ffe9a8'},
 {h:['#a9a38f','#7d7765','#4c4638'],b:['#8b8570','#a39d88'],bd:'#e65100',lamp:'#e8f4ff'},
 {h:['#b08968','#8a6a50','#5a4332'],b:['#7a5a42','#946e52'],bd:'#4e342e',lamp:'#ffd180'},
 {h:['#9bbf86','#6a9b58','#3f6a38'],b:['#3f7a3f','#5a9a4a'],bd:'#006064',lamp:'#fff3c4',gal:1},
 {h:['#a7634a','#85472f','#55291b'],b:['#7d3b27','#9a5039'],bd:'#6a1b1b',lamp:'#ffcc80'}],
DKC=[['#78909c','#37474f'],['#8d6e63','#4e342e'],['#b0bec5','#607d8b'],['#a1887f','#6d4c41'],['#ef9a9a','#8e2a2a'],['#90a4ae','#455a64']],
hs=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const NM=['Jakarta Kota','Manggarai','Gambir','Jatinegara','Bekasi','Cikarang','Karawang','Cikampek','Purwakarta','Padalarang','Bandung','Cirebon','Semarang Tawang','Yogyakarta','Solo Balapan','Madiun','Surabaya Gubeng'];

/* ===== PETA (dibeli di toko): nama stasiun, medan, dan jumlah/panjang terowongan & jembatan berbeda tiap pulau ===== */
const MAPS={
 jawa:{nm:'Pulau Jawa',ds:'Jakarta - Surabaya: kota besar, gunung berapi berasap, sawah & desa, perbukitan sedang',p:0,ic:'🌋',hill:1,look:'jawa',bw:[.34,.33],lc:['#86b9de','#5aa585','#2f7d4f','#3f9560'],lm:[1,1,1],gc:['#8bc34a','#5f9a2c'],tc:['#165a2e','#1d6b3a','#1b5e20','#2e7d32'],cf:.38,ts:1,nb:[2,2],nt:[2,3],tl:[1000,1800],bl:[500,1000],sky:['#6ec1f2','#d6f0ff'],far:'#7aa5c9',mid:'#4f9a4a',gr:'#2f6f34',
  st:NM,tn:['Sasaksaat','Lampegan','Notog','Wonokerto','Cipularang','Ciliwung','Bumiayu','Kebasen'],bn:['Cirahong','Cisomang','Kali Progo','Bengawan','Kalibodri','Citarum','Kali Serayu','Cikubang']},
 bali:{nm:'Pulau Bali',ds:'Gilimanuk - Karangasem: laut & perahu jukung, sawah terasering, pura candi bentar, penjor, banyak jembatan sungai',p:3500,ic:'🛕',hill:1.2,look:'bali',bw:[.2,.2],lc:['#7fc4d6','#6fbf8f','#3f9a63','#5fb36a'],lm:[.45,1.1,1.2],gc:['#9ccc3c','#6aa82a'],tc:['#1a6b34','#25803f','#2a7d2e','#43a047'],cf:.15,ts:.9,nb:[3,3],nt:[2,2],tl:[800,1400],bl:[450,900],sky:['#5fd0e8','#fff1cf'],far:'#6f9fb8',mid:'#6bbf4e',gr:'#3f8f3a',
  st:['Gilimanuk','Negara','Pekutatan','Tabanan','Mengwi','Ubung','Denpasar','Sanur','Kuta','Ubud','Gianyar','Klungkung','Padangbai','Karangasem','Amlapura','Bedugul','Singaraja','Lovina','Seririt'],
  tn:['Bedugul','Pupuan','Penelokan','Gitgit','Munduk','Kintamani','Batur','Tembuku'],bn:['Tukad Badung','Tukad Yeh Sumbul','Tukad Pakerisan','Tukad Unda','Tukad Ayung','Tukad Bangkung','Tukad Petanu','Tukad Mati']},
 sumatra:{nm:'Pulau Sumatra',ds:'Medan - Lampung: pegunungan Bukit Barisan bergerigi, hutan pinus lebat berkabut, rumah gadang, terowongan sangat panjang',p:7000,ic:'⛰️',hill:1.5,look:'sumatra',bw:[.62,.2],lc:['#8fa9c4','#4d8a6a','#2a6b48','#2f7f50'],lm:[1.5,1.5,1.3],gc:['#6aa84a','#3f7a2c'],tc:['#0f4a2c','#16603a','#14532d','#1f6b3a'],cf:.65,ts:1.25,nb:[2,3],nt:[2,3],tl:[1300,2400],bl:[600,1200],sky:['#7fb2e8','#e3eefc'],far:'#6d8aa8',mid:'#3f8a4d',gr:'#276b37',
  st:['Medan','Binjai','Tebing Tinggi','Kisaran','Rantau Prapat','Siantar','Padang','Padang Panjang','Bukittinggi','Solok','Sawahlunto','Pekanbaru','Jambi','Palembang','Prabumulih','Lahat','Baturaja','Kertapati','Bandar Lampung','Tanjung Karang','Kotabumi'],
  tn:['Bukit Barisan','Sitinjau Lauik','Padang Panjang','Lubuk Alung','Kerinci','Batu Raja','Sibolga','Karo'],bn:['Musi','Ampera','Siak','Batanghari','Kampar','Indragiri','Asahan','Rokan']},
 kalimantan:{nm:'Pulau Kalimantan',ds:'Banjarmasin - Samarinda: dataran rawa datar, sungai besar, kebun sawit, rumah betang, perahu klotok, jembatan sangat panjang',p:12000,ic:'🌴',hill:.55,look:'kalimantan',bw:[.4,.08],lc:['#9cc8c0','#6aa88a','#2f7a50','#3f8f5a'],lm:[.5,.45,.5],gc:['#7ca33a','#5a7f2a'],tc:['#1b5a2a','#26703a','#2e6b1f','#4a8a2a'],cf:.12,ts:1.15,nb:[4,5],nt:[1,1],tl:[900,1500],bl:[800,1600],sky:['#8fd0c0','#f3f6d8'],far:'#7fa88f',mid:'#3d9a52',gr:'#1f6b3a',
  st:['Banjarmasin','Banjarbaru','Martapura','Kandangan','Barabai','Tanjung','Balikpapan','Samarinda','Tenggarong','Bontang','Pontianak','Singkawang','Sampit','Palangka Raya','Pangkalan Bun','Kuala Kapuas','Muara Teweh','Tarakan'],
  tn:['Meratus','Kapuas Hulu','Muller','Schwaner','Bukit Soeharto','Kelam','Palung','Tabalong'],bn:['Barito','Kapuas','Mahakam','Kahayan','Martapura','Landak','Mentaya','Kayan']}};
const MD=()=>MAPS[S.map]||MAPS.jawa;
const TR=[
{n:'KA Lokal Bandung Raya',s:'Lokomotif CC 201 (GE U18C) krem-hijau + gerbong ekonomi',p:0,v:200,a:2.4,b:3.3,m:1,k:'loco',lv:{lg:'hc',pat:'cg',u:'#efe3c4',bd:'#1f4d2a',st:'#2e6b3a',st2:'#d4af37',r:'#c62828',no:'CC 201 45',img:'cc201',cl:{sty:'cream',body:'#f1e8cf',gr:'#3b5b47',pl:1},ty:-20},c1:'#2e6b3a',cb:'#efe3c4',c2:'#d4af37',c3:'#1f4d2a',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Bima',s:'Lokomotif CC 203 + gerbong eksekutif',p:1500,v:200,a:2.4,b:3.3,m:1.4,k:'loco',lv:{lg:'oh',pat:'ow',u:'#ee6a33',bd:'#9aa7ae',st:'#f57c00',st2:'#1b4f9c',r:'#c62828',no:'CC 203 95 06',img:'cc203',ty:-20},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#f57c00',c3:'#1b4f9c',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'Kereta Uap Jaladara',s:'Lokomotif uap + gerbong kayu',p:2500,v:120,a:1.6,b:2.5,m:2,k:'steam',c1:'#212121',cb:'#2e7d32',c2:'#fdd835',cars:['uap','tdr','kay','kay','kay','kay','kay','kay','kay','kay']},
{n:'KA Taksaka',s:'Lokomotif CC 203 putih-biru + gerbong eksekutif',p:4000,v:190,a:2.4,b:3.3,m:1.8,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#1b4f9c',st2:'#0d2f66',r:'#1b4f9c',no:'CC 203 13 12',img:'cc203',cl:{red:'#1b4f9c',blue:'#0d2f66'},ty:-20},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#1b4f9c',c3:'#0d2f66',cars:['cc','eks','eks','eks','eks','res','eks','eks','eks','bag']},
{n:'LRT Jabodebek',s:'Inka-Bombardier',p:6000,v:160,a:2.7,b:3.4,m:1.7,k:'mrt',nz:3,c1:'#fafafa',c2:'#29b6f6',c3:'#ff7043',cars:['ec','em','em','em','em','em','em','em','em','ec']},
{n:'KA Argo Bromo Anggrek',s:'Lokomotif CC 206 + gerbong eksekutif',p:8000,v:200,a:2.4,b:3.3,m:2.2,k:'loco',lv:{lg:'po',pat:'rw',u:'#f3f6f8',bd:'#9aa7ae',st:'#e64a19',st2:'#9e9e9e',r:'#c62828',no:'CC 206 13 21',img:'cc206',ty:-24},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#e64a19',c3:'#9e9e9e',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'Kereta Cepat Whoosh',s:'KCIC400AF',p:12000,v:400,a:3.6,b:4.6,m:3,k:'bullet',c1:'#fafafa',c2:'#d32f2f',c3:'#ffc107',cars:['bh','bm','bm','bm','bm','bm','bm','bm','bm','bh']},
{n:'KA Barang Peti Kemas',s:'Lokomotif CC 206 + gerbong barang',p:3500,v:200,a:2.4,b:3.3,m:2.6,k:'loco',lv:{lg:'pb',pat:'rw',u:'#f3f6f8',bd:'#9aa7ae',st:'#e64a19',st2:'#9e9e9e',r:'#c62828',no:'CC 206 13 77',img:'cc206',cl:{red:'#1c2f6b',navy:'#7aa6d8',roof:'#4a5560'},ty:-24},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#e64a19',c3:'#9e9e9e',cars:['cc','ctn','ctn','ctn','tgk','tgk','tgk','bk','bk','brg']},
{n:'KA Merah Perkasa',s:'Lokomotif CC 300 + gerbong ekonomi',p:5500,v:185,a:2.4,b:3.2,m:1.6,k:'loco',lv:{lg:'mr',nl:1,pat:'bw',u:'#e53935',bd:'#b71c1c',st:'#e53935',st2:'#b71c1c',r:'#e53935',no:'CC 300 12 05',ty:-22},c1:'#e53935',cb:'#efe3c4',c2:'#b71c1c',c3:'#7f1414',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Hijau Khatulistiwa',s:'Lokomotif CC 206 hijau + gerbong eksekutif',p:7000,v:200,a:2.4,b:3.3,m:2,k:'loco',lv:{lg:'hk',pat:'rw',u:'#2f6a35',bd:'#1f3d24',st:'#2f6a35',st2:'#f2c315',r:'#2f6a35',no:'CC 206 09 03',img:'cc206',cl:{red:'#2f6a35',navy:'#f2c315',roof:'#1f3d24',body:'#eef2ea'},ty:-24},c1:'#2f6a35',cb:'#efe3c4',c2:'#f2c315',c3:'#1f3d24',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'KA Vintage Oranye-Biru',s:'Lokomotif CC 201 oranye-biru + gerbong ekonomi',p:4500,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'cg',u:'#f3f6f8',bd:'#9aa7ae',st:'#f06a1e',st2:'#0c3b8c',r:'#c62828',no:'CC 201 45',img:'cc201',cl:{sty:'ob',body:'#f3f4f4',lgo:'twoS',lc:'#fff'},ty:-20},c1:'#0c3b8c',cb:'#f3f4f4',c2:'#f06a1e',c3:'#0c3b8c',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Vintage Putih-Biru',s:'Lokomotif CC 201 putih-biru + gerbong ekonomi',p:5000,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'cg',u:'#f3f6f8',bd:'#9aa7ae',st:'#7ca3d6',st2:'#0d1b4d',r:'#c62828',no:'CC 201 94',img:'cc201',cl:{sty:'wb',body:'#f7f8f8',lgo:'two'},ty:-20},c1:'#1b4f9c',cb:'#f1f3f5',c2:'#7ca3d6',c3:'#0d1b4d',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Vintage Putih-Oranye',s:'Lokomotif CC 201 putih-oranye KAI + gerbong ekonomi',p:5000,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'cg',u:'#f3f6f8',bd:'#9aa7ae',st:'#f27e14',st2:'#102a66',r:'#c62828',no:'CC 201 83 07',img:'cc201',cl:{sty:'wo',body:'#f7f8f8',lgo:'kai',lc:'#1c3f8a'},ty:-20},c1:'#e8720c',cb:'#f1f3f5',c2:'#f27e14',c3:'#102a66',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
 /* kereta berlokomotif CC 203 */
{n:'KA Gajayana',s:'Lokomotif CC 203 putih-merah + gerbong eksekutif',p:3000,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#c01212',st2:'#1b1a78',r:'#c01212',no:'CC 203 98 22',img:'cc203',cl:{},ty:-20},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#c01212',c3:'#1b1a78',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'KA Argo Lawu',s:'Lokomotif CC 203 biru + gerbong eksekutif',p:5200,v:200,a:2.4,b:3.3,m:1.8,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#1c4fa0',st2:'#0d2f66',r:'#1c4fa0',no:'CC 203 97 11',img:'cc203',cl:{red:'#1c4fa0',blue:'#0d2f66'},ty:-20},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#1c4fa0',c3:'#0d2f66',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'KA Sancaka',s:'Lokomotif CC 203 kuning + gerbong bisnis',p:3800,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#2e7d32',st2:'#1b5e20',r:'#f2b600',no:'CC 203 99 03',img:'cc203',cl:{red:'#f2b600',blue:'#1b1a78'},ty:-20},c1:'#eef3f1',cb:'#eef3f1',c2:'#2e7d32',c3:'#1b5e20',cars:['cc','bis','bis','bis','bis','bis','bis','bis','bis','bag']},
{n:'KA Lokal Cikuray',s:'Lokomotif CC 203 + gerbong ekonomi',p:1800,v:200,a:2.4,b:3.3,m:1.2,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#c01212',st2:'#1b1a78',r:'#c01212',no:'CC 203 96 17',img:'cc203',cl:{},ty:-20},c1:'#f3f6f8',cb:'#efe3c4',c2:'#c01212',c3:'#1b1a78',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Wisata Sultan',s:'Lokomotif CC 203 ungu + panoramic, tidur & restorasi',p:6500,v:200,a:2.4,b:3.3,m:2,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#6a1b9a',st2:'#fdd835',r:'#6a1b9a',no:'CC 203 94 08',img:'cc203',cl:{red:'#6a1b9a',blue:'#fdd835',roof:'#3a1a4a'},ty:-20},c1:'#f7f4ee',cb:'#f7f4ee',c2:'#6a1b9a',c3:'#fdd835',cars:['cc','pan','pan','res','tdu','tdu','tdu','res','pan','bag']},
{n:'KA Barang Semen',s:'Lokomotif CC 203 oranye + gerbong semen',p:2600,v:200,a:2.4,b:3.3,m:2.4,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#e65100',st2:'#263238',r:'#e65100',no:'CC 203 93 15',img:'cc203',cl:{red:'#e65100',blue:'#263238'},ty:-20},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#e65100',c3:'#263238',cars:['cc','smn','smn','smn','smn','smn','smn','smn','smn','smn']},
{n:'KA Barang Kayu',s:'Lokomotif CC 203 hijau + gerbong kayu gelondongan',p:2600,v:200,a:2.4,b:3.3,m:2.4,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#2f6a35',st2:'#1f3d24',r:'#2f6a35',no:'CC 203 92 07',img:'cc203',cl:{red:'#2f6a35',blue:'#1f3d24',roof:'#1f3d24'},ty:-20},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#2f6a35',c3:'#1f3d24',cars:['cc','kyu','kyu','kyu','kyu','kyu','kyu','kyu','kyu','kyu']},
{n:'KA Paket Kilat',s:'Lokomotif CC 203 + gerbong paket & pos',p:2900,v:200,a:2.4,b:3.3,m:2.2,k:'loco',lv:{lg:'oh',pat:'ow',u:'#f3f6f8',bd:'#9aa7ae',st:'#c62828',st2:'#263238',r:'#c62828',no:'CC 203 95 21',img:'cc203',cl:{red:'#c62828',blue:'#263238'},ty:-20},c1:'#f3f6f8',cb:'#f3f6f8',c2:'#c62828',c3:'#263238',cars:['cc','pkt','pkt','pkt','pkt','pkt','pkt','pkt','pkt','pkt']},
{n:'KA Argo Garis Biru',s:'Lokomotif CC 201 putih garis biru + gerbong ekonomi',p:4800,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'cg',u:'#f3f6f8',bd:'#9aa7ae',st:'#7ca3d6',st2:'#0d1b4d',r:'#c62828',no:'CC 201 90',img:'cc201',cl:{sty:'wb',body:'#f7f8f8',lgo:'twoS',lc:'#f07a1b'},ty:-20},c1:'#7ca3d6',cb:'#f1f3f5',c2:'#7ca3d6',c3:'#0d1b4d',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Oranye-Biru KAI',s:'Lokomotif CC 201 oranye-biru logo KAI + gerbong ekonomi',p:5200,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'cg',u:'#f3f6f8',bd:'#9aa7ae',st:'#0c3b8c',st2:'#f06a1e',r:'#c62828',no:'CC 201 04 02',img:'cc201',cl:{sty:'ob',body:'#f3f4f4',lgo:'kai',lc:'#fff'},ty:-20},c1:'#0c3b8c',cb:'#f1f3f5',c2:'#0c3b8c',c3:'#f06a1e',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Putih Diagonal',s:'Lokomotif CC 201 putih strip diagonal + gerbong ekonomi',p:5000,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'cg',u:'#f3f6f8',bd:'#9aa7ae',st:'#17306f',st2:'#f07a1b',r:'#c62828',no:'CC 201 96',img:'cc201',cl:{sty:'diag',body:'#f7f8f8',lgo:'twoD'},ty:-20},c1:'#17306f',cb:'#f1f3f5',c2:'#17306f',c3:'#f07a1b',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Putih-Oranye Swoosh',s:'Lokomotif CC 201 putih-oranye swoosh + gerbong ekonomi',p:5400,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'cg',u:'#f3f6f8',bd:'#9aa7ae',st:'#e8720c',st2:'#102a66',r:'#c62828',no:'CC 201 83 07',img:'cc201',cl:{sty:'wos',body:'#f7f8f8',lgo:'swoosh'},ty:-20},c1:'#e8720c',cb:'#f1f3f5',c2:'#e8720c',c3:'#102a66',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Lokal Krem-Hijau KAI',s:'Lokomotif CC 201 krem-hijau logo KAI + gerbong ekonomi',p:4200,v:200,a:2.4,b:3.3,m:1.5,k:'loco',lv:{lg:'oh',pat:'cg',u:'#f3f6f8',bd:'#9aa7ae',st:'#3b5b47',st2:'#d4af37',r:'#c62828',no:'CC 201 83 31',img:'cc201',cl:{sty:'cream',body:'#f1e8cf',gr:'#3b5b47',lgo:'kai',lc:'#2f5a3a',pl:1},ty:-20},c1:'#3b5b47',cb:'#f1f3f5',c2:'#3b5b47',c3:'#d4af37',cars:['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag']},
{n:'KA Argo Parahyangan',s:'Lokomotif CC 206 biru-oranye + gerbong eksekutif',p:6200,v:200,a:2.4,b:3.3,m:2.1,k:'loco',lv:{lg:'po',pat:'rw',u:'#f3f6f8',bd:'#9aa7ae',st:'#1565c0',st2:'#f57c00',r:'#1565c0',no:'CC 206 13 45',img:'cc206',cl:{red:'#1565c0',navy:'#f57c00',roof:'#37474f',body:'#f4f7fa'},ty:-24},c1:'#f4f7fa',cb:'#f4f7fa',c2:'#1565c0',c3:'#f57c00',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'KA Mutiara Selatan',s:'Lokomotif CC 206 hitam-oranye + gerbong eksekutif',p:5800,v:200,a:2.4,b:3.3,m:2.0,k:'loco',lv:{lg:'po',pat:'rw',u:'#f3f6f8',bd:'#9aa7ae',st:'#ef6c00',st2:'#1b1b1f',r:'#ef6c00',no:'CC 206 14 08',img:'cc206',cl:{red:'#ef6c00',navy:'#1b1b1f',roof:'#2b2f33',body:'#e9ebec'},ty:-24},c1:'#e9ebec',cb:'#e9ebec',c2:'#ef6c00',c3:'#1b1b1f',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'KA Argo Dwipangga',s:'Lokomotif CC 206 merah-putih + gerbong eksekutif',p:7500,v:200,a:2.4,b:3.3,m:2.2,k:'loco',lv:{lg:'po',pat:'rw',u:'#f3f6f8',bd:'#9aa7ae',st:'#c62828',st2:'#7f1d1d',r:'#c62828',no:'CC 206 13 62',img:'cc206',cl:{red:'#c62828',navy:'#7f1d1d',roof:'#5a2a2a',body:'#fafafa'},ty:-24},c1:'#fafafa',cb:'#fafafa',c2:'#c62828',c3:'#7f1d1d',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'KA Serayu Kuning',s:'Lokomotif CC 206 kuning-biru + gerbong eksekutif',p:4800,v:200,a:2.4,b:3.3,m:1.9,k:'loco',lv:{lg:'po',pat:'rw',u:'#f3f6f8',bd:'#9aa7ae',st:'#f2c315',st2:'#1c2b6e',r:'#f2c315',no:'CC 206 12 31',img:'cc206',cl:{red:'#f2c315',navy:'#1c2b6e',roof:'#4a4a2a',body:'#fbfaf0'},ty:-24},c1:'#fbfaf0',cb:'#fbfaf0',c2:'#f2c315',c3:'#1c2b6e',cars:['cc','eks','eks','eks','res','eks','eks','eks','eks','bag']},
{n:'KAI Logistik CC 206',s:'Lokomotif CC 206 biru logistik + gerbong barang',p:3200,v:200,a:2.4,b:3.3,m:2.5,k:'loco',lv:{lg:'po',pat:'rw',u:'#f3f6f8',bd:'#9aa7ae',st:'#1c4fa0',st2:'#e65100',r:'#1c4fa0',no:'CC 206 13 90',img:'cc206',cl:{red:'#1c4fa0',navy:'#e65100',roof:'#37474f',body:'#eef2f6'},ty:-24},c1:'#eef2f6',cb:'#eef2f6',c2:'#1c4fa0',c3:'#e65100',cars:['cc','ctn','ctn','ctn','tgk','tgk','tgk','bk','bk','brg']}
];
/* ===== LIVERY BARU UNTUK SEMUA LOKOMOTIF: Vintage, RNB (merah-biru), WNB (putih-biru) ===== */
(function(){const cp=o=>JSON.parse(JSON.stringify(o)),F=n=>TR.find(t=>t.n==n),
 NMK={'CC 201':['KA Penataran','KA Arjuna Ekspres','KA Malioboro Ekspres'],'CC 203':['KA Bangunkarta','KA Brantas','KA Singasari'],'CC 206':['KA Argo Wilis','KA Argo Muria','KA Argo Sindoro'],'CC 204':['KA Turangga','KA Lodaya','KA Harina'],'Uap':['KA Mak Itam','KA Wisata Ambarawa','KA Sawahlunto Wisata']},
 PAL={vin:{nm:'Vintage',ds:'krem-marun klasik',cb:'#efe3c4',c1:'#7b1f1f',c2:'#d4af37',c3:'#5a3a22',p:5200},
  rnb:{nm:'RNB',ds:'merah-biru',cb:'#f3f6f8',c1:'#d32f2f',c2:'#0d2f66',c3:'#ffffff',p:4600},
  wnb:{nm:'WNB',ds:'putih-biru',cb:'#f7f8f8',c1:'#2f6fd0',c2:'#0b2a66',c3:'#ffffff',p:4600}};
 [['KA Lokal Bandung Raya','CC 201'],['KA Gajayana','CC 203'],['KA Argo Bromo Anggrek','CC 206'],['KA Taksaka','CC 204'],['Kereta Uap Jaladara','Uap']].forEach(([bn,md])=>{const b=F(bn);if(!b)return;
  Object.keys(PAL).forEach(k=>{const ix=Object.keys(PAL).indexOf(k),sr=md=='CC 204'?F(['KA Gajayana','KA Argo Bromo Anggrek','KA Lokal Bandung Raya'][ix]):b,md2=md=='CC 204'?['CC 203','CC 206','CC 201'][ix]:md,P=PAL[k],t=cp(sr),lv=t.lv;t.n=NMK[md][ix];t.s='Lokomotif '+md2+' '+P.ds+' + gerbong';t.p=P.p+(md=='Uap'?-1700:0);t.m=1.6;t.c1=P.c1;t.cb=P.cb;t.c2=P.c2;t.c3=P.c3;
   if(lv){delete lv.lg;lv.u=P.cb;lv.st=P.c1;lv.st2=P.c2;lv.bd=k=='vin'?P.c3:P.c2;
    if(lv.img=='cc201')lv.cl=k=='vin'?{sty:'cream',body:P.cb,gr:P.c1,pl:1}:{sty:'wb',body:'#f7f8f8',s1:P.c1,s2:P.c2,lgo:'two'};
    else if(lv.img=='cc203')lv.cl={red:P.c1,blue:P.c2,roof:k=='vin'?'#5a3a22':'#37474f',body:P.cb};
    else if(lv.img=='cc206')lv.cl={red:P.c1,navy:P.c2,roof:k=='vin'?'#5a3a22':'#37474f',body:P.cb}}
   else t.cs=k=='vin'?{b0:'#4f7a5a',b1:'#2f5d3a',b2:'#14291c',cab:'#4a2f1d',roof:'#7b1f1f'}:k=='rnb'?{b0:'#ef5350',b1:'#c62828',b2:'#6e1313',cab:'#0d2f66',roof:'#0d2f66'}:{b0:'#ffffff',b1:'#cfd8dc',b2:'#7a8890',cab:'#0b2a66',roof:'#2f6fd0'};
   TR.push(t)})})})();
/* ===== KA KARGO MEMAKAI LOKOMOTIF CC 205; KARGO CC 206 DIJADIKAN KERETA PENUMPANG ===== */
(function(){const F=n=>TR.find(t=>t.n==n),E8=['cc','eko','eko','eko','eko','eko','eko','eko','eko','bag'];
 [['KA Barang Semen','Lokomotif CC 205 oranye-hitam + gerbong semen',{orange:'#e65100',blue:'#263238'},'CC 205 13 05'],
  ['KA Barang Kayu','Lokomotif CC 205 hijau + gerbong kayu',{orange:'#2f6a35',blue:'#1f3d24'},'CC 205 13 07'],
  ['KA Paket Kilat','Lokomotif CC 205 merah-biru + gerbong paket',{orange:'#c62828',blue:'#1b2a5e'},'CC 205 13 09']].forEach(([n,s,cl,no])=>{const t=F(n);if(!t)return;t.s=s;t.lv.img='cc205';t.lv.cl=cl;t.lv.no=no});
 /* kargo CC 206 -> kereta penumpang */
 let t=F('KA Barang Peti Kemas');if(t){t.n='KA Supas';t.s='Lokomotif CC 206 biru + gerbong ekonomi';t.m=1.4;t.cars=E8.slice();t.c1='#1c2f6b';t.cb='#f3f6f8';t.c2='#7aa6d8';t.c3='#1c2f6b';t.lv.no='CC 206 13 77'}
 t=F('KAI Logistik CC 206');if(t){t.n='KA Logawa';t.s='Lokomotif CC 206 biru-oranye + gerbong bisnis';t.m=1.6;t.cars=['cc','bis','bis','bis','bis','res','bis','bis','bis','bag'];t.c1='#1c4fa0';t.cb='#eef2f6';t.c2='#e65100';t.c3='#37474f';t.lv.no='CC 206 13 90'}
 /* kereta penumpang baru dengan lokomotif CC 205 (livery sesuai gambar referensi) */
 const b=F('KA Gajayana');if(b){[['KA Kahuripan','Lokomotif CC 205 oranye-biru + gerbong ekonomi',4000,1.5,{},'#f25c2a','#2a3890',E8],
  ['KA Jayabaya','Lokomotif CC 205 merah-biru tua + gerbong bisnis',4600,1.7,{orange:'#d32f2f',blue:'#1a237e'},'#d32f2f','#1a237e',['cc','bis','bis','bis','bis','res','bis','bis','bis','bag']]].forEach(([n,s,p,m,cl,c1,c2,cars])=>{
   const t=JSON.parse(JSON.stringify(b));t.n=n;t.s=s;t.p=p;t.m=m;t.lv.img='cc205';t.lv.cl=cl;t.lv.no='CC 205 13 '+(n.length%2?'03':'11');t.c1=c1;t.cb='#f3f6f8';t.c2=c2;t.c3='#ffffff';t.cars=cars;TR.push(t)})}
})();
const SPD=2.5,lq=v=>Math.round(v*SPD/5)*5;TR.forEach(t=>{t.v=Math.min(800,Math.round(t.v*SPD));t.a*=SPD;t.b*=SPD});
let S={coin:0,own:[0],sel:0,hi:0,snd:1,df:1,tod:3,wx:3,au2:1,pa:1,map:'jawa',maps:['jawa']};
try{Object.assign(S,JSON.parse(localStorage.getItem('kn1')||'{}'))}catch(e){}
if(S.pa==null)S.pa=1;if(S.v25==null)S.v25=1;if(S.dt==null)S.dt=0;if(!S.au2){S.au2=1;S.tod=3;S.wx=3}if(!MAPS[S.map])S.map='jawa';S.maps=(S.maps||['jawa']).filter(k=>MAPS[k]);if(!S.maps.includes('jawa'))S.maps.push('jawa');if(!S.maps.includes(S.map))S.map='jawa';S.cons=S.cons||{};S.cw=S.cw||['eko',...Object.values(S.cons)];S.own=S.own.filter(i=>i<TR.length);if(!S.own.includes(0))S.own.push(0);if(!TR[S.sel]||!S.own.includes(S.sel))S.sel=0;
const sv=()=>{try{localStorage.setItem('kn1',JSON.stringify(S))}catch(e){}};

/* ===== SIKLUS OTOMATIS WAKTU & CUACA =====
   Siang 5 menit lalu malam 5 menit (20 detik senja di tiap pergantian).
   Cuaca (siklus 8 menit): cerah 2 mnt -> hujan 2 mnt -> cerah 2 mnt -> berkabut 2 mnt. */
const DAY_S=300,WX_S=120,DUSK_S=20;let ENVT=0,ATOD=0,AWX=0;
const TD=()=>S.tod==3?ATOD:S.tod,WXV=()=>S.wx==3?AWX:(S.wx||0);
function envClock(dt){ENVT+=dt;const c=ENVT%(DAY_S*2),n=c<DAY_S-DUSK_S?0:c<DAY_S?1:c<DAY_S*2-DUSK_S?2:1,w=Math.floor(ENVT/WX_S)%4,nw=w==1?1:w==3?2:0;
 if(n!==ATOD){const pr=ATOD;ATOD=n;if(S.tod==3&&G.m=='play')toast(n==2?'🌙 Malam tiba':n==1?(pr==0?'🌇 Senja':'🌅 Fajar'):'☀ Hari siang')}
 if(nw!==AWX){AWX=nw;if(S.wx==3&&G.m=='play')toast(nw==1?'🌧 Hujan turun (2 menit)':nw==2?'🌫 Kabut tebal (2 menit)':'🌤 Cuaca cerah')}}
const DF=[.6,1,1.6],DN=['MUDAH','NORMAL','SULIT'],TN=['☀ SIANG','🌇 SORE','🌙 MALAM','🔄 OTOMATIS'],WN=['CERAH','HUJAN','BERKABUT','🔄 OTOMATIS'];
let W,H,u,G={m:'menu',pos:0,v:10,r:{st:[],sg:[],cx:[]},pf:[],lp:0,lv:1,sc:0,sf:100,cg:0},tm=0,K={},th=0,bk=0,em=0,DPRv=1,ck="",REC=null,MIR=0,PPL=false,WPH=null,GK="",dtS=.016,SPR={};
/* HUD: tulis ke DOM hanya jika nilainya berubah (hindari layout/reflow tiap frame) */
function hT(id,v){if(HC[id]!==v){HC[id]=v;$(id).textContent=v}}
function hP(id,p,v){const k=id+'.'+p;if(HC[k]!==v){HC[k]=v;$(id)[p]=v}}
function hS(id,p,v){const k=id+'#'+p;if(HC[k]!==v){HC[k]=v;$(id).style[p]=v}}
function hC(id,c,on){const k=id+'@'+c;on=!!on;if(HC[k]!==on){HC[k]=on;$(id).classList.toggle(c,on)}}
function rs(){const dp=devicePixelRatio||1,q=QLV[QL],d=Math.max(Math.min(1,dp),Math.min(dp,q.cap,Math.sqrt(6.5e6/(innerWidth*innerHeight))));LQF=q.lq;W=innerWidth;H=innerHeight;const d2=Math.round(W*d)/W;DPRv=d2;cv.width=Math.round(W*d2);cv.height=Math.round(H*d2);x.setTransform(d2,0,0,d2,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality=QL<2?"high":"medium";u=Math.max(.5,Math.min(H/600,W/760));OFFC=null;LIMX=null;HXV=null;WARM=45}
QL=(S.gq|0)==2?3:0;addEventListener('resize',rs);rs();
function toast(m){const e=$('toast');e.textContent=m;e.classList.remove('sh');void e.offsetWidth;e.classList.add('sh')}
/* screens */
function show(id){document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id==id))}
function hud(on){CPAN=0;CPANc=0;for(const k in HC)delete HC[k];HXV=null;LIMX=null;WARM=45;$('hud').classList.toggle('on',on);$('ctl').classList.toggle('on',on)}
function toMenu(){hornOff();sayStop();S.hi=Math.max(S.hi,Math.floor(G.sc||0));sv();G={m:'menu',pos:0,v:10,r:{st:[],sg:[],cx:[]},pf:[],lp:0,lv:1,sc:0,sf:100,cg:0};hud(0);$('mi').textContent='🪙 '+S.coin+'  •  🏆 Skor Tertinggi '+S.hi+'  •  🗺 '+MD().nm;show('menu')}
/* level */
const STD=8000; /* jarak antar stasiun (meter) */
let EVP=false,EVR=null;
/* ===== PETA KECIL (rute di atas layar): stasiun berhenti/dilewati, terowongan, jembatan, posisi kereta ===== */
let MMc=0;
function drawMM(){const c=document.getElementById('mm');if(!c||!G.r)return;const q=c.getContext('2d'),w=260,h=46,a=G.pos-600,b=G.pos+STD*3,X=p=>8+(p-a)/(b-a)*(w-16),R=G.r;
 q.setTransform(2,0,0,2,0,0);q.clearRect(0,0,w,h);q.lineCap='round';
 q.strokeStyle='rgba(255,255,255,.3)';q.lineWidth=4;q.beginPath();q.moveTo(8,31);q.lineTo(w-8,31);q.stroke();
 for(const z of R.sc||[]){if(z.x+z.w<a||z.x>b)continue;q.strokeStyle=z.k=='tun'?'#a1887f':'#4fc3f7';q.lineWidth=6;q.beginPath();q.moveTo(Math.max(8,X(z.x)),31);q.lineTo(Math.min(w-8,X(z.x+z.w)),31);q.stroke()}
 const nx=nextSt();q.textAlign='center';q.font='bold 8px sans-serif';
 for(const s of R.st){const m=s.x+SP/2;if(m<a||m>b)continue;const px=X(m);
  if(s.skp){q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=1.4;q.beginPath();q.arc(px,31,3.2,0,7);q.stroke()}
  else{const big=s.imp>=3;q.fillStyle=s.imp>=3?'#ffd54f':s.imp==2?'#ffffff':'#b3e5fc';q.beginPath();q.arc(px,31,big?6:4.8,0,7);q.fill();if(s===nx){q.strokeStyle='#69f0ae';q.lineWidth=2;q.beginPath();q.arc(px,31,8.5,0,7);q.stroke()}
   q.fillStyle='#fff';q.fillText(s.nm.slice(0,9),Math.min(w-22,Math.max(22,px)),19)}}
 const tx=X(G.pos);q.fillStyle='#ff5252';q.beginPath();q.moveTo(tx+6,31);q.lineTo(tx-4,25.5);q.lineTo(tx-4,36.5);q.closePath();q.fill();
 q.fillStyle='rgba(255,255,255,.75)';q.font='7px sans-serif';q.textAlign='left';q.fillText('PETA RUTE',6,8);q.textAlign='right';q.fillText('● berhenti  ○ dilewati',w-6,8)}
/* ===== KELAS KERETA & TINGKAT STASIUN =====
   Stasiun: 3 Besar (inti), 2 Bagus, 1 Biasa, 0 Halte. Kelas mahal (eksekutif/cepat) hanya singgah di Besar+Bagus,
   kelas menengah (bisnis) Besar+Bagus+sebagian Biasa, kelas bawah (ekonomi/komuter) Besar+Bagus+Biasa (Halte dilewati). */
function clsOf(cr,t){const h=a=>cr.some(c=>a.includes(c));
 if(t.k=='bullet')return{nm:'Cepat Premium',tr:3};if(h(['pan']))return{nm:'Panoramic',tr:3};if(h(['tdu']))return{nm:'Tidur',tr:3};
 if(h(['eks'])&&h(['eko']))return{nm:'Campuran Eksekutif dan Ekonomi',tr:2};if(h(['eks']))return{nm:'Eksekutif',tr:3};if(h(['bis']))return{nm:'Bisnis',tr:2};
 if(t.k=='mrt')return{nm:'Komuter',tr:1};if(h(['kay']))return{nm:'Wisata',tr:2};if(h(FR))return{nm:'Barang',tr:1};return{nm:'Ekonomi',tr:1}}
/* kelas = yang tertinggi antara rancangan kereta (nama/harga/gerbong bawaan) dan rangkaian gerbong yang sedang dipasang */
function trCls(t){const nm=t.n||'',base=clsOf(t.cars||[],t),cur=clsOf(carsOf(t),t);let c=cur.tr>base.tr?cur:base;
 if(c.tr<3&&/argo|bima|taksaka|gajayana|turangga|lodaya|mutiara|bangunkarta|wilis|dwipangga|parahyangan|muria|sindoro|hijau khatulistiwa/i.test(nm))c={nm:'Eksekutif',tr:3};
 else if(c.nm=='Ekonomi'&&t.k=='loco'&&!/lokal|penataran|kahuripan|harina|cikuray|supas/i.test(nm)&&(t.p||0)>=4000)c={nm:'Ekonomi Premium',tr:2};
 return c}
const IMPN=['Halte','Stasiun Biasa','Stasiun Bagus','Stasiun Besar'],stServes=(tr,s)=>tr>=3?s.imp>=2:tr==2?(s.imp>=2||(s.imp==1&&s.alt)):s.imp>=1,
 nsIdx=()=>{const R=G.r.st;let i=G.ni;while(R[i]&&R[i].skp)i++;return i},nextSt=()=>G.r.st[nsIdx()],destName=()=>{const l=MD().st;return l[l.length-1]},
 stopList=n=>G.r.st.slice(1).filter(q=>!q.skp).slice(0,n).map(q=>q.nm),
 planTxt=()=>'🎫 Kelas '+trCls(TR[S.sel]).nm+' • tujuan akhir '+destName()+' • berhenti di '+stopList(3).join(', ')+'…';
function more(r,n){const t=effT(TR[S.sel]),sc=Math.max(1,t.v/200),L=[90,120,160,200,250,300,350].map(lq);
 for(let k=0;k<n;k++){const i=r.st.length,p=r.st[i-1],mx=Math.min(1+Math.floor(i/3),6),pk=()=>L[Math.floor(Math.random()*(mx+1))],b=p.x+STD,a=p.x+SP+40,cvR=Math.random(),cvK=cvR<.3?'h':cvR<.42?'v':0;const ti=trCls(TR[S.sel]).tr,ir=Math.random(),imp=i==1?3:(i%5==1?(ir<.4?3:2):(ir<.12?3:ir<.3?2:ir<.72?1:0)),alt=Math.random()<.5,skp=i>=1&&!stServes(ti,{imp,alt}),SSt=[[2],[3,2,1],[1,0,4],[0,4]][imp]; /* stasiun bawah tanah (terowongan) tidak dipakai lagi: diganti hall tertutup 'h' */
  r.st.push({x:b,nm:MD().st[i%MD().st.length],done:skp?1:0,imp,alt,skp,sty:SSt[Math.random()*SSt.length|0],pal:Math.random()*5|0,ln:(EVP=i>=1&&!skp)?0:(skp?0:Math.random()*2|0),evp:EVP,cv:cvK,wx:b-560,ex:b+SP+350}); /* persilangan kereta berlaku di SEMUA stasiun (kereta Anda selalu masuk Jalur 1, lawan di Jalur 2) */
  /* stasiun tertutup: 'u' bawah tanah (cangkang terowongan), 'h' hall beratap kaca-baja, 'v' di bawah jalan layang */
  if(cvK=='u'){const sl=TSTY.map((q,j)=>q.gal?-1:j).filter(j=>j>=0);(r.sc=r.sc||[]).push({k:'tun',x:b-110,w:SP+220,sy:sl[Math.random()*sl.length|0],nm:MD().st[i%MD().st.length],stn:1})}
  /* rambu batas kecepatan: diurutkan menurut posisi (limAt memakai yang terakhir di array) */
  const sg=[{x:a,l:pk()},{x:a+(b-a)*.35,l:pk()}].concat(skp?[{x:b-300,l:lq(160)}]:[{x:b-1000*sc,l:lq(120)},{x:b-550,l:lq(100)},{x:b-300,l:lq(90)}]);
  for(const fr of[.15,.5,.65,.8]){const xx=a+(b-a)*fr;if(xx<b-1000*sc-250)sg.push({x:xx,l:pk()})}
  sg.sort((q1,q2)=>q1.x-q2.x);r.sg.push(...sg);
  /* perlintasan kereta api: sampai 3 per segmen */
  for(const fr of[.2,.45,.7]){const x1=a+(b-a)*fr+(Math.random()-.5)*500;if(x1>a+500&&x1<b-1000*sc-300&&Math.random()<.8)r.cx.push({x:x1,ck:Math.random()<.55,a:0,veh:[],sp:0,hn:0,hh:0,w:0,pass:0})}
  strucs(r,a,b)}}
function gen(){const r={st:[{x:0,nm:MD().st[0],done:1,sty:0,pal:0,ln:0,wx:-1e9,ex:-1e9}],sg:[],cx:[]};more(r,3);return r}
function newLevel(){HILL=34*MD().hill;G.r=gen();G.pq=0;G.wel=0;setTimeout(()=>{try{toast(planTxt())}catch(e){}},3400);G.pos=SP;G.v=0;G.ni=1;G.dw=0;G.ts=0;th=bk=em=0;G.dg=0;G.es=0;G.et=0;G.kb=0;G.sq=[];G.lt=0;G.lh=0;G.m='play';G.ln=0;G.wl=0;G.lb=0;G.lx=null;G.wp=null;G.bm=null;G.fl=null;G.pf=[];show(null);hud(1);toast(MD().nm+' • Tekan MULAI MESIN (E) → '+G.r.st[1].nm+' (JALUR '+(G.r.st[1].ln+1)+')'+(dtOn(TR[S.sel])?' • 🚂🚂 DOUBLE TRAKSI':''))}
function startGame(){G={m:'play',pos:0,v:0,lv:1,sc:0,cg:0,pf:[],lp:0};newLevel()}
const limAt=p=>{let l=lq(90);for(const s of G.r.sg)if(s.x<=p)l=s.l;if(EVR&&p<EVR.sl)l=Math.min(l,Math.max(0,Math.round(Math.sqrt(2*1.8*(EVR.sl-p))*3.6)+5));return l};
function pz(){if(G.m=='play'){G.m='pause';hornOff();sayStop();sv();dtBtn();show('pause')}else if(G.m=='pause'){G.m='play';show(null)}}
/* perlintasan kereta api: palang, lampu, lonceng, dan kendaraan */
const PAL=['#e53935','#1e88e5','#fdd835','#43a047','#8e24aa','#fb8c00','#eceff1'];
function cxT(){const gy=H*.72,sp=(H-gy)+76*u;return{sp,tt:26*u/sp,tb:12*u/sp,tf:60*u/sp,y0:gy-26*u,gy}}
const hw=(y,gy)=>20*u+(y-gy+26*u)*.3;
const nextCx=()=>G.r.cx&&G.r.cx.find(c=>!c.pass&&c.x>G.pos&&c.x-G.pos<Math.max(700,G.v*12));
function traf(c,dt,T){
 const vs=visSpan();if(c.x<G.pos?G.pos-c.x>Math.max(600,vs.L):c.x-G.pos>Math.max(600,vs.R)){c.veh=c.veh.filter(v=>v.hz);return}
 c.sp-=dt;if(c.sp<=0&&c.veh.length<8){const l=Math.random()<.5?0:1;if(!c.veh.some(v=>v.l==l&&(l?v.t>.9:v.t<.1)))c.veh.push({l,t:l?1.05:-.04,ty:['mtr','mtr','car','ang','trk','bus'][Math.random()*6|0],col:PAL[Math.random()*7|0],v:.16+Math.random()*.1});c.sp=.4+Math.random()*1.2}
 c.veh.forEach(v=>{
  if(v.hz){if(v.st=='go'){v.t-=v.v*dt;if(v.t<=T.tt){v.t=T.tt;v.st='stall'}}else if(v.st=='flee')v.t+=v.v*1.6*dt;return}
  let nt=v.t+(v.l?-1:1)*v.v*dt;
  if(c.a>.4){if(!v.l&&v.t<=T.tb-.03)nt=Math.min(nt,T.tb-.03);if(v.l&&v.t>=T.tf+.03)nt=Math.max(nt,T.tf+.03)}
  c.veh.forEach(o=>{if(o!==v&&o.l==v.l){if(!v.l&&o.t>v.t)nt=Math.min(nt,o.t-.1);if(v.l&&o.t<v.t)nt=Math.max(nt,o.t+.1)}});
  v.t=nt});
 c.veh=c.veh.filter(v=>v.t>-.1&&v.t<1.12)}
function xing(dt,len){const T=cxT();
 for(const c of G.r.cx){const d=c.x-G.pos,warn=Math.max(700,G.v*12),act=d<warn&&!(G.pos-len>c.x+8);
  if(G.pos-len>c.x+8)c.pass=1;c.a+=((act?1:0)-c.a)*Math.min(1,dt*2.5);
  if(d>0&&d<warn){if(!c.w){c.w=1;toast('🚧 PERLINTASAN! Tahan KLAKSON')}c.hh=HD?c.hh+dt:0;if(c.hh>.8&&!c.hn){c.hn=1;G.sc+=150*G.lv;toast('Klakson perlintasan! +'+150*G.lv)}}
  if(act&&Math.abs(d)<450){G.bt=(G.bt||0)-dt;if(G.bt<=0){bell();G.bt=.45}}
  traf(c,dt,T);
  if(c.ck&&!c.hz&&!c.hn&&d>0&&d<Math.max(220,G.v*9+60)){c.hz={l:1,t:T.tf+.03,ty:'car',col:'#fdd835',st:'go',hz:1,v:.3};c.veh.push(c.hz)}
  if(c.hn&&c.hz&&c.hz.st!='flee')c.hz.st='flee';
  if(c.hz&&c.hz.st!='flee'&&c.hz.t<=T.tt+.08&&G.pos>=c.x-1&&G.pos-len<=c.x){G.sc=Math.max(0,G.sc-500);G.v*=.4;c.hz.st='flee';toast('💥 Menabrak kendaraan! -500');bad()}}}
/* update */
const segT=i=>{const t=TR[S.sel],r=G.r.st,par=(r[i].x-r[i-1].x-SP)/(Math.min(t.v,200*SPD)*.6/3.6);return(par*1.5+20)/Math.sqrt(DF[S.df])};
function phys(dt,t,mv,N){const kb=G.kb>0,mve=mv*(kb?1.25:1);
 if(G.dw>0){G.v=0;G.dw-=dt;{const s0=G.r.st[G.ni-1];if(s0){if(!s0.dq&&G.dw0>=8&&G.dw<=8.4&&G.dw>0){s0.dq=1;departAnn()}if(!s0.dp&&G.dw0>=8&&G.dw<=1&&G.dw>0){s0.dp=1;ppkaCue(s0)}
  /* urutan berangkat: pengumuman suara PPKA selesai -> peluit PANJANG -> kereta berangkat */
  if(!s0.wst&&(s0.wr||(G.dw<=0&&(!s0.dp||(s0.hd=(s0.hd||0)+dt)>7)))){s0.wst=1;s0.wt=0;s0.wd=S.snd?WHD:.4;whistle();toast('📯 PPKA: peluit panjang, siap berangkat!')}
  if(s0.wst){s0.wt+=dt;if(s0.wt<s0.wd+.3)G.dw=Math.max(G.dw,.001);else G.dw=0}else if(G.dw<=0)G.dw=.001}}
 if(G.dw<=0){G.dw=0;toast('Berangkat! 🚆');G.ts=0;departCue();setTimeout(goHorn,900)}}
 else{
  let a=N>0?t.a*(kb?2:1)*(N/8-G.v/mve):-(.05+.25*t.a*G.v/mv);if(N>0&&a<0)a*=.3;a-=GRAV*hillSlope(G.pos-30);
  a-=em?t.b*1.7:t.b*bk/5;
  G.v=Math.max(0,Math.min(mve,G.v+a*dt));G.pos+=G.v*dt;G.ts+=dt;G.ac=a}
 const kmh=G.v*3.6,L=limAt(G.pos);G.ov=kmh>L+3;
 if(G.ov)G.sc=Math.max(0,G.sc-dt*15*G.lv*DF[S.df]);
 if(kmh>L+25){if(!G.dg)toast('⚠ TERLALU CEPAT!');G.dg+=dt;G.sc=Math.max(0,G.sc-dt*60*DF[S.df])}else G.dg=Math.max(0,G.dg-dt*2);
 G.sc+=G.v*dt*.1*G.lv;G.dk=(G.dk||0)+G.v*dt;if(G.dk>=100){G.dk-=100;G.sc+=50;S.coin+=50;G.cg+=50;(G.fx=G.fx||[]).push({t:tm});tone(1300,.09,'sine',.06);sv()}
 weselStep();const ni=nsIdx(),s=G.r.st[ni],len=trLw(t)/3.67;evStep(dt,s);obstStep(dt,len);
 if(ni>=G.r.st.length-1)more(G.r,3);
 /* stasiun yang tidak disinggahi kelas kereta ini: dilewati tanpa denda */
 {const q=G.r.st[G.ni];if(q&&q.skp){if(!q.t1&&q.x>G.pos&&q.x-G.pos<900){q.t1=1;toast('➡ Kereta ini tidak berhenti di '+q.nm+' ('+IMPN[q.imp]+')')}if(G.pos>q.x+SP+5)G.ni++}}
 if(xing(dt,len))return;
 if(s&&G.dw<=0){
  if(G.v<.4&&G.pos>=s.x+len&&G.pos<=s.x+SP+5){
   const err=Math.abs(G.pos-(s.x+SP-5)),pts=err<4*(2-DF[S.df]/1.6)?300:err<12?200:100,pr={x:G.pq||0},
   par=(s.x-pr.x-SP)/(Math.min(t.v,200*SPD)*.6/3.6),tb=Math.max(0,Math.round((par*1.2-G.ts)*3)),cc=900;
   G.sc+=(pts+tb)*G.lv;S.coin+=cc;G.cg+=cc;s.done=1;G.ni=ni+1;G.pq=s.x;G.v=0;G.dw=G.dw0=dwellT();arriveCue(s);
   toast('JALUR '+(s.ln+1)+' • '+(pts==300?'SEMPURNA! ':pts==200?'BAGUS! ':'OKE! ')+'+'+(pts+tb)*G.lv+' • +900 🪙');ding();sv()}
  else if(G.pos>s.x+SP+5){G.sc=Math.max(0,G.sc-200*G.lv);s.done=1;G.ni=ni+1;G.pq=s.x;toast('KELEWATAN! -'+200*G.lv);bad()}}
 return 1}
function startEng(){if(G.m!='play'||G.es)return;G.es=1;G.et=2.2;crank();toast('Menyalakan mesin…');welcomeAnn();for(let i=0;i<4;i++)G.pf.push({x:G.pos-(TR[S.sel].k=='steam'?2.3:10.4)+i*.4,a:-i*.15,cl:'70,70,70',by:TR[S.sel].k=='steam'?50:47})}
function stopEng(){if(G.m!='play'||G.es!=2)return;if(G.v>1.5){toast('Hentikan kereta dulu!');return}th=0;G.es=0;G.kb=0;engStop();toast('Mesin dimatikan')}
function upd(dt){
 const t=TR[S.sel],mv=effT(t).v/3.6,pl=G.m=='play',run=G.es==2,N=(run&&!(bk>0||em))?th:0;
 if(pl&&G.es==1){G.et-=dt;if(G.et<=0){G.es=2;toast('Mesin hidup ✔')}}
 if(G.kb>0){G.kb-=dt;if(G.kb<=0){G.kb=0;toast('Kobong padam')}}
 if(pl&&run){if(th!==G.lt){G.lt=th;G.lh=0}else{G.lh+=dt;if(G.lh>.3&&G.sq[G.sq.length-1]!==th){G.sq.push(th);G.sqt=tm}}
  if(G.sq.length&&tm-G.sqt>10)G.sq=[];if(G.sq.slice(-4).join('')=='2418'){G.sq=[];G.kb=10;boom();toast('🔥 KOBONG!')}}
 const sy=t.k=='steam',dz=t.k=='loco';
 if((sy||dz)&&(G.m=='menu'||(pl&&run))&&tm-G.lp>(sy?.09:.13)&&(sy?(G.v>0||G.m=='menu'):(N>0||G.m=='menu'))){G.lp=tm;G.pf.push(sy?{x:G.pos-2.3,a:0}:{x:G.pos-10.4,a:0,cl:'60,60,60',by:47});if(dtOn(t)){const o=dtPuffM(t);G.pf.push(sy?{x:G.pos-o,a:0}:{x:G.pos-o,a:0,cl:'60,60,60',by:47})}}
 G.pf.forEach(p=>p.a+=dt);G.pf=G.pf.filter(p=>p.a<2);
 if(G.m=='menu'||G.m=='play'){ai(dt);traf2(dt)}
 if(pl)envState(trLw(t)/3.67);else{TUN*=.9;BRG*=.9}
 envClock(dt);stnAudio();
 if(G.m=='menu'){G.pos+=25*dt;G.v=25}else if(pl&&!phys(dt,effT(t),mv,N))return;
 if(G.m=='menu'||pl){G.cd=(G.cd||0)+G.v*dt;if(G.cd>=12){G.cd-=12;clack(G.v/mv)}if(sy&&(run||G.m=='menu')){G.cs=(G.cs||0)+G.v*dt;if(G.cs>=4){G.cs-=4;chuff(G.v/mv)}}}
 const esv=G.m=='menu'?1:G.es==2?(G.kb>0?1.7:1):G.es==1?Math.min(1,Math.max(0,(2.2-G.et)/2.2)):0;
 eng(G.m=='menu'||pl,G.v/mv,N/8,em?1.4:bk/5,t.k,esv)}

/* drawing */
const LEN={cc:60,uap:66,tdr:40,kay:58,ec:66,em:66,bh:70,bm:66,eko:64,eks:66,res:66,bag:58,brg:60,tgk:60,ctn:64,bk:58,bis:66,pan:66,tdu:66,pkt:60,smn:62,kyu:62},FR=["brg","tgk","ctn","bk","pkt","smn","kyu"];
const CONS={eko:['eko','eko','eko','eko','eko','eko','eko','eko','bag'],eks:['eks','eks','eks','res','eks','eks','eks','eks','bag'],mix:['eks','eks','eks','res','eko','eko','eko','eko','bag'],kay:['kay','kay','kay','kay','kay','kay','kay','kay','kay'],ctn:['ctn','ctn','ctn','ctn','ctn','ctn','ctn','ctn','ctn'],tgk:['tgk','tgk','tgk','tgk','tgk','tgk','tgk','tgk','tgk'],btb:['bk','bk','bk','bk','bk','bk','bk','bk','bk'],brg:['brg','ctn','tgk','bk','brg','ctn','tgk','bk','brg'],
 /* jenis gerbong baru yang dijual di toko */
 bis:['bis','bis','bis','bis','bis','bis','bis','bis','bag'],pan:['pan','pan','pan','pan','pan','pan','pan','pan','bag'],tdu:['tdu','tdu','tdu','tdu','tdu','tdu','tdu','tdu','bag'],
 sul:['pan','pan','res','tdu','tdu','tdu','res','pan','bag'],pkt:['pkt','pkt','pkt','pkt','pkt','pkt','pkt','pkt','pkt'],smn:['smn','smn','smn','smn','smn','smn','smn','smn','smn'],kyu:['kyu','kyu','kyu','kyu','kyu','kyu','kyu','kyu','kyu']},
 CP={eko:0,eks:1500,mix:1800,kay:2500,ctn:1000,tgk:1200,btb:1200,brg:1500,bis:1000,pan:2200,tdu:2800,sul:3500,pkt:1100,smn:1300,kyu:1300},cw=id=>S.cw.includes(id),
 CN={eko:'Ekonomi',eks:'Eksekutif',mix:'Campuran',kay:'Wisata Kayu',ctn:'Barang: Peti Kemas',tgk:'Barang: Tangki BBM',btb:'Barang: Batu Bara',brg:'Barang: Campuran',bis:'Bisnis',pan:'Panoramic',tdu:'Kereta Tidur',sul:'Sultan (Panoramic+Tidur+Resto)',pkt:'Barang: Paket & Pos',smn:'Barang: Semen',kyu:'Barang: Kayu Gelondongan'},
 CD={eko:'Kursi tegak ekonomi',eks:'Kelas eksekutif',mix:'Eksekutif + ekonomi',kay:'Gerbong kayu klasik',ctn:'Kontainer KAI Log',tgk:'Tangki BBM merah',btb:'Hopper batu bara',brg:'Campur 4 jenis barang',bis:'Kelas bisnis hijau-putih',pan:'Jendela atap kaca lebar',tdu:'Kabin tidur malam hari',sul:'Rangkaian mewah: panoramic, tidur & restorasi',pkt:'Gerbong paket tertutup',smn:'Hopper semen curah',kyu:'Platform kayu gelondongan'};
/* ===== GERBONG BARU (toko & ganti gerbong) ===== */
const TGX={tgk:['#2b2f33','#e53935','BBM'],cpo:['#f9a825','#2e7d32','CPO'],lpg:['#c62828','#fafafa','LPG']},
PV={ekp:['eko','#f3f6f8','#1565c0','#1565c0','#ff6f00'],pre:['eks','#f4efe6','#0f4c5c','#0f4c5c','#e0a82e'],ekh:['eko','#e8f5e9','#2e7d32','#a5d6a7','#fff'],klh:['eko','#f1e8cf','#d97a1f','#8a4b0f','#fff'],mer:['eks','#fafafa','#c62828','#c62828','#7f1414'],rsm:['res','#f7f4ee','#e64a19','#e64a19','#ffd54f'],ins:['eks','#fdd835','#f9a825','#37474f','#fff']};
Object.assign(LEN,{ekp:66,pre:66,ekh:66,klh:66,mer:66,rsm:66,ins:66,kyh:58,kym:58,cpo:60,lpg:60,ct2:64,bx2:60,pos:60,rel:62,pup:62});
FR.push('cpo','lpg','ct2','bx2','pos','rel','pup');
Object.assign(CONS,{
 ekp:['ekp','ekp','ekp','ekp','ekp','ekp','ekp','ekp','bag'],
 pre:['pre','pre','pre','rsm','pre','pre','pre','pre','bag'],
 ekh:['ekh','ekh','ekh','ekh','ekh','ekh','ekh','ekh','bag'],
 klh:['klh','klh','klh','klh','klh','klh','klh','klh','bag'],
 mer:['mer','mer','mer','rsm','mer','mer','mer','mer','bag'],
 ins:['ins','ins','ins','ins','ins','ins','ins','ins','ins'],
 kyh:['kyh','kyh','kyh','kyh','kyh','kyh','kyh','kyh','kyh'],
 kym:['kym','kym','kym','kym','kym','kym','kym','kym','kym'],
 pel:['pan','pre','rsm','tdu','mer','ekp','klh','ekh','bag'],
 cpo:['cpo','cpo','cpo','cpo','cpo','cpo','cpo','cpo','cpo'],
 lpg:['lpg','lpg','lpg','lpg','lpg','lpg','lpg','lpg','lpg'],
 ct2:['ct2','ct2','ct2','ct2','ct2','ct2','ct2','ct2','ct2'],
 bx2:['bx2','bx2','bx2','bx2','bx2','bx2','bx2','bx2','bx2'],
 pos:['pos','pos','pos','pos','pos','pos','pos','pos','pos'],
 rel:['rel','rel','rel','rel','rel','rel','rel','rel','rel'],
 pup:['pup','pup','pup','pup','pup','pup','pup','pup','pup'],
 cmb:['cpo','ct2','bx2','rel','lpg','pos','pup','tgk','ctn']});
Object.assign(CP,{ekp:1600,pre:2600,ekh:900,klh:1100,mer:3200,ins:2000,kyh:2800,kym:2800,pel:4200,cpo:1300,lpg:1400,ct2:1100,bx2:1200,pos:1200,rel:1500,pup:1300,cmb:2000});
Object.assign(CN,{ekp:'Ekonomi Premium',pre:'Premium Eksekutif',ekh:'Ekonomi Hijau Klasik',klh:'Klasik Oranye-Krem',mer:'Luxury Merah',ins:'Kereta Inspeksi Kuning',kyh:'Wisata Kayu Hijau',kym:'Wisata Kayu Marun',pel:'Rangkaian Pelangi',cpo:'Barang: Tangki CPO',lpg:'Barang: Tangki LPG',ct2:'Barang: Peti Kemas Warna-warni',bx2:'Barang: Tertutup Hijau',pos:'Barang: Pos Indonesia',rel:'Barang: Rel Baja',pup:'Barang: Pupuk',cmb:'Barang: Campuran Lengkap'});
Object.assign(CD,{ekp:'Kursi ekonomi premium biru-putih',pre:'Eksekutif premium krem-teal + restorasi',ekh:'Ekonomi hijau gaya klasik',klh:'Gerbong klasik oranye-krem',mer:'Eksekutif luxury merah + restorasi',ins:'Gerbong dinas inspeksi',kyh:'Gerbong kayu klasik hijau',kym:'Gerbong kayu klasik marun',pel:'Campuran panoramic, tidur, luxury, premium',cpo:'Tangki minyak sawit kuning',lpg:'Tangki gas LPG merah',ct2:'Kontainer aneka warna',bx2:'Gerbong barang tertutup hijau',pos:'Gerbong pos biru-oranye',rel:'Platform pengangkut rel baja',pup:'Hopper pupuk kuning',cmb:'Campuran 9 jenis gerbong barang'});
/* ===== GERBONG PENUMPANG TAMBAHAN ===== */
const KY={kyh:['#2e5e3a','#ffd54f'],kym:['#7b1f2a','#ffd54f'],kyb:['#2a4d7a','#ffd54f'],kyc:['#d8c59a','#8a6d2b']};
Object.assign(PV,{
 kls:['eks','#e8edf5','#1a237e','#3949ab','#ffd54f'],sgn:['eks','#f1f8e9','#33691e','#c0a020','#ffffff'],sun:['eko','#fff3e0','#ef6c00','#bf360c','#ffffff'],
 ung:['eks','#f3e5f5','#6a1b9a','#fdd835','#ffffff'],bsd:['eko','#eceff1','#546e7a','#0288d1','#ffffff'],pnk:['eko','#fce4ec','#ec407a','#ad1457','#ffffff'],
 blk:['eks','#37474f','#111111','#c9a227','#ffffff'],tqa:['eko','#e0f7fa','#00838f','#006064','#ffffff'],rtr:['eko','#f5ecd5','#b71c1c','#8d6e1f','#ffffff'],
 rsb:['res','#f3f6f8','#1565c0','#0d47a1','#ffd54f'],tdb:['eko','#e8f5e9','#1b5e20','#ffd54f','#ffffff']});
Object.assign(LEN,{kls:66,sgn:66,sun:66,ung:66,bsd:66,pnk:66,blk:66,tqa:66,rtr:66,rsb:66,tdb:66,kyb:58,kyc:58});
const R8=(a,b)=>[a,a,a,a,a,a,a,a,b||'bag'];
Object.assign(CONS,{kls:R8('kls'),sgn:R8('sgn'),sun:R8('sun'),ung:R8('ung'),bsd:R8('bsd'),pnk:R8('pnk'),blk:R8('blk'),tqa:R8('tqa'),rtr:R8('rtr'),tdb:R8('tdb'),
 kyb:R8('kyb','kyb'),kyc:R8('kyc','kyc'),
 ksr:['kls','kls','kls','rsb','kls','kls','kls','kls','bag'],
 mx1:['kls','sgn','ung','rsb','blk','mer','pre','kls','bag'],
 mx2:['sun','pnk','tqa','rtr','ekh','klh','bsd','ekp','bag']});
Object.assign(CP,{kls:2400,sgn:2500,sun:1300,ung:3000,bsd:1700,pnk:1200,blk:3600,tqa:1200,rtr:1800,tdb:2800,kyb:2800,kyc:2800,ksr:2600,mx1:4500,mx2:2400});
Object.assign(CN,{kls:'Eksekutif Biru Malam',sgn:'Eksekutif Hijau Emas',sun:'Ekonomi Oranye Sunrise',ung:'Royal Ungu',bsd:'Bisnis Abu-Biru',pnk:'Ekonomi Sakura Pink',blk:'Black Gold Eksekutif',tqa:'Ekonomi Toska',rtr:'Retro Krem-Merah',tdb:'Kereta Tidur Hijau',kyb:'Wisata Kayu Biru',kyc:'Wisata Kayu Krem',ksr:'Eksekutif Biru + Restorasi',mx1:'Rangkaian Eksekutif Campur',mx2:'Rangkaian Ekonomi Warna-warni'});
Object.assign(CD,{kls:'Eksekutif biru malam aksen emas',sgn:'Eksekutif hijau dengan garis emas',sun:'Ekonomi oranye cerah',ung:'Eksekutif ungu kerajaan',bsd:'Bisnis abu-abu dengan garis biru',pnk:'Ekonomi pink lembut',blk:'Eksekutif hitam dengan emas',tqa:'Ekonomi toska segar',rtr:'Gerbong retro krem-merah',tdb:'Kereta tidur hijau tua',kyb:'Gerbong kayu klasik biru laut',kyc:'Gerbong kayu klasik krem',ksr:'Eksekutif biru dengan gerbong restorasi',mx1:'Campuran 7 jenis gerbong eksekutif',mx2:'Campuran 8 jenis gerbong ekonomi/bisnis'});
/* ===== RANGKAIAN PENUMPANG SESUAI KERETA: 13 gerbong, tiap gerbong berbeda (jenis, nuansa warna, garis & aksen) ===== */
const HXC=(h,a)=>{if(!h||h[0]!='#')return '#888888';if(h.length==4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16),f=a<0?0:255,q=Math.abs(a),m=v=>Math.round(v+(f-v)*q);return '#'+[m(n>>16),m(n>>8&255),m(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('')};
(function(){const NO=['cc','uap','tdr','bag'],ord=[];
 TR.forEach((t,i)=>{if(!(t.k=='loco'))return;const f=(t.cars||[]).find(c=>!NO.includes(c));if(!f||FR.includes(f)||f=='kay')return;
  const cb=t.cb||t.c1||'#f3f6f8',m1=t.c1||'#1565c0',m2=t.c2||m1,m3=t.c3||m2,exe=(f=='eks'||f=='bis'||f=='pan'||f=='res'),
   seq=exe?['eks','eks','eks','res','eks','eks','eks','res','eks','eks','eks','eks','bag']:['eko','eko','eko','eks','eko','eko','res','eko','eko','eks','eko','eko','bag'],ids=[];
  seq.forEach((b,j)=>{const id='x'+i+'_'+j;
   if(b=='bag'){ids.push('bag');return}
   const tone=((j*5)%7-3)*.07,body=HXC(cb,((j%3)-1)*.03),
    c1=HXC([m1,m2,m3][j%3]==cb?m2:[m1,m2,m3][j%3],tone),c2=HXC([m2,m3,m1,m2][(j+1)%4],-tone),acc=['#ffffff',m3,'#ffd54f',m2,'#e0e0e0'][j%5];
   PV[id]=[b,body,exe?m1==cb?m2:m1:c1,c2,acc];LEN[id]=66;ids.push(id)});
  CONS['x'+i]=ids;ord.push('x'+i);CP['x'+i]=exe?3000:2200;CN['x'+i]='Seri '+t.n.replace(/^KA /,'');CD['x'+i]='13 gerbong berbeda-beda, warna sesuai '+t.n});
 /* rangkaian kayu: 13 gerbong kayu berbeda warna */
 const KW=['kay','kyh','kym','kyb','kyc'];CONS.kyx=[];for(let j=0;j<13;j++)CONS.kyx.push(KW[j%5]);CP.kyx=3200;CN.kyx='Wisata Kayu Aneka Warna';CD.kyx='13 gerbong kayu klasik dengan warna berbeda-beda';
 /* gerbong yang cocok dengan kereta terpilih ditampilkan paling depan di toko */
 window.SHOPORD=()=>{const sel='x'+S.sel,k=Object.keys(CONS);return k.sort((a,b)=>(b==sel)-(a==sel))}})();
/* setiap rangkaian dibuat 14 unit (lokomotif + 13 gerbong): jenis gerbong pertama diperbanyak */
const NCARS=14,P12={};
function pad12(a){const r=a.slice();if(r.length>=NCARS)return r;const sk=['cc','uap','tdr','bh','ec','bag'],i=r.findIndex(q=>!sk.includes(q));if(i<0)return r;const ty=r[i];while(r.length<NCARS)r.splice(i,0,ty);return r}
function carsOf(t){if(t.pv)return t.cars;const i=TR.indexOf(t),c=S.cons&&S.cons[i],ok=c&&CONS[c]&&(t.k=='loco'||t.k=='steam'),key=i+'|'+(ok?c:'')+(dtOn(t)?'|D':'');
 return P12[key]||(P12[key]=dtAdd(t,pad12(ok?(t.k=='steam'?['uap','tdr',...CONS[c].slice(1)]:['cc',...CONS[c]]):t.cars)))}
/* pelebaran badan lokomotif & gerbong (1 = ukuran asli); lokomotif uap tidak dilebarkan */
const STRF=2,fo=ty=>ty=='uap'||ty=='tdr'?1:ty=='cc'?2.2:STRF;let STX=0,STF=1,BDK=0; /* BDK=1: bogie gelap (CC 203 / CC 206 sesuai gambar) */
const trLen=t=>carsOf(t).reduce((s,c)=>s+LEN[c]*fo(c)+3,0);
/* kanvas pratinjau (toko / ganti gerbong) dibuat sesuai kerapatan piksel layar (2x-3x), bukan 270x76 yang lalu diperbesar browser => tidak buram */
function hiCv(d){const e=d.querySelector('canvas'),r=Math.min(3,Math.max(2,window.devicePixelRatio||1));e.width=Math.round(270*r);e.height=Math.round(76*r);const c=e.getContext('2d');c.scale(r,r);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';return c}
function atSt(){return G.r.st.some(s=>G.pos>=s.x+5&&G.pos<=s.x+SP+20)}
function canSwap(){const t=TR[S.sel];return G.m=='play'&&(t.k=='loco'||t.k=='steam')&&G.v<.5&&atSt()}
function openSwap(){if(!canSwap()){toast('Berhenti di stasiun dulu (hanya lokomotif berasap)');return}G.m='swap';hornOff();const t=TR[S.sel],gg=$('gg');gg.innerHTML='';
 SHOPORD().filter(cw).forEach(id=>{const d=document.createElement('div');d.className='cd';d.innerHTML='<canvas width="270" height="76"></canvas><b>'+CN[id]+'</b><small>'+(S.cons[S.sel]==id?'Sedang dipakai':CD[id])+'</small><button class="b sm bl">PILIH</button>';
  const c=hiCv(d),t2=Object.assign({},t,{pv:1,cars:t.k=='steam'?['uap','tdr',...CONS[id].slice(1)]:['cc',...CONS[id]]});
  c.fillStyle='#8d7b68';c.fillRect(0,68,270,8);c.fillStyle='#cfd8dc';c.fillRect(0,66,270,2);drawTrain(c,t2,236,66,Math.min(.55,235/trLen(t2)),0);
  d.querySelector('button').onclick=()=>{S.cons[S.sel]=id;sv();G.m='play';G.dw=Math.max(G.dw,2);show(null);toast('Gerbong diganti: '+CN[id])};gg.appendChild(d)});show('swap')}
function sh(h,a){const n=parseInt(h.slice(1),16),f=a<0?0:255,p=Math.abs(a),m=v=>Math.round(v+(f-v)*p);return`rgb(${m(n>>16)},${m(n>>8&255)},${m(n&255)})`}
function fg(c,y0,h,col){const g=c.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,sh(col,.45));g.addColorStop(.35,col);g.addColorStop(1,sh(col,-.3));c.fillStyle=g;c.fill()}
function body(c,xl,y0,L,h,r,col){c.beginPath();c.roundRect(xl,y0,L,h,r);fg(c,y0,h,col)}
function win(c,x0,y,w,h,ng,r){r=r||1.5*u;const g=c.createLinearGradient(0,y,0,y+h);
 if(ng){g.addColorStop(0,'#fff3b0');g.addColorStop(1,'#ffb74d')}else{g.addColorStop(0,'#78a6c9');g.addColorStop(.5,'#2f536f');g.addColorStop(1,'#10202e')}
 c.fillStyle='rgba(10,16,22,.85)';c.beginPath();c.roundRect(x0-.6*r,y-.6*r,w+1.2*r,h+1.2*r,r*1.3);c.fill();
 c.fillStyle=g;c.beginPath();c.roundRect(x0,y,w,h,r);c.fill();
 c.save();c.beginPath();c.roundRect(x0,y,w,h,r);c.clip();
 if(PPL&&w>h*.62){c.fillStyle=ng?'rgba(60,35,10,.65)':'rgba(8,14,20,.55)';[.3,.68].forEach((q,i)=>{if(hs(x0*.173+i)>.35){const px=x0+w*q,pr=h*.15;c.beginPath();c.arc(px,y+h*.5,pr,0,7);c.fill();c.beginPath();c.roundRect(px-pr*1.5,y+h*.5+pr*.7,pr*3,h*.5,pr);c.fill()}})}
 if(!ng){c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.moveTo(x0,y+h);c.lineTo(x0+w*.45,y);c.lineTo(x0+w*.72,y);c.lineTo(x0+w*.27,y+h);c.fill()}
 c.restore()}
function bogie(c,cx,gy,k,n,sp){c.save();c.translate(cx,0);c.scale(1/STF,1);c.translate(-cx,0);bogie0(c,cx,gy,k,n,sp);c.restore()}
function bogie0(c,cx,gy,k,n,sp){const q=n*(sp||9);c.fillStyle=BDK?'#0f1113':'#263238';c.beginPath();c.roundRect(cx-(q/2+1)*k,gy-10*k,(q+2)*k,5*k,2*k);c.fill();c.fillStyle=BDK?'#2b2f33':'#455a64';c.fillRect(cx-q/2*k,gy-10*k,q*k,1.2*k);c.strokeStyle=BDK?'#4a5258':'#90a4ae';c.lineWidth=.7*k;[-1,1].forEach(d=>{c.beginPath();c.moveTo(cx+d*q/3*k,gy-13*k);c.lineTo(cx+d*q/3*k,gy-10*k);c.stroke()});if(REC){{const rx=STX+(cx-STX)*STF;REC.push([MIR?MIR-rx:rx,n,sp,BDK])}return}wheels(c,cx,gy,k,n,sp,BDK)}
function wheels(c,cx,gy,k,n,sp,dk){for(let i=0;i<n;i++){const wx=cx+(i-(n-1)/2)*(sp||9)*k,r=4.6*k,a=(WPH==null?G.pos:WPH)*.9,wy=gy-r;
 c.fillStyle='#0d0d0d';c.beginPath();c.arc(wx,wy,r,0,7);c.fill();c.strokeStyle=dk?'#30363a':'#5a666d';c.lineWidth=.9*k;c.beginPath();c.arc(wx,wy,r*.9,0,7);c.stroke();
 const gg=c.createRadialGradient(wx-r*.2,wy-r*.2,0,wx,wy,r*.62);gg.addColorStop(0,dk?'#6a7378':'#b0bec5');gg.addColorStop(1,dk?'#23272a':'#546e7a');c.fillStyle=gg;c.beginPath();c.arc(wx,wy,r*.62,0,7);c.fill();
 c.fillStyle=dk?'#1a1d1f':'#37474f';c.beginPath();c.arc(wx,wy,r*.42,0,7);c.fill();
 c.globalAlpha=Math.max(0,1-G.v/22);c.strokeStyle='#cfd8dc';c.lineWidth=k*.7;c.beginPath();for(let s=0;s<3;s++){const b=a+s*Math.PI/3;c.moveTo(wx+Math.cos(b)*r*.55,wy+Math.sin(b)*r*.55);c.lineTo(wx-Math.cos(b)*r*.55,wy-Math.sin(b)*r*.55)}c.stroke();c.globalAlpha=1;
 c.fillStyle='#eceff1';c.beginPath();c.arc(wx,wy,r*.16,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.32)';c.lineWidth=.55*k;c.beginPath();c.arc(wx,wy,r*.93,-2.5,-1.2);c.stroke();
 /* detail tambahan: cincin logam mengkilap, cakram rem, baut hub berputar, kilau */
 const rg=c.createLinearGradient(wx-r,wy-r,wx+r,wy+r);rg.addColorStop(0,dk?'rgba(190,200,205,.55)':'rgba(255,255,255,.7)');rg.addColorStop(.5,'rgba(255,255,255,0)');rg.addColorStop(1,'rgba(0,0,0,.55)');c.strokeStyle=rg;c.lineWidth=.8*k;c.beginPath();c.arc(wx,wy,r*.97,0,7);c.stroke();
 c.strokeStyle=dk?'rgba(120,90,80,.55)':'rgba(141,110,99,.6)';c.lineWidth=.35*k;c.beginPath();c.arc(wx,wy,r*.5,0,7);c.stroke();
 c.fillStyle=dk?'#8a949a':'#cfd8dc';for(let b=0;b<6;b++){const t2=a+b*Math.PI/3;c.beginPath();c.arc(wx+Math.cos(t2)*r*.3,wy+Math.sin(t2)*r*.3,.42*k,0,7);c.fill()}
 c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(wx-r*.3,wy-r*.32,r*.13,0,7);c.fill();
 c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(wx,wy+r*.98,r*.9,.55*k,0,0,7);c.fill()}}
function steamL(c,xl,xr,gy,k,cs){cs=cs||{};
 const bg=c.createLinearGradient(0,gy-35*k,0,gy-9*k);bg.addColorStop(0,cs.b0||'#555');bg.addColorStop(.3,cs.b1||'#1d1d1d');bg.addColorStop(1,cs.b2||'#050505');
 c.fillStyle=cs.cab||'#2a2a2a';c.fillRect(xl+3*k,gy-40*k,19*k,32*k);c.fillStyle=cs.roof||'#b71c1c';c.beginPath();c.roundRect(xl,gy-46*k,25*k,7*k,2*k);c.fill();win(c,xl+8*k,gy-34*k,9*k,11*k,0,k);
 c.fillStyle=bg;c.beginPath();c.roundRect(xl+21*k,gy-35*k,43*k,26*k,10*k);c.fill();
 c.fillStyle='#ffb300';c.fillRect(xl+26*k,gy-35*k,2*k,26*k);c.fillRect(xl+44*k,gy-35*k,2*k,26*k);
 c.fillStyle='#111';c.fillRect(xr-13*k,gy-46*k,6*k,14*k);c.fillRect(xr-14.5*k,gy-47.5*k,9*k,2.5*k);
 c.fillStyle='#c9a227';c.beginPath();c.arc(xl+36*k,gy-35*k,6*k,Math.PI,0);c.fill();c.fillRect(xl+31*k,gy-36*k,10*k,2*k);
 c.fillStyle='#b71c1c';c.beginPath();c.moveTo(xr-2*k,gy-16*k);c.lineTo(xr+9*k,gy-5*k);c.lineTo(xr-2*k,gy-5*k);c.fill();
 c.fillStyle='#fff59d';c.beginPath();c.arc(xr-1.5*k,gy-26*k,3.4*k,0,7);c.fill();
 [[xl+31*k,9.5],[xl+50*k,9.5],[xl+11*k,5.5]].forEach(w=>{const r=w[1]*k;c.fillStyle='#b71c1c';c.beginPath();c.arc(w[0],gy-r,r,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=k;c.stroke();c.beginPath();for(let s=0;s<4;s++){const a=G.pos*.55+s*Math.PI/4;c.moveTo(w[0]+Math.cos(a)*r*.85,gy-r+Math.sin(a)*r*.85);c.lineTo(w[0]-Math.cos(a)*r*.85,gy-r-Math.sin(a)*r*.85)}c.lineWidth=.8*k;c.stroke()});
 const a=G.pos*.55;c.strokeStyle='#cfd8dc';c.lineWidth=2*k;c.beginPath();c.moveTo(xl+31*k+Math.cos(a)*5*k,gy-9.5*k+Math.sin(a)*5*k);c.lineTo(xl+50*k+Math.cos(a)*5*k,gy-9.5*k+Math.sin(a)*5*k);c.stroke();STE(c,xl,xr,gy,k)}
function STE(c,xl,xr,gy,k){c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.roundRect(xl+24*k,gy-33*k,38*k,3.5*k,2*k);c.fill();c.fillStyle='#d4af37';for(let i=0;i<9;i++){c.beginPath();c.arc(xl+27*k+i*4.3*k,gy-18*k,.7*k,0,7);c.fill()}c.fillRect(xr-33*k,gy-26*k,10*k,5*k);c.fillStyle='#111';c.font='bold '+4*k+'px sans-serif';c.textAlign='center';c.fillText('12',xr-28*k,gy-22*k);c.fillStyle='#d4af37';c.fillRect(xl+14*k,gy-47*k,2*k,5*k);c.beginPath();c.arc(xl+15*k,gy-48*k,2*k,0,7);c.fill();c.strokeStyle='#cfd8dc';c.lineWidth=.9*k;c.beginPath();c.moveTo(xl+22*k,gy-29*k);c.lineTo(xr-6*k,gy-29*k);c.stroke()}
/* Lokomotif: tiap seri punya siluet sendiri (CC 201 kotak, CC 203 miring panjang, CC 204 bersudut, CC 206 membulat) */
const LP=(rear,front)=>(c,X,Y)=>{c.moveTo(X(0),Y(-10));rear(c,X,Y);front(c,X,Y);c.lineTo(X(60),Y(-10));c.lineTo(X(60),Y(-8));c.lineTo(X(0),Y(-8));c.closePath()};
const VGL=(base,band,line)=>(P,c,X,Y,k)=>{P([[0,-44],[62,-44],[62,-8],[0,-8]],base);P([[0,-24.5],[44,-24.5],[55.2,-17.5],[62,-17.5],[62,-8],[0,-8]],band);P([[0,-27.2],[44,-27.2],[56.4,-19.4],[55.8,-18.6],[44,-26.2],[0,-26.2]],line)};
const LIV={
 /* vintage kuning-biru (seperti gambar CC 201) */vy:VGL('#f0cf2d','#0d6b8d','#0b4a62'),
 /* vintage putih-biru (WNB) */vw:(P,c,X,Y,k)=>{VGL('#f1f3f5','#1b4f9c','#0d2f66')(P,c,X,Y,k);P([[0,-25.9],[44,-25.9],[55.4,-18.4],[55.4,-17.5],[44,-24.5],[0,-24.5]],'#d4b24c')},
 /* vintage merah-biru (RNB) */vr:(P,c,X,Y,k)=>{VGL('#b3322b','#1f3d7a','#0f2350')(P,c,X,Y,k);P([[0,-25.9],[44,-25.9],[55.4,-18.4],[55.4,-17.5],[44,-24.5],[0,-24.5]],'#efe3c4')},
 /* oranye-hitam KAI lama */oh:(P,c,X,Y,k)=>{P([[0,-44],[60,-44],[60,-8],[0,-8]],'#ee6a33');P([[12,-43],[44,-43],[38,-22],[8,-22]],'#111c38');P([[0,-22],[60,-22],[60,-20.6],[0,-20.6]],'#fff');P([[0,-15],[60,-15],[60,-8],[0,-8]],'#c9501f')},
 /* putih-oranye KAI */po:(P,c,X,Y,k)=>{P([[0,-25],[40,-25],[60,-18],[60,-8],[0,-8]],'#ee6a2f');P([[0,-18],[24,-18],[30,-15],[30,-8],[0,-8]],'#14161a');P([[0,-25.8],[38,-25.8],[44,-24.2],[0,-24.2]],'#14161a')},
 /* putih-biru KAI */pb:(P,c,X,Y,k)=>{P([[0,-28],[60,-28],[60,-26.8],[0,-26.8]],'#7aa6d8');P([[0,-26],[60,-26],[60,-24.6],[0,-24.6]],'#1c2f6b');P([[0,-21.7],[60,-21.7],[60,-15.7],[0,-15.7]],'#1c2f6b');P([[0,-15.7],[60,-15.7],[60,-8],[0,-8]],'#14161a')},
 /* putih-biru logo "2" */bi:(P,c,X,Y,k)=>{LIV.pb(P,c,X,Y,k);c.fillStyle='#ff6f00';c.beginPath();c.roundRect(X(3),Y(-33),5.4*k,5.4*k,1*k);c.fill();c.fillStyle='#fff';c.font='bold '+4.4*k+'px sans-serif';c.textAlign='center';c.fillText('2',X(5.7),Y(-28.6))},
 /* krem-hijau tua */hc:(P,c,X,Y,k)=>{P([[0,-23],[60,-23],[60,-8],[0,-8]],'#24432c');P([[0,-23],[60,-23],[60,-21.6],[0,-21.6]],'#111')},
 /* merah polos */mr:(P,c,X,Y,k)=>{P([[0,-14],[60,-14],[60,-8],[0,-8]],'#a52019');c.fillStyle='rgba(70,0,0,.38)';[8,22,36].forEach(a=>{for(let j=0;j<7;j++)c.fillRect(X(a+j*1.7),Y(-38),.9*k,13*k)})},
 /* hijau-kuning-merah */hk:(P,c,X,Y,k)=>{P([[0,-24],[60,-24],[60,-21],[0,-21]],'#f2c315');P([[0,-21],[60,-21],[60,-19.4],[0,-19.4]],'#c62828');P([[0,-19.4],[60,-19.4],[60,-8],[0,-8]],'#1f3d24')}};
const LV={
 /* CC 201 (GE U18C) mirip gambar: kap mesin panjang lebih rendah, kabin lebih tinggi bertutup atap putih, hidung kotak pendek di depan kabin, pilot merah */
 cg:{p:LP((c,X,Y)=>{c.lineTo(X(0),Y(-40.2));c.lineTo(X(1.3),Y(-41.5))},(c,X,Y)=>{c.lineTo(X(34.2),Y(-41.5));c.lineTo(X(35.6),Y(-44));c.lineTo(X(51.6),Y(-44));c.lineTo(X(53.8),Y(-42.8));c.lineTo(X(54.4),Y(-32.6));c.lineTo(X(59.2),Y(-31));c.lineTo(X(60.2),Y(-30));c.lineTo(X(60.2),Y(-19));c.lineTo(X(61.4),Y(-18.2));c.lineTo(X(61.4),Y(-10.6))}),
  g:(c,X,Y)=>{c.moveTo(X(51.8),Y(-40.8));c.lineTo(X(53.4),Y(-40.8));c.lineTo(X(53.9),Y(-33.8));c.lineTo(X(51.8),Y(-33.8))},
  sw:[[37.8,3.2],[41.6,3.2],[45.4,3.2],[49.2,2.6]],ra:56.4,gb:-33.8,wb:[54.4,-33],ey:-19,lamp:[57.6,-27],pl:[10,19,27.4,34.6,54.2],lv:[23.5,4,1.9],ng:1,nw:1,ns:1,
  ex:(c,X,Y,k,v)=>{const P=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.closePath();c.fill()};
   P([[34.8,-41.6],[35.9,-44.7],[51.9,-44.7],[54.4,-43.1],[54.4,-42],[51.6,-43.3],[36.2,-43.3],[35.4,-41.6]],'#e6e9ec');P([[1.3,-41.7],[34.2,-41.7],[34.2,-42.7],[1.3,-42.7]],'#cfd4d8');
   P([[56.4,-19.2],[61.4,-18.4],[61.4,-10.6],[60,-10],[60,-8],[56.4,-8]],v.r||'#d6204a');
   c.fillStyle='#8d949a';c.fillRect(X(-.4),Y(-13.8),62*k,2.2*k);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(X(-.4),Y(-11.8),62*k,.5*k);
   c.fillStyle='#2a3438';c.fillRect(X(17.4),Y(-39),4.6*k,7*k);c.fillStyle='rgba(255,255,255,.16)';for(let j=1;j<7;j++)c.fillRect(X(17.4),Y(-39+j),4.6*k,.4*k);
   c.fillStyle='#1c262b';c.fillRect(X(1.6),Y(-31.4),6.6*k,4.6*k);c.fillStyle='rgba(255,255,255,.18)';for(let j=1;j<5;j++)c.fillRect(X(1.6),Y(-31.4+j),6.6*k,.35*k);
   c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=.6*k;c.strokeRect(X(3),Y(-38),8.4*k,24*k);c.fillStyle='#2a3438';c.fillRect(X(6.1),Y(-34),2.6*k,3*k);c.fillStyle='#cfd8dc';c.fillRect(X(10),Y(-26),.8*k,2.8*k);
   c.fillStyle='#2b2f33';c.fillRect(X(-.7),Y(-28),.9*k,14.4*k);c.fillRect(X(1.3),Y(-28),.9*k,14.4*k);c.fillRect(X(-.7),Y(-28),2.9*k,.8*k);c.fillRect(X(58.2),Y(-27.6),.9*k,13.8*k);c.fillRect(X(60.2),Y(-27.6),.9*k,13.8*k);c.fillRect(X(58.2),Y(-27.6),2.9*k,.8*k);
   c.fillStyle='#1b1b1b';c.fillRect(X(58.4),Y(-15),2.6*k,2.6*k);[['#43a047',55.6],['#ffb300',57.2],['#e53935',58.8]].forEach(q=>{c.fillStyle=q[0];c.beginPath();c.arc(X(q[1]),Y(-14.7),.65*k,0,7);c.fill()})}},
 /* CC 203 — KOTAK MIRING: badan persegi, kaca depan & belakang miring lurus (tanpa lengkung) */
 ow:{p:LP((c,X,Y)=>{c.lineTo(X(0),Y(-31));c.lineTo(X(5),Y(-44))},(c,X,Y)=>{c.lineTo(X(42),Y(-44));c.lineTo(X(58.4),Y(-30));c.lineTo(X(60),Y(-28.4));c.lineTo(X(60),Y(-22))}),
  g:(c,X,Y)=>{c.moveTo(X(44.4),Y(-40.6));c.lineTo(X(52.2),Y(-33.9));c.lineTo(X(55.4),Y(-29.6));c.lineTo(X(44.4),Y(-29.6))},
  sw:[[31.4,8],[40.4,3]],ra:45,gb:-29.6,wb:[55.4,-29.6],ey:-22,lamp:[57.8,-25.4],pl:[8,16,25,30.6,43.8],lv:[10,6,1.8],
  rp:[[45,-29.6],[58.4,-29.6],[60,-28.4],[60,-8],[45,-8]],
  ex:(c,X,Y,k)=>{c.fillStyle='#9aa7ae';c.beginPath();c.roundRect(X(8),Y(-46.8),18*k,3*k,[.8*k,.8*k,0,0]);c.fill();c.fillStyle='#6f7d85';[11,16,21].forEach(a=>c.fillRect(X(a),Y(-46.2),2.4*k,1.8*k));c.fillStyle='#455a64';c.fillRect(X(30),Y(-47.4),2.4*k,3.4*k)}},
 /* CC 204 — HIDUNG KOTAK MENONJOL: kabin berkaca miring lurus, di depannya hidung berbentuk kotak yang lebih rendah */
 bw:{p:LP((c,X,Y)=>{c.lineTo(X(0),Y(-42));c.lineTo(X(2),Y(-44))},(c,X,Y)=>{c.lineTo(X(47),Y(-44));c.lineTo(X(51.4),Y(-31.6));c.lineTo(X(59),Y(-31.6));c.lineTo(X(60),Y(-31.6));c.lineTo(X(60),Y(-30.4));c.lineTo(X(60),Y(-24))}),
  g:(c,X,Y)=>{c.moveTo(X(43.6),Y(-40.6));c.lineTo(X(47),Y(-40.6));c.lineTo(X(49.6),Y(-33.2));c.lineTo(X(43.6),Y(-33.2))},
  sw:[[32,8.2],[41,2.4]],ra:45.4,gb:-33.2,wb:[50.4,-32],ey:-24,lamp:[57.6,-26.4],pl:[9,17,26,31.4,43.4],lv:[18,5,2],
  rp:[[45.4,-31.6],[59,-31.6],[60,-30.4],[60,-8],[45.4,-8]],
  ex:(c,X,Y,k)=>{c.fillStyle='#8a979e';c.beginPath();c.roundRect(X(6),Y(-46.4),22*k,2.6*k,[1.4*k,1.4*k,0,0]);c.fill();c.fillStyle='rgba(0,0,0,.28)';for(let j=0;j<10;j++)c.fillRect(X(7+j*2.1),Y(-46),.7*k,1.8*k)}},
 /* CC 206 — DATAR, KABIN GANDA: atap rata sepanjang badan, kabin di kedua ujung (depan & belakang) */
 rw:{p:LP((c,X,Y)=>{c.lineTo(X(0),Y(-42.4));c.lineTo(X(0),Y(-44));c.lineTo(X(1.8),Y(-44))},(c,X,Y)=>{c.lineTo(X(58.2),Y(-44));c.lineTo(X(60),Y(-44));c.lineTo(X(60),Y(-42.2));c.lineTo(X(60),Y(-24))}),
  g:(c,X,Y)=>{c.moveTo(X(52.4),Y(-40.6));c.lineTo(X(58.6),Y(-40.6));c.lineTo(X(58.6),Y(-29));c.lineTo(X(52.4),Y(-29))},
  rg:(c,X,Y)=>{c.moveTo(X(1.4),Y(-40.6));c.lineTo(X(7.6),Y(-40.6));c.lineTo(X(7.6),Y(-29));c.lineTo(X(1.4),Y(-29))},
  sw:[[44.2,7.4],[39.2,3.4]],sw2:[[8.4,7.4],[17.4,3.4]],ra:50.6,gb:-29,wb:[60,-29],ey:-29,lamp:[57.7,-26.6],pl:[21.6,38.4,52],lv:[30.6,3,2.4],lx:22.8,nx:30,
  ex:(c,X,Y,k)=>{c.fillStyle='#9aa7ae';c.beginPath();c.roundRect(X(23),Y(-46.6),13*k,2.8*k,[.8*k,.8*k,0,0]);c.fill();c.fillStyle='#6f7d85';[25.6,29.6,33].forEach(a=>c.fillRect(X(a),Y(-46.2),2.2*k,1.8*k));c.fillStyle='#cfd8dc';c.beginPath();c.roundRect(X(53.6),Y(-46.6),4.4*k,2.6*k,.8*k);c.fill();c.beginPath();c.roundRect(X(2),Y(-46.6),4.4*k,2.6*k,.8*k);c.fill()}}};
function locoPolish(c,X,Y,k,vr,xr,v){const n=vr.pl.length,ca=vr.pl[n-2],cb=vr.pl[n-1];
 c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=.55*k;c.beginPath();c.moveTo(X(ca+1),Y(-28.6));c.lineTo(X(cb-.8),Y(-28.6));c.moveTo(X(ca+1),Y(-29.4));c.lineTo(X(ca+1),Y(-27.4));c.moveTo(X(cb-.8),Y(-29.4));c.lineTo(X(cb-.8),Y(-27.4));c.stroke();
 c.fillStyle='#cfd8dc';c.fillRect(X(ca+1.6),Y(-26),.9*k,3.4*k);
 c.fillStyle='#37474f';c.fillRect(X(ca+3.8),Y(-8),7*k,.9*k);c.fillRect(X(ca+4.2),Y(-8),.8*k,3.6*k);c.fillRect(X(ca+9.6),Y(-8),.8*k,3.6*k);c.fillRect(X(ca+4.2),Y(-5.9),6.2*k,.8*k);c.fillRect(X(ca+4.2),Y(-4.3),6.2*k,.8*k);
 const wx=vr.wb[0],gb=vr.gb;if(!vr.nw){c.strokeStyle='#0d1317';c.lineWidth=.5*k;c.beginPath();c.moveTo(X(wx-3.4),Y(gb-.4));c.lineTo(X(wx-6.6),Y(gb-6.4));c.moveTo(X(wx-5.6),Y(gb-.4));c.lineTo(X(wx-8.6),Y(gb-5.6));c.stroke();
 c.fillStyle='#fff';c.beginPath();c.roundRect(X(vr.ra+3.6),Y(gb+1.4),4.2*k,2.2*k,.5*k);c.fill();c.fillStyle='#1c262b';c.font='bold '+1.5*k+'px sans-serif';c.textAlign='center';c.fillText(v.no.slice(-5),X(vr.ra+5.7),Y(gb+3.1))}
 c.fillStyle='#1b1b1b';c.fillRect(xr-.4*k,Y(-13.8),2.4*k,2.4*k);c.fillStyle='#37474f';c.fillRect(xr+1*k,Y(-14.4),.8*k,3.6*k);c.fillStyle='#455a64';c.beginPath();c.moveTo(X(57),Y(-10));c.lineTo(X(60.4),Y(-10));c.lineTo(X(60),Y(-8.2));c.lineTo(X(58),Y(-8.2));c.closePath();c.fill();
 c.fillStyle='#78909c';c.fillRect(X(ca-2.4),Y(-46.2),2.2*k,2.2*k);c.fillRect(X(ca-1.6),Y(-47.2),.7*k,1.1*k)}
function locoPath(c,xl,gy,k,xr,vr){const X=a=>xl+a*k,Y=a=>gy+a*k;c.beginPath();vr.p(c,X,Y)}
/* ===== CC 203 & CC 206: digambar mengikuti gambar referensi (koordinat piksel gambar -> ruang gambar lokomotif) ===== */
/* logo sayap KAI (panah merah + garis krem + garis biru), bentuk diambil dari gambar referensi, dipetakan ke (ox,oy) dengan skala s */
function kaiWing(P,ox,oy,s){const F=pts=>pts.map(q=>[ox+(q[0]-362)*s,oy+(q[1]-288.5)*s]);
 P(F([[362,288.5],[378.8,285],[400,282.8],[415.6,282.3],[415.6,286.3],[400,286.3],[381.3,287.3]]),'#27457f');
 P(F([[378.8,282.3],[400,280.4],[416.5,280.4],[416.5,282.2],[400,282.4]]),'#f1dccb');
 P(F([[378.1,281.9],[393.1,275],[406.9,270.6],[422.5,268.1],[420.6,272.5],[418.1,278.8],[412.5,279.4],[398.8,280.3]]),'#b8352b');
 P(F([[412.6,277.4],[419.8,270.6],[418.4,274.4],[416.4,277]]),'#fbeee6')}
const LIMG={
 /* CC 205: kap mesin panjang oranye di kiri, badan biru bersekat pintu, kabin oranye di kanan dengan kap atap abu-abu, pita putih, bogie 3 as (ditiru dari gambar referensi) */
 cc205:{x0:270,sx:60/1186,y0:613,yb:782,yr:858,bg:[11.2,48.7],sp:11,cl:{orange:'#f25c2a',blue:'#2a3890',roof:'#a8a9ad',frame:'#424244'},
  d:({c,X,Y,P,R,L,W,lv,cl,v,ng,k,M})=>{
   const circ=(cx,cy,r,col)=>{const p=[];for(let i=0;i<16;i++){const a=i/16*6.2832;p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}P(p,col)};
   /* badan: kap mesin oranye, tengah biru (batas diagonal), kabin + hidung oranye */
   P([[290,636],[502,636],[502,641],[583,641],[544,752],[290,752]],[sh(cl.orange,.12),cl.orange]);
   P([[583,641],[1262,641],[1244,752],[544,752]],[sh(cl.blue,.22),cl.blue]);
   P([[1262,641],[1392,641],[1392,690],[1400,684],[1424,684],[1436,694],[1436,752],[1244,752]],[sh(cl.orange,.12),cl.orange]);
   R(302,731,1083,12,'#fff');R(302,741,1083,2,'rgba(0,0,0,.12)');
   /* atap: dua kotak ujung, atap panjang bersekat, kisi radiator, kotak atas kabin */
   R(315,613,75,16,cl.roof);R(411,613,75,16,cl.roof);R(313,628,80,3,'#4a4a4c');R(409,628,80,3,'#4a4a4c');R(315,613,75,1.8,'rgba(255,255,255,.4)');R(411,613,75,1.8,'rgba(255,255,255,.4)');
   P([[502,622],[510,613],[1088,613],[1096,622],[1096,641],[502,641]],[sh(cl.roof,.2),sh(cl.roof,-.08)]);
   [541,666,728,787,853,915,986,1049].forEach(a=>R(a-1,614,2.2,27,'rgba(40,40,46,.75)'));R(510,613,578,2.4,'rgba(255,255,255,.4)');R(502,638,594,3,'rgba(0,0,0,.18)');
   R(1111,613,97,16,cl.roof);R(1111,613,97,1.8,'rgba(255,255,255,.4)');R(1111,627,97,2,'rgba(0,0,0,.25)');
   R(1098,632,127,25,'#474548');for(let a=1101;a<1224;a+=6)R(a,633,.9,23,'rgba(255,255,255,.14)');for(let b=636;b<656;b+=5)R(1099,b,125,.8,'rgba(255,255,255,.1)');
   R(1230,616,36,26,'#9b9ca0');R(1230,616,36,2,'rgba(255,255,255,.35)');R(1234,624,28,2,'rgba(0,0,0,.3)');
   P([[1264,614],[1432,619],[1432,628],[1404,656],[1272,656],[1264,640]],[sh(cl.roof,.18),sh(cl.roof,-.12)]);R(1268,616,160,2.2,'rgba(255,255,255,.4)');R(1274,651,126,5,'rgba(0,0,0,.22)');
   /* kisi radiator & pintu */
   lv(312,651,86,39,'#2c1410','rgba(190,110,80,.35)');lv(406,651,83,39,'#2c1410','rgba(190,110,80,.35)');lv(312,702,86,48,'#2c1410','rgba(190,110,80,.35)');
   [497,514,542].forEach(a=>R(a,652,.9,90,'rgba(70,25,12,.7)'));R(497,652,45,.9,'rgba(70,25,12,.7)');
   [600,635,666,698,728,757,786,820,852,883,918,954,1015,1186,1219].forEach(a=>R(a-1,657,2,74,'rgba(8,8,40,.65)'));R(578,656,666,1.4,'rgba(8,8,40,.55)');
   R(1072,664,25,66,'#17205f');R(1072,664,25,1.4,'rgba(255,255,255,.25)');R(1080,690,6,14,'#3949ab');
   /* kabin */
   R(1284,656,102,50,'#2e2e30');
   const gl=pts=>ng?W(pts):P(pts,['#d5deed','#2781bf']);gl([[1289,661],[1333,661],[1333,701],[1289,701]]);gl([[1339,661],[1383,661],[1383,701],[1339,701]]);
   if(!ng){L([[1296,699],[1312,663]],'rgba(255,255,255,.45)',.6);L([[1346,699],[1362,663]],'rgba(255,255,255,.45)',.6)}
   [708,714,720].forEach(b=>L([[1320,b],[1341,b-2]],'#fff',1));
   R(1300,733,58,9,'#1b1b1d');c.fillStyle='#fff';c.textAlign='center';c.font='bold '+2*k+'px sans-serif';c.fillText(v.no||'CC 205',X(1329),Y(740.2),58*M.sx*k*.9);
   L([[1392,690],[1392,750]],'rgba(0,0,0,.35)',.5);L([[1398,684],[1412,684],[1412,704]],'#262628',.6);
   /* ujung kiri */
   P([[273,708],[282,698],[292,698],[292,756],[273,756]],'#f2f2f4');L([[273,708],[282,698],[292,698],[292,756]],'#2a2a2c',.5);L([[280,655],[296,655],[296,686],[280,686]],'#2a2a2c',.6);
   /* rangka bawah, pilot, tangga, tangki bahan bakar, tabung udara */
   R(272,750,1181,32,cl.frame);R(272,750,1181,2,'rgba(255,255,255,.2)');R(272,775,1181,7,'rgba(0,0,0,.35)');
   circ(262,803,13,'#3d3d40');circ(1466,803,13,'#3d3d40');
   [[296,330],[1403,1437]].forEach(q=>{L([[q[0],760],[q[0],832]],'#cfcfd3',.6);L([[q[1],760],[q[1],832]],'#cfcfd3',.6);for(let y=772;y<830;y+=12)L([[q[0],y],[q[1],y]],'#cfcfd3',.45)});
   R(768,778,157,62,['#6d6e72','#4c4d50']);R(768,778,157,3,'rgba(255,255,255,.25)');R(795,782,36,18,'#3a3b3e');R(803,787,14,9,'#8c8d91');
   R(928,785,77,53,['#707175','#505155']);R(934,794,26,10,'#8c8d91');R(970,794,26,10,'#8c8d91');
   circ(710,807,17,'#58595b');circ(748,807,17,'#58595b');circ(704,801,6,'rgba(255,255,255,.2)');circ(742,801,6,'rgba(255,255,255,.2)')}},
 /* CC 203: kabin di kanan, kap mesin panjang, pita merah, logo sayap KAI, bogie 3 as */
 cc203:{x0:148,sx:60/545,y0:252,yb:330,yr:372,bg:[11.8,44],sp:14,cl:{red:'#c01212',blue:'#1b1a78',roof:'#596765',frame:'#3d4540',body:'#ecedee'},
  d:({c,X,Y,P,R,L,W,lv,cl,v,ng,k,M})=>{
   P([[148,254],[160,252],[572,252],[580,249],[604,249],[618,250],[646,264],[672,276],[692,286],[694,300],[693,320],[148,320]],[sh(cl.body,.5),sh(cl.body,-.08)]);
   P([[148,252],[572,252],[572,258],[148,258]],cl.roof);P([[572,249],[604,249],[618,250],[623,254],[572,258]],'#8a8d86');
   c.fillStyle='rgba(0,0,0,.13)';[212,262,300,332,366,408,447,468,520,552].forEach(a=>R(a,259,.8,33,'rgba(0,0,0,.14)'));
   P([[148,300],[190,292],[557,292],[557,318],[148,318]],[sh(cl.red,.18),cl.red]);P([[148,306],[184,318],[148,318]],cl.blue);
   R(152,297,62,17,'#2b1f25');for(let i=0;i<20;i++)R(154+i*3,298,1,15,'rgba(255,255,255,.12)');R(232,296,17,15,'#1c1718');
   R(271,271,21,18,'#cfd1d1');R(273,273,17,14,'#14110f');
   /* logo sayap */
   kaiWing(P,362,288.5,1);
   lv(448,266,17,24,'#e6e7e7','rgba(0,0,0,.35)');lv(530,266,20,24,'#e6e7e7','rgba(0,0,0,.35)');lv(448,293,15,23,'#a01010','rgba(0,0,0,.4)');lv(530,293,18,23,'#a01010','rgba(0,0,0,.4)');
   R(483,255,26,23,'#d5d6d6');R(485,257,22,19,'#3a3733');for(let i=0;i<6;i++)R(485,259+i*3.2,22,.7,'rgba(255,255,255,.18)');
   /* kabin */
   R(561,252,2,66,'rgba(0,0,0,.18)');W([[581,259],[599,259],[599,275],[581,275]]);W([[601,259],[617,259],[617,275],[601,275]]);W([[619,259],[628,259],[657,273],[619,273]]);
   L([[618,250],[646,264],[672,276],[692,286]],'rgba(0,0,0,.3)',.6);L([[622,257.5],[655,273.5]],'rgba(255,255,255,.55)',.5);
   R(600,293,40,9,'#f3f3f3');R(600,293,40,.8,'#222');R(600,301.2,40,.8,'#222');c.fillStyle='#111';c.textAlign='center';c.font='bold '+2.5*k+'px sans-serif';c.fillText(v.no,X(620),Y(300.4),40*M.sx*k*.92);
   c.fillStyle='#555';c.font=1.7*k+'px sans-serif';c.fillText('DIPO INDUK BD',X(620),Y(309.5),38*M.sx*k*.9);
   /* rangka bawah, tangga, tangki, pilot */
   R(148,318,545,12,cl.frame);R(148,318,545,1.4,'rgba(255,255,255,.25)');R(148,326,545,4,'rgba(0,0,0,.35)');
   R(365,337,86,24,'#6f7a80');R(365,337,86,3,'rgba(255,255,255,.25)');
   [[146,330,18,32],[455,322,14,40],[532,322,16,34]].forEach(q=>{R(q[0],q[1],q[2],q[3],'#2d3330');for(let y=q[1]+5;y<q[1]+q[3]-2;y+=6)R(q[0]+1,y,q[2]-2,.9,'rgba(255,255,255,.2)')});
   P([[683,332],[697,330],[698,372],[684,372]],'#b3201f');L([[686,342],[697,337]],'#eee',1);L([[686,352],[697,347]],'#eee',1);R(692,336,10,8,'#1a1a1a');
   P([[138,332],[149,332],[149,372],[140,372]],'#b3201f');R(130,336,10,8,'#1a1a1a');
   /* pegangan */
   L([[133,320],[133,288]],'#8f9598',.7);L([[150,300],[150,282],[154,276],[160,282],[160,300]],'#cfd3d4',.55);
   L([[515,317],[515,290],[519,283],[523,290],[523,317]],'#cfd3d4',.55);L([[550,317],[550,290],[554,283],[558,290],[558,317]],'#cfd3d4',.55)}},
 /* CC 206: kabin di kedua ujung, atap hijau-teal, pita merah-oranye, pita biru tua, logo sayap di kedua kabin */
 cc206:{x0:135,sx:60/542,y0:793,yb:880,yr:913,bg:[12.2,47.6],sp:14,cl:{red:'#d7300f',navy:'#1c2b6e',roof:'#3f6563',frame:'#0c1116',body:'#eeefec'},
  d:({c,X,Y,P,R,L,W,lv,cl,v,ng,k,M})=>{
   P([[139,794],[192,794],[195,797],[340,797],[343,794],[530,794],[535,797],[617,797],[620,793],[672,793],[676,796],[677,815],[686,823],[689,834],[687,862],[124,862],[122,834],[125,823],[139,815]],[sh(cl.body,.5),sh(cl.body,-.1)]);
   P([[192,797],[617,797],[617,806],[192,806]],cl.roof);R(340,794,190,3,cl.roof);R(192,797,425,1.2,'rgba(255,255,255,.3)');R(139,793,53,4,'#d7dadb');R(620,793,57,4,'#d7dadb');
   [340,372,405,440,468,505,535,590].forEach(a=>R(a,807,.8,27,'rgba(0,0,0,.12)'));
   P([[192,834],[620,834],[620,862],[192,862]],[sh(cl.red,.18),cl.red]);P([[193,851],[300,851],[338,862],[193,862]],cl.navy);P([[283,842],[300,843],[328,852],[318,852],[290,847]],'#f3f3ef');
   /* pintu mesin terbuka + jendela */
   R(215,817,29,41,'#1c1a19');R(247,817,30,41,'#1c1a19');R(201,820,6,26,'#262423');R(282,825,14,24,'#232425');R(282,817,9,8,'#0c0c0c');R(308,813,21,17,'#e9eaea');R(311,816,15,11,'#090909');
   lv(470,808,17,24,'#e8e8e4','rgba(0,0,0,.3)');lv(512,808,18,24,'#e8e8e4','rgba(0,0,0,.3)');lv(470,835,17,26,'#e3d3cb','rgba(120,30,10,.55)');lv(512,835,18,26,'#e3d3cb','rgba(120,30,10,.55)');
   R(545,798,34,26,'#d8d8d4');R(548,801,28,20,'#2a2815');for(let i=0;i<6;i++)R(548,803+i*3,28,.7,'rgba(255,255,255,.16)');
   /* kabin kiri & kanan */
   [[143,122],[628,689]].forEach((q,i)=>{const a=q[0];R(a,805,41,17,'#e9eaea');W([[a+2,807],[a+20,807],[a+20,820],[a+2,820]]);W([[a+22,807],[a+39,807],[a+39,820],[a+22,820]]);
    const px=i?632:148,dx=i?489:0;R(px,826,i?32:33,7,'#f5f5f5');R(px,826,i?32:33,.8,'#222');R(px,832.2,i?32:33,.8,'#222');c.fillStyle='#111';c.textAlign='center';c.font='bold '+2.4*k+'px sans-serif';c.fillText(v.no,X(px+16),Y(831.6),30*M.sx*k*.92);
    kaiWing(P,137+dx,852.5,.84);
    c.fillStyle='#555';c.font=1.6*k+'px sans-serif';c.fillText('DIPO INDUK BD',X(160+dx),Y(859),34*M.sx*k*.9)});
   R(122,823,7,12,'#c9c9c4');R(682,823,7,12,'#c9c9c4');R(128,788,7,6,'#444');R(676,788,7,6,'#444');
   /* pegangan putih */
   L([[202,862],[202,836],[206,832],[210,836],[210,862]],'#f4f4f2',.7);L([[230,862],[230,836],[232,833],[255,833],[257,836],[257,862]],'#f4f4f2',.7);L([[257,838],[275,838]],'#f4f4f2',.65);
   L([[552,862],[552,838],[555,835],[577,835],[580,838],[580,862]],'#f4f4f2',.7);L([[598,862],[598,838],[602,835],[605,838],[605,862]],'#f4f4f2',.7);
   /* rangka hitam, tangki, pilot */
   R(124,862,565,18,cl.frame);R(124,862,565,1.2,'rgba(255,255,255,.18)');R(124,880,70,26,'#10151a');R(600,880,85,26,'#10151a');R(365,884,80,21,'#2d2f36');R(365,884,80,2,'rgba(255,255,255,.18)');
   P([[119,875],[134,872],[135,912],[121,912]],'#b3201f');R(112,880,10,8,'#1a1a1a');P([[683,872],[696,875],[696,910],[684,912]],'#b3201f');R(692,880,12,8,'#1a1a1a')}}};
/* CC 201 (GE U18C) — digambar mengikuti gambar referensi: kabin di depan (3 jendela, atap abu-abu), hidung pendek, kap mesin panjang rata, kisi radiator di belakang, bogie 3 as gelap + tangki. Koordinat = piksel potongan gambar (590x155), dicerminkan agar menghadap ke kanan. */
LIMG.cc201={x0:590,sx:-60/590,y0:7,yb:108,yr:150,bg:[13.5,46],sp:12,cl:{body:'#f4f5f5',roof:'#7b817d',frame:'#1b2023',sty:'wb'},
 d:({c,X,Y,P,R,L,W,lv,cl,v,ng,k,M})=>{
  const sty=cl.sty,bd=cl.body,sx=Math.abs(M.sx),
  clip=()=>{c.beginPath();[[22,100],[22,50],[27,44],[57,44],[57,12],[61,9],[134,9],[137,7],[566,7],[574,12],[576,100]].forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.closePath()},
  txt=(t,cx,cy,w,h,col,fw)=>{c.save();c.translate(X(cx),Y(cy));c.fillStyle=col;const fs=h*36/101*k/.72;c.font=(fw||'bold')+' '+fs+'px sans-serif';c.textAlign='center';c.textBaseline='middle';const w0=c.measureText(t).width||1;c.scale(w*sx*k/w0,1);c.fillText(t,0,0);c.restore()},
  two=(cx,cy,w,h,col)=>{const a=w/2,b=h/2,t=h*.27,q=w*.24;R(cx-a,cy-b,w,t,col);R(cx-a,cy-t/2,w,t,col);R(cx-a,cy+b-t,w,t,col);R(cx-a,cy-b,q,b+t/2,col);R(cx+a-q,cy-t/2,q,b+t/2,col)},
  kai=(cx,cy,w,h,col)=>{txt('KAI',cx-w*.02,cy-h*.1,w*.9,h*.66,col,'italic 900');L([[cx+w*.46,cy+h*.46],[cx-w*.46,cy+h*.4]],'#d3342a',.45)},
  plate=(cx,cy,bg,fg)=>{R(cx-21,cy-6,42,12,bg);L([[cx-21,cy-6],[cx+21,cy-6],[cx+21,cy+6],[cx-21,cy+6],[cx-21,cy-6]],'rgba(0,0,0,.55)',.2);txt(v.no,cx,cy,37,7.5,fg)};
  /* ---- badan (dipotong mengikuti siluet) ---- */
  c.save();clip();c.clip();
  P([[0,0],[600,0],[600,112],[0,112]],[sh(bd,.45),sh(bd,-.07)]);
  if(sty=='cream'){const g=cl.gr||'#3b5b47';P([[22,78],[58,78],[100,64],[135,62],[458,62],[472,80],[580,80],[580,112],[22,112]],[sh(g,.12),sh(g,-.2)]);L([[22,69],[58,69],[100,55],[135,54],[456,54],[471,72],[580,72]],g,.75);L([[22,73.5],[58,73.5],[100,60],[135,59],[456,59]],sh(g,.6),.3)}
  else if(sty=='wb'){P([[22,74],[125,74],[190,66],[580,66],[580,77],[190,77],[125,85],[22,85]],cl.s1||'#7ca3d6');P([[22,86],[125,86],[190,78],[580,78],[580,91],[190,91],[125,99],[22,99]],cl.s2||'#0d1b4d')}
  else if(sty=='ob'){P([[0,0],[600,0],[600,112],[0,112]],[sh('#0c3b8c',.15),'#0a2f70']);P([[444,0],[600,0],[600,112],[408,112]],['#f57a2c','#e25a10']);P([[0,0],[160,0],[130,112],[0,112]],['#f57a2c','#e25a10']);R(0,82,600,4,'#fff')}
  else if(sty=='wo'||sty=='wos'){P([[150,50],[455,50],[580,80],[580,112],[150,112]],['#f58a1b','#dc6a08']);P([[468,112],[580,72],[580,112]],'#102a66');P([[474,106],[576,78],[580,84],[482,110]],'#fff')}
  else if(sty=='diag'){const nv='#17306f';P([[296,0],[311,0],[283,112],[268,112]],nv);P([[318,0],[326,0],[298,112],[290,112]],nv);P([[372,0],[388,0],[360,112],[344,112]],nv)}
  /* atap kabin & kap mesin */
  P([[57,0],[135,0],[135,34],[57,34]],['#909793','#6e7571']);
  R(135,7,445,8,cl.roof);R(135,14.5,445,.9,'rgba(0,0,0,.28)');R(135,7,445,1,'rgba(255,255,255,.35)');
  [297,331,372,405,441,474].forEach(a=>R(a,15,.7,85,'rgba(0,0,0,.17)'));R(135,15,1.3,85,'rgba(0,0,0,.32)');
  [[163,190],[248,272]].forEach(q=>{for(let a=q[0];a<q[1];a+=3.1)R(a,28,1.2,56,'rgba(0,0,0,.5)')});
  R(200,13,46,40,'rgba(0,0,0,.13)');lv(204,17,38,30,'#62686a','rgba(0,0,0,.6)');L([[200,53],[200,98],[246,98],[246,53]],'rgba(0,0,0,.22)',.3);
  R(402,28,42,34,'rgba(0,0,0,.14)');lv(405,31,36,28,'#62686a','rgba(0,0,0,.6)');
  L([[405,64],[441,64],[441,98]],'rgba(0,0,0,.28)',.3);L([[405,64],[405,98]],'rgba(0,0,0,.28)',.3);
  R(486,77,84,22,'rgba(0,0,0,.2)');for(let a=489;a<568;a+=3.1)R(a,79,1.7,18,'#24282a');
  L([[40,46],[40,100]],'rgba(0,0,0,.25)',.3);
  c.restore();
  /* kabin: kaca depan 3 panel */
  R(59,33,74,32,'#14181a');
  W([[62,36],[84,36],[84,62],[62,62]]);W([[87,36],[108,36],[108,62],[87,62]]);W([[111,36],[130,36],[130,62],[111,62]]);
  /* lampu depan di hidung */
  R(22,53,5,10,ng?'#fff7b0':'#e2e5e5');L([[22,53],[27,53],[27,63],[22,63],[22,53]],'rgba(0,0,0,.5)',.2);
  /* plat nomor & logo */
  if(sty=='cream')plate(96,81,'#d0381b','#f4d56a');else plate(96,81,'#f6f7f7','#14181a');
  const lg=cl.lgo;
  if(lg=='kai')kai(342,45,56,26,cl.lc||'#1c3f8a');
  else if(lg=='two')two(303,73,28,24,'#f07a1b');
  else if(lg=='twoS')two(96,65,13,11,cl.lc||'#f07a1b');
  else if(lg=='twoD')two(322,56,34,30,'#f07a1b');
  else if(lg=='swoosh'){L([[303,54],[330,48],[366,36]],'#1c3f8a',.45);L([[306,49],[334,43],[366,34]],'#ef7d19',.45);L([[311,45],[338,39],[366,32]],'#d3342a',.4)}
  /* rangka bawah, tangki, pilot, pegangan */
  R(8,100,578,10,cl.frame);R(8,100,578,1.3,'rgba(255,255,255,.22)');R(30,108,520,3,'rgba(0,0,0,.35)');
  R(262,108,72,24,'#4d5356');R(262,108,72,2.5,'rgba(255,255,255,.2)');
  P([[8,100],[24,100],[24,138],[10,138]],'#2b3135');P([[560,100],[584,100],[584,140],[566,140]],'#2b3135');
  P([[570,102],[580,102],[583,136],[572,136]],'#b9262c');P([[3,102],[9,102],[11,136],[5,136]],'#b9262c');
  L([[13,100],[13,53],[17,47],[23,53],[23,100]],'#848c8e',.55);
  L([[546,100],[546,52],[550,46],[554,52],[554,100]],'#848c8e',.55);L([[558,100],[558,52],[562,46],[566,52],[566,100]],'#848c8e',.55);
  R(228,2,46,6,cl.roof);R(150,3,9,5,'#9aa0a0');R(300,3,20,4,'#9aa0a0')}};

function locoImg(c,xl,gy,k,t,ng){const v=t.lv,M=LIMG[v.img],cl=Object.assign({},M.cl,v.cl||{}),
 X=a=>xl+(a-M.x0)*M.sx*k,Y=a=>gy+k*(a<=M.yb?-44+(a-M.y0)*36/(M.yb-M.y0):-8+(a-M.yb)*8/(M.yr-M.yb)),
 P=(pts,col)=>{if(Array.isArray(col)){let a=1e9,b=-1e9;pts.forEach(q=>{a=Math.min(a,q[1]);b=Math.max(b,q[1])});const g=c.createLinearGradient(0,Y(a),0,Y(b));g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);c.fillStyle=g}else c.fillStyle=col;
  c.beginPath();pts.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.closePath();c.fill()},
 R=(a,b,w,h,col)=>P([[a,b],[a+w,b],[a+w,b+h],[a,b+h]],col),
 L=(pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w*k;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.stroke()},
 W=pts=>{if(ng){P(pts,['#fff3b0','#ffb74d'])}else{P(pts,['#1d2b36','#020405']);c.save();c.beginPath();pts.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.closePath();c.clip();
   const x0=Math.min(...pts.map(q=>q[0])),x1=Math.max(...pts.map(q=>q[0])),y0=Math.min(...pts.map(q=>q[1])),y1=Math.max(...pts.map(q=>q[1]));
   c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(X(x0),Y(y1));c.lineTo(X(x0+(x1-x0)*.5),Y(y0));c.lineTo(X(x0+(x1-x0)*.72),Y(y0));c.lineTo(X(x0+(x1-x0)*.22),Y(y1));c.fill();c.restore()}},
 lv=(a,b,w,h,col,ln)=>{R(a,b,w,h,col);for(let y=b+2;y<b+h-1;y+=3)R(a+1,y,w-2,1,ln)};
 c.save();M.d({c,X,Y,P,R,L,W,lv,cl,v,ng,k,M});c.restore();
 BDK=1;M.bg.forEach(a=>bogie(c,xl+a*k,gy,k,3,M.sp));BDK=0}

function loco(c,xl,xr,gy,k,t,ng){if(t.lv.img)return locoImg(c,xl,gy,k,t,ng);const v=t.lv,vr=LV[v.pat]||LV.cg,X=a=>xl+a*k,Y=a=>gy+a*k,Pg=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])));c.closePath();c.fill()};
 locoPath(c,xl,gy,k,xr,vr);fg(c,Y(-44),36*k,v.u);
 c.save();locoPath(c,xl,gy,k,xr,vr);c.clip();
 c.fillStyle=v.bd;c.fillRect(xl,Y(-44),xr-xl,3.2*k);
 if(v.lg)LIV[v.lg](Pg,c,X,Y,k);else if(v.pat=='cg'){Pg([[0,-23.1],[60,-23.1],[60,-8],[0,-8]],v.st);Pg([[0,-23.1],[60,-23.1],[60,-20.1],[0,-20.1]],v.st2);Pg([[0,-20.1],[60,-20.1],[60,-18.7],[0,-18.7]],v.bd)}
 else if(v.pat=='bw'){Pg([[0,-30],[36,-30],[36,-27.6],[0,-27.6]],v.st);Pg([[0,-21.7],[60,-21.7],[60,-15.7],[0,-15.7]],v.st);Pg([[0,-15.7],[60,-15.7],[60,-13.7],[0,-13.7]],v.st2)}
 else if(v.pat=='ow'){Pg([[0,-21.7],[60,-21.7],[60,-15.7],[0,-15.7]],v.st);Pg([[0,-15.7],[60,-15.7],[60,-13.7],[0,-13.7]],v.st2);Pg([[0,-33],[30,-33],[26,-21.7],[0,-21.7]],v.st);Pg([[30,-33],[32.2,-33],[28.2,-21.7],[26,-21.7]],v.st2)}
 else{Pg([[0,-21.7],[60,-21.7],[60,-15.7],[0,-15.7]],v.st);Pg([[0,-15.7],[60,-15.7],[60,-13.7],[0,-13.7]],v.st2);Pg([[0,-29],[44,-29],[44,-27.2],[0,-27.2]],v.st)}
 v.lg||Pg(vr.rp||[[vr.ra,vr.gb],[vr.wb[0],vr.wb[1]],[60,vr.ey],[60,-8],[vr.ra,-8]],v.r);c.fillStyle='rgba(0,0,0,.16)';c.fillRect(X(vr.ra),Y(vr.gb),.7*k,(-8-vr.gb)*k);
 if(!vr.ns){c.fillStyle='rgba(255,255,255,.65)';c.fillRect(X(vr.ra+.7),Y(-19),xr-X(vr.ra+.7),1.2*k);c.fillRect(X(vr.ra+.7),Y(-15.5),xr-X(vr.ra+.7),1.2*k)}if(vr.rg){v.lg||Pg([[0,-29],[9.4,-29],[9.4,-8],[0,-8]],v.r);c.fillStyle='rgba(255,255,255,.65)';c.fillRect(X(0),Y(-19),9.4*k,1.2*k);c.fillRect(X(0),Y(-15.5),9.4*k,1.2*k)}
 c.fillStyle='#232a2e';c.fillRect(xl,Y(-12),xr-xl,4*k);c.fillRect(X(12),Y(-13.5),30*k,2*k);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(xl+4*k,Y(-42.6),xr-xl-12*k,.9*k);
 c.fillStyle='rgba(0,0,0,.2)';vr.pl.forEach(a=>c.fillRect(X(a),Y(-42),.7*k,30*k));{const n=vr.pl.length;c.fillStyle='rgba(0,0,0,.1)';c.fillRect(X(vr.pl[n-2]+.7),Y(-42),(vr.pl[n-1]-vr.pl[n-2]-.7)*k,30*k)}
 if(!vr.rg&&!vr.ng){c.fillStyle='#1c262b';c.fillRect(X(1.2),Y(-40.5),8.6*k,10*k);c.fillStyle='rgba(255,255,255,.14)';for(let j=1;j<6;j++)c.fillRect(X(1.2),Y(-40.5+j*1.7),8.6*k,.5*k)}
 c.fillStyle='rgba(0,0,0,.28)';for(let j=0;j<vr.lv[1];j++)c.fillRect(X(vr.lv[0]+j*vr.lv[2]),Y(-39.5),1*k,9*k);
 c.restore();locoPath(c,xl,gy,k,xr,vr);c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=.9*k;c.stroke();
 vr.ex(c,X,Y,k,v);
 vr.sw.forEach((q,i)=>win(c,X(q[0]),Y(-40.5),q[1]*k,10.5*k,ng,(i?1.6:2.2)*k));
 c.beginPath();vr.g(c,X,Y);c.closePath();
 {const gl=c.createLinearGradient(0,Y(-40.6),0,Y(vr.gb));if(ng){gl.addColorStop(0,'#fff3b0');gl.addColorStop(1,'#ffb74d')}else{gl.addColorStop(0,'#78a6c9');gl.addColorStop(.55,'#2f536f');gl.addColorStop(1,'#10202e')}c.fillStyle=gl;c.fill();c.strokeStyle='rgba(10,16,22,.9)';c.lineWidth=.8*k;c.stroke()}
 if(vr.rg){vr.sw2.forEach((q,i)=>win(c,X(q[0]),Y(-40.5),q[1]*k,10.5*k,ng,(i?1.6:2.2)*k));c.beginPath();vr.rg(c,X,Y);c.closePath();
  {const gl=c.createLinearGradient(0,Y(-40.6),0,Y(vr.gb));if(ng){gl.addColorStop(0,'#fff3b0');gl.addColorStop(1,'#ffb74d')}else{gl.addColorStop(0,'#78a6c9');gl.addColorStop(.55,'#2f536f');gl.addColorStop(1,'#10202e')}c.fillStyle=gl;c.fill();c.strokeStyle='rgba(10,16,22,.9)';c.lineWidth=.8*k;c.stroke()}
  c.fillStyle='#fff59d';c.beginPath();c.roundRect(X(60-vr.lamp[0]-2.2),Y(vr.lamp[1]),2.2*k,2.6*k,.8*k);c.fill();c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=.5*k;c.stroke()}
 if(!v.nl){const lx=vr.lx||12.2;c.fillStyle='#fff';c.beginPath();c.roundRect(X(lx),Y(-39.5),7.4*k,5.2*k,1*k);c.fill();c.fillStyle='#1565c0';c.font='bold '+3.4*k+'px sans-serif';c.textAlign='center';c.fillText('KAI',X(lx+3.7),Y(-35.6));c.fillStyle='#ff6f00';c.fillRect(X(lx+.6),Y(-34.4),6.2*k,.9*k)}
 c.fillStyle='#fff';c.font='bold '+3.4*k+'px sans-serif';c.fillText(v.no,X(vr.nx||22),Y(-17.2));
 c.fillStyle='#fff59d';c.beginPath();c.roundRect(X(vr.lamp[0]),Y(vr.lamp[1]),2.2*k,2.6*k,.8*k);c.fill();c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=.5*k;c.stroke();
 c.fillStyle='#ffd600';for(let i=0;i<3;i++)c.fillRect(xr-11*k+i*3.5*k,Y(-11),2*k,3*k);
 locoPolish(c,X,Y,k,vr,xr,v);
 bogie(c,X(14),gy,k,3);bogie(c,xr-14*k,gy,k,3)}
function freight(c,ty,xl,xr,gy,k,t,ng){const L=xr-xl,cx=(xl+xr)/2,fl=gy-8*k;
 c.fillStyle='#232a2e';c.fillRect(xl+2*k,fl-3*k,L-4*k,3.5*k);
 if(ty=='brg'||ty=='bx2'){const y0=fl-30*k;c.beginPath();c.rect(xl+3*k,y0,L-6*k,27*k);fg(c,y0,27*k,ty=='bx2'?'#2e5e3a':'#8d4a3a');c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.8*k;c.beginPath();for(let i=1;i<(L-6*k)/(4*k);i++){c.moveTo(xl+3*k+i*4*k,y0+2*k);c.lineTo(xl+3*k+i*4*k,y0+25*k)}c.stroke();
  c.fillStyle='rgba(0,0,0,.22)';c.fillRect(cx-9*k,y0+3*k,18*k,22*k);c.strokeStyle='#cfd8dc';c.lineWidth=.9*k;c.strokeRect(cx-9*k,y0+3*k,18*k,22*k);c.beginPath();c.moveTo(cx,y0+3*k);c.lineTo(cx,y0+25*k);c.stroke();
  c.fillStyle=ty=='bx2'?'#1f4228':'#6d3a2d';c.fillRect(xl+2*k,y0-2*k,L-4*k,3*k);c.fillStyle='#fff';c.font='bold '+4*k+'px sans-serif';c.textAlign='center';c.fillText(ty=='bx2'?'GBW':'KKBW',cx,y0+24.5*k)}
 else if(TGX[ty]){const y0=fl-31*k,P=()=>{c.beginPath();c.roundRect(xl+4*k,y0,L-8*k,26*k,13*k)};P();fg(c,y0,26*k,TGX[ty][0]);c.save();P();c.clip();c.fillStyle=TGX[ty][1];c.fillRect(xl,y0+11*k,L,4*k);c.fillStyle='rgba(255,255,255,.2)';c.fillRect(xl,y0+3*k,L,2.6*k);c.restore();
  c.fillStyle='#fff';c.font='bold '+3.8*k+'px sans-serif';c.textAlign='center';c.fillText(TGX[ty][2],cx,y0+22*k);c.fillStyle='#3a4147';c.fillRect(cx-6*k,y0-2.5*k,12*k,3*k);c.strokeStyle='#90a4ae';c.lineWidth=.7*k;c.beginPath();c.moveTo(xl+8*k,y0-1*k);c.lineTo(xr-8*k,y0-1*k);c.stroke();c.fillStyle='#232a2e';c.fillRect(xl+8*k,fl-6*k,7*k,3*k);c.fillRect(xr-15*k,fl-6*k,7*k,3*k)}
 else if(ty=='ctn'||ty=='ct2'){c.fillStyle='#37474f';c.fillRect(xl+2*k,fl-6*k,L-4*k,3.2*k);const cols=ty=='ct2'?['#fdd835','#8e24aa','#00acc1','#d81b60','#455a64','#7cb342']:['#1e88e5','#c62828','#fb8c00','#2e7d32','#6d4c41','#00838f'],h0=Math.round(xl/k);
  [xl+3*k,xr-31*k].forEach((x0,j)=>{const col=cols[Math.floor(hs(h0+j*7)*6)],y0=fl-31*k;c.beginPath();c.rect(x0,y0,28*k,25*k);fg(c,y0,25*k,col);c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=.7*k;c.beginPath();for(let i=1;i<14;i++){c.moveTo(x0+i*2*k,y0+2*k);c.lineTo(x0+i*2*k,y0+23*k)}c.stroke();c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x0,y0,2*k,25*k);c.fillRect(x0+26*k,y0,2*k,25*k);c.fillStyle='#fff';c.fillRect(x0+6*k,y0+9*k,16*k,3.6*k);c.fillStyle='#37474f';c.font='bold '+3*k+'px sans-serif';c.textAlign='center';c.fillText('KAI LOG',x0+14*k,y0+12*k)})}
 else if(ty=='pkt'||ty=='pos'){const y0=fl-32*k;c.beginPath();c.rect(xl+3*k,y0,L-6*k,29*k);fg(c,y0,29*k,ty=='pos'?'#1565c0':'#c62828');c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.7*k;c.beginPath();for(let i=1;i<(L-6*k)/(4*k);i++){c.moveTo(xl+3*k+i*4*k,y0+2*k);c.lineTo(xl+3*k+i*4*k,y0+27*k)}c.stroke();
  c.fillStyle=ty=='pos'?'#ff6f00':'#fff';c.fillRect(xl+3*k,y0+8*k,L-6*k,2.4*k);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(cx-9*k,y0+11*k,18*k,17*k);c.strokeStyle='#cfd8dc';c.lineWidth=.9*k;c.strokeRect(cx-9*k,y0+11*k,18*k,17*k);c.beginPath();c.moveTo(cx,y0+11*k);c.lineTo(cx,y0+28*k);c.stroke();
  c.fillStyle=ty=='pos'?'#0d47a1':'#8e1b1b';c.fillRect(xl+2*k,y0-2*k,L-4*k,3*k);c.fillStyle='#fff';c.font='bold '+3.6*k+'px sans-serif';c.textAlign='center';c.fillText(ty=='pos'?'POS':'PAKET',xl+14*k,y0+6.4*k);c.fillText(ty=='pos'?'INDONESIA':'KAI LOG',xr-14*k,y0+6.4*k)}
 else if(ty=='smn'||ty=='pup'){const y0=fl-30*k,hw2=(L-8*k)/2;[xl+3*k,cx+1*k].forEach((x0,j)=>{c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+hw2-1*k,y0);c.lineTo(x0+hw2-5*k,fl-5*k);c.lineTo(x0+4*k,fl-5*k);c.closePath();fg(c,y0,25*k,ty=='pup'?'#fdd835':'#b0bec5');c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.8*k;c.stroke();c.fillStyle='#78909c';c.fillRect(x0+hw2/2-3*k,y0-2.6*k,6*k,3*k);c.fillStyle='#455a64';c.fillRect(x0+hw2/2-2*k,fl-6.4*k,4*k,1.6*k)});
  c.fillStyle=ty=='pup'?'#2e7d32':'#1565c0';c.font='bold '+4*k+'px sans-serif';c.textAlign='center';c.fillText(ty=='pup'?'PUPUK':'SEMEN',cx,y0+13*k)}
 else if(ty=='kyu'){const cols=['#8d6e63','#795548','#6d4c41','#a1887f'],lw0=(L-8*k)/3;for(let r2=0;r2<3;r2++)for(let j=0;j<3;j++){const lx=xl+4*k+j*lw0+(r2%2)*2*k;c.fillStyle=cols[(r2+j)%4];c.beginPath();c.rect(lx,fl-3*k-(r2+1)*7*k,lw0-1*k,6.4*k);c.fill();c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.5*k;c.stroke();c.fillStyle='rgba(60,30,10,.35)';c.fillRect(lx+1*k,fl-3*k-(r2+1)*7*k+2.4*k,lw0-3*k,.6*k)}
  c.fillStyle='#37474f';[xl+3*k,xr-4.4*k].forEach(px=>c.fillRect(px,fl-28*k,1.4*k,25*k));c.strokeStyle='#90a4ae';c.lineWidth=.8*k;c.beginPath();c.moveTo(xl+3.7*k,fl-25*k);c.lineTo(xr-3.7*k,fl-25*k);c.stroke()}
 else if(ty=='rel'){c.fillStyle='#37474f';[xl+4*k,cx,xr-5.4*k].forEach(px=>c.fillRect(px,fl-24*k,1.4*k,21*k));
  for(let r2=0;r2<3;r2++){const yy=fl-3*k-(r2+1)*6*k;c.fillStyle=r2%2?'#8d949a':'#a5acb2';c.fillRect(xl+2*k,yy,L-4*k,5*k);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(xl+2*k,yy+4*k,L-4*k,1*k);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(xl+2*k,yy+.6*k,L-4*k,.8*k)}
  c.fillStyle='#ffd600';c.fillRect(xl+3*k,fl-26*k,3*k,3*k);c.fillRect(xr-6*k,fl-26*k,3*k,3*k)}
 else{const y0=fl-28*k;c.beginPath();c.moveTo(xl+3*k,y0);c.lineTo(xr-3*k,y0);c.lineTo(xr-6*k,fl-6*k);c.lineTo(xl+6*k,fl-6*k);c.closePath();fg(c,y0,22*k,'#4b565e');c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=.8*k;c.beginPath();for(let i=1;i<10;i++){const px=xl+3*k+i*(L-6*k)/10;c.moveTo(px,y0+1*k);c.lineTo(px,fl-7*k)}c.stroke();c.fillStyle='#37424a';c.fillRect(xl+2*k,y0-1.5*k,L-4*k,2.5*k);
  c.fillStyle='#14171a';c.beginPath();c.moveTo(xl+4*k,y0-1*k);c.quadraticCurveTo(xl+10*k,y0-10*k,cx-6*k,y0-7*k);c.quadraticCurveTo(cx+4*k,y0-12*k,cx+14*k,y0-7*k);c.quadraticCurveTo(xr-8*k,y0-9*k,xr-4*k,y0-1*k);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<8;i++)c.fillRect(xl+8*k+hs(i)*(L-16*k),y0-4*k-hs(i+9)*5*k,1.2*k,1.2*k);c.fillStyle='#fff';c.font='bold '+3.8*k+'px sans-serif';c.textAlign='center';c.fillText('BATU BARA',cx,fl-12*k)}
 bogie(c,xl+11*k,gy,k,2);bogie(c,xr-11*k,gy,k,2)}
function coachPolish(c,ty,xl,xr,gy,k){const L=xr-xl,h=36*k,y0=gy-8*k-h;
 if(ty!='bag'){c.fillStyle='rgba(255,255,255,.38)';c.fillRect(xl+3.5*k,y0+21.4*k,L-7*k,.9*k);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(xl+3.5*k,y0+22.4*k,L-7*k,.7*k)}
 [xl+1.6*k,xr-6.6*k].forEach((x0,i)=>{c.fillStyle='rgba(20,28,34,.5)';c.beginPath();c.roundRect(x0,y0+7*k,5*k,26.5*k,1*k);c.fill();c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=.6*k;c.stroke();
  c.fillStyle='rgba(130,180,210,.6)';c.beginPath();c.roundRect(x0+1*k,y0+9*k,3*k,6*k,.8*k);c.fill();c.fillStyle='#cfd8dc';c.fillRect(x0+(i?.8:3.3)*k,y0+19*k,.9*k,3.4*k);
  c.fillStyle='#455a64';c.fillRect(x0+.4*k,y0+33.6*k,4.2*k,.9*k);c.fillRect(x0+.4*k,y0+36.2*k,4.2*k,.9*k)});
 c.fillStyle='#1d262b';[[.3,9],[.45,6.5],[.56,10]].forEach(q=>{c.beginPath();c.roundRect(xl+L*q[0],gy-8*k,q[1]*k,3.6*k,.8*k);c.fill();c.fillStyle='rgba(255,255,255,.14)';c.fillRect(xl+L*q[0]+.5*k,gy-7.6*k,q[1]*k-1*k,.5*k);c.fillStyle='#1d262b'});
 c.fillStyle='#37474f';c.fillRect(xl+6*k,gy-8.2*k,L-12*k,.8*k)}
function coach(c,ty,xl,xr,gy,k,t,ng){const L=xr-xl,h=36*k,y0=gy-8*k-h,cx=(xl+xr)/2,cb=t.cb||t.c1,c1=t.c1,c2=t.c2,c3=t.c3,bd=ty=='bag'?'#607d8b':cb,P=()=>{c.beginPath();c.roundRect(xl,y0,L,h,[5*k,5*k,2*k,2*k])};
 P();fg(c,y0,h,bd);c.save();P();c.clip();
 if(ty=='eko'){c.fillStyle=c1;c.fillRect(xl,y0+h*.58,L,h);c.fillStyle=c2;c.fillRect(xl,y0+h*.58,L,3*k);c.fillStyle=c3||c2;c.fillRect(xl,y0+h*.58+3*k,L,1.4*k)}
 else if(ty=='bag'){c.fillStyle=c2;c.fillRect(xl,y0+h*.66,L,3*k)}
 else{c.fillStyle=c2;c.fillRect(xl,y0+h*.62,L,6*k);if(c3){c.fillStyle=c3;c.fillRect(xl,y0+h*.62+6*k,L,2*k)}
  c.fillStyle=bd;[[xl,1],[xr,-1]].forEach(e=>{c.beginPath();c.moveTo(e[0],y0+h*.62-1*k);c.lineTo(e[0]+e[1]*9*k,y0+h*.62-1*k);c.lineTo(e[0],y0+h*.62+9*k);c.fill()})}
 c.fillStyle='#2f3a40';c.fillRect(xl,y0+h-4.5*k,L,5*k);c.restore();P();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.8*k;c.stroke();
 if(ty!='bag'){c.fillStyle='#18222b';c.beginPath();c.roundRect(xl+3.5*k,y0+6*k,L-7*k,15*k,3.5*k);c.fill();
  if(ty=='res'){win(c,xl+7*k,y0+7*k,16*k,13*k,ng,2*k);win(c,xl+43*k,y0+7*k,16*k,13*k,ng,2*k);c.fillStyle=c2;c.beginPath();c.arc(cx,y0+13.5*k,6*k,0,7);c.fill();c.fillStyle='#fff';c.font='bold '+8*k+'px sans-serif';c.textAlign='center';c.fillText('R',cx,y0+16.5*k)}
  else{const n=ty=='eko'?7:5,w=(L-14*k)/n;for(let j=0;j<n;j++)win(c,xl+7*k+j*w+.6*k,y0+7*k,w-1.2*k,13*k,ng,2*k)}}
 else{c.fillStyle='#455a64';c.fillRect(cx-9*k,y0+6*k,18*k,24*k);c.fillStyle='#cfd8dc';c.fillRect(cx-1*k,y0+16*k,2*k,6*k);[8,44].forEach(q=>win(c,xl+q*k,y0+5*k,6*k,6*k,ng,k));c.fillStyle='#fff';c.font='bold '+5*k+'px sans-serif';c.textAlign='center';c.fillText('BAGASI',cx,y0+h*.66+9*k)}
 c.fillStyle='rgba(0,0,0,.30)';c.fillRect(xl+1.2*k,y0+8*k,4.5*k,h-15*k);c.fillRect(xr-5.7*k,y0+8*k,4.5*k,h-15*k);
 c.fillStyle='#9aa7ae';c.beginPath();c.roundRect(xl+4*k,y0-3.5*k,L-8*k,5.5*k,[4*k,4*k,1*k,1*k]);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.fillRect(xl+10*k,y0-2.5*k,L-20*k,1*k);
 c.fillStyle='#6f7d85';[.28,.55,.78].forEach(q=>{c.beginPath();c.roundRect(xl+L*q-4*k,y0-5.5*k,8*k,3*k,1.4*k);c.fill()});
 const lx=xl+L*.16,ly2=y0+h*.77;c.fillStyle='#fff';c.beginPath();c.roundRect(lx,ly2,6*k,4*k,1*k);c.fill();c.fillStyle='#1565c0';c.fillRect(lx+.5*k,ly2+.5*k,2.8*k,3*k);c.fillStyle='#ff6f00';c.fillRect(lx+3.6*k,ly2+1*k,1.6*k,2*k);
  coachPolish(c,ty,xl,xr,gy,k);
 if(ty!='bag'){const nn=Math.round(xl/k),tx=(ty=='eks'?'K1 ':ty=='res'?'M1 ':'K3 ')+(10+(hs(nn*1.7)*89|0))+' '+(10+(hs(nn*3.1)*89|0)),px=xl+L*.8,py=y0+h*.86,T2=(txt,cxp,fs,st)=>{c.save();c.translate(cxp,0);c.scale(1/STF,1);c.font='bold '+fs*k+'px sans-serif';c.textAlign='center';c.lineJoin='round';if(st){c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=1.2*k;c.strokeText(txt,0,py)}else{c.fillStyle='rgba(0,0,0,.45)';c.fillText(txt,.3*k,py+.3*k)}c.fillStyle='#fff';c.fillText(txt,0,py);c.restore()};
  T2(tx,px,3.3,0);const kn=(t.n||'').replace(/^KA /,'').toUpperCase().slice(0,22);if(kn)T2('KA '+kn,xl+L*.46,4.3,1)}
 bogie(c,xl+13*k,gy,k,2);bogie(c,xr-13*k,gy,k,2)}
function car0(c,ty,xl,xr,gy,k,t,ng){
 const L=xr-xl,h=36*k,y0=gy-8*k-h,c1=t.c1,cb=t.cb||c1,c2=t.c2,c3=t.c3,cx=(xl+xr)/2,bg=(a,b)=>{bogie(c,xl+a*k,gy,k,2);bogie(c,xr-b*k,gy,k,2)};
 if(ty=='uap')return glossDraw(c,xl,xr,gy,k,ng,q=>steamL(q,xl,xr,gy,k,t.cs));if(FR.includes(ty))return freight(c,ty,xl,xr,gy,k,t,ng);
 if(ty=='tdr'){body(c,xl+2*k,gy-34*k,L-4*k,26*k,3*k,'#1a1a1a');c.fillStyle='#0b0b0b';c.beginPath();c.moveTo(xl+5*k,gy-34*k);c.quadraticCurveTo(cx,gy-52*k,xr-5*k,gy-34*k);c.fill();c.fillStyle='#5d4037';for(let i=0;i<14;i++)c.fillRect(xl+8*k+hs(i)*(L-18*k),gy-36*k-hs(i+5)*9*k,2*k,2*k);bogie(c,cx,gy,k,2);return}
 if(ty=='cc')return glossDraw(c,xl,xr,gy,k,ng,q=>loco(q,xl,xr,gy,k,t,ng));
 if(ty=='kay'){body(c,xl,y0+2*k,L,h-2*k,2*k,cb);c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=.7*k;c.beginPath();for(let i=1;i<L/(4*k);i++){c.moveTo(xl+i*4*k,y0+4*k);c.lineTo(xl+i*4*k,y0+h-4*k)}c.stroke();
  c.fillStyle=sh(cb,-.45);c.beginPath();c.roundRect(xl-1*k,y0-3*k,L+2*k,8*k,[8*k,8*k,0,0]);c.fill();
  for(let j=0;j<4;j++){c.fillStyle=ng?'#ffd180':'#2a1c10';c.beginPath();c.roundRect(xl+7*k+j*12*k,y0+10*k,8*k,14*k,[4*k,4*k,0,0]);c.fill()}
  c.fillStyle=c2;c.fillRect(xl,y0+h-9*k,L,2*k);c.strokeStyle='#3e2723';c.lineWidth=k;c.strokeRect(xl-1*k,y0+8*k,3*k,h-14*k);c.strokeRect(xr-2*k,y0+8*k,3*k,h-14*k);bg(13,13);return}
 if(ty=='bag')return coach(c,ty,xl,xr,gy,k,t,ng);
 if(ty=='bis')return coach(c,'eks',xl,xr,gy,k,Object.assign({},t,{cb:'#eef3f1',c1:'#2e7d32',c2:'#2e7d32',c3:'#1b5e20'}),ng);
 if(ty=='tdu')return coach(c,'eko',xl,xr,gy,k,Object.assign({},t,{cb:'#283593',c1:'#1a237e',c2:'#ffd54f',c3:'#fff'}),ng);
 if(PV[ty]){const q=PV[ty];return coach(c,q[0],xl,xr,gy,k,Object.assign({},t,{cb:q[1],c1:q[2],c2:q[3],c3:q[4]}),ng)}
 if(KY[ty])return car0(c,'kay',xl,xr,gy,k,Object.assign({},t,{cb:KY[ty][0],c2:KY[ty][1]}),ng);
 if(ty=='pan'){coach(c,'eks',xl,xr,gy,k,Object.assign({},t,{cb:'#f7f4ee',c1:'#6a1b9a',c2:'#6a1b9a',c3:'#fdd835'}),ng);
  /* jendela panoramik lebar + kaca atap */
  c.fillStyle='#18222b';c.beginPath();c.roundRect(xl+3.5*k,y0+4*k,L-7*k,18*k,3.5*k);c.fill();const nw=3,w3=(L-14*k)/nw;for(let j=0;j<nw;j++)win(c,xl+7*k+j*w3+.8*k,y0+4.8*k,w3-1.6*k,16.4*k,ng,3*k);
  const sg=c.createLinearGradient(0,y0-2*k,0,y0+2*k);sg.addColorStop(0,'#a5d6f7');sg.addColorStop(1,'#3b6f93');c.fillStyle=sg;c.beginPath();c.roundRect(xl+9*k,y0-1.6*k,L-18*k,3.6*k,2*k);c.fill();return}
 if(ty=='bh'){c.beginPath();c.moveTo(xl,gy-8*k);c.lineTo(xl,y0+3*k);c.quadraticCurveTo(xl+2*k,y0,xl+8*k,y0);c.lineTo(xr-36*k,y0);c.bezierCurveTo(xr-12*k,y0,xr+14*k,y0+8*k,xr+30*k,gy-22*k);c.quadraticCurveTo(xr+33*k,gy-14*k,xr+30*k,gy-8*k);c.closePath();fg(c,y0,h,c1);
  c.fillStyle=c2;c.fillRect(xl,y0+h*.62,xr+28*k-xl,5*k);c.fillStyle=c3;c.fillRect(xl,y0+h*.62+5*k,xr+27*k-xl,2*k);
  for(let j=0;j<3;j++)win(c,xl+8*k+j*13*k,y0+7*k,10*k,11*k,ng,3*k);
  c.fillStyle='#10202e';c.beginPath();c.moveTo(xr-24*k,y0+4*k);c.bezierCurveTo(xr-10*k,y0+4*k,xr+4*k,y0+9*k,xr+14*k,y0+19*k);c.lineTo(xr-24*k,y0+19*k);c.fill();
  c.fillStyle='#fffde7';c.beginPath();c.ellipse(xr+27*k,gy-17*k,3*k,2*k,0,0,7);c.fill();bogie(c,xl+14*k,gy,k,2);bogie(c,xr-10*k,gy,k,2);return}
 if(ty=='bm'){body(c,xl,y0,L,h,10*k,c1);c.fillStyle=c2;c.fillRect(xl,y0+h*.62,L,5*k);c.fillStyle=c3;c.fillRect(xl,y0+h*.62+5*k,L,2*k);
  for(let j=0;j<4;j++)win(c,xl+7*k+j*14*k,y0+7*k,10*k,11*k,ng,4*k);c.fillStyle='#455a64';c.fillRect(cx-10*k,y0-3*k,20*k,3*k);bg(13,13);return}
 if(ty=='ec'||ty=='em'){const nz=t.nz||1;c.beginPath();
  if(ty=='ec'){const q=nz==2?4:0;c.moveTo(xl,gy-8*k);c.lineTo(xl,y0+4*k);c.quadraticCurveTo(xl,y0,xl+4*k,y0);c.lineTo(xr-(nz==1?6:nz==2?16:12)*k,y0);
   if(nz==3)c.quadraticCurveTo(xr+2*k,y0+2*k,xr+3*k,y0+18*k);else c.lineTo(xr+q*k,y0+(nz==2?16:10)*k);c.lineTo(xr+q*k,gy-8*k);c.closePath()}
  else c.roundRect(xl,y0,L,h,4*k);
  fg(c,y0,h,c1);c.fillStyle=c2;c.fillRect(xl,y0+h*.68,L,5*k);if(c3){c.fillStyle=c3;c.fillRect(xl,y0+h*.68+5*k,L,2*k)}
  c.fillStyle='#8a979e';c.fillRect(xl+14*k,y0-2.5*k,12*k,3*k);c.fillRect(xl+38*k,y0-2.5*k,12*k,3*k);
  if(ty=='em'){[5,29,53].forEach(q=>{c.fillStyle='#37474f';c.fillRect(xl+q*k,y0+5*k,8*k,26*k);win(c,xl+(q+1.5)*k,y0+7*k,5*k,12*k,ng,k)});[15,39].forEach(q=>win(c,xl+q*k,y0+7*k,12*k,12*k,ng,2*k));
   if(t.k=='krl'){c.strokeStyle='#222';c.lineWidth=1.4*k;c.beginPath();c.moveTo(cx-8*k,y0-1*k);c.lineTo(cx,y0-10*k);c.lineTo(cx+8*k,y0-1*k);c.moveTo(cx-6*k,y0-10*k);c.lineTo(cx+6*k,y0-10*k);c.stroke()}}
  else{[4,26].forEach(q=>{c.fillStyle='#37474f';c.fillRect(xl+q*k,y0+5*k,8*k,26*k);win(c,xl+(q+1.5)*k,y0+7*k,5*k,12*k,ng,k)});[13,35].forEach(q=>win(c,xl+q*k,y0+7*k,10*k,12*k,ng,2*k));
   c.fillStyle='#10202e';c.beginPath();c.moveTo(xr-16*k,y0+5*k);c.lineTo(xr-(nz==3?1:3)*k,y0+(nz==3?9:12)*k);c.lineTo(xr-3*k,y0+26*k);c.lineTo(xr-16*k,y0+26*k);c.fill();
   c.fillStyle='#ffca28';c.fillRect(xr-15*k,y0+1.5*k,10*k,3*k);c.fillStyle='#fffde7';[14,22].forEach(q=>{c.beginPath();c.arc(xr-3*k,gy-q*k,2*k,0,7);c.fill()})}
  bg(13,13);return}
 return coach(c,ty,xl,xr,gy,k,t,ng)}
function detail(c,ty,xl,xr,gy,k,t,ng,fr){
 if(ty=='uap'||ty=='tdr'||FR.includes(ty))return;const L=xr-xl,h=36*k,y0=gy-8*k-h,cx=(xl+xr)/2;
 if(ty!='cc'){const g=c.createLinearGradient(xl,0,xr,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(xl+2*k,y0+3*k,L-4*k,2.2*k);
  c.fillStyle='rgba(0,0,0,.22)';c.fillRect(xl,y0+2*k,.8*k,h-3*k);c.fillRect(xr-.8*k,y0+2*k,.8*k,h-3*k);c.fillRect(xl+6*k,y0,L-12*k,1.4*k);
  c.fillStyle='#2b3338';c.fillRect(cx-16*k,gy-9*k,11*k,4*k);c.fillRect(cx+3*k,gy-9*k,14*k,4*k)}
 const nm=t.nz==2?'MRT JAKARTA':'LRT JABODEBEK',lb={ec:[nm,.68],em:[nm,.68],eks:['EKSEKUTIF',.64],res:['RESTORASI',.64],bm:['WHOOSH',.62],bis:['BISNIS',.64],pan:['PANORAMIC',.64],tdu:['KERETA TIDUR',.64],ekp:['EKONOMI PREMIUM',.64],pre:['PREMIUM',.64],ekh:['EKONOMI',.64],klh:['KLASIK',.64],mer:['LUXURY',.64],rsm:['RESTORASI',.64],ins:['INSPEKSI',.64],kls:['EKSEKUTIF',.64],sgn:['EKSEKUTIF',.64],sun:['EKONOMI',.64],ung:['ROYAL',.64],bsd:['BISNIS',.64],pnk:['EKONOMI',.64],blk:['BLACK GOLD',.64],tqa:['EKONOMI',.64],rtr:['RETRO',.64],rsb:['RESTORASI',.64],tdb:['KERETA TIDUR',.64]}[ty];
 c.fillStyle='#fff';c.textAlign='center';c.font='bold '+4.2*k+'px sans-serif';
 if(lb&&(ty!='ec'||fr))c.fillText(lb[0],cx,y0+h*lb[1]+4*k);if(ty=='eko'){c.font='bold '+4.6*k+'px sans-serif';c.fillText('EKONOMI',cx,y0+h*.58+11*k)}
 if(fr){const p={ec:[xr-3*k,gy-14*k],cc:[xr-1.5*k,gy-21*k],bh:[xr+27*k,gy-17*k]}[ty];if(p){const g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],9*k);g.addColorStop(0,'rgba(255,245,170,.6)');g.addColorStop(1,'rgba(255,245,170,0)');c.fillStyle=g;c.beginPath();c.arc(p[0],p[1],9*k,0,7);c.fill()}}}
function mkc(w,h,s){s=s||DPRv;const c=document.createElement('canvas');c.width=Math.ceil(w*s);c.height=Math.ceil(h*s);const q=c.getContext('2d');q.scale(s,s);return[c,q]}
/* kereta digambar sekali ke sprite, lalu ditempel tiap frame (roda tetap berputar) */
/* sprite digambar minimal 2x (maks 3x) resolusi layar asli, lalu diperkecil halus saat ditempel => tepi tajam walau grafis otomatis turun */
const SSF=()=>Math.min(3,Math.max(2,window.devicePixelRatio||1)); /* tetap: sprite tidak dibangun ulang ketika grafis otomatis naik/turun */
function sprGet(t,k,ng){const SS=SSF(),key=TR.indexOf(t)+(S.cons&&S.cons[TR.indexOf(t)]||'')+(dtOn(t)?'D':'')+'|'+k.toFixed(3)+'|'+ng+'|'+SS,tl=trLen(t)*k,pad=40*k,w=tl+pad+8*k,h=70*k;let s=SPR[key];
 if(s){delete SPR[key];SPR[key]=s}
 if(!s){{const ks=Object.keys(SPR);if(ks.length>22)delete SPR[ks[0]]}const[cv2,q]=mkc(w,h,SS);REC=[];MIR=0;drawTrain0(q,t,w-pad,h-4*k,k,ng);trShine(q,w,h,k,ng);trFinish(cv2,q,SS,(h-4*k)*SS);s=SPR[key]={cv:cv2,wl:REC,ss:SS};REC=null;MIR=0}
 return{s,w,h,pad,tl}}
function warmSpr(i){const t=TR[i];if(!t||t.k=='steam'||!UEFF)return;const f=()=>{try{sprGet(t,UEFF*.92*TSC,TD()==2)}catch(e){}};window.requestIdleCallback?requestIdleCallback(f,{timeout:500}):setTimeout(f,120)}
function drawTrain(c,t,hx,gy,k,ng){
 if(c!==x||t.k=='steam'){drawTrain0(c,t,hx,gy,k,ng);return}
 const{s,w,h,pad,tl}=sprGet(t,k,ng),dw=s.cv.width/s.ss,dh=s.cv.height/s.ss;
 const x0=Math.round((hx-(w-pad))*DPRv)/DPRv,y0=Math.round((gy-(h-4*k))*DPRv)/DPRv,ln=LNC&&c===x?q=>laneAtPos(G.pos-q/LNC)*LANEY*u:null;
 if(!ln||ln(0)==ln(tl)){const L0=ln?ln(0):0;c.drawImage(s.cv,x0,y0-L0,dw,dh);s.wl.forEach(p=>wheels(c,x0+p[0],gy-L0,k,p[1],p[2],p[3]))}
 else{const sc=s.ss,S=4;for(let sx=0;sx<dw;sx+=S){const sw=Math.min(S,dw-sx),L1=ln(hx-(x0+sx+sw/2));c.drawImage(s.cv,sx*sc,0,sw*sc,s.cv.height,x0+sx,y0-L1,sw+.6,dh)}s.wl.forEach(p=>wheels(c,x0+p[0],gy-ln(hx-(x0+p[0])),k,p[1],p[2],p[3]))}}
/* bodi mengkilau: lapisan kilap hanya menempel pada piksel kereta (source-atop) sehingga bentuk tidak berubah */
function trShine(q,w,h,k,ng){const g0=ng?.45:1,yb=h-12*k,yt=h-68*k;q.save();q.globalCompositeOperation='source-atop';
 let g=q.createLinearGradient(0,yt,0,yt+24*k);g.addColorStop(0,'rgba(255,255,255,'+.2*g0+')');g.addColorStop(.55,'rgba(255,255,255,'+.08*g0+')');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,yt,w,24*k);
 g=q.createLinearGradient(0,h-44*k,0,h-33*k);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+.13*g0+')');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,h-44*k,w,11*k);
 g=q.createLinearGradient(0,yb-16*k,0,yb+8*k);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+.26+')');q.fillStyle=g;q.fillRect(0,yb-16*k,w,24*k);
 for(let X=18*k;X<w;X+=96*k){const sg=q.createLinearGradient(X,0,X+16*k,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,'+.17*g0+')');sg.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=sg;q.beginPath();q.moveTo(X+10*k,yt);q.lineTo(X+26*k,yt);q.lineTo(X+6*k,yb);q.lineTo(X-10*k,yb);q.closePath();q.fill()}
 q.restore()}
/* penajam sprite (sekali saat sprite dibuat): kontras & warna dinaikkan sedikit + garis tepi tipis gelap di sekeliling siluet kereta supaya bentuk lokomotif/gerbong tegas */
function trFinish(cv2,q,ss,gyPx){try{const W2=cv2.width,H2=cv2.height,a=document.createElement('canvas');a.width=W2;a.height=H2;const aq=a.getContext('2d');aq.drawImage(cv2,0,0);
 q.save();q.setTransform(1,0,0,1,0,0);
 if('filter' in q){q.globalCompositeOperation='copy';q.filter='contrast(1.1) saturate(1.1)';q.drawImage(a,0,0);q.filter='none'}
 aq.globalCompositeOperation='source-in';aq.fillStyle='#0a0f1c';aq.fillRect(0,0,W2,H2); /* siluet gelap (tanpa membaca piksel) */
 q.beginPath();q.rect(0,0,W2,Math.min(H2,gyPx+1));q.clip(); /* hanya di atas garis tanah: bayangan lembut di bawah kereta tidak ikut diberi garis tepi */
 q.globalCompositeOperation='destination-over';q.globalAlpha=.75;const r=Math.max(1,Math.round(ss*.5));
 for(const d of[[-r,0],[r,0],[0,-r],[0,r],[-r,-r],[r,-r],[-r,r],[r,r]])q.drawImage(a,d[0],d[1]);
 q.restore()}catch(e){}}
const RRf=CanvasRenderingContext2D.prototype.roundRect;
function drawTrain0(...a){CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};try{drawTrain1(...a)}finally{CanvasRenderingContext2D.prototype.roundRect=RRf}}
/* tiap gerbong (bukan lokomotif) mendapat warna sendiri; tetangga selalu berbeda */
const CCP=[['#f3f6f8','#1b4f9c','#7ca3d6','#0d2f66'],['#efe3c4','#2e7d32','#d4af37','#1b5e20'],['#d84343','#b71c1c','#ffcdd2','#7f1414'],['#f6a04d','#e65100','#fff3e0','#bf360c'],['#4db6ac','#00695c','#e0f2f1','#004d40'],['#fdd835','#f9a825','#fff9c4','#e65100'],['#9575cd','#4527a0','#ede7f6','#311b92'],['#81d4fa','#0277bd','#e1f5fe','#01579b'],['#81c784','#2e7d32','#e8f5e9','#1b5e20'],['#c9705f','#6a1b1a','#ffd7cc','#3e1010']];
function carTint(t,i,ty){if(ty=='cc'||ty=='uap'||ty=='tdr')return t;const ti=Math.max(0,TR.indexOf(t)),q=CCP[(i*7+ti*3)%CCP.length],m=t._ct||(t._ct={});return m[i]||(m[i]=Object.assign({},t,{cb:q[0],c1:q[1],c2:q[2],c3:q[3]}))}
function drawTrain1(c,t,hx,gy,k,ng){
 const cr=carsOf(t),n=cr.length,tl=trLen(t)*k;let xr=hx;
 c.save();c.translate(hx-tl/2,gy+1.5*k);c.scale(1,.022);{const sg=c.createRadialGradient(0,0,0,0,0,tl/2);sg.addColorStop(0,'rgba(0,0,0,.5)');sg.addColorStop(.7,'rgba(0,0,0,.3)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.fillRect(-tl/2,-tl/2,tl,tl)}c.restore();
 cr.forEach((ty,i)=>{const LNf=LNC&&c===x?laneAtPos(G.pos-(hx-(xr-LEN[ty]*k/2))/LNC):0;if(LNf>0){c.save();c.translate(0,-LNf*LANEY*u)}const L=LEN[ty]*k,xl=xr-L,mir=i>0&&(ty=='ec'||ty=='bh'||dtRev(t,i,ty)),F=fo(ty),pv=mir?xl:xr,xl2=xr-L*F;STX=pv;STF=F;
  MIR=mir?xl+xr:0;c.save();if(mir){c.translate(xl+xr,0);c.scale(-1,1)}c.translate(pv,0);c.scale(F,1);c.translate(-pv,0);PPL=!(ty=="cc"||ty=="bag"||ty=="uap"||ty=="tdr"||FR.includes(ty));const _no=dtNo(t,i,ty),tc=carTint(t,i,ty);car(c,ty,xl,xr,gy,k,tc,ng);detail(c,ty,xl,xr,gy,k,tc,ng,i==0);if(_no!=null)t.lv.no=_no;c.restore();STF=1;if(ty!="cc"&&ty!="uap"&&ty!="tdr"&&!FR.includes(ty)){c.fillStyle="rgba(255,255,255,.12)";c.fillRect(xl2+4*k,gy-43*k,xr-xl2-8*k,2*k)}
  if(i<n-1){c.fillStyle='#1b1b1b';c.fillRect(xl2-3*k,gy-16*k,3*k,3*k);if(ty!='cc'&&ty!='uap'&&ty!='tdr'&&!FR.includes(ty)){c.fillStyle='#151515';c.fillRect(xl2-3*k,gy-40*k,3*k,28*k);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(xl2-2*k,gy-39*k,.5*k,26*k);c.fillRect(xl2-1*k,gy-39*k,.5*k,26*k)}}
  xr=xl2-3*k;if(LNf>0)c.restore()})}
function ly(par,base,amp,f,col,tri,gy,cam){const lg=x.createLinearGradient(0,gy-(base+amp)*u,0,gy);lg.addColorStop(0,sh(col,.28));lg.addColorStop(1,sh(col,-.08));x.fillStyle=lg;x.beginPath();x.moveTo(0,H);
 for(let X=0;X<=W+8;X+=8){const w=(X+cam*par)*f;let h=tri?Math.pow(.5+.5*Math.cos(w*Math.PI),2.2):.5+.3*Math.sin(w*3)+.2*Math.sin(w*7.1);if(tri)h*=.65+.35*Math.sin(w*.9);x.lineTo(X,gy-base*u-amp*u*h)}
 x.lineTo(W,H);x.fill();x.strokeStyle="rgba(255,255,255,.18)";x.lineWidth=1.5;x.stroke()}
function palm(X,by,s,d){x.strokeStyle='#6d4c41';x.lineWidth=4*u*s;x.beginPath();x.moveTo(X,by);x.quadraticCurveTo(X+10*u*s*d,by-45*u*s,X+5*u*s*d,by-85*u*s);x.stroke();
 const tx=X+5*u*s*d,ty=by-85*u*s;x.strokeStyle='#2e7d32';x.lineWidth=3*u*s;
 for(const a of[-2.9,-2.3,-1.7,-1.2,-.6,-.2]){x.beginPath();x.moveTo(tx,ty);x.quadraticCurveTo(tx+Math.cos(a)*20*u*s,ty+Math.sin(a)*26*u*s-8*u*s,tx+Math.cos(a)*38*u*s,ty+Math.sin(a)*14*u*s+16*u*s);x.stroke()}}
function house(X,by,r){x.fillStyle=['#fff3e0','#ffe0b2','#c8e6c9','#bbdefb'][Math.floor(r*4)%4];x.fillRect(X,by-26*u,46*u,26*u);x.fillStyle='#c0392b';x.beginPath();x.moveTo(X-5*u,by-26*u);x.lineTo(X+23*u,by-46*u);x.lineTo(X+51*u,by-26*u);x.fill();x.fillStyle='#5d4037';x.fillRect(X+18*u,by-16*u,10*u,16*u)}
const PL=[['#c0392b','#ffe0b2','#1565c0'],['#6d4c41','#f5e6c8','#2e7d32'],['#37474f','#cfd8dc','#e53935'],['#8e24aa','#f3e5f5','#fb8c00'],['#00796b','#e0f2f1','#fdd835']],BD=['#0d47a1','#1b5e20','#b71c1c','#4a148c','#004d40'];
function stBack(s,px,gy,P){const w=SP*P;if(px>W||px+w<-50)return;if(s.cv=='u')return;if(s.cv=='h'){stHall(s,px,gy,P,w);return}if(s.cv=='v'){stViaduct(s,px,gy,P,w);return}const pl=s.pal||0,[rf,wl,cn]=PL[pl],st=s.sty||0,cx=px+w*.5;
 const wall=(x0,y0,ww,hh)=>{x.beginPath();x.rect(x0,y0,ww,hh);fg(x,y0,hh,wl)};
 if(st==0){wall(px+w*.2,gy-100*u,w*.6,90*u);x.fillStyle=rf;x.beginPath();x.moveTo(px+w*.17,gy-100*u);x.lineTo(cx,gy-135*u);x.lineTo(px+w*.83,gy-100*u);x.fill();wall(cx-20*u,gy-145*u,40*u,60*u);x.fillStyle=sh(rf,-.2);x.beginPath();x.moveTo(cx-24*u,gy-145*u);x.lineTo(cx,gy-175*u);x.lineTo(cx+24*u,gy-145*u);x.fill();
  x.fillStyle='#fff';x.beginPath();x.arc(cx,gy-128*u,9*u,0,7);x.fill();x.strokeStyle='#333';x.lineWidth=1.2*u;x.beginPath();x.moveTo(cx,gy-128*u);x.lineTo(cx,gy-134*u);x.moveTo(cx,gy-128*u);x.lineTo(cx+5*u,gy-128*u);x.stroke();
  for(let i=0;i<7;i++){const wx=px+w*.23+i*w*.075,wg=x.createLinearGradient(0,gy-70*u,0,gy-42*u);if(TD()==2){wg.addColorStop(0,'#fff3c4');wg.addColorStop(1,'#ffb74d')}else{wg.addColorStop(0,'#78909c');wg.addColorStop(1,'#263238')}x.fillStyle=wg;x.beginPath();x.roundRect(wx,gy-70*u,12*u,28*u,[6*u,6*u,0,0]);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.fillRect(wx+5.5*u,gy-68*u,1*u,26*u);x.fillStyle=sh(wl,-.25);x.fillRect(wx-1.5*u,gy-42*u,15*u,2.4*u)}}
 else if(st==1){const g=x.createLinearGradient(0,gy-100*u,0,gy-10*u);g.addColorStop(0,'#81d4fa');g.addColorStop(1,'#0277bd');x.fillStyle=g;x.fillRect(px+w*.12,gy-100*u,w*.76,90*u);x.fillStyle='rgba(255,255,255,.35)';for(let i=1;i<16;i++)x.fillRect(px+w*.12+i*w*.76/16,gy-100*u,1.2*u,90*u);x.fillStyle=rf;x.fillRect(px+w*.1,gy-106*u,w*.8,8*u)}
 else if(st==2){wall(cx-70*u,gy-62*u,140*u,52*u);x.fillStyle=rf;x.beginPath();x.moveTo(cx-84*u,gy-62*u);x.lineTo(cx-56*u,gy-86*u);x.lineTo(cx+56*u,gy-86*u);x.lineTo(cx+84*u,gy-62*u);x.fill();x.fillStyle='#5d4037';x.fillRect(cx-9*u,gy-44*u,18*u,34*u);x.fillStyle='#78909c';x.fillRect(cx-56*u,gy-50*u,22*u,16*u);x.fillRect(cx+34*u,gy-50*u,22*u,16*u)}
 else if(st==3){wall(px+w*.22,gy-62*u,w*.56,52*u);[[.18,.82,-62,-92],[.26,.74,-92,-116]].forEach(r=>{x.fillStyle=r[3]==-116?sh(rf,-.15):rf;x.beginPath();x.moveTo(px+w*r[0],gy+r[2]*u);x.lineTo(px+w*(r[0]+.06),gy+r[3]*u);x.lineTo(px+w*(r[1]-.06),gy+r[3]*u);x.lineTo(px+w*r[1],gy+r[2]*u);x.fill()});x.fillStyle='#5d4037';for(let i=0;i<6;i++)x.fillRect(px+w*.25+i*w*.1,gy-62*u,4*u,52*u)}
 else{wall(px+w*.15,gy-92*u,w*.7,82*u);wall(cx-50*u,gy-125*u,100*u,34*u);x.fillStyle=cn;x.fillRect(cx-54*u,gy-130*u,108*u,6*u);x.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<14;i++)x.fillRect(px+w*.17+i*w*.046,gy-92*u,2*u,82*u);x.fillStyle='#455a64';x.fillRect(cx+60*u,gy-170*u,2*u,48*u);x.fillStyle='#e53935';x.fillRect(cx+62*u,gy-170*u,14*u,8*u);x.fillStyle='#fff';x.fillRect(cx+62*u,gy-162*u,14*u,4*u)}
 stCanopy(px,gy,w,cn);x.fillStyle='#fff';x.font='bold '+7*u+'px sans-serif';x.textAlign='left';x.fillText('JALUR 1',px+w*.02,gy-78.5*u);x.fillStyle='#455a64';x.fillStyle='#455a64';[.06,.3,.5,.7,.94].forEach(q=>x.fillRect(px+w*q,gy-80*u,4*u,70*u));
 for(let i=0;i<4;i++){const lx=px+w*(.12+i*.25);x.fillStyle='#37474f';x.fillRect(lx,gy-58*u,2*u,48*u);x.fillStyle=TD()==2?'#fff59d':'#cfd8dc';x.beginPath();x.arc(lx+1*u,gy-60*u,3*u,0,7);x.fill()}
 x.fillStyle=BD[pl];x.fillRect(cx-80*u,gy-74*u,160*u,22*u);x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(cx-80*u,gy-74*u,160*u,22*u);x.fillStyle='#fff';x.font='bold '+13*u+'px sans-serif';x.textAlign='center';x.fillText(s.nm.toUpperCase(),cx,gy-58*u);stExtra(s,px,gy,P,w,cx,pl,st)}
/* ===== STASIUN TERTUTUP =====
   'h' = hall besar beratap kaca lengkung + rangka baja (menutup seluruh peron)
   'v' = stasiun di bawah jalan layang (dek beton & pilar, tanpa kendaraan di atas)
   'u' = bawah tanah: memakai cangkang terowongan (tunBack/tunFront) dengan papan nama di dinding */
function stSign(s,cx,gy,pl,top){x.fillStyle=BD[pl];x.fillRect(cx-80*u,gy-top*u,160*u,22*u);x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(cx-80*u,gy-top*u,160*u,22*u);x.fillStyle='#fff';x.font='bold '+13*u+'px sans-serif';x.textAlign='center';x.fillText(s.nm.toUpperCase(),cx,gy-(top-16)*u)}
function stHall(s,px,gy,P,w){const pl=s.pal||0,cx=px+w*.5,nt=TD()==2,y0=gy-128*u,hgt=60*u;
 let g=x.createLinearGradient(0,y0,0,gy-8*u);g.addColorStop(0,nt?'#1b2a36':'#607d8b');g.addColorStop(1,nt?'#0f171e':'#37474f');x.fillStyle=g;x.fillRect(px,y0,w,120*u);
 /* jendela tinggi di dinding belakang */
 for(let X=px+w*.015;X<px+w*.985;X+=46*u){if(X<-50||X>W+10)continue;x.globalAlpha=nt?.6:.55;x.fillStyle=nt?'#ffe9a8':'#b3e5fc';x.fillRect(X+4*u,y0+8*u,36*u,62*u);x.globalAlpha=1;x.fillStyle='rgba(255,255,255,.3)';x.fillRect(X+4*u,y0+8*u,36*u,3*u);x.fillStyle='#455a64';x.fillRect(X+21*u,y0+8*u,2*u,62*u)}
 /* atap kaca lengkung */
 const xa=px-8*u,xb=px+w+8*u,yc=y0-hgt*1.05;const top=X=>{const t=(X-xa)/(xb-xa);return y0-(y0-yc)*2*t*(1-t)};
 g=x.createLinearGradient(0,yc,0,y0);g.addColorStop(0,nt?'rgba(40,70,100,.9)':'rgba(150,215,245,.92)');g.addColorStop(1,nt?'rgba(20,40,60,.9)':'rgba(190,230,250,.85)');
 const cp=(xa+xb)/2;x.fillStyle=g;x.beginPath();x.moveTo(xa,y0);x.quadraticCurveTo(cp,yc*2-y0,xb,y0);x.lineTo(xb,y0+7*u);x.lineTo(xa,y0+7*u);x.closePath();x.fillStyle=g;x.fill();
 x.strokeStyle='#455a64';x.lineWidth=2.4*u;x.beginPath();x.moveTo(xa,y0);x.quadraticCurveTo(cp,yc*2-y0,xb,y0);x.stroke();
 x.strokeStyle='rgba(69,90,100,.8)';x.lineWidth=1.1*u;for(let X=Math.max(xa,Math.floor((-30-xa)/(26*u))*26*u+xa);X<xb&&X<W+30;X+=26*u){if(X<-30)continue;x.beginPath();x.moveTo(X,top(X)+0);x.lineTo(X,y0+4*u);x.stroke()}
 x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(xa+10*u,y0-6*u);x.quadraticCurveTo(cp,yc*2-y0+12*u,xb-10*u,y0-6*u);x.lineTo(xb-10*u,y0-4*u);x.quadraticCurveTo(cp,yc*2-y0+16*u,xa+10*u,y0-4*u);x.fill();
 /* balok baja & tiang */
 x.fillStyle='#37474f';x.fillRect(px-6*u,y0,w+12*u,7*u);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(px-6*u,y0,w+12*u,1.6*u);
 for(let X=px+60*u;X<px+w;X+=120*u){if(X<-20||X>W+20)continue;const cg=x.createLinearGradient(X-4*u,0,X+4*u,0);cg.addColorStop(0,'#90a4ae');cg.addColorStop(1,'#455a64');x.fillStyle=cg;x.fillRect(X-4*u,y0+7*u,8*u,112*u);x.strokeStyle='rgba(55,71,79,.85)';x.lineWidth=1.3*u;x.beginPath();x.moveTo(X,y0+8*u);x.lineTo(X+60*u,y0+52*u);x.moveTo(X+60*u,y0+8*u);x.lineTo(X,y0+52*u);x.stroke()}
 /* lampu gantung */
 for(let X=px+30*u;X<px+w;X+=60*u){if(X<-20||X>W+20)continue;x.fillStyle='#263238';x.fillRect(X-1*u,y0+7*u,2*u,10*u);x.fillStyle=nt?'#fff59d':'#cfd8dc';x.beginPath();x.ellipse(X,y0+19*u,7*u,3*u,0,0,7);x.fill()}
 stSign(s,cx,gy,pl,86);x.fillStyle='#fff';x.font='bold '+7*u+'px sans-serif';x.textAlign='left';x.fillText('JALUR 1',px+w*.02,gy-78.5*u)}
function stViaduct(s,px,gy,P,w){const pl=s.pal||0,cx=px+w*.5,nt=TD()==2,yD=gy-146*u;
 let g=x.createLinearGradient(0,yD,0,gy-8*u);g.addColorStop(0,'#455a64');g.addColorStop(1,nt?'#1a2228':'#2f3b42');x.fillStyle=g;x.fillRect(px,yD+16*u,w,120*u);
 /* pilar beton */
 for(let X=px+w*.012;X<px+w;X+=104*u){if(X<-20||X>W+20)continue;const pg=x.createLinearGradient(X-9*u,0,X+9*u,0);pg.addColorStop(0,'#cfd3d6');pg.addColorStop(1,'#7d8387');x.fillStyle=pg;x.fillRect(X-9*u,yD+16*u,18*u,128*u);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(X-9*u,gy-30*u,18*u,3*u)}
 /* dek jalan layang + pagar */
 x.fillStyle='#8d9499';x.fillRect(px-14*u,yD,w+28*u,16*u);x.fillStyle='#b8bec2';x.fillRect(px-14*u,yD,w+28*u,3*u);x.fillStyle='#4a5258';x.fillRect(px-14*u,yD+13*u,w+28*u,3*u);
 x.fillStyle='#cfd3d6';x.fillRect(px-14*u,yD-9*u,w+28*u,2.4*u);for(let X=px;X<px+w;X+=18*u){if(X<-20||X>W+20)continue;x.fillRect(X,yD-9*u,2*u,9*u)}
 /* kendaraan melintas di atas */
 
 /* lampu di bawah dek */
 for(let X=px+36*u;X<px+w;X+=72*u){if(X<-20||X>W+20)continue;x.fillStyle=nt?'#fff59d':'#e0e6ea';x.fillRect(X-8*u,yD+17*u,16*u,2.6*u);if(nt){x.save();x.globalCompositeOperation='lighter';const rg=x.createRadialGradient(X,yD+19*u,0,X,yD+19*u,44*u);rg.addColorStop(0,'rgba(255,235,160,.3)');rg.addColorStop(1,'rgba(255,235,160,0)');x.fillStyle=rg;x.fillRect(X-46*u,yD+17*u,92*u,70*u);x.restore()}}
 stSign(s,cx,gy,pl,84);x.fillStyle='#fff';x.font='bold '+7*u+'px sans-serif';x.textAlign='left';x.fillText('JALUR 1',px+w*.02,gy-78.5*u)}
function stFront(s,px,gy,P,cam){const w=SP*P;if(px>W||px+w<-50)return;
 stPlat(s,px,gy,P,cam);
 stDeco(s,px,gy,P,cam);
 if(!s.done){const mx=(s.x+SP-5)*P-cam;x.fillStyle='#ff6f00';x.fillRect(mx-2*u,gy-26*u,4*u,48*u);x.fillStyle='#d32f2f';x.fillRect(mx-24*u,gy-40*u,48*u,16*u);x.fillStyle='#fff';x.font='bold '+11*u+'px sans-serif';x.textAlign='center';x.fillText('STOP',mx,gy-28*u)}else if(s.skp){const mx=px+w*.5;x.fillStyle='#455a64';x.fillRect(mx-1.5*u,gy-30*u,3*u,40*u);x.fillStyle='#fdd835';x.fillRect(mx-46*u,gy-48*u,92*u,17*u);x.fillStyle='#212121';x.font='bold '+8.5*u+'px sans-serif';x.textAlign='center';x.fillText('KA LANGSUNG',mx,gy-35.5*u)}}
const SK=[['#2e9bff','#bfe9ff','#fff3cf'],['#4a2a7a','#ff6f61','#ffd58a'],['#040a22','#16286b','#3a58a8']];
const puff=(px,py,r,a,cl)=>{const g=x.createRadialGradient(px,py,0,px,py,r);const q2=cl||'255,255,255';g.addColorStop(0,'rgba('+q2+','+a+')');g.addColorStop(1,'rgba('+q2+',0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()};
let sm=0;
function gauge(t){const kk=Math.round(sm*2)+"|"+Math.round(G.v*3.6)+"|"+limAt(G.pos)+"|"+S.sel+"|"+(S.dt|0);if(kk==GK)return;GK=kk;const c=$('gauge').getContext('2d'),mx=Math.ceil(t.v/50)*50,L=Math.min(limAt(G.pos),mx),a0=Math.PI*.75,ang=v=>a0+Math.PI*1.5*Math.min(1,v/mx),P=(a,r)=>[130+Math.cos(a)*r,130+Math.sin(a)*r];
 c.clearRect(0,0,260,260);let g=c.createRadialGradient(130,120,10,130,130,125);g.addColorStop(0,'#2b3d5a');g.addColorStop(1,'#0a1222');c.fillStyle=g;c.beginPath();c.arc(130,130,122,0,7);c.fill();c.lineWidth=5;c.strokeStyle='#b0bec5';c.stroke();
 c.lineWidth=9;c.strokeStyle='#43d66f';c.beginPath();c.arc(130,130,100,ang(0),ang(L));c.stroke();c.strokeStyle='#ff5252';c.beginPath();c.arc(130,130,100,ang(L),ang(mx));c.stroke();
 c.textAlign='center';c.textBaseline='middle';
 for(let v=0;v<=mx;v+=10){const big=v%(mx>100?50:20)==0,a=ang(v);c.lineWidth=big?3:1.5;c.strokeStyle='#fff';c.beginPath();c.moveTo(...P(a,big?82:89));c.lineTo(...P(a,94));c.stroke();if(big){c.fillStyle='#fff';c.font='bold 15px sans-serif';c.fillText(v,...P(a,66))}}
 const a=ang(sm);c.strokeStyle='#ff1744';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(...P(a+Math.PI,14));c.lineTo(...P(a,80));c.stroke();c.fillStyle='#eee';c.beginPath();c.arc(130,130,9,0,7);c.fill();
 c.textBaseline='alphabetic';c.fillStyle='#ffd23f';c.font='bold 40px sans-serif';c.fillText(Math.round(G.v*3.6),130,190);c.font='bold 13px sans-serif';c.fillStyle='#cfd8dc';c.fillText('km/jam',130,210)}
function veh(X,Y,s,ty,col,fr){
 x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(X,Y,(ty=='mtr'?7:ty=='trk'||ty=='bus'?22:18)*s,3.5*s,0,0,7);x.fill();
 const tl=fr?'#fff59d':'#ff1744';
 if(ty=='mtr'){x.fillStyle='#111';x.fillRect(X-1.6*s,Y-14*s,3.2*s,14*s);x.fillStyle=col;x.beginPath();x.roundRect(X-4.5*s,Y-24*s,9*s,12*s,3*s);x.fill();x.fillStyle=PAL[(PAL.indexOf(col)+3)%7];x.beginPath();x.roundRect(X-4.5*s,Y-35*s,9*s,12*s,3*s);x.fill();x.fillStyle='#ffcc9c';x.beginPath();x.arc(X,Y-39*s,4*s,0,7);x.fill();x.fillStyle='#ff6f00';x.beginPath();x.arc(X,Y-40*s,4.4*s,Math.PI,0);x.fill();x.fillStyle=tl;x.beginPath();x.arc(X,Y-20*s,2*s,0,7);x.fill();return}
 const w=ty=='trk'||ty=='bus'?44:36,h=ty=='trk'?38:ty=='bus'?36:ty=='ang'?24:18;
 x.fillStyle='#111';[-1,1].forEach(d=>x.fillRect(X+d*(w/2-5)*s-2.5*s,Y-6*s,5*s,6*s));
 const g=x.createLinearGradient(0,Y-(h+16)*s,0,Y-4*s);g.addColorStop(0,sh(col,.35));g.addColorStop(1,sh(col,-.25));x.fillStyle=g;
 if(ty=='car'||ty=='ang'){x.beginPath();x.roundRect(X-13*s,Y-(h+16)*s,26*s,16*s,5*s);x.fill();x.fillStyle='#1b2b38';x.fillRect(X-10*s,Y-(h+13)*s,20*s,9*s);x.fillStyle=g}
 x.beginPath();x.roundRect(X-w/2*s,Y-(h+4)*s,w*s,h*s,4*s);x.fill();
 x.fillStyle='#1b2b38';if(ty=='trk')x.fillRect(X-15*s,Y-h*s,30*s,12*s);if(ty=='bus')for(let j=0;j<3;j++)x.fillRect(X-19*s+j*13*s,Y-h*s,11*s,12*s);
 [-1,1].forEach(d=>{x.fillStyle=tl;x.beginPath();x.arc(X+d*(w/2-6)*s,Y-9*s,2.4*s,0,7);x.fill()})}
function barrier(bx,py,side,c,len){
 x.fillStyle='#fff';x.fillRect(bx-1.6*u,py-26*u,3.2*u,26*u);x.fillStyle='#e53935';for(let i=0;i<3;i++)x.fillRect(bx-1.6*u,py-22*u+i*9*u,3.2*u,4.5*u);
 [-1,1].forEach((d,i)=>{const on=c.a>.3&&((tm*4|0)%2==i);x.fillStyle=on?'#ff1744':'#5a1a1a';x.beginPath();x.arc(bx+d*3.5*u,py-28*u,2.6*u,0,7);x.fill();if(on){x.fillStyle='rgba(255,60,60,.35)';x.beginPath();x.arc(bx+d*3.5*u,py-28*u,7*u,0,7);x.fill()}});
 const an=-(1-c.a)*1.45,px0=bx,py0=py-18*u,ex=px0+side*Math.cos(an)*len,ey=py0+Math.sin(an)*len;x.lineWidth=3.4*u;
 for(let i=0;i<8;i++){x.strokeStyle=i%2?'#fff':'#e53935';x.beginPath();x.moveTo(px0+(ex-px0)*i/8,py0+(ey-py0)*i/8);x.lineTo(px0+(ex-px0)*(i+1)/8,py0+(ey-py0)*(i+1)/8);x.stroke()}}
function mast(bx,py){x.fillStyle='#78909c';x.fillRect(bx-1*u,py-40*u,2*u,40*u);[['#c62828',6],['#fff',3.2]].forEach(q=>{x.strokeStyle=q[0];x.lineWidth=q[1]*u;x.beginPath();x.moveTo(bx-11*u,py-48*u);x.lineTo(bx+11*u,py-32*u);x.moveTo(bx+11*u,py-48*u);x.lineTo(bx-11*u,py-32*u);x.stroke()})}
function drawV(c,v,px,T){const y=T.y0+v.t*T.sp,X=px+(v.l?-1:1)*hw(y,T.gy)*.5;veh(X,y,(.55+1.3*Math.max(0,v.t))*u,v.ty,v.col,!v.l)}
function crBack(gy,P,cam){const T=cxT();for(const c of G.r.cx){const px=c.x*P-cam;if(px<-250||px>W+250)continue;
 x.fillStyle='#3d4349';x.beginPath();x.moveTo(px-hw(T.y0,gy),T.y0);x.lineTo(px+hw(T.y0,gy),T.y0);x.lineTo(px+hw(gy,gy),gy+1);x.lineTo(px-hw(gy,gy),gy+1);x.fill();
 c.veh.forEach(v=>{if(v.t<=T.tt)drawV(c,v,px,T)});
 const y=gy-14*u;barrier(px+hw(y,gy)+4*u,y,-1,c,hw(y,gy)*1.05);mast(px-hw(y,gy)-12*u,y)}}
function crRoad(gy,P,cam){for(const c of G.r.cx){const px=c.x*P-cam;if(px<-250||px>W+250)continue;const a=hw(gy,gy),b=hw(H,gy);
 const g=x.createLinearGradient(0,gy,0,H);g.addColorStop(0,'#4a5057');g.addColorStop(1,'#2b3036');x.fillStyle=g;x.beginPath();x.moveTo(px-a,gy);x.lineTo(px+a,gy);x.lineTo(px+b,H);x.lineTo(px-b,H);x.fill();
 x.fillStyle='rgba(255,255,255,.75)';let y=gy-26*u,k=.6;while(y<H){const h=7*u*k;if(y>=gy)x.fillRect(px-1.2*u*k,y,2.4*u*k,h);y+=h*2.2;k=(y-gy+26*u)/(60*u)+.6}
 x.fillStyle='#6d5a45';x.fillRect(px-a,gy+1*u,2*a,5*u)}}
function crFront(gy,P,cam){const T=cxT();for(const c of G.r.cx){const px=c.x*P-cam;if(px<-250||px>W+250)continue;
 c.veh.forEach(v=>{if(v.t>T.tt)drawV(c,v,px,T)});const y=gy+34*u;barrier(px-hw(y,gy)-4*u,y,1,c,hw(y,gy)*1.05)}}
function zoneF(xm){let f=0;for(const s of G.r.st){const d=Math.abs(xm-(s.x+SP/2)),z=d<650?1:d>850?0:(850-d)/200;if(z>f)f=z}return f}

/* ===== PERSILANGAN KERETA DI STASIUN =====
   Kereta berkelas lebih tinggi (Eksekutif, Taksaka/Argo, Luxury, Compartment/Tidur, Sultan) didahulukan masuk stasiun.
   - lawan LEBIH TINGGI: sinyal masuk MERAH di 720 m sebelum stasiun; kereta itu menyalip & berhenti di Jalur 2, baru sinyal HIJAU.
     (batas kecepatan di HUD turun menuju sinyal; menerobos sinyal merah = -300)
   - lawan LEBIH RENDAH: ia menunggu di Jalur 2 dan kereta Anda langsung didahulukan. */
const EVSL=720,
RKC={eko:1,ekp:1,ekh:1,klh:1,sun:1,pnk:1,tqa:1,rtr:1,mx2:1,kay:1.5,kyh:1.5,kym:1.5,kyb:1.5,kyc:1.5,kyx:1.5,bis:2,bsd:2,mix:2.5,eks:3,kls:3,sgn:3,ksr:3,pre:3,blk:4.5,ung:4.5,mer:4.5,mx1:4.5,pel:4.5,pan:4.5,tdu:5,tdb:5,sul:6};
function rkBase(t){if(!t)return 0;let r=0;(t.cars||[]).forEach(id=>{const v=id=='tdu'?5:id=='pan'?4.5:id=='eks'?3:id=='bis'?2:id=='eko'?1:(id=='kay'||id=='tdr')?1.5:0;if(v>r)r=v});
 if(r==3&&/Taksaka|Argo|Bima|Gajayana|Turangga|Lodaya|Mutiara|Sancaka/i.test(t.n))r=4;if(t.k=='mrt')r=2;if(t.k=='bullet')r=5;return r}
function trRank(i){const t=TR[i];if(!t)return 0;const c=S.cons&&S.cons[i];if(c&&CONS[c]&&(t.k=='loco'||t.k=='steam')){if(RKC[c]!=null)return RKC[c];const m=/^x(\d+)$/.exec(c);return m?rkBase(TR[+m[1]]||t):0}return rkBase(t)}
function rkLabel(r){return r>=6?'Sultan Luxury':r>=5?'Compartment (Tidur)':r>=4.5?'Luxury':r>=4?'Eksekutif Taksaka':r>=3?'Eksekutif':r>=2?'Bisnis':r>=1.5?'Wisata':r>=1?'Ekonomi':'Barang'}
function evPlan(s){const pr=trRank(S.sel),pool=[];TR.forEach((t,i)=>{if(i!=S.sel)pool.push([i,trRank(i)])});
 const hi=pool.filter(p=>p[1]>pr&&p[1]>=3),lo=pool.filter(p=>p[1]<pr);let k=null,pk;
 if(hi.length&&(Math.random()<.7||!lo.length)){k='a';pk=hi[Math.random()*hi.length|0]}else if(lo.length){k='g';pk=lo[Math.random()*lo.length|0]}
 if(!k){s.ev=null;return}
 const i=pk[0],nm=TR[i].n,rl=rkLabel(pk[1]);s.aiS=1;
 if(k=='a'){const vs=visSpan(),q={x:G.pos-vs.L-220,v:Math.max(40,G.v),v0:Math.min(95,Math.max(50,G.v+22)),d:1,i,ev:1,ar:1,stn:s,tx:s.x+SP-14};G.ai.push(q);warmSpr(i);s.ev={k:'a',q,i};
  toast('🚦 '+nm+' didahulukan — berhenti di sinyal merah');
  if(S.pa)say('Perhatian. '+nm+', kereta kelas '+rl+', didahulukan masuk stasiun '+s.nm+'. Kereta Anda diminta berhenti di sinyal masuk. Terima kasih.',1)}
 else{const q={x:s.x+SP-14,v:0,d:1,i,hold:1,ev:1,stn:s};G.ai.push(q);warmSpr(i);s.ev={k:'g',q,i};
  toast('✅ '+nm+' menunggu di Jalur 2 — Anda didahulukan');
  if(S.pa)say('Perhatian. '+nm+' menunggu di jalur dua. Kereta Anda didahulukan masuk stasiun '+s.nm+'. Terima kasih.',1)}}
function evStep(dt,s){const R=G.r.st,s0=R[G.ni-1];G.ai=G.ai||[];EVR=null;
 if(s0&&s0.ev&&s0.ev.q&&s0.ev.q.hold&&!s0.ev.q.go&&!G.ai.includes(s0.ev.q))G.ai.push(s0.ev.q);
 if(!s||s.done||!s.evp||G.ln||laneF()>.001)return;const SL=s.x-EVSL;
 if(s.ev===undefined){if(G.pos>SL-1500&&G.pos<SL-60&&!G.ai.some(q=>q.hold))evPlan(s);else if(G.pos>=SL-60)s.ev=null;return}
 const e=s.ev;if(!e)return;
 if(e.q&&!e.q.go&&!G.ai.includes(e.q))G.ai.push(e.q);
 if(e.k=='a'&&!e.ok){
  if(e.arr){e.ok=1;toast('🟢 Sinyal HIJAU — silakan masuk Jalur 1');ding();if(S.pa)sayPPKA('Sinyal masuk aman. '+TR[S.sel].n+' silakan masuk jalur satu.')}
  else{EVR={sl:SL,s};if(!e.vio&&G.pos>SL+25){e.vio=1;e.ok=1;EVR=null;G.sc=Math.max(0,G.sc-300*G.lv);toast('🚨 MENERABAS SINYAL MERAH! -'+300*G.lv);bad()}}}}
/* lampu sinyal masuk persilangan (merah/kuning/hijau) */
function evDraw(gy,P,cam){for(const s of G.r.st){const e=s.ev;if(!e||e.k!='a')continue;const px=(s.x-EVSL)*P-cam;if(px<-60||px>W+60)continue;
 const a=e.ok?2:(G.pos>s.x-EVSL-650?0:1),cl=['#ff1744','#ffd600','#00e676'];
 x.fillStyle='#37474f';x.fillRect(px-1.8*u,gy-88*u,3.6*u,88*u);x.fillStyle='#1b2429';x.fillRect(px-7*u,gy-128*u,14*u,40*u);x.strokeStyle='#90a4ae';x.lineWidth=1*u;x.strokeRect(px-7*u,gy-128*u,14*u,40*u);
 for(let j=0;j<3;j++){const ly2=gy-120*u+j*12*u,on=j==a,bl=on&&a==0?.65+.35*Math.sin(tm*6):1;x.fillStyle=on?cl[j]:'#2a3238';x.beginPath();x.arc(px,ly2,4.2*u,0,7);x.fill();if(on){puff(px,ly2,17*u,.55*bl,j==0?'255,23,68':j==1?'255,214,0':'0,230,118')}}
 x.fillStyle='#b71c1c';x.fillRect(px-22*u,gy-84*u,44*u,10*u);x.fillStyle='#fff';x.font='bold '+5.2*u+'px sans-serif';x.textAlign='center';x.fillText('PERSILANGAN',px,gy-76.6*u)}}
function ai(dt){if(G.m=='play'&&(G.ln||laneF()>.001)){G.ai=[];G.at=8;return}const a=G.ai=G.ai||[];a.forEach(q=>{aiFireStep(q,dt);if(q.ar&&!q.go){const dd=q.tx-q.x;if(dd>.6){const vc=q.x<G.pos?Math.min(100,Math.max(62,G.v+36)):Math.max(70,Math.min(88,G.v+20));q.v=Math.max(3,Math.min(vc,Math.sqrt(2*3*dd)));q.x+=q.v*dt}else{q.ar=0;q.hold=1;q.v=0;q.x=q.tx;if(q.stn&&q.stn.ev)q.stn.ev.arr=1;autoHorn(hornRand(),700)}return}if(q.hold){if(!q.go){const s=q.stn;if(s.done&&G.r.st[G.ni-1]===s&&G.dw>0){q.gt=(q.gt||0)+dt;if(q.gt>5){q.go=1;q.v=0;autoHorn(hornRand(),800)}}}else q.v=Math.min(34,q.v+1.3*dt);if(!q.go)return}q.x+=q.d*q.v*dt*(1-.55*zoneF(q.x))});
 G.ai=a.filter(q=>(q.ev&&!q.go)||(q.x-G.pos<1800&&q.x-G.pos>-1800));G.at=(G.at||2)-dt;
 if(G.m!='play'){G.ai=[];return}
 /* kereta lain yang menunggu di Jalur 2 stasiun (berangkat setelah kita berhenti) */
 {const s=nextSt();if(s&&!s.done&&!s.aiS&&s.ln==0&&G.pos>s.x-1050&&G.pos<s.x+500){s.aiS=1;(()=>{const q={x:s.x+SP-14,v:0,d:1,i:Math.random()*TR.length|0,hold:1,stn:s};G.ai.push(q);warmSpr(q.i)})()}}
 /* kereta komputer di jalur 2 (sisi yang sama): 'o' berpapasan, 'a' searah di depan (kita menyalip), 'b' menyalip kita dari belakang */
 if(G.at<=0&&G.ai.length<3&&!G.ai.some(q=>q.hold)){const i=Math.random()*TR.length|0,L=trLw(TR[i])/3.67,r=Math.random(),pv=G.v,kd=r<.5?'o':(r<.8||pv<8)?'a':'b';let x0,v,d=1;
  if(kd=='o'){d=-1;x0=G.pos+900+Math.random()*300;v=28+Math.random()*22}
  else if(kd=='a'){x0=G.pos+800+L+Math.random()*300;v=Math.max(16,pv*.45+Math.random()*10)}
  else{x0=G.pos-380;v=Math.min(92,pv+14+Math.random()*14)}
  if(!G.ai.some(q=>Math.abs(q.x-x0)<500)){G.ai.push({x:x0,v,d,i});warmSpr(i);G.at=9+Math.random()*9}else G.at=1}}
/* jarak (meter) yang terlihat di layar ke kiri/kanan kereta, + margin di luar layar: kendaraan hanya dibuat/dihapus di luar layar */
function visSpan(){const P=3.67*u*camScale(),hx=W*HXF;return{L:hx/P+110/P,R:(W-hx)/P+110/P}}
function traf2(dt){const a=G.tf=G.tf||[],vs=visSpan();a.forEach(v=>v.x+=v.v*dt);G.tf=a.filter(v=>v.x>G.pos-vs.L-60&&v.x<G.pos+vs.R+60);G.ts2=(G.ts2||0)-dt;
 if(G.ts2<=0&&G.tf.length<Math.max(16,Math.round((vs.L+vs.R)/22))){const l=Math.random()<.5?1:-1;G.tf.push({x:l>0?G.pos-vs.L-Math.random()*40:G.pos+vs.R+Math.random()*40,v:l*(8+Math.random()*12),l,ty:['mtr','mtr','car','car','ang','trk','bus'][Math.random()*7|0],col:PAL[Math.random()*7|0]});G.ts2=Math.max(.25,1.2-G.v/80)*(.6+Math.random()*.8)*Math.min(1,500/(vs.L+vs.R))}}
function farTrack(gy,P,cam){const y2=gy-LANEY*u,y3=gy-2*LANEY*u,ra=(y,xa,xb,s)=>{x.fillStyle='#6b5d4a';x.fillRect(xa,y,xb-xa,4.5*u*s);x.fillStyle='#4e342e';for(let X=xa-((cam+xa)%(10*u));X<xb;X+=10*u)x.fillRect(X,y+1*u*s,5*u,2.6*u*s);x.fillStyle='#d5dde1';x.fillRect(xa,y,xb-xa,1.4*u)};
 x.fillStyle='rgba(60,50,38,.5)';x.fillRect(0,y2+3.5*u,W,3.2*u);ra(y2,0,W,1);

 const sp=60*P;for(let i=Math.floor((cam-40)/sp);i<=Math.floor((cam+W)/sp)+1;i++){const px=i*sp-cam;x.fillStyle='#5d4037';x.fillRect(px-1.3*u,gy-92*u,2.6*u,62*u);x.fillRect(px-9*u,gy-90*u,18*u,2*u);x.strokeStyle='rgba(20,20,20,.7)';x.lineWidth=.9*u;[-7,0,7].forEach(d=>{x.beginPath();x.moveTo(px+d*u,gy-90*u);x.quadraticCurveTo(px+sp/2+d*u,gy-80*u,px+sp+d*u,gy-90*u);x.stroke()})}}
/* kereta komputer: ~35% rangkaian akan terbakar 2-8 dtk setelah muncul, api menjalar dari lokomotif ke gerbong, padam setelah 30 dtk */
function aiFireStep(q,dt){if(q.fz===undefined)q.fz=Math.random()<.35?2+Math.random()*6:-1;
 if(q.fz>=0&&!q.fb){q.fz-=dt;if(q.fz<0){q.fb=1;q.ft=0;if(Math.abs(q.x-G.pos)<1200){boom();autoHorn(hornRand(),1800)}}}
 if(q.fb){q.ft+=dt;if(q.ft>30){q.fb=0;q.fz=-1}}}
function aiTrains(gy,P,cam){const td=TD(),k=u*.92*TSC,y=gy-LANEY*u;(G.ai||[]).forEach(q=>{const t=TR[q.i],px=q.x*P-cam,tl=trLen(t)*k;if(q.d>0?(px<-60||px-tl>W):(px+tl<-60||px>W+60))return;x.save();WPH=q.x;if(q.d<0){x.translate(px,0);x.scale(-1,1);drawTrain(x,t,0,y,k,td==2)}else drawTrain(x,t,px,y,k,td==2);if(q.fb){const d=q.d,uu=k/TSC;x.save();if(d<0){x.translate(px,0);x.scale(-1,1);kobongX(0,y,t,q.ft,30-q.ft,q.v,uu)}else kobongX(px,y,t,q.ft,30-q.ft,q.v,uu);x.restore()}WPH=null;x.restore();if(q.ev){const lb=TR[q.i].n+' • '+rkLabel(trRank(q.i)),cxl=Math.max(80*u,Math.min(W-80*u,px+(q.d>0?-tl/2:tl/2)));if(px+tl>-80&&px-tl<W+80){x.font='bold '+7.5*u+'px sans-serif';x.textAlign='center';const tw=x.measureText(lb).width+10*u;x.fillStyle='rgba(8,18,40,.8)';x.fillRect(cxl-tw/2,y-60*u,tw,11*u);x.fillStyle='#ffd54f';x.fillRect(cxl-tw/2,y-60*u,tw,1.4*u);x.fillStyle='#fff';x.fillText(lb,cxl,y-52*u)}}})}
function village(gy,cam){const par=.3;for(let i=Math.floor((cam*par-40)/230);i<=Math.floor((cam*par+W)/230);i++){const r=hs(i+130);if(r<.3)continue;const X=i*230+r*80-cam*par,w2=(X+cam*par)*.007,y=gy-50*u-40*u*(.5+.3*Math.sin(w2*3)+.2*Math.sin(w2*7.1));
 x.fillStyle=TD()==2?'#0f2a33':'#2d6a4f';
 if(vilMap(X,y,r)){}else if(r>.75){x.fillRect(X-4*u,y-14*u,8*u,14*u);x.beginPath();x.arc(X,y-14*u,7*u,Math.PI,0);x.fill();x.fillRect(X+10*u,y-30*u,3*u,30*u);x.beginPath();x.moveTo(X+8.5*u,y-30*u);x.lineTo(X+11.5*u,y-38*u);x.lineTo(X+14.5*u,y-30*u);x.fill()}
 else for(let j=0;j<3;j++){const o=j%2*3*u;x.fillRect(X+j*13*u,y-8*u-o,10*u,8*u+o);x.beginPath();x.moveTo(X+j*13*u-2*u,y-8*u-o);x.lineTo(X+j*13*u+5*u,y-15*u-o);x.lineTo(X+j*13*u+12*u,y-8*u-o);x.fill()}}}
function sveh(X,Y,s,ty,col,dir){x.save();x.translate(X,Y);x.scale(dir*s,s);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(0,0,24,3,0,0,7);x.fill();const wh=(a,r)=>{x.fillStyle='#111';x.beginPath();x.arc(a,-r,r,0,7);x.fill();x.fillStyle='#9e9e9e';x.beginPath();x.arc(a,-r,r*.4,0,7);x.fill()};
 if(ty=='mtr'){wh(-8,5);wh(8,5);x.strokeStyle=col;x.lineWidth=2.4;x.beginPath();x.moveTo(-8,-5);x.lineTo(-1,-12);x.lineTo(7,-12);x.lineTo(8,-5);x.stroke();x.fillStyle=col;x.fillRect(-3,-14,10,4);x.fillStyle=PAL[(PAL.indexOf(col)+3)%7];x.fillRect(-3,-23,6,10);x.fillStyle='#ffcc9c';x.beginPath();x.arc(1,-27,3.2,0,7);x.fill();x.fillStyle='#ff6f00';x.beginPath();x.arc(1,-28,3.5,Math.PI,0);x.fill()}
 else if(ty=='trk'){x.fillStyle=col;x.fillRect(-26,-30,30,24);x.fillStyle=sh(col,-.25);x.fillRect(5,-24,18,18);x.fillStyle='#1b2b38';x.fillRect(14,-22,7,8);wh(-18,5);wh(-8,5);wh(14,5);x.fillStyle='#fff59d';x.fillRect(22,-10,2,3)}
 else if(ty=='bus'){x.fillStyle=col;x.beginPath();x.roundRect(-28,-30,56,24,3);x.fill();x.fillStyle='#1b2b38';for(let j=0;j<5;j++)x.fillRect(-24+j*10,-27,8,9);x.fillRect(22,-27,5,12);wh(-18,5);wh(18,5);x.fillStyle='#fff59d';x.fillRect(27,-10,2,3)}
 else{const h=ty=='ang'?10:7;x.fillStyle=col;x.beginPath();x.roundRect(-20,-14,40,10,3);x.fill();x.fillStyle=sh(col,-.15);x.beginPath();x.moveTo(-12,-14);x.lineTo(-9,-14-h-3);x.lineTo(8,-14-h-3);x.lineTo(13,-14);x.fill();x.fillStyle='#1b2b38';x.beginPath();x.moveTo(-9,-15);x.lineTo(-7,-14-h-1);x.lineTo(7,-14-h-1);x.lineTo(10,-15);x.fill();wh(-12,4.5);wh(12,4.5);x.fillStyle='#fff59d';x.fillRect(19,-11,2,3);x.fillStyle='#ff1744';x.fillRect(-20,-11,2,3)}
 x.restore()}
function hwyRoad(gy,cam){const y1=gy+80*u,hh=34*u;x.fillStyle='#3a4046';x.fillRect(0,y1,W,hh);x.fillStyle='#e0e0e0';x.fillRect(0,y1,W,1.5*u);x.fillRect(0,y1+hh-1.5*u,W,1.5*u);x.fillStyle='#ffd54f';for(let X=-(cam%(40*u));X<W;X+=40*u)x.fillRect(X,y1+hh/2-.7*u,18*u,1.4*u)}
function hwyVeh(gy,P,cam){const y1=gy+80*u,hh=34*u;(G.tf||[]).forEach(v=>{const X=v.x*P-cam;if(X<-80||X>W+80)return;sveh(X,y1+hh*(v.l>0?.5:.92),u*.8,v.ty,v.col,v.l>0?1:-1)})}
/* KOBONG: asap hitam tebal dulu (3 dtk), lalu api menyala dan SELALU menempel di titik cerobong lokomotif (api tidak ikut terseret ke gerbong) */
function kobongX(hx,gy,t,e,kb,v,uu){const sm=Math.min(1,e/1.2),fi=e<3?0:Math.min(1,(e-3)/1.2)*Math.min(1,kb/1.2),
 an={loco:[-38,-51],steam:[-13,-56]}[t.k]||[-30,-46],ax=hx+an[0]*uu,ay=gy+an[1]*uu,ln=-Math.min(v*.05,7)*uu,T=tm;
 /* asap hitam */
 for(let i=0;i<18;i++){const r0=hs(i*3.7+1),ph=(T*(.34+r0*.16)+i/18)%1,px=ax+(r0-.5)*5*uu+Math.sin(T*1.7+i)*3*uu*ph-ph*Math.min(26+v*.9,70)*uu,py=ay-6*uu*fi-ph*(95+r0*45)*uu,r=(8+ph*34)*uu*(.6+.4*sm),a=Math.min(1,ph*9)*(1-ph*.85)*.92*sm,tn=Math.round(14+ph*70),g=x.createRadialGradient(px,py,0,px,py,r);
  g.addColorStop(0,'rgba('+tn+','+tn+','+(tn+3)+','+a+')');g.addColorStop(.65,'rgba('+tn+','+tn+','+(tn+3)+','+a*.55+')');g.addColorStop(1,'rgba('+tn+','+tn+','+tn+',0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
 if(fi<=0)return;
 x.save();
 /* cahaya hangat di sekitar api */
 x.globalCompositeOperation='lighter';
 let gl=x.createRadialGradient(ax,ay-16*uu,0,ax,ay-16*uu,40*uu);gl.addColorStop(0,'rgba(255,150,40,'+.32*fi+')');gl.addColorStop(1,'rgba(255,90,10,0)');x.fillStyle=gl;x.fillRect(ax-40*uu,ay-56*uu,80*uu,80*uu);
 x.globalCompositeOperation='source-over';
 /* lidah api: merah -> oranye -> kuning (seperti gambar referensi) */
 const tg=(bx,w,h,ls,c0,c1,c2)=>{const g=x.createLinearGradient(0,ay,0,ay-h);g.addColorStop(0,c0);g.addColorStop(.55,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.moveTo(bx-w,ay);
  x.bezierCurveTo(bx-w*1.2,ay-h*.4,bx-w*.3+ls*.5,ay-h*.72,bx+ls,ay-h);x.bezierCurveTo(bx+w*.3+ls*.5,ay-h*.62,bx+w*1.2,ay-h*.38,bx+w,ay);x.closePath();x.fill()},
  fl=(a,b)=>.8+.2*Math.sin(T*a+b),H=32*uu*fi;
 const L=[[5,1,'rgba(235,50,10,.95)','rgba(200,30,0,.9)','rgba(120,15,0,0)',1],[3,.78,'rgba(255,150,25,.97)','rgba(255,110,15,.92)','rgba(235,60,0,0)',.82],[2,.5,'rgba(255,235,120,.98)','rgba(255,190,50,.9)','rgba(255,130,20,0)',.58]];
 L.forEach((l,li)=>{for(let j=0;j<l[0];j++){const m=j-(l[0]-1)/2,mid=1-Math.abs(m)/(l[0]/2+.4),h=H*l[1]*(.55+.45*mid)*fl(8+j*1.3+li,j*2.1+li),w=(4.6+4*mid)*uu*(.55+.45*fi)*l[5],sw=Math.sin(T*6+j*1.4+li)*1.6*uu;
  tg(ax+m*(2.6-li*.7)*uu,w,h,ln*(.6+.4*mid)+m*1.4*uu+sw,l[2],l[3],l[4])}});
 /* percikan kecil */
 x.globalCompositeOperation='lighter';
 for(let i=0;i<8;i++){const r=hs(i*5.9+2),ph=(T*(.9+r)+r*5)%1,px=ax+(r-.5)*7*uu+ln*ph*2-ph*10*uu,py=ay-8*uu-ph*(34+r*30)*uu,z=(1.2+1.4*r)*uu*(1-ph*.5);x.fillStyle='rgba(255,'+(150+90*r|0)+',50,'+(1-ph)*fi+')';x.fillRect(px,py,z,z)}
 x.restore()}
function kobong(hx,gy,t){kobongX(hx,gy,t,10-G.kb,G.kb,G.v,u)}
function banana(X,by,r){x.strokeStyle='#7cb342';x.lineWidth=5*u;x.beginPath();x.moveTo(X,by);x.lineTo(X+2*u,by-34*u);x.stroke();x.strokeStyle='#33691e';x.lineWidth=3.2*u;for(const a of[-2.7,-2.1,-1.5,-.9,-.4]){x.beginPath();x.moveTo(X+2*u,by-34*u);x.quadraticCurveTo(X+2*u+Math.cos(a)*16*u,by-34*u+Math.sin(a)*16*u-4*u,X+2*u+Math.cos(a)*30*u,by-20*u+Math.sin(a)*8*u);x.stroke()}x.fillStyle='#d4e157';x.beginPath();x.ellipse(X+5*u,by-26*u,3*u,6*u,.3,0,7);x.fill()}
function bamboo(X,by,r){x.lineWidth=2.2*u;for(let j=0;j<5;j++){const bx=X+j*5*u,h=(60+hs(j+r*50)*30)*u,sw=Math.sin(tm*1.2+j)*2*u;x.strokeStyle=j%2?'#8bc34a':'#689f38';x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(bx+sw,by-h*.5,bx+sw*2,by-h);x.stroke();x.fillStyle='#7cb342';for(let l=0;l<4;l++){x.beginPath();x.ellipse(bx+sw*2+(l%2?5:-5)*u,by-h+l*7*u,6*u,1.6*u,l%2?.4:-.4,0,7);x.fill()}}}
function paddyLife(gy,cam){for(let i=Math.floor((cam*.8-60)/140);i<=Math.floor((cam*.8+W)/140);i++){const r=hs(i+200),X=i*140+r*70-cam*.8,by=gy-8*u-r*8*u;
 if(r<.2){const bn=Math.sin(tm*1.4+i)*.35+.55;x.save();x.translate(X,by);x.strokeStyle='#3e2723';x.lineWidth=2.4*u;x.beginPath();x.moveTo(-2*u,0);x.lineTo(-3*u,-12*u);x.moveTo(2*u,0);x.lineTo(3*u,-12*u);x.stroke();x.translate(0,-12*u);x.rotate(bn);x.fillStyle=['#e53935','#1e88e5','#43a047','#fb8c00'][i&3];x.fillRect(-4*u,-14*u,8*u,14*u);x.fillStyle='#ffcc9c';x.beginPath();x.arc(0,-17*u,3.4*u,0,7);x.fill();x.fillStyle='#d7b56d';x.beginPath();x.moveTo(-9*u,-18*u);x.lineTo(0,-28*u);x.lineTo(9*u,-18*u);x.fill();x.restore()}
 else if(r<.28){x.save();x.translate(X,by);x.fillStyle='#4a4038';x.beginPath();x.ellipse(0,-14*u,15*u,8*u,0,0,7);x.fill();x.beginPath();x.ellipse(15*u,-18*u,6*u,4.5*u,.3,0,7);x.fill();x.strokeStyle='#cfc7b8';x.lineWidth=1.8*u;x.beginPath();x.arc(15*u,-22*u,6*u,Math.PI*1.1,Math.PI*1.9);x.stroke();x.fillStyle='#3a322b';[-10,-4,6,12].forEach(a=>x.fillRect(a*u,-9*u,2.4*u,9*u));x.restore()}}}
function flare(gy){const sx=W*.78,sy=gy*(TD()==1?.62:.27),dx=W/2-sx,dy=H/2-sy;x.save();x.globalCompositeOperation='lighter';[[.25,14,.1],[.5,24,.07],[.8,10,.12],[1.15,32,.06],[1.45,18,.08]].forEach(f=>{const px=sx+dx*f[0],py=sy+dy*f[0],r=f[1]*u,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(255,230,170,'+f[2]+')');g.addColorStop(1,'rgba(255,230,170,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()});x.restore()}
function rain(gy){x.fillStyle='rgba(190,210,235,.22)';x.fillRect(0,gy+.5*u,W,2.2*u);x.fillStyle='rgba(30,45,65,.28)';x.fillRect(0,0,W,H);x.strokeStyle='rgba(205,220,235,.55)';x.lineWidth=1.1*u;x.beginPath();
 for(let i=0;i<(LQF?36:70);i++){const sp=(700+hs(i)*300)*u,y=((hs(i+300)*H+tm*sp)%(H+40*u))-20*u,X=((hs(i)*(W+300)-y*.2)%(W+300)+W+300)%(W+300)-30,l=(10+hs(i+5)*10)*u;x.moveTo(X,y);x.lineTo(X-l*.2,y+l)}x.stroke();
 x.strokeStyle='rgba(220,230,240,.3)';x.lineWidth=u;x.beginPath();for(let i=0;i<5;i++){const ph=(tm*2+hs(i+90))%1,X=hs(i+60)*W,Y=gy+8*u+hs(i+70)*(H-gy-20*u),rx=(2+ph*9)*u;x.moveTo(X+rx,Y);x.ellipse(X,Y,rx,(1+ph*2.5)*u,0,0,7)}x.stroke()}
function night(gy,cam){const hx=W*HXF,tl=trLw(TR[S.sel])*u;let g=x.createLinearGradient(0,gy,0,gy+18*u);g.addColorStop(0,'rgba(255,225,150,.22)');g.addColorStop(1,'rgba(255,225,150,0)');x.fillStyle=g;x.fillRect(hx-tl,gy,tl,18*u);
 x.save();x.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const fx=(((hs(i)*W*1.5-cam*.9+Math.sin(tm*.7+i)*20*u)%W)+W)%W,fy=gy-24*u-hs(i+9)*70*u+Math.sin(tm*1.3+i*2)*8*u,a=.35+.65*Math.abs(Math.sin(tm*2+i)),r=7*u,q=x.createRadialGradient(fx,fy,0,fx,fy,r);q.addColorStop(0,'rgba(210,255,120,'+a+')');q.addColorStop(1,'rgba(210,255,120,0)');x.fillStyle=q;x.beginPath();x.arc(fx,fy,r,0,7);x.fill()}x.restore()}
function fgGrass(gy,cam){const g=x.createLinearGradient(0,H-60*u,0,H);g.addColorStop(0,'rgba(20,70,25,0)');g.addColorStop(1,'rgba(20,70,25,.85)');x.fillStyle=g;x.fillRect(0,H-60*u,W,60*u);
 x.lineWidth=1.6*u;for(let c=0;c<2;c++){x.strokeStyle=c?'#2e7d32':'#4caf50';x.beginPath();for(let i=c;i<60;i+=2){const X=(((hs(i)*W*3-cam*1.3)%W)+W)%W,h=(12+hs(i+4)*24)*u,l=(hs(i+8)-.5)*10*u;x.moveTo(X,H+2);x.quadraticCurveTo(X+l*.4,H-h*.6,X+l,H-h)}x.stroke()}}
let BG,GR,VG,CL,BP,BPAT,FOGG;
const CKS=()=>W+'|'+H+'|'+TD()+'|'+S.map;
function buildCaches(){ck=CKS(); /* sprite kereta TIDAK dibuang: resolusinya tetap & kuncinya sudah memuat skala/malam, jadi tidak perlu dibangun ulang tiap grafis berganti */
const gy=H*.72,td=TD(),sk=SK[td].slice();if(td==0&&MD().sky){sk[0]=MD().sky[0];sk[1]=MD().sky[1]}let q,g;
 [BG,q]=mkc(W,gy+2);g=q.createLinearGradient(0,0,0,gy);g.addColorStop(0,sk[0]);g.addColorStop(.55,sk[1]);g.addColorStop(1,sk[2]);q.fillStyle=g;q.fillRect(0,0,W,gy+2);
 const sx=W*.78,sy=gy*(td==1?.62:.27);g=q.createRadialGradient(sx,sy,0,sx,sy,170*u);g.addColorStop(0,td==2?'rgba(200,210,255,.35)':'rgba(255,240,170,.8)');g.addColorStop(1,'rgba(255,240,170,0)');q.fillStyle=g;q.fillRect(sx-180*u,sy-180*u,360*u,360*u);
 if(td<2){q.save();q.translate(sx,sy);for(let i=0;i<7;i++){q.rotate(.9);const rr=q.createLinearGradient(0,0,330*u,0);rr.addColorStop(0,'rgba(255,245,190,.16)');rr.addColorStop(1,'rgba(255,245,190,0)');q.fillStyle=rr;q.beginPath();q.moveTo(0,0);q.lineTo(330*u,-26*u);q.lineTo(330*u,26*u);q.fill()}q.restore()}
 q.fillStyle=td==2?'#f5f5dc':td==1?'#ffb74d':'#fffde7';q.beginPath();q.arc(sx,sy,(td==2?24:34)*u,0,7);q.fill();if(td==2){q.fillStyle='rgba(0,0,0,.08)';[[-7,-5,6],[8,4,5],[-2,9,4],[9,-8,3]].forEach(c2=>{q.beginPath();q.arc(sx+c2[0]*u,sy+c2[1]*u,c2[2]*u,0,7);q.fill()});q.save();q.translate(W*.35,gy*.35);q.rotate(-.45);const mg=q.createLinearGradient(0,-40*u,0,40*u);mg.addColorStop(0,'rgba(170,185,255,0)');mg.addColorStop(.5,'rgba(190,200,255,.14)');mg.addColorStop(1,'rgba(170,185,255,0)');q.fillStyle=mg;q.fillRect(-W,-40*u,W*2,80*u);q.restore()}
 [GR,q]=mkc(W,H-gy+2);g=q.createLinearGradient(0,0,0,H-gy);g.addColorStop(0,'#8a7a64');g.addColorStop(.15,'#5f5040');g.addColorStop(1,'#2a2017');q.fillStyle=g;q.fillRect(0,0,W,H-gy+2);
 [BP,q]=mkc(64,16);q.fillStyle='#6a5c4a';q.fillRect(0,0,64,16);for(let i=0;i<110;i++){q.fillStyle=['#8d7f6c','#a0927e','#5b4e3e','#b3a590'][i&3];q.beginPath();q.ellipse(hs(i)*64,hs(i+60)*16,1.2+hs(i+9)*1.8,.9+hs(i+4)*1.1,hs(i)*3,0,7);q.fill()}
 BPAT=x.createPattern(BP,'repeat');if(typeof DOMMatrix!='undefined'&&BPAT&&BPAT.setTransform)BPAT.setTransform(new DOMMatrix().scale(1/DPRv));
 [VG,q]=mkc(W,H);g=q.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');q.fillStyle=g;q.fillRect(0,0,W,H);
 [CL,q]=mkc(200*u,96*u);[[0,0,34],[28,-6,28],[-28,4,24],[54,5,20],[-52,6,18]].forEach(p=>{const cx=100*u+p[0]*u,cy=48*u+p[1]*u,r=p[2]*u,gg=q.createRadialGradient(cx,cy,0,cx,cy,r);gg.addColorStop(0,'rgba(255,255,255,.95)');gg.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gg;q.beginPath();q.arc(cx,cy,r,0,7);q.fill()})}
/* ===== TANJAKAN & TURUNAN: kontur halus (gabungan 2 gelombang sinus), datar di stasiun & perlintasan ===== */
let HILL=34;const GRAV=7;let HZ=[];
function hillZones(){const a=G.pos-1400,b=G.pos+2600;HZ=[];for(const s of G.r.st)if(s.x+SP+560>a&&s.x-560<b)HZ.push([s.x-140,s.x+SP+140]);for(const c of(G.r.cx||[]))if(c.x+560>a&&c.x-560<b)HZ.push([c.x-110,c.x+110])}
const sst=t=>t*t*(3-2*t);
function hillH(p){let f=1;for(let i=0;i<HZ.length;i++){const z=HZ[i],q=p<z[0]?z[0]-p:p>z[1]?p-z[1]:0;if(q<420)f*=sst(q/420)}return f*HILL*(.62*Math.sin(p*.0049+.6)+.38*Math.sin(p*.0127+2.1))}
const hillSlope=p=>(hillH(p+2)-hillH(p-2))/(4*3.67);
/* lapisan dunia digambar di resolusi lebih rendah (OSC) lalu ditempel melengkung ke layar: jauh lebih ringan */
let OSC=1;
function beginShear(){OSC=Math.min(DPRv,QLV[QL].os);const ow=Math.ceil(cv.width*OSC/DPRv),oh=Math.ceil(cv.height*OSC/DPRv);
 if(!OFFC||OFFC.width!=ow||OFFC.height!=oh){OFFC=document.createElement('canvas');OFFC.width=ow;OFFC.height=oh;OFX=OFFC.getContext('2d')}
 OFX.setTransform(1,0,0,1,0,0);OFX.clearRect(0,Math.max(0,Math.floor((H*.72-240*u)*OSC)),OFFC.width,OFFC.height);OFX.setTransform(OSC,0,0,OSC,0,0);OFX.imageSmoothingEnabled=true;OFX.imageSmoothingQuality='medium';x=OFX}

/* ===== TAMPILAN 2,5D (contoh) =====
   Bentuk loko & gerbong TIDAK diubah (sprite sama persis). Yang ditambah hanya kedalaman: tanah berperspektif (alur melebar ke arah kamera dan
   bergerak lebih cepat di dekat kamera), bantalan rel yang terlihat di bawah badan kereta, tanggul kerikil, dan bayangan kereta di tanah.
   Bisa dimatikan di Pengaturan (Tampilan: 2D klasik). */
const V25=()=>S.v25!==0&&S.v25!==false;let G25C='#2a2017';
function ground25(gy,cam,hx){const M=MD(),td=TD(),y0=gy+4*u,y1=H+2,h=y1-y0,P=3.67*u,MN=3.1,c0=(M.gc&&M.gc[1])||'#5f9a2c',nt=td==2?-.62:td==1?-.18:0,
  ca=sh(c0,nt?nt:.04),cb=sh(c0,nt?nt-.2:-.22),cc=sh(c0,nt?nt-.35:-.5);G25C=cc;
 let g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,ca);g.addColorStop(.45,cb);g.addColorStop(1,cc);x.fillStyle=g;x.fillRect(0,y0,W,h);
 /* alur tegak lurus rel: menyebar ke arah kamera = perspektif, makin cepat bergeser di bagian bawah layar */
 const sp=15*P,i0=Math.floor((cam+hx-hx/MN)/sp)-1,i1=Math.ceil((cam+hx+(W-hx)/MN)/sp)+1;
 x.fillStyle='rgba(255,255,255,'+(td==2?.035:.07)+')';x.beginPath();
 for(let i=i0;i<=i1;i+=2){const xa=i*sp-cam,xb=(i+1)*sp-cam;x.moveTo(xa,y0);x.lineTo(xb,y0);x.lineTo(hx+(xb-hx)*MN,y1);x.lineTo(hx+(xa-hx)*MN,y1);x.closePath()}x.fill();
 /* garis sejajar rel: makin renggang ke bawah */
 x.strokeStyle='rgba(0,0,0,.10)';x.lineWidth=1.2*u;x.beginPath();for(let j=1;j<7;j++){const yy=y0+h*Math.pow(j/7,1.7);x.moveTo(0,yy);x.lineTo(W,yy)}x.stroke();
 /* semak/rumput: ukuran & kecepatan geser menurut kedalaman, menempel di dunia (tidak berkedip) */
 const tw=22*P;for(let i=Math.floor((cam+hx-hx/MN)/tw)-1;i<=Math.ceil((cam+hx+(W-hx)/MN)/tw)+1;i++){const r1=hs(i*1.7+3),r2=hs(i*2.9+8);if(r1<.35)continue;
  const t=Math.pow(r2,1.15),sc=1+(MN-1)*t,wx=i*tw+r1*tw*.8,X=hx+(wx-cam-hx)*sc,Y=y0+6*u+(h-8*u)*t,s2=u*sc*.9;
  x.fillStyle=sh(c0,(nt?nt-.3:-.3)+r1*.1);x.beginPath();x.ellipse(X,Y,9*s2,4*s2,0,Math.PI,0);x.fill();x.fillStyle=sh(c0,nt?nt:.2);x.beginPath();x.ellipse(X-2*s2,Y-.5*s2,5*s2,2.6*s2,0,Math.PI,0);x.fill()}}
function track25(gy,cam,hx){x.save();x.translate(-(cam%64),gy-9*u);x.fillStyle=BPAT;x.fillRect(0,0,W+64,13*u);x.restore();x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,gy-9*u,W,13*u);
 const sp=14*u,g=x.createLinearGradient(0,gy-8*u,0,gy+16*u);g.addColorStop(0,'#2c1d14');g.addColorStop(.5,'#4b3425');g.addColorStop(1,'#5a4130');x.fillStyle=g;x.beginPath();
 for(let X=-(cam%sp)-sp;X<W+sp;X+=sp){const xb=X+7*u;x.moveTo(X,gy-8*u);x.lineTo(xb,gy-8*u);x.lineTo(hx+(xb-hx)*1.2,gy+16*u);x.lineTo(hx+(X-hx)*1.2,gy+16*u);x.closePath()}x.fill();
 x.fillStyle='#7f8b93';x.fillRect(0,gy-8.6*u,W,1.5*u);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(0,gy-8.6*u,W,.5*u)}
function shadow25(gy,hx,tl,LF){const y=gy-LF*LANEY*u,a=TD()==2?.17:.3,g=x.createLinearGradient(0,y+3*u,0,y+22*u);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;
 x.beginPath();x.moveTo(hx-tl+8*u,y+3*u);x.lineTo(hx-2*u,y+3*u);x.lineTo(hx-30*u,y+22*u);x.lineTo(hx-tl-22*u,y+22*u);x.closePath();x.fill()}
function endShear(cam,P,Ec){Ec=Ec||0;x=XM;const d=DPRv,cw=cv.width,ch=cv.height,r=OSC/d;
 x.setTransform(d,0,0,d,0,0);x.fillStyle=V25()?G25C:'#2a2017';x.fillRect(0,H-110*u,W,110*u+2);
 const y0=Math.max(0,Math.floor((H*.72-240*u)*d)),hh=ch-y0,N=Math.max(8,Math.ceil(W/64));
 /* kontur = rangkaian segmen miring yang saling menyambung (tanpa anak tangga). Irisan yang masih segaris digabung jadi satu tempelan:
    jauh lebih sedikit drawImage per frame, dan bagian datar ditempel tanpa pergeseran sub-piksel sehingga stasiun tidak lembek/buram */
 const off=px=>-(hillH((px/d+cam)/P)-Ec)*u*d,X=[0],O=[off(0)];
 for(let i=1;i<=N;i++){const sx=i==N?cw:Math.round(i*cw/N);X.push(sx);O.push(off(sx))}
 let a=0;
 while(a<N){let b=a+1;
  while(b<N){const m2=(O[b+1]-O[a])/(X[b+1]-X[a]);let ok=true;for(let j=a+1;j<=b+1;j++)if(Math.abs(O[a]+m2*(X[j]-X[a])-O[j])>.3){ok=false;break}if(!ok)break;b++}
  const sx0=X[a],w=X[b]-sx0;if(w>0){let m=(O[b]-O[a])/w,o0=O[a];
   if(Math.abs(m)<.0006){m=0;o0=Math.round((O[a]+O[b])/2)}
   x.setTransform(1,m,0,1,0,o0-m*sx0);x.drawImage(OFFC,sx0*r,y0*r,w*r,hh*r,sx0,y0,w,hh)}
  a=b}
 x.setTransform(d,0,0,d,0,0)}
/* kamera menyesuaikan panjang kereta: ekor kereta berhenti tepat di sisi kanan tuas REM (tidak lewat) */
function camFit(){const hx=W*hxAuto(),tl=trLw(TR[S.sel])*u;if(LIMX==null&&WARM%20==0){const e=document.getElementById('lb');if(e){const r=e.getBoundingClientRect();if(r.width>0)LIMX=r.right+10}}
 const lim=LIMX==null?120:LIMX;return Math.max(.12,Math.min(1,(hx-lim)/tl))}
/* mode kamera: 0 = fokus rangkaian (seluruh kereta muat di layar), 1 = fokus loko (dekat, bisa digeser untuk melihat gerbong) */
const CAMZ=1.12;
function camScale(){return CZc||camFit()}
function camMaxPan(){const lim=LIMX==null?120:LIMX,tl=trLw(TR[S.sel])*u*CAMZ;return Math.max(0,lim+tl-W*hxAuto())}
function camAnim(){const dt=dtS||.0167,tz=CAMM?CAMZ:camFit();CZc=CZc?CZc+(tz-CZc)*Math.min(1,dt*7):tz;CPAN=Math.max(0,Math.min(CPAN,camMaxPan()));
 CPANc+=((CAMM?CPAN:0)-CPANc)*Math.min(1,dt*9);if(!CAMM&&CPANc<.3)CPANc=0;camUI()}
function setCam(m){CAMM=m;if(!m)CPAN=0;camUI(1);toast(m?'🎥 Fokus LOKO — geser layar untuk melihat gerbong':'🎥 Fokus RANGKAIAN')}
function camUI(hint){const b=$('camb'),h=$('camh'),sl=$('camsl');if(!b)return;b.textContent=CAMM?'🎥 FOKUS: LOKO':'🎥 FOKUS: RANGKAIAN';
 if(hint)CAMH=tm+4;h.style.opacity=CAMM&&tm<CAMH?1:0;sl.style.opacity=CAMM?.85:0;if(CAMM){const mx=camMaxPan()||1;$('camk').style.left=(CPAN/mx*100)+'%'}}
let CAMH=0;
/* kamera: moncong lokomotif maju mendekati tuas GAS (berhenti 40px sebelum tuas gas; ekor 10px di kanan tuas rem) */
function hxAuto(){if(HXV!=null)return HXV;if(WARM%20)return .8;const e=document.getElementById('lt2');if(e&&W>0){const r=e.getBoundingClientRect();if(r.width>0)return HXV=Math.max(.8,Math.min(.95,(r.left-40)/W))}return .8}
function draw(){camAnim();HXF=hxAuto()+CPANc/W;const u0=u;if(ck!=CKS())buildCaches();u=u0*camScale();UEFF=u;try{draw0()}finally{u=u0}}
function draw0(){
 const t=TR[S.sel],gy=H*.72,P=3.67*u,cam=G.pos*P-W*HXF,hx=W*HXF,LF=laneF(),fw=floodW(G.pos),bw=biomeW(G.pos),wF=bw[1],wC=bw[2],w0=bw[0],td=TD(),el=t.k=='krl'||t.k=='mrt'||t.k=='bullet';
 hillZones();if(ck!=CKS())buildCaches();x.drawImage(BG,0,0,W,gy+2);let g;
 if(td==2){x.fillStyle='#fff';for(let i=0;i<60;i++){x.globalAlpha=.3+.7*Math.abs(Math.sin(tm*2+i));x.fillRect(hs(i)*W,hs(i+50)*gy*.8,1.6,1.6)}x.globalAlpha=1}
 if(td<2){x.strokeStyle='rgba(30,40,50,.6)';x.lineWidth=1.6*u;for(let i=0;i<(LQF?2:5);i++){const bx=((hs(i+20)*W+tm*(26+i*6))%(W+120))-60,by=gy*(.12+.22*hs(i+30))+Math.sin(tm*2+i)*5*u,fl=Math.sin(tm*9+i*2)*4*u;x.beginPath();x.moveTo(bx-7*u,by-fl);x.quadraticCurveTo(bx-3*u,by-4*u,bx,by);x.quadraticCurveTo(bx+3*u,by-4*u,bx+7*u,by-fl);x.stroke()}}
 x.globalAlpha=td==2?.25:.95;for(let i=0;i<(LQF?3:6);i++){const cx=(((hs(i)*1500+tm*(6+i*2)-cam*.03)%(W+300))+W+300)%(W+300)-150,cy=gy*(.1+hs(i+9)*.3);x.drawImage(CL,cx-100*u,cy-48*u,200*u,96*u)}x.globalAlpha=1;
 {const M=MD(),lc=M.lc||['#86b9de','#5aa585','#2f7d4f','#3f9560'],lm=M.lm||[1,1,1],wm=.25+.75*(1-Math.max(wF*.7,wC)),hh=1-.85*wC;mapSea(gy);ly(.05,150*wm*lm[0],120*wm*lm[0],.004,lc[0],1,gy,cam);peaksFar(gy,cam);ly(.12,95*wm*lm[1],70*wm*lm[1],.006,wF>.5?lc[2]:lc[1],1,gy,cam);if(MLOOK()=='jawa')skyline(gy,cam,wC);ly(.3,50*hh*lm[2],40*hh*lm[2],.007,lc[3],0,gy,cam);if(MLOOK()=='bali')terraces(gy,cam,w0);if(w0>.05){x.globalAlpha=Math.min(1,w0*1.3);village(gy,cam);x.globalAlpha=1}}
 g=x.createLinearGradient(0,gy-150*u,0,gy);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.22)');x.fillStyle=g;x.fillRect(0,gy-150*u,W,150*u);mapHaze(gy);
 beginShear();g=x.createLinearGradient(0,gy-26*u,0,gy);g.addColorStop(0,MD().gc?MD().gc[0]:'#8bc34a');g.addColorStop(1,MD().gc?MD().gc[1]:'#5f9a2c');x.fillStyle=g;x.fillRect(0,gy-26*u,W,28*u);x.fillStyle='rgba(255,255,255,.12)';
 const sw=45*u;for(let X=-((cam*.9)%(2*sw))-2*sw;X<W;X+=2*sw)x.fillRect(X,gy-26*u,sw,28*u);
 if(wC>.02){x.fillStyle='rgba(118,124,130,'+(.9*wC).toFixed(2)+')';x.fillRect(0,gy-26*u,W,28*u)}if(wF>.02){x.fillStyle='rgba(18,64,28,'+(.55*wF).toFixed(2)+')';x.fillRect(0,gy-26*u,W,28*u)}
 farTrack(gy,P,cam);
 for(let i=Math.floor((cam*.85-60)/90);i<=Math.floor((cam*.85+W)/90);i++){const r=hs(i+77),X=i*90+r*40-cam*.85,b=(14+r*14)*u;if(r>.35&&hs(i+88)<1-wC){x.fillStyle='#2b6a24';x.beginPath();x.ellipse(X,gy-23*u,b*1.5,b,0,Math.PI,0);x.fill();x.fillStyle='#4a9a32';x.beginPath();x.ellipse(X-b*.2,gy-23.5*u,b*1.1,b*.72,0,Math.PI,0);x.fill()}}
 if(w0>.4)(MLOOK()=='kalimantan'?swampLife:paddyLife)(gy,cam);
 forestRows(gy,cam,wF);cityRow(gy,cam,wC);
 for(let i=Math.floor((cam*.7-100)/170);i<=Math.floor((cam*.7+W)/170);i++){const r=hs(i+3),X=i*170+r*60-cam*.7;if(hs(i+300)>w0)continue;if(MLOOK()!='jawa'){mapProp(X,gy-22*u,r,i);continue}if(r>.55)palm(X,gy-22*u,.9,r>.78?-1:1);else if(r<.18)house(X,gy-22*u,r*5);else if(r>.3&&r<.42)banana(X,gy-22*u,r);else if(r>.42&&r<.5)bamboo(X,gy-22*u,r)}
 if(el){const sp=50*P;for(let i=Math.floor(cam/sp);i<=Math.floor((cam+W)/sp)+1;i++){const px=i*sp-cam;x.fillStyle='#607d8b';x.fillRect(px-2*u,gy-110*u,4*u,110*u);x.fillRect(px-2*u,gy-110*u,22*u,3*u);x.strokeStyle='#37474f';x.lineWidth=1.3*u;x.beginPath();x.moveTo(px+20*u,gy-107*u);x.quadraticCurveTo(px+sp/2,gy-80*u,px+sp+20*u,gy-107*u);x.stroke()}x.strokeStyle='#263238';x.lineWidth=1.5*u;x.beginPath();x.moveTo(0,gy-60*u);x.lineTo(W,gy-60*u);x.stroke()}
 crBack(gy,P,cam);G.r.st.forEach(s=>stBack(s,s.x*P-cam,gy,P));
 evDraw(gy,P,cam);G.r.sg.forEach(s=>{const px=s.x*P-cam;if(px<-40||px>W+40)return;x.fillStyle='#555';x.fillRect(px-2*u,gy-62*u,4*u,62*u);x.fillStyle='#fff';x.beginPath();x.arc(px,gy-72*u,16*u,0,7);x.fill();x.strokeStyle='#e53935';x.lineWidth=4*u;x.stroke();x.fillStyle='#111';x.font='bold '+14*u+'px sans-serif';x.textAlign='center';x.fillText(s.l,px,gy-67*u)});
 strBack(gy,P,cam);
 if(V25())ground25(gy,cam,hx);else x.drawImage(GR,0,gy,W,H-gy+2);x.save();x.translate(-(cam%64),gy+4*u);x.fillStyle=BPAT;x.fillRect(0,0,W+64,17*u);x.restore();
 if(!V25()){x.fillStyle='rgba(255,255,255,.1)';for(let i=0;i<40;i++)x.fillRect((((hs(i)*W*1.6-cam)%W)+W)%W,gy+8*u+hs(i+7)*(H-gy-10*u),2*u,1.5*u)}
 brgWater(gy,P,cam);hwyRoad(gy,cam);brgHwy(gy,P,cam);crRoad(gy,P,cam);brgDeck(gy,P,cam);if(V25())track25(gy,cam,hx);else{x.fillStyle='#3e2a20';for(let X=-(cam%(14*u));X<W;X+=14*u)x.fillRect(X,gy,9*u,6*u)}x.fillStyle='#455a64';x.fillRect(0,gy+2*u,W,3*u);x.fillStyle='#e3e8eb';x.fillRect(0,gy,W,2.5*u);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,gy+.4*u,W,.7*u);x.fillStyle='rgba(180,180,180,.45)';for(let i=0;i<70;i++)x.fillRect((((hs(i+11)*W*2-cam)%W)+W)%W,gy+6*u+hs(i+3)*12*u,1.8*u,1.2*u);
 if(WXV()==2){const fk=((gy+u*1e3)|0)+'_'+H;if(!FOGG||FOGG.k!=fk){const f2=x.createLinearGradient(0,gy-220*u,0,gy+30*u);f2.addColorStop(0,'rgba(225,230,235,.75)');f2.addColorStop(1,'rgba(225,230,235,.25)');FOGG={k:fk,g:f2}}x.fillStyle=FOGG.g;x.fillRect(0,0,W,gy+30*u)}
 const bob=0;
 if(V25())shadow25(gy,hx,trLw(t)*u,LF);weselDraw(gy,P,cam);obstDraw(gy,P,cam);aiTrains(gy,P,cam);LNC=P;drawTrain(x,t,hx,gy,u*TSC,td==2);LNC=0;if(fw>.02)floodDraw(gy,fw,hx,cam);if(G.kb>0)kobong(hx,gy-LF*LANEY*u,t);
 G.fx=(G.fx||[]).filter(f=>tm-f.t<1.2);G.fx.forEach(f=>{const ag=tm-f.t;x.globalAlpha=1-ag/1.2;x.fillStyle="#ffd23f";x.strokeStyle="#000";x.lineWidth=3*u;x.font="bold "+17*u+"px sans-serif";x.textAlign="center";x.strokeText("+50 🪙",hx-60*u,gy-100*u-ag*45*u);x.fillText("+50 🪙",hx-60*u,gy-100*u-ag*45*u);x.globalAlpha=1});
 G.pf.forEach(p=>{if(p.a>=0)puff(p.x*P-cam,gy-LF*LANEY*u-(p.by||52)*u*TSC-p.a*40*u,(6+p.a*10)*u,.6-p.a*.3,p.cl)});
 strFront(gy,P,cam);crFront(gy,P,cam);G.r.st.forEach(s=>stFront(s,s.x*P-cam,gy,P,cam));
 hwyVeh(gy,P,cam);const Ec=hillH((hx-trLw(t)*u*.22+cam)/P);endShear(cam,P,Ec);const gyT=gy-(hillH((hx+cam)/P)-Ec)*u,gyH=gyT-LF*LANEY*u;if(!LQF)fgGrass(gy,cam);if(WXV()==1)rain(gy);if(td==2)night(gyT,cam);if(td<2&&!WXV())flare(gy);if(td){x.fillStyle=td==1?'rgba(255,110,30,.14)':'rgba(5,10,60,.5)';x.fillRect(0,0,W,H);
  x.globalCompositeOperation='lighter';const nx=hx+(t.k=='bullet'?30:2)*u;g=x.createRadialGradient(nx,gyH-18*u*TSC,0,nx,gyH-18*u*TSC,90*u);g.addColorStop(0,'rgba(255,240,170,'+(td==2?.55:.2)+')');g.addColorStop(1,'rgba(255,240,170,0)');x.fillStyle=g;x.fillRect(nx-100*u,gyH-110*u,200*u,200*u);x.globalCompositeOperation='source-over'}
 if(td==2){const q=x.createLinearGradient(hx,0,hx+450*u,0);q.addColorStop(0,'rgba(255,245,160,.3)');q.addColorStop(1,'rgba(255,245,160,0)');x.fillStyle=q;x.beginPath();x.moveTo(hx+(t.k=='bullet'?28:0)*u,gyH-18*u*TSC);x.lineTo(hx+450*u,gyH-60*u);x.lineTo(hx+450*u,gyH+10*u);x.fill()}
 if(G.v>8){x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=1.5*u;for(let i=0;i<12;i++){const X=(((hs(i+3)*W*2-cam*1.6)%(W+300))+W+300)%(W+300)-150,Y=gy+14*u+hs(i)*(H-gy-24*u);x.beginPath();x.moveTo(X,Y);x.lineTo(X+G.v*u*(.5+hs(i+9)),Y);x.stroke()}}
 x.drawImage(VG,0,0,W,H);
 if(G.m=='play'||G.m=='pause'){sm+=(G.v*3.6-sm)*.2;hT('sc',Math.floor(G.sc));hT('cn',S.coin);
  hT('lim',limAt(G.pos));hC('lim','ov',G.ov);const tl=Math.floor(G.ts||0);hT('tl','⏱ '+Math.floor(tl/60)+':'+String(tl%60).padStart(2,'0'));
  const s=nextSt();{const cw=nextCx(),ss=s?'🚉 '+s.nm+' · '+IMPN[s.imp|0]+' (JALUR '+((s.ln|0)+1)+') — '+Math.max(0,Math.round(s.x+SP-5-G.pos))+' m':'🚉 Selesai!';hT('nx',cw?'🚧 Perlintasan '+Math.round(cw.x-G.pos)+' m'+(cw.hn?' ✔':' — tahan KLAKSON!'):ss)}
  hT('tt','GAS N'+th+(G.es==2?'':G.es==1?' (starter…)':' (mesin mati)')+(dtOn(t)?' • 🚂🚂 2 LOKO':''));hP('eg','disabled',G.es!=0);hP('gb','disabled',!canSwap());hS('gb','display',(t.k=='loco'||t.k=='steam')?'':'none');hP('ek','disabled',G.es!=2);hS('lt2','opacity',G.es==2?1:.4);hC('kobong','on',G.kb>0);if(G.kb>0)hT('kobong','🔥 KOBONG '+Math.ceil(G.kb)+' dtk');hT('tb',em?'DARURAT':'REM B'+bk);hS('kt','bottom',th/8*100+'%');hS('kb','bottom',(em?1:bk/5)*100+'%');gauge(effT(t));if((MMc=(MMc+1)%3)==0)drawMM()}}
/* shop & settings */
const bar=(l,f)=>`<div class="st"><span>${l}</span><i><u style="width:${Math.round(Math.min(1,f)*100)}%"></u></i></div>`;
let ST=0;
function shop(){$('sc2').textContent=S.coin;$('tb1').className='b sm '+(ST==0?'g':'bl');$('tb2').className='b sm '+(ST==1?'g':'bl');$('tb3').className='b sm '+(ST==2?'g':'bl');const g=$('grid');g.innerHTML='';
 const card=(t2,nm,sub,extra,bt0)=>{const d=document.createElement('div');d.className='cd';d.innerHTML='<canvas width="270" height="76"></canvas><b>'+nm+'</b><small>'+sub+'</small>'+extra+'<button class="b sm"></button>';
  const c=hiCv(d);c.fillStyle='#8d7b68';c.fillRect(0,68,270,8);c.fillStyle='#cfd8dc';c.fillRect(0,66,270,2);drawTrain(c,t2,262,66,Math.min(1.1,245/trLen(t2)),0);g.appendChild(d);return d.querySelector('button')};
 if(ST==0)TR.forEach((t,i)=>{const lo=t.k=='loco'||t.k=='steam',t2=lo?Object.assign({},t,{pv:1,cars:t.k=='steam'?['uap','tdr']:['cc']}):t,
   bt=card(t2,t.n,lo?(t.k=='steam'?'Lokomotif uap (dijual sendiri)':'Lokomotif '+t.lv.no.slice(0,6)+' (dijual sendiri)'):t.s,bar('Kecepatan',t.v/500)+bar('Akselerasi',t.a/4.5)+bar('Rem',t.b/5.75)+bar('Pendapatan',t.m/3)),o=S.own.includes(i);
  bt.textContent=o?(S.sel==i?'✔ DIPAKAI':'PILIH'):(S.coin>=t.p?'BELI 🪙'+t.p:'🔒 🪙'+t.p);bt.className='b sm '+(o?(S.sel==i?'g':'bl'):(S.coin>=t.p?'y':''));bt.disabled=!o&&S.coin<t.p;
  bt.onclick=()=>{au();if(!o){S.coin-=t.p;S.own.push(i);ding()}S.sel=i;sv();shop()}});
/* tab PETA: 4 pulau, beli lalu pakai; peta dipakai untuk permainan berikutnya */
 else if(ST==2)Object.keys(MAPS).forEach(id=>{const m=MAPS[id],o=S.maps.includes(id),use=S.map==id,d=document.createElement('div');d.className='cd';
  d.innerHTML='<canvas width="270" height="76"></canvas><b>'+m.ic+' '+m.nm+'</b><small>'+m.ds+'</small><small>'+m.st.length+' stasiun • terowongan '+m.tl[0]+'-'+m.tl[1]+' m • jembatan '+m.bl[0]+'-'+m.bl[1]+' m'+(o?' • dimiliki':'')+'</small><button class="b sm"></button>';
  const c=d.querySelector('canvas').getContext('2d'),sg=c.createLinearGradient(0,0,0,76);sg.addColorStop(0,m.sky[0]);sg.addColorStop(1,m.sky[1]);c.fillStyle=sg;c.fillRect(0,0,270,76);
  const ridge=(col,base,amp,f,ph)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,76);for(let X=0;X<=270;X+=6)c.lineTo(X,base-amp*(.55+.45*Math.sin(X*f+ph))*(.6+.4*Math.sin(X*f*2.3+ph*2)));c.lineTo(270,76);c.closePath();c.fill()};
  ridge(m.far,50,24*Math.min(1.6,m.hill+.2),.035,id.length);ridge(m.mid,60,14*Math.min(1.4,m.hill+.2),.05,id.length*2);c.fillStyle=m.gr;c.fillRect(0,64,270,12);c.fillStyle='#8d7b68';c.fillRect(0,68,270,8);c.fillStyle='#cfd8dc';c.fillRect(0,66,270,2);
  c.font='34px sans-serif';c.textAlign='center';c.fillText(m.ic,135,50);g.appendChild(d);
  const bt=d.querySelector('button'),pr=m.p;bt.textContent=o?(use?'✔ DIPAKAI':'PAKAI'):(S.coin>=pr?'BELI 🪙'+pr:'🔒 🪙'+pr);bt.className='b sm '+(use?'g':o?'bl':S.coin>=pr?'y':'');bt.disabled=!o&&S.coin<pr;
  bt.onclick=()=>{au();if(!o){S.coin-=pr;S.maps.push(id);ding()}S.map=id;sv();shop()}})
 else{const lk=TR[S.sel],can=lk.k=='loco'||lk.k=='steam',lt=can?lk:TR[0];
  SHOPORD().forEach(id=>{const o=cw(id),pr=CP[id],st=lt.k=='steam',t2=Object.assign({},lt,{pv:1,cars:st?['uap','tdr',...CONS[id].slice(1)]:['cc',...CONS[id]]}),use=o&&can&&S.cons[S.sel]==id,
   bt=card(t2,CN[id],CD[id]+(o?' • dimiliki':''),'');
   bt.textContent=o?(can?(use?'✔ DIPAKAI':'PAKAI'):'DIMILIKI'):(S.coin>=pr?'BELI 🪙'+pr:'🔒 🪙'+pr);bt.className='b sm '+(use?'g':o?'bl':S.coin>=pr?'y':'');bt.disabled=(!o&&S.coin<pr)||(o&&!can);
   bt.onclick=()=>{au();if(!o){S.coin-=pr;S.cw.push(id);ding()}if(can)S.cons[S.sel]=id;sv();shop()}})}}
function sets(){$('s1').textContent='🔊 Suara: '+(S.snd?'NYALA':'MATI');$('s2').textContent='🎯 Kesulitan: '+DN[S.df];$('s3').textContent='🕒 Waktu: '+TN[S.tod];$('s6').textContent='🌦 Cuaca: '+WN[S.wx||0];$('s7').textContent='📢 Pengumuman stasiun: '+(S.pa?'NYALA':'MATI');$('s8').textContent='🖼 Grafik: '+['OTOMATIS','TAJAM (maksimal)','RINGAN (hemat)'][S.gq|0];$('s9').textContent='🎞 Tampilan: '+(V25()?'2,5D (contoh)':'2D klasik')}
const on=(id,f)=>$(id).onclick=()=>{au();f()};
$('tb1').onclick=()=>{au();ST=0;shop()};$('tb2').onclick=()=>{au();ST=1;shop()};$('tb3').onclick=()=>{au();ST=2;shop()};
on('bm',startGame);on('bt',()=>{shop();show('shop')});on('bs',()=>{sets();show('set')});on('sb1',toMenu);on('s5',toMenu);
on('s1',()=>{S.snd^=1;sv();sets();ding()});on('s8',()=>{S.gq=((S.gq|0)+1)%3;sv();QL=S.gq==2?3:0;QLfl=0;slowN=0;fastN=0;ck='';rs();sets()});on('s9',()=>{S.v25=V25()?0:1;sv();sets()});on('s2',()=>{S.df=(S.df+1)%3;sv();sets()});on('s3',()=>{S.tod=(S.tod+1)%4;sv();sets()});on('s6',()=>{S.wx=((S.wx||0)+1)%4;sv();sets()});on('s7',()=>{S.pa^=1;if(!S.pa)sayStop();sv();sets();ding()});
on('s4',()=>{if(confirm('Hapus semua koin, kereta, dan skor tertinggi?')){S={coin:0,own:[0],sel:0,hi:0,snd:1,df:1,tod:3,wx:3,au2:1,pa:1,dt:0,cons:{},cw:['eko'],map:'jawa',maps:['jawa']};sv();sets()}});
on('bp',pz);on('br',pz);on('bq',toMenu);
/* kontrol: tuas gas (notch 0-8) dan tuas rem (0-5) seperti kereta asli */
function setTh(v){v=Math.max(0,Math.min(8,v));if(G.m=='play'&&G.es!=2&&v>0){if(tm-(G.nt||0)>1.5){G.nt=tm;toast('Nyalakan mesin dulu! (tombol E)')}return}if(v!=th)tk();th=v;if(v>0){bk=0;em=0}}
function setBk(v){v=Math.max(0,Math.min(5,v));if(v!=bk)tk();bk=v;if(v>0)th=0}
function lever(id,mx,fn){const e=$(id);let d=0;const f=ev=>{const r=e.getBoundingClientRect();fn(Math.round(Math.max(0,Math.min(1,1-(ev.clientY-r.top)/r.height))*mx))};
 e.addEventListener('pointerdown',ev=>{ev.preventDefault();au();d=1;e.setPointerCapture(ev.pointerId);f(ev)});e.addEventListener('pointermove',ev=>{if(d)f(ev)});['pointerup','pointercancel'].forEach(n=>e.addEventListener(n,()=>d=0))}
on('eg',startEng);on('gb',openSwap);on('gx',()=>{G.m='play';show(null)});on('ek',stopEng);lever('lt2',8,setTh);lever('lb',5,setBk);
const hb=$('hrn'),eb=$('emg');hb.addEventListener('pointerdown',e=>{e.preventDefault();au();hornOn(hornFor(S.sel))});['pointerup','pointerleave','pointercancel'].forEach(n=>{hb.addEventListener(n,hornOff);eb.addEventListener(n,()=>em=0)});
eb.addEventListener('pointerdown',e=>{e.preventDefault();au();em=1;th=0});
addEventListener('keydown',e=>{au();K[e.code]=1;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.repeat)return;
 if(G.m=='play'){if(e.code=='ArrowUp'||e.code=='KeyW')setTh(th+1);if(e.code=='ArrowDown'||e.code=='KeyS')setTh(th-1);if(e.code=='ArrowRight'||e.code=='KeyD')setBk(bk+1);if(e.code=='ArrowLeft'||e.code=='KeyA')setBk(bk-1);if(e.code=='Space'){em=1;th=0}if(e.code=='KeyH')hornOn(hornFor(S.sel));if(e.code=='KeyE'){G.es?stopEng():startEng()}}
 if(e.code=='KeyP'||e.code=='Escape')pz()});
addEventListener('keyup',e=>{K[e.code]=0;if(e.code=='Space')em=0;if(e.code=='KeyH')hornOff()});
addEventListener('blur',()=>{K={};em=0;hornOff();if(G.m=='play')pz()});
/* ===== DUNIA: terowongan, jembatan, orang di stasiun, parkiran truk/mobil, dan suara stasiun ===== */

/* ---------- penempatan terowongan & jembatan di antara dua stasiun ---------- */
function strucs(r,a,b){r.sc=r.sc||[];const tk=[];
 r.cx.forEach(c=>{if(c.x>=a&&c.x<=b)tk.push([c.x-200,c.x+200])});
 tk.push([a-100,a+350],[b-1100,b+100]);
 /* terowongan dulu lalu jembatan; jumlah & panjang mengikuti peta (terowongan 800-2400 m, jembatan 450-1600 m, jarak antar struktur 70 m) */
 const M=MD(),RN=q=>q[0]+Math.floor(Math.random()*(q[1]-q[0]+1)),ord=[];for(let i=0,nt=RN(M.nt);i<nt;i++)ord.push('tun');for(let i=0,nb=RN(M.nb);i<nb;i++)ord.push('brg');
 for(const ty of ord)for(let k=0;k<60;k++){
  const rg=ty=='tun'?M.tl:M.bl,w=rg[0]+Math.random()*(rg[1]-rg[0]),
        x0=a+350+Math.random()*Math.max(1,b-a-1450-w);
  if(x0+w>b-1100)continue;if(tk.some(q=>x0-70<q[1]&&x0+w+70>q[0]))continue;
  tk.push([x0,x0+w]);r.sg=r.sg.filter(s=>s.x<x0-40||s.x>x0+w+40);const ky=ty=='tun'?'ti':'bi';r[ky]=((r[ky]==null?-1:r[ky])+1+(Math.random()*5|0))%6;r.sc.push({k:ty,x:x0,w:Math.round(w),sy:r[ky],nm:(ty=='tun'?M.tn:M.bn)[Math.random()*8|0]});break}
 floodZones(r,a,b,tk);obstZones(r,a,b,tk)}

/* ---------- status untuk suara (di dalam terowongan / di atas jembatan) + info layar ---------- */
function envState(len){let tn=0,br=0;
 for(const q of(G.r.sc||[])){
  if(!q.t1&&q.x>G.pos&&q.x-G.pos<220){q.t1=1;toast(q.stn?'🚇 Stasiun bawah tanah '+q.nm:q.k=='tun'?'🚇 Terowongan '+q.nm+' — '+q.w+' m':'🌉 Jembatan '+q.nm+' — '+q.w+' m')}
  if(q.x>G.pos+50||q.x+q.w<G.pos-len-50)continue;
  const ov=Math.min(G.pos,q.x+q.w)-Math.max(G.pos-len,q.x);
  if(ov>0){const f=Math.min(1,ov/Math.min(len*.6,q.w*.6));if(q.k=='tun')tn=Math.max(tn,f);else br=Math.max(br,f)}}
 TUN+=(tn-TUN)*.08;BRG+=(br-BRG)*.2}

/* ---------- TEROWONGAN ---------- */
const TIH=84;
function domeH(X,m0,m1,mH,sd){const t=Math.max(0,Math.min(1,(X-m0)/(m1-m0)));return Math.pow(Math.sin(Math.PI*t),.5)*mH*(.9+.1*Math.sin(t*11+sd))}
function domeP(m0,m1,gy,mH,sd){const st=14*u,xa=Math.max(m0,-40),xb=Math.min(m1,W+40),X0=m0+Math.ceil((xa-m0)/st)*st;x.beginPath();x.moveTo(xa,gy+4*u-domeH(xa,m0,m1,mH,sd));for(let X=X0;X<xb;X+=st)x.lineTo(X,gy+4*u-domeH(X,m0,m1,mH,sd));x.lineTo(xb,gy+4*u-domeH(xb,m0,m1,mH,sd));x.lineTo(xb,gy+4*u);x.lineTo(xa,gy+4*u);x.closePath()}
function domeFill(m0,m1,gy,mH,sd,c){c=c||TSTY[0].h;const g=x.createLinearGradient(0,gy-mH,0,gy+4*u);g.addColorStop(0,c[0]);g.addColorStop(.4,c[1]);g.addColorStop(1,c[2]);domeP(m0,m1,gy,mH,sd);x.fillStyle=g;x.fill()}
function tunBack(q,gy,P,cam){const px0=q.x*P-cam,px1=(q.x+q.w)*P-cam;if(px1<-150*u||px0>W+150*u)return;
 const m0=px0-90*u,m1=px1+90*u,mH=160*u,ih=TIH*u;
 const sy=q.sy|0,TS=TSTY[sy];if(!TS.gal){domeFill(m0,m1,gy,mH,q.x,TS.h);x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1.5;x.stroke()}
 for(const row of TS.gal?[]:[1,.62]){for(let X=m0+20*u,i=0;X<m1-10*u;X+=32*u,i++){if(X<-40||X>W+40)continue;
  const by=gy+4*u-domeH(X,m0,m1,mH,q.x)*row;if(by>gy-ih-10*u)continue;const r2=(9+hs(i+q.x+row*9)*8)*u;
  x.fillStyle=hs(i+q.x*2+row)<.5?TS.b[0]:TS.b[1];x.beginPath();x.ellipse(X,by+2*u,r2*1.2,r2,0,Math.PI,0);x.fill()}}
 /* bagian dalam terowongan */
 const g=x.createLinearGradient(0,gy-ih,0,gy+4*u);g.addColorStop(0,'#04060a');g.addColorStop(1,'#222a31');if(TS.gal){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(px0,gy-ih,px1-px0,ih+6*u)}else{x.fillStyle=g;x.fillRect(px0,gy-ih,px1-px0,ih+6*u)}
 x.fillStyle='rgba(255,255,255,.045)';for(let X=px0+30*u+Math.max(0,Math.floor((-px0-100)/(64*u)))*64*u;X<px1&&X<W+10;X+=64*u)x.fillRect(X,gy-ih,3*u,ih);
 x.fillStyle='#5a4b3c';x.fillRect(px0,gy-LANEY*u,px1-px0,4.5*u);x.fillStyle='#aab4ba';x.fillRect(px0,gy-LANEY*u,px1-px0,1.4*u);
 if(q.stn){const n=Math.max(2,Math.round((px1-px0)/(300*u)));for(let i=0;i<n;i++){const X=px0+(px1-px0)*(i+.5)/n;if(X<-90*u||X>W+90*u)continue;x.fillStyle='#37474f';x.fillRect(X-52*u,gy-ih+6*u,104*u,19*u);x.fillStyle='#0d47a1';x.fillRect(X-50*u,gy-ih+8*u,100*u,15*u);x.fillStyle='#fff';x.textAlign='center';x.font='bold '+8*u+'px sans-serif';x.fillText(q.nm.toUpperCase(),X,gy-ih+19*u)}
  /* ubin dinding & garis kuning peron */
  x.fillStyle='rgba(255,255,255,.1)';x.fillRect(px0,gy-ih+30*u,px1-px0,26*u);x.fillStyle='rgba(255,214,0,.55)';x.fillRect(px0,gy-5*u,px1-px0,1.6*u)}}
function tunFront(q,gy,P,cam){const px0=q.x*P-cam,px1=(q.x+q.w)*P-cam;if(px1<-150*u||px0>W+150*u)return;
 const m0=px0-90*u,m1=px1+90*u,mH=160*u,ih=TIH*u,tw=px1-px0+50*u,f=Math.min(.45,70*u/tw),sy=q.sy|0,TS=TSTY[sy];
 /* kereta jadi gelap saat masuk terowongan */
 let g=x.createLinearGradient(px0-25*u,0,px1+25*u,0);g.addColorStop(0,'rgba(0,0,14,0)');g.addColorStop(f,'rgba(0,0,14,.55)');g.addColorStop(1-f,'rgba(0,0,14,.55)');g.addColorStop(1,'rgba(0,0,14,0)');
 x.fillStyle=g;x.fillRect(px0-25*u,gy-ih,tw,ih+10*u);
 /* lampu terowongan */
 for(let X=px0+40*u;X<px1-20*u;X+=80*u){if(X<-60||X>W+60)continue;x.fillStyle=TS.lamp;x.fillRect(X-6*u,gy-ih+2*u,12*u,2.6*u);
  x.save();x.globalCompositeOperation='lighter';const rg=x.createRadialGradient(X,gy-ih+4*u,0,X,gy-ih+4*u,46*u);rg.addColorStop(0,'rgba(255,225,150,.32)');rg.addColorStop(1,'rgba(255,225,150,0)');x.fillStyle=rg;x.fillRect(X-50*u,gy-ih,100*u,70*u);x.restore()}
 /* atap batu menutup asap & pantograf */
 if(TS.gal)galRoof(px0,px1,gy,ih);else{x.save();x.beginPath();x.rect(px0,gy-400*u,px1-px0,400*u-ih);x.clip();domeFill(m0,m1,gy,mH,q.x,TS.h);x.restore()}
 x.fillStyle='#8a8f93';x.fillRect(px0-9*u,gy-ih-5*u,px1-px0+18*u,5*u);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(px0-9*u,gy-ih-5*u,px1-px0+18*u,1.4*u);
 /* gerbang batu di kedua ujung */
 tunGate(sy,px0,px1,gy,ih);
 /* papan nama */
 if(px0>-300*u&&px0<W+60*u){const bw=150*u;x.fillStyle=TS.bd;x.fillRect(px0+8*u,gy-ih-34*u,bw,22*u);x.strokeStyle='#fff';x.lineWidth=1.5*u;x.strokeRect(px0+8*u,gy-ih-34*u,bw,22*u);
  x.fillStyle='#fff';x.textAlign='center';x.font='bold '+6.5*u+'px sans-serif';x.fillText(q.stn?'STASIUN BAWAH TANAH':'TEROWONGAN '+q.nm.toUpperCase(),px0+8*u+bw/2,gy-ih-24*u);x.font=6*u+'px sans-serif';x.fillText(q.stn?q.nm.toUpperCase():q.w+' meter',px0+8*u+bw/2,gy-ih-16*u)}}

/* ---------- JEMBATAN ---------- */
function brgBack(q,gy,P,cam){const bx0=q.x*P-cam,bx1=(q.x+q.w)*P-cam;if(bx1<-60*u||bx0>W+60*u)return;
 /* sungai di belakang rel */
 let g=x.createLinearGradient(0,gy-12*u,0,gy);g.addColorStop(0,'#6ab7d6');g.addColorStop(1,'#3d9bc2');x.fillStyle=g;x.fillRect(bx0,gy-12*u,bx1-bx0,12*u+1);
 x.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<8;i++){const X=bx0+(((hs(i+q.x)*(bx1-bx0)+tm*14)%(bx1-bx0)+(bx1-bx0))%(bx1-bx0));x.fillRect(X,gy-10*u+hs(i+4)*8*u,Math.min(18*u,bx1-X),1.2*u)}
 brgTop(q,bx0,bx1,gy)}
function brgWater(gy,P,cam){for(const q of G.r.sc||[]){if(q.k!='brg')continue;const bx0=q.x*P-cam,bx1=(q.x+q.w)*P-cam;if(bx1<-60*u||bx0>W+60*u)continue;
  const L=bx1-bx0,g=x.createLinearGradient(0,gy,0,H);g.addColorStop(0,'#3d9bc2');g.addColorStop(.5,'#1f6f98');g.addColorStop(1,'#144a6a');x.fillStyle=g;x.fillRect(bx0,gy,L,H-gy+2);
  x.fillStyle='rgba(255,255,255,.24)';for(let i=0;i<16;i++){const yy=gy+8*u+hs(i+q.x)*(H-gy-16*u),X=bx0+(((hs(i+3+q.x)*L+tm*(16+i*2))%L)+L)%L;x.fillRect(X,yy,Math.min((16+hs(i)*28)*u,bx1-X),1.4*u)}
  /* tepi sungai */
  x.fillStyle='#8a8070';x.fillRect(bx0-9*u,gy,9*u,H-gy+2);x.fillRect(bx1,gy,9*u,H-gy+2);x.fillStyle='#b3a994';x.fillRect(bx0-9*u,gy,2*u,H-gy+2);x.fillRect(bx1,gy,2*u,H-gy+2);
  /* pilar jembatan */
  const sy=q.sy|0;if(sy==3)viaPiers(bx0,bx1,gy);else if(sy==2||sy==4)pylonPiers(sy,bx0,bx1,gy);else{const n=Math.max(1,Math.round(L/(150*u)));for(let i=1;i<=n;i++){const X=bx0+L*i/(n+1);if(X<-30||X>W+30)continue;
   const pg=x.createLinearGradient(X-7*u,0,X+7*u,0);pg.addColorStop(0,'#cfd3d6');pg.addColorStop(1,'#7d8387');x.fillStyle=pg;x.fillRect(X-7*u,gy+14*u,14*u,70*u);
   x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(X,gy+72*u,16*u,3*u,0,0,7);x.fill();x.fillStyle='rgba(0,0,0,.18)';x.fillRect(X-7*u,gy+60*u,14*u,2*u)}}}}
function brgHwy(gy,P,cam){const y1=gy+80*u,hh=34*u;for(const q of G.r.sc||[]){if(q.k!='brg')continue;const bx0=q.x*P-cam-9*u,bx1=(q.x+q.w)*P-cam+9*u;if(bx1<-60||bx0>W+60)continue;
  x.fillStyle='#bdbdbd';x.fillRect(bx0,y1-4*u,bx1-bx0,4*u);x.fillRect(bx0,y1+hh,bx1-bx0,4*u);x.fillStyle='#9e9e9e';for(let X=bx0;X<bx1;X+=24*u)x.fillRect(X,y1-4*u,2*u,4*u)}}
function brgDeck(gy,P,cam){for(const q of G.r.sc||[]){if(q.k!='brg')continue;const bx0=q.x*P-cam-6*u,bx1=(q.x+q.w)*P-cam+6*u;if(bx1<-60||bx0>W+60)continue;
  const sy=q.sy|0,dk=DKC[sy],lat=sy==0||sy==1||sy==5,g=x.createLinearGradient(0,gy+3*u,0,gy+16*u);g.addColorStop(0,dk[0]);g.addColorStop(1,dk[1]);x.fillStyle=g;x.fillRect(bx0,gy+3*u,bx1-bx0,13*u);
  x.strokeStyle='rgba(15,25,30,.75)';x.lineWidth=1.3*u;x.beginPath();for(let X=bx0;X<bx1&&lat;X+=16*u){if(X<-20||X>W+20)continue;x.moveTo(X,gy+5*u);x.lineTo(X+16*u,gy+15*u);x.moveTo(X+16*u,gy+5*u);x.lineTo(X,gy+15*u)}x.stroke();
  x.fillStyle='#b0bec5';x.fillRect(bx0,gy+3*u,bx1-bx0,1.6*u);x.fillStyle='#1c262b';x.fillRect(bx0,gy+14.5*u,bx1-bx0,2*u)}}
/* hook dari draw0 */
function strBack(gy,P,cam){for(const q of G.r.sc||[]){if(q.k=='tun')tunBack(q,gy,P,cam);else brgBack(q,gy,P,cam)}}
function strFront(gy,P,cam){for(const q of G.r.sc||[])if(q.k=='tun')tunFront(q,gy,P,cam)}

/* ---------- ORANG ---------- */
const SKC=['#f6d2b0','#e0ac80','#c08a5e','#8d5b3d'],TOP=['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#fb8c00','#eceff1','#00897b','#6d4c41'],
      BOT=['#263238','#37474f','#1a237e','#3e2723','#455a64'],HJB=['#f8bbd0','#ffffff','#b39ddb','#80cbc4','#ffcc80','#37474f'];
/* satu orang, tampak samping. by = kaki; s = skala; o = {d:arah, wk:fase jalan, sit, ch(anak), off(petugas), fl(bendera), vd(pedagang), sc(koper), bp(ransel)} */
function pers(X,by,s,sd,o){o=o||{};if(X<-40||X>W+40)return;
 const r=n=>hs(sd*91.7+n*7.3),ch=!!o.ch,k=ch?.68:1,sk=SKC[r(1)*4|0],tp=o.tp||TOP[r(2)*9|0],bt=o.bt||BOT[r(3)*5|0],
  hj=o.hj!=null?o.hj:r(4)<.4,pc=!hj&&!ch&&!o.off&&r(8)<.2,sw=o.wk?Math.sin(o.wk*6.28):0,sit=!!o.sit;
 x.save();x.translate(X,by);x.scale((o.d||1)*s*k,s*k);x.lineCap='round';
 x.fillStyle='rgba(0,0,0,.26)';x.beginPath();x.ellipse(0,0,7,1.8,0,0,7);x.fill();
 if(!sit&&!o.off&&(o.bp||r(5)<.28)){x.fillStyle=sh(TOP[r(9)*9|0],-.15);x.fillRect(-8,-23,5,11)}
 if(sit){x.fillStyle=bt;x.fillRect(-3,-11,10,3.4);x.fillRect(5,-11,3.2,11);x.fillStyle='#212121';x.fillRect(5,-1.6,5,1.6)}
 else if(hj&&!ch){x.fillStyle=bt;x.beginPath();x.moveTo(-4.2,-12);x.lineTo(4.2,-12);x.lineTo(5.4,-1.2);x.lineTo(-5.4,-1.2);x.fill();x.fillStyle='#212121';x.fillRect(-4+sw*2,-1.4,3.4,1.4);x.fillRect(.6-sw*2,-1.4,3.4,1.4)}
 else{x.fillStyle=bt;x.fillRect(-3.4+sw*2.4,-12,3.2,11);x.fillRect(.2-sw*2.4,-12,3.2,11);x.fillStyle='#212121';x.fillRect(-3.8+sw*2.4,-1.6,4.4,1.6);x.fillRect(-.2-sw*2.4,-1.6,4.4,1.6)}
 if(sit)x.translate(0,2);
 /* koper / kotak dagangan */
 if(o.sc||(!sit&&!o.off&&!o.vd&&r(6)<.3)){x.fillStyle=['#37474f','#b71c1c','#1565c0','#6d4c41'][r(7)*4|0];x.fillRect(3.2,-12,9,8);x.fillStyle='#212121';x.fillRect(5.5,-13.4,4,1.4)}
 if(o.vd){x.fillStyle='#8d6e63';x.fillRect(4,-17,12,8);x.fillStyle='#ffeb3b';x.fillRect(5,-19,3,2);x.fillStyle='#e53935';x.fillRect(9,-19.4,3,2.4);x.fillStyle='#43a047';x.fillRect(13,-19,2.4,2)}
 /* badan */
 x.fillStyle=tp;x.fillRect(-4.6,-23.5,9.2,13);
 if(o.off&&!o.ppka){x.fillStyle='#ff8f00';x.fillRect(-4.6,-22,9.2,2.6);x.fillRect(-4.6,-17,9.2,2.2)}
 if(o.vest){x.fillStyle=o.vest;x.fillRect(-4.6,-23.5,9.2,13);x.fillStyle='#fff59d';x.fillRect(-4.6,-20.2,9.2,1.2);x.fillRect(-4.6,-15.6,9.2,1.2);x.fillStyle='#263238';x.fillRect(-.6,-23.5,1.2,13)}
 if(o.ppka){x.fillStyle='#ffd54f';x.fillRect(-4.6,-23.5,3,1.3);x.fillRect(1.6,-23.5,3,1.3);x.fillStyle='#b71c1c';x.fillRect(-4.6,-18,9.2,1.6);x.fillStyle='#263238';x.fillRect(-.5,-22.5,1,5.5)}
 if(o.rad){x.fillStyle='#111';x.fillRect(1.6,-21,2.2,3.4);x.fillStyle='#78909c';x.fillRect(2.4,-22.4,.6,1.4)}
 /* lengan */
 x.strokeStyle=tp;x.lineWidth=2.8;
 x.beginPath();x.moveTo(-3.8,-21.5);if(o.wh)x.lineTo(1.2,-26.2);else x.lineTo(-4.4+sw*3,-13.5);x.stroke();
 if(o.fl){x.beginPath();x.moveTo(3.8,-21.5);x.lineTo(7.4,-29);x.stroke();x.strokeStyle='#78909c';x.lineWidth=1;x.beginPath();x.moveTo(7.4,-29);x.lineTo(7.4,-41);x.stroke();x.fillStyle=typeof o.fl=='string'?o.fl:'#43a047';const fw=Math.sin(tm*7)*1.3;x.beginPath();x.moveTo(7.4,-41);x.lineTo(15.4,-41+fw);x.lineTo(15.4,-35.5+fw);x.lineTo(7.4,-35.5);x.fill()}
 else if(o.up){x.beginPath();x.moveTo(3.8,-21.5);x.lineTo(6.8,-30.5+Math.sin(tm*5)*1.2);x.stroke()}
 else{x.beginPath();x.moveTo(3.8,-21.5);x.lineTo(4.4-sw*3,-13.5);x.stroke()}
 x.fillStyle=sk;x.beginPath();x.arc(o.wh?1.2:-4.4+sw*3,o.wh?-26.2:-13,1.5,0,7);x.fill();if(o.up){x.beginPath();x.arc(6.8,-31.4+Math.sin(tm*5)*1.2,1.8,0,7);x.fill()}else if(!o.fl){x.beginPath();x.arc(4.4-sw*3,-13,1.5,0,7);x.fill()}
 if(o.broom){x.strokeStyle='#8d6e63';x.lineWidth=1.2;const bs=Math.sin(tm*4)*3;x.beginPath();x.moveTo(5+bs,-24);x.lineTo(7+bs*.3,-1);x.stroke();x.fillStyle='#fbc02d';x.fillRect(4+bs*.4,-3.2,6,3.2)}
 /* kepala */
 x.fillStyle=sk;x.beginPath();x.arc(0,-28,4.1,0,7);x.fill();
 if(hj){x.fillStyle=HJB[r(10)*6|0];x.beginPath();x.arc(0,-28.2,4.9,Math.PI*.95,Math.PI*2.05);x.lineTo(5.2,-21.8);x.lineTo(-5.2,-21.8);x.closePath();x.fill();x.fillStyle=sk;x.beginPath();x.ellipse(.9,-27.4,2.7,3.1,0,0,7);x.fill()}
 else{x.fillStyle=o.hair||'#1c1410';x.beginPath();x.arc(0,-28.4,4.3,Math.PI,0);x.fill();x.fillRect(-4.3,-28.6,2.2,2.6)}
 if(pc){x.fillStyle='#111';x.fillRect(-3.9,-33.4,7.8,2.8)}
 if(o.cap){x.fillStyle=o.cap;x.fillRect(-4.6,-33.6,9.2,3.4);x.fillRect(-1,-31,7,1.4);if(o.band){x.fillStyle=o.band;x.fillRect(-4.6,-31.6,9.2,.9);x.fillRect(-1,-32.4,2,1.1)}}
 if(o.wh){x.fillStyle='#cfd8dc';x.fillRect(1.6,-27.6,3.4,1.9);x.fillStyle='#78909c';x.fillRect(1.6,-26.2,3.4,.6);x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=.7;for(let i=0;i<3;i++){const q=(tm*2.2+i/3)%1;x.globalAlpha=1-q;x.beginPath();x.arc(5,-26.7,2+q*7,-.9,.9);x.stroke()}x.globalAlpha=1}
 if(o.tag){x.save();x.scale(o.d||1,1);x.font='bold 6.4px sans-serif';x.textAlign='center';const tw=x.measureText(o.tag).width+5;x.fillStyle='rgba(15,25,40,.82)';x.fillRect(-tw/2,-45.5,tw,8.4);x.fillStyle=o.tc||'#ffd54f';x.fillText(o.tag,0,-39);x.restore()}
 x.restore()}
function bench(X,by,s){if(X<-60||X>W+60)return;x.save();x.translate(X,by);x.scale(s,s);x.fillStyle='#37474f';x.fillRect(-14,-9,2,9);x.fillRect(12,-9,2,9);x.fillStyle='#8d6e63';x.fillRect(-16,-10.6,32,3);
 x.fillStyle='#6d4c41';x.fillRect(-16,-21,32,2.4);x.fillRect(-16,-16,32,2.4);x.fillRect(-14,-21,1.8,10.4);x.fillRect(12,-21,1.8,10.4);x.restore()}
function kiosk(X,by,s,col,txt){if(X<-90||X>W+90)return;x.save();x.translate(X,by);x.scale(s,s);
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,26,3,0,0,7);x.fill();
 x.fillStyle=col;x.fillRect(-22,-27,44,27);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-22,-8,44,8);x.fillStyle='#ffe0b2';x.fillRect(-18,-21,24,10);x.fillStyle='#37474f';x.fillRect(-18,-12,24,2.4);
 [['#ffeb3b',-16],['#e53935',-11],['#43a047',-6],['#1e88e5',-1]].forEach(q=>{x.fillStyle=q[0];x.fillRect(q[1],-19,3.6,6)});
 for(let i=0;i<8;i++){x.fillStyle=i%2?'#fff':'#c62828';x.beginPath();x.moveTo(-26+i*6.5,-27);x.lineTo(-19.5+i*6.5,-27);x.lineTo(-21+i*6.5,-21);x.lineTo(-27.5+i*6.5,-21);x.fill()}
 x.fillStyle='#fff';x.font='bold 6px sans-serif';x.textAlign='center';x.fillText(txt,12,-14);x.restore()}
function troli(X,by,s,sd){if(X<-60||X>W+60)return;x.save();x.translate(X,by);x.scale(s,s);x.fillStyle='#455a64';x.fillRect(-14,-9,28,2.6);x.fillRect(-14,-24,2,16);x.fillStyle='#212121';x.beginPath();x.arc(-9,-3.4,3,0,7);x.arc(9,-3.4,3,0,7);x.fill();
 [['#b71c1c',-12,-18,12,9],['#1565c0',1,-16,11,7],['#6d4c41',-9,-25,13,7]].forEach(q=>{x.fillStyle=q[0];x.fillRect(q[1],q[2],q[3],q[4])});x.restore()}
function lampP(X,by){if(X<-30||X>W+30)return;x.fillStyle='#455a64';x.fillRect(X-1*u,by-52*u,2*u,52*u);x.fillRect(X-1*u,by-52*u,9*u,2*u);x.fillStyle=TD()==2?'#fff59d':'#cfd8dc';x.beginPath();x.arc(X+8*u,by-49*u,2.8*u,0,7);x.fill();if(TD()==2)puff(X+8*u,by-48*u,26*u,.4,'255,235,150')}

/* ---------- PARKIRAN: mobil, angkot, truk, bus, motor ---------- */
function stLot(s,px,gy,P){const w=SP*P,y0=gy+27*u,y1=gy+76*u,r=n=>hs(s.x*.137+n*5.3);
 x.fillStyle='#cfc8ba';x.fillRect(px,gy+21*u,w,6*u);x.fillStyle='#a39a8b';x.fillRect(px,gy+26*u,w,1.5*u);
 const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#5b6167');g.addColorStop(1,'#3b4046');x.fillStyle=g;x.fillRect(px+w*.03,y0+1.5*u,w*.94,y1-y0);x.fillStyle='#e0e0e0';x.fillRect(px+w*.03,y1-1.5*u,w*.94,1.5*u);
 [[gy+48*u,.78,74],[gy+71*u,.95,88]].forEach((row,ri)=>{const pitch=row[2]*u,n=Math.floor(w*.94/pitch);
  for(let i=0;i<n;i++){const X0=px+w*.03+i*pitch,cx=X0+pitch/2;if(cx<-90||cx>W+90)continue;
   x.fillStyle='rgba(255,255,255,.55)';x.fillRect(X0,row[0]-15*u,1.3*u,15*u);
   const q=r(ri*100+i);if(q<.3)continue;
   const ty=q<.46?'car':q<.58?'ang':q<.7?'mtr':q<.82?'trk':q<.92?'bus':'car';
   sveh(cx,row[0]-2*u,row[1]*u,ty,PAL[(r(ri*100+i+50)*7)|0],r(ri*100+i+70)<.5?1:-1)}});
 for(let j=0;j<4;j++)lampP(px+w*(.1+.27*j),gy+27*u);
 /* rambu parkir */
 const sx=px+w*.035;if(sx>-40&&sx<W+40){x.fillStyle='#78909c';x.fillRect(sx-1*u,gy-4*u,2*u,31*u);x.fillStyle='#1565c0';x.fillRect(sx-9*u,gy-22*u,18*u,18*u);x.fillStyle='#fff';x.font='bold '+14*u+'px sans-serif';x.textAlign='center';x.fillText('P',sx,gy-8*u)}}

/* ---------- ORANG DI PERON ---------- */
const tri=t=>{const p=((t%2)+2)%2;return p<1?p:2-p};
function stPeople(s,px,gy,P){const w=SP*P,r=n=>hs(s.x*.173+n*3.7),sc=u*.95,cur=s===G.r.st[G.ni-1]&&G.dw>0,FT=frtTrain(),wb=cur&&s.wst&&(s.wt||0)<(s.wd||2.6),mx=px+w*.9886,tlp=trLw(TR[S.sel])*u;
 /* bangku + penumpang duduk, warung, troli kuli */
 for(let i=0;i<3;i++){const X=px+w*(.13+i*.3+r(i+50)*.05);bench(X,gy+17*u,sc);
  if(r(i+60)<.7)pers(X-7*u,gy+17.5*u,sc,r(i+70),{sit:1,d:1});if(r(i+80)<.55)pers(X+7*u,gy+17.5*u,sc,r(i+90),{sit:1,d:-1})}
 kiosk(px+w*.5,gy+19*u,sc,'#c62828','WARUNG');
 troli(px+w*.7,gy+19*u,sc);pers(px+w*.7+22*u,gy+19*u,sc,.58,{tp:'#ff6f00',d:-1,wk:0,bp:0,hj:false});
 /* penumpang menunggu (dua baris supaya ada kesan kedalaman) */
 const nW=12;
 for(let pass=0;pass<2;pass++)for(let i=0;i<(FT?0:nW);i++){const ps=r(i+2)<.5?0:1;if(ps!=pass)continue;
  const grp=i>0&&i%2==1&&r(i+30)<.7;let X=px+w*(.05+.9*r(i*2+1));if(grp)X=px+w*(.05+.9*r((i-1)*2+1))+(i%4<2?15:-15)*u;
  let by=gy+(ps?19.5:14.5)*u,al=1;const d=grp?(i%4<2?-1:1):(r(i+9)<.5?1:-1);
  if(s.done){if(i<3&&!cur){/* sisa orang yang tidak naik */}
   else if(!cur)continue;else if(i>=3){const q=(3-G.dw)-(i-3)/9*2.3;if(q>.5)continue;if(q>0){al=1-q/.5;by-=q/.5*8*u}}}
  if(X<-40||X>W+40)continue;x.globalAlpha=al;pers(X,by+Math.sin(tm*1.6+i)*.3*u,sc*(ps?1.04:.94),r(i+11),{d,ch:r(i+13)<.16,bp:r(i+15)<.3,sc:r(i+17)<.35});x.globalAlpha=1}
 /* penumpang yang turun berjalan menuju pintu keluar */
 if(!FT&&s.arr!=null){const t=tm-s.arr;if(t<16)for(let i=0;i<9;i++){const t0=.6+i*.28;if(t<t0)continue;const X=mx-(.08+.84*r(i+40))*tlp-(t-t0)*32*u;if(X<px+w*.03)continue;
  pers(X,gy+(i%2?18.5:15)*u,sc,r(i+41),{d:-1,wk:tm*1.5+i,ch:r(i+42)<.15,sc:r(i+43)<.5,bp:r(i+44)<.3})}}
 if(FT)cargoOps(s,px,gy,P,cur,mx,tlp,w,sc);
 /* petugas dengan bendera, pedagang asongan, satpam */
 /* petugas PPKA, pengawas peron (Polsuska), petugas naik-turun penumpang, kebersihan & satpam */
 const dd=s.x+SP-5-G.pos,appr=!s.done&&dd<1600&&dd>-40;
 /* PPKA di tiang STOP: semboyan merah saat kereta berhenti, hijau saat boleh berangkat */
 pers(px+w*.972,gy+19.5*u,sc,.31,{off:1,ppka:1,tp:'#f4f6f7',bt:'#1a2a4a',cap:'#d32f2f',band:'#ffd54f',fl:wb?'#43a047':(cur&&G.dw>0)?'#e53935':'#43a047',wh:wb,d:-1,hj:false,hair:'#222',tag:'PPKA',rad:1});
 /* PPKA kedua di depan ruang PPKA */
 pers(px+w*.3+34*u,gy+19.5*u,sc,.67,{off:1,ppka:1,tp:'#f4f6f7',bt:'#1a2a4a',cap:'#d32f2f',band:'#ffd54f',d:-1,hj:false,hair:'#222',rad:1});
 /* satpam */
 pers(px+w*.06,gy+19.5*u,sc,.44,{off:1,tp:'#33691e',bt:'#2e3b24',cap:'#2e3b24',d:1,hj:false,tag:'SATPAM',tc:'#c5e1a5',rad:1});
 /* pengawas peron / Polsuska: berpatroli di garis kuning; saat kereta mendekat berdiri sambil memberi isyarat "mundur" */
 [[.04,.42,.011,'POLSUSKA'],[.40,.78,.009,'PENGAWAS'],[.58,.96,.013,null]].forEach((q,n)=>{const ph=tm*q[2]+r(150+n)*2,tt=tri(ph),dr=(((ph%2)+2)%2)<1?1:-1,
  X=appr?px+w*(q[0]+(q[1]-q[0])*(.3+.4*n/2)):px+w*(q[0]+(q[1]-q[0])*tt);
  pers(X,gy+11.5*u,sc,.2+n*.17,{off:1,vest:'#ff8f00',tp:'#1a2a4a',bt:'#1a2a4a',cap:'#1a2a4a',hj:false,hair:'#222',d:appr?(n%2?-1:1):dr,up:appr,wk:appr?0:tm*1.4+n,tag:q[3],rad:1,tc:'#ffcc80'})});
 /* petugas yang membantu penumpang naik/turun saat kereta berhenti */
 if(cur){for(let i=0;i<4;i++)pers(mx-(.1+.23*i)*tlp,gy+12.5*u,sc,.3+i*.11,{off:1,vest:'#1565c0',tp:'#0d2f66',bt:'#0d2f66',cap:'#0d2f66',hj:false,d:i%2?1:-1,up:i!=2,tag:i==0?'PETUGAS':null,rad:i==1})}
 /* petugas kebersihan menyapu peron */
 {const ph=tm*.006+r(160);pers(px+w*(.16+.22*tri(ph)),gy+15*u,sc,.91,{off:1,tp:'#ff6f00',bt:'#37474f',cap:'#ff6f00',broom:1,hj:false,d:(((ph%2)+2)%2)<1?1:-1,wk:tm*.9})}

 {const ph=tm*.018+r(120),X=px+w*(.2+.55*tri(ph)),d=(((ph%2)+2)%2)<1?1:-1;pers(X,gy+16.5*u,sc,.77,{vd:1,tp:'#ffeb3b',d,wk:tm*1.3,hj:false,cap:'#e53935'})}
 /* pejalan kaki di trotoar */
 for(let i=0;i<4;i++){const ph=tm*(.02+.02*r(i+130))+r(i+121),X=px+w*(.06+.88*tri(ph)),d=(((ph%2)+2)%2)<1?1:-1;
  pers(X,gy+25*u,sc,r(i+122),{wk:tm*1.2+i,d,sc:i%2==0,bp:i==1,ch:i==3})}}
function stDeco(s,px,gy,P,cam){if(s.cv!='u'){stLot(s,px,gy,P);stGarden(s,px,gy,P)}stPeople(s,px,gy,P);stProps(s,px,gy,P);stGlow(s,px,gy,P)}
/* ---------- PERCANTIK STASIUN ---------- */
/* lapisan belakang: motif batik kawung di fasia kanopi, rumbai hias, tanaman gantung, pengeras suara, plat KM stasiun */
function stBeauty(s,px,gy,P,w,cx,pl){const x0=px-6*u,ww=w+12*u,a0=Math.max(x0,-30),a1=Math.min(x0+ww,W+30),kw=7*u,cn=PL[pl][2];
 x.fillStyle='rgba(255,213,79,.6)';for(let X=x0+Math.ceil((a0-x0)/kw)*kw;X<a1;X+=kw){x.beginPath();x.moveTo(X,gy-83.2*u);x.lineTo(X+kw*.3,gy-80.5*u);x.lineTo(X,gy-77.8*u);x.lineTo(X-kw*.3,gy-80.5*u);x.fill()}
 x.fillStyle=sh(cn,-.1);for(let X=x0+Math.ceil((a0-x0)/(6*u))*6*u;X<a1;X+=6*u){x.beginPath();x.moveTo(X,gy-77*u);x.lineTo(X+6*u,gy-77*u);x.lineTo(X+3*u,gy-73.6*u);x.fill()}
 [.1,.44,.56,.9].forEach((q,i)=>{const X=px+w*q;if(X<-30||X>W+30)return;const sw=Math.sin(tm*1.1+i*1.7)*.8*u;x.strokeStyle='#455a64';x.lineWidth=.6*u;x.beginPath();x.moveTo(X-2.4*u,gy-75*u);x.lineTo(X+sw-2*u,gy-68*u);x.moveTo(X+2.4*u,gy-75*u);x.lineTo(X+sw+2*u,gy-68*u);x.stroke();
  x.fillStyle='#bf6b3a';x.beginPath();x.arc(X+sw,gy-68*u,3*u,0,Math.PI);x.fill();x.strokeStyle='#388e3c';x.lineWidth=1*u;
  for(let k=-2;k<=2;k++){x.beginPath();x.moveTo(X+sw+k*1.3*u,gy-69*u);x.quadraticCurveTo(X+sw+k*2.6*u,gy-66*u,X+sw+k*3*u,gy-62.5*u-Math.abs(k)*.6*u);x.stroke()}
  x.fillStyle=i%2?'#ec407a':'#ffb300';[-2.5,0,2.5].forEach(k=>{x.beginPath();x.arc(X+sw+k*u,gy-70*u,.9*u,0,7);x.fill()})});
 const sp=window.speechSynthesis&&speechSynthesis.speaking;
 [.3,.7].forEach(q=>{const X=px+w*q+4*u;if(X<-30||X>W+30)return;x.fillStyle='#263238';x.beginPath();x.moveTo(X,gy-76*u);x.lineTo(X+5*u,gy-78.6*u);x.lineTo(X+5*u,gy-73.4*u);x.fill();x.fillRect(X-2.4*u,gy-77.2*u,2.4*u,2.4*u);
  if(sp){x.strokeStyle='#fff59d';x.lineWidth=.8*u;for(let i=0;i<3;i++){const p=(tm*1.8+i/3)%1;x.globalAlpha=(1-p)*.7;x.beginPath();x.arc(X+5*u,gy-76*u,(1.5+p*7)*u,-.9,.9);x.stroke()}x.globalAlpha=1}});
 const km=Math.floor(hs(s.x*.11)*180)+10,mt=String(Math.floor(hs(s.x*.29)*9)*100).padStart(3,'0'),tx='KM '+km+'+'+mt+'  •  +'+(Math.floor(hs(s.x*.37)*80)+2)+' m';
 x.fillStyle='#fafafa';x.beginPath();x.roundRect(cx-44*u,gy-50.5*u,88*u,7*u,1.6*u);x.fill();x.strokeStyle=BD[pl];x.lineWidth=.8*u;x.stroke();x.fillStyle=BD[pl];x.font='bold '+4.2*u+'px monospace';x.textAlign='center';x.fillText(tx,cx,gy-45.6*u)}
/* lapisan depan: pagar tanaman & semak berbunga di tepi peron */
function stGarden(s,px,gy,P){const w=SP*P,r=n=>hs(s.x*.211+n*4.7),st=15*u,FC=['#ec407a','#ffb300','#ef5350','#fff176'];
 for(let X=px+w*.06,i=0;X<px+w*.965;X+=st,i++){if(X<-30||X>W+30)continue;const by=gy+25.4*u,h=(4.2+r(i)*2.2)*u;
  x.fillStyle='#1b5e20';x.beginPath();x.arc(X,by,h*1.1,Math.PI,0);x.fill();x.fillStyle='#2e7d32';x.beginPath();x.arc(X-1.6*u,by-.6*u,h*.85,Math.PI,0);x.fill();x.fillStyle='#43a047';x.beginPath();x.arc(X+1.8*u,by-1*u,h*.55,Math.PI,0);x.fill();
  x.fillStyle=FC[(r(i+9)*4)|0];for(let k=0;k<4;k++){x.beginPath();x.arc(X+(r(i*4+k+20)-.5)*h*1.6,by-(.25+r(i*4+k+30)*.55)*h,.8*u,0,7);x.fill()}}}
/* cahaya lampu peron saat senja & malam */
function stGlow(s,px,gy,P){const n=TD();if(n==0)return;const w=SP*P,a=n==2?.3:.14;x.save();x.globalCompositeOperation='lighter';
 for(let i=0;i<4;i++){const lx=px+w*(.12+i*.25)+1*u;if(lx<-90||lx>W+90)continue;const g=x.createRadialGradient(lx,gy+9*u,0,lx,gy+9*u,64*u);g.addColorStop(0,'rgba(255,224,130,'+a+')');g.addColorStop(1,'rgba(255,224,130,0)');x.fillStyle=g;x.beginPath();x.ellipse(lx,gy+11*u,64*u,18*u,0,0,7);x.fill()}x.restore()}

/* ---------- PERBAIKAN TAMPILAN STASIUN ---------- */
function flagID(X,Y,s){if(X<-40||X>W+40)return;const h=46*s,wv=Math.sin(tm*3+X*.01)*1.8*s,fw=24*s,fh=14*s;
 x.fillStyle='#546e7a';x.fillRect(X-1*s,Y-h,2*s,h);x.fillStyle='#ffd54f';x.beginPath();x.arc(X,Y-h-1*s,2*s,0,7);x.fill();
 const tp=Y-h+1*s;x.fillStyle='#e53935';x.beginPath();x.moveTo(X+1*s,tp);x.quadraticCurveTo(X+fw*.5,tp+wv,X+fw,tp+wv*.5);x.lineTo(X+fw,tp+fh/2+wv*.5);x.quadraticCurveTo(X+fw*.5,tp+fh/2+wv,X+1*s,tp+fh/2);x.fill();
 x.fillStyle='#fafafa';x.beginPath();x.moveTo(X+1*s,tp+fh/2);x.quadraticCurveTo(X+fw*.5,tp+fh/2+wv,X+fw,tp+fh/2+wv*.5);x.lineTo(X+fw,tp+fh+wv*.5);x.quadraticCurveTo(X+fw*.5,tp+fh+wv,X+1*s,tp+fh);x.fill()}
function stPlat(s,px,gy,P,cam){const w=SP*P,y0=gy+4*u,x0=Math.max(px,-20),x1=Math.min(px+w,W+20);
 const g=x.createLinearGradient(0,y0,0,gy+21*u);g.addColorStop(0,'#dfe5e8');g.addColorStop(.75,'#bcc7cd');g.addColorStop(1,'#8e9ba3');x.fillStyle=g;x.fillRect(px,y0,w,17*u);
 x.fillStyle='rgba(0,0,0,.07)';const tw=24*u;for(let X=px+Math.ceil((x0-px)/tw)*tw;X<x1;X+=tw)x.fillRect(X,y0+4*u,1*u,15.5*u);x.fillRect(x0,gy+13*u,x1-x0,.8*u);
 x.fillStyle='#ffd600';x.fillRect(px,y0,w,3.2*u);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(px,y0+3.2*u,w,.8*u);
 x.fillStyle='#b89600';const st=5*u;for(let X=px+Math.ceil((x0-px)/st)*st;X<x1;X+=st){x.beginPath();x.arc(X,y0+1.6*u,.9*u,0,7);x.fill()}
 x.fillStyle='rgba(60,70,75,.5)';x.font='bold '+3.8*u+'px sans-serif';x.textAlign='center';const sp=330*u;for(let X=px+sp*.5;X<px+w;X+=sp){if(X>-80&&X<W+80)x.fillText('AWAS! JANGAN MELEWATI GARIS KUNING',X,y0+9.2*u)}
 x.fillStyle='#78909c';x.fillRect(px,gy+19.6*u,w,1.4*u);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(px,gy+21*u,w,1.2*u)}
function stCanopy(px,gy,w,cn){const x0=px-6*u,ww=w+12*u,g=x.createLinearGradient(0,gy-94*u,0,gy-84*u);g.addColorStop(0,'#eceff1');g.addColorStop(1,'#b0bec5');x.fillStyle=g;x.beginPath();x.moveTo(x0-4*u,gy-84*u);x.lineTo(x0+4*u,gy-94*u);x.lineTo(x0+ww-4*u,gy-94*u);x.lineTo(x0+ww+4*u,gy-84*u);x.closePath();x.fill();
 x.fillStyle='rgba(0,0,0,.12)';const a0=Math.max(x0,-20),a1=Math.min(x0+ww,W+20),st=9*u;for(let X=x0+Math.ceil((a0-x0)/st)*st;X<a1;X+=st)x.fillRect(X,gy-94*u,1.2*u,10*u);
 const f2=x.createLinearGradient(0,gy-84*u,0,gy-77*u);f2.addColorStop(0,sh(cn,.15));f2.addColorStop(1,sh(cn,-.15));x.fillStyle=f2;x.fillRect(x0,gy-84*u,ww,7*u);x.fillStyle='rgba(255,255,255,.55)';x.fillRect(x0,gy-84*u,ww,.9*u);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(x0,gy-77*u,ww,2.2*u)}
/* jam peron gantung (menunjukkan waktu sebenarnya) */
function stClock(X,gy){if(X<-30||X>W+30)return;const cy=gy-57*u,d=new Date(),m=d.getMinutes()+d.getSeconds()/60,h=(d.getHours()%12)+m/60,ln=(a,l)=>{x.moveTo(X,cy);x.lineTo(X+Math.sin(a)*l,cy-Math.cos(a)*l)};
 x.fillStyle='#455a64';x.fillRect(X-.6*u,gy-77*u,1.2*u,13*u);x.fillStyle='#263238';x.beginPath();x.arc(X,cy,7.6*u,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X,cy,6.4*u,0,7);x.fill();
 x.strokeStyle='#90a4ae';x.lineWidth=.6*u;for(let i=0;i<12;i++){const a=i/12*6.283;x.beginPath();x.moveTo(X+Math.sin(a)*5.2*u,cy-Math.cos(a)*5.2*u);x.lineTo(X+Math.sin(a)*6*u,cy-Math.cos(a)*6*u);x.stroke()}
 x.strokeStyle='#111';x.lineWidth=1*u;x.lineCap='round';x.beginPath();ln(h/12*6.283,3.4*u);ln(m/60*6.283,5*u);x.stroke()}
/* merpati di atap kanopi: terbang saat kereta tiba */
function stPigeons(s,px,gy,w){const cur=s===G.r.st[G.ni-1]&&s.arr,fl0=cur?tm-s.arr:0;
 for(let i=0;i<7;i++){const X0=px+w*(.07+hs(s.x*.31+i*5.1)*.86);if(X0<-40||X0>W+40)continue;const ph=hs(s.x*.7+i*3.3)*6.28,fl=Math.max(0,fl0-.3-i*.12),al=Math.max(0,1-fl/3);if(al<=0)continue;
  const dir=i%2?1:-1,X=X0+dir*fl*fl*26*u,Y=gy-94*u-fl*34*u-(fl>0?Math.abs(Math.sin(fl*14+ph))*3*u:0),peck=fl<=0&&Math.sin(tm*2.4+ph)>.82;
  x.save();x.globalAlpha=al;x.translate(X,Y);x.scale(dir*u*.8,u*.8);
  x.fillStyle='#8f9aa3';x.beginPath();x.ellipse(0,-3.2,4.6,2.8,-.1,0,7);x.fill();x.fillStyle='#6d7a84';x.beginPath();x.moveTo(-3.6,-3);x.lineTo(-8,-1.6);x.lineTo(-3.6,-1.2);x.fill();
  x.fillStyle='#78909c';x.beginPath();x.arc(4.4,peck?-3.2:-6.2,1.9,0,7);x.fill();x.fillStyle='#ffb74d';x.fillRect(6,peck?-3.2:-6.4,1.8,.8);x.fillStyle='#4a148c';x.fillRect(2.8,-5,2,1);
  if(fl>0){x.strokeStyle='#b0bec5';x.lineWidth=1.6;x.beginPath();x.moveTo(-1,-4);x.lineTo(-4,-9+Math.sin(fl*30)*3);x.moveTo(1,-4);x.lineTo(-1,-10+Math.sin(fl*30)*3);x.stroke()}
  else{x.fillStyle='#37474f';x.fillRect(-1.4,-.7,.9,1.1);x.fillRect(1,-.7,.9,1.1)}
  x.restore()}}

/* ---------- STASIUN: bendera merah-putih, spanduk selamat datang, papan stasiun sebelumnya/berikutnya, panel surya, menara tangga kaca ---------- */
function stGrand(s,px,gy,P,w,cx,pl,st){const nt=TD()==2,R=G.r.st,ix=R.indexOf(s),pv=R[ix-1],nx=R[ix+1],bd=BD[pl];
 /* tiang bendera di kedua ujung peron */
 [.02,.98].forEach((q,k)=>{const X=px+w*q;if(X<-70||X>W+70)return;x.fillStyle='#90a4ae';x.fillRect(X-1*u,gy-156*u,2*u,72*u);x.fillStyle='#ffd54f';x.beginPath();x.arc(X,gy-157*u,2.2*u,0,7);x.fill();
  const fw=Math.round(26*u),fh=15*u;for(let i=0;i<fw;i+=2){const t=i/fw,wv=Math.sin(tm*4+i*.3+k)*2.4*u*t;x.fillStyle='#e53935';x.fillRect(X+1*u+i,gy-154*u+wv,2.3,fh/2);x.fillStyle='#fafafa';x.fillRect(X+1*u+i,gy-154*u+fh/2+wv,2.3,fh/2)}});
 /* spanduk di atas kanopi (kiri & kanan papan nama) */
 [[.1,.3,'SELAMAT DATANG'],[.7,.9,'HATI-HATI DI JALAN']].forEach(b=>{const X0=px+w*b[0],X1=px+w*b[1];if(X1<-20||X0>W+20)return;
  x.fillStyle='#546e7a';x.fillRect(X0,gy-104*u,1.6*u,10*u);x.fillRect(X1-1.6*u,gy-104*u,1.6*u,10*u);
  const g=x.createLinearGradient(0,gy-106*u,0,gy-97*u);g.addColorStop(0,sh(bd,.18));g.addColorStop(1,sh(bd,-.12));x.fillStyle=g;x.fillRect(X0,gy-106*u,X1-X0,9*u);x.fillStyle='#ffd54f';x.fillRect(X0,gy-106*u,X1-X0,1.1*u);x.fillRect(X0,gy-98.1*u,X1-X0,1.1*u);
  x.fillStyle='#fff';x.font='bold '+5.4*u+'px sans-serif';x.textAlign='center';x.fillText(b[2],(X0+X1)/2,gy-99.6*u);
  if(nt){x.fillStyle='rgba(255,236,150,.12)';x.fillRect(X0,gy-106*u,X1-X0,9*u)}});
 /* panel surya di atap kanopi tengah */
 {const X0=px+w*.36,X1=px+w*.64;if(X1>-20&&X0<W+20){x.fillStyle='#14304f';x.fillRect(X0,gy-98.5*u,X1-X0,4.5*u);x.strokeStyle='rgba(140,190,255,.55)';x.lineWidth=.6*u;x.beginPath();for(let X=X0;X<X1;X+=7*u){x.moveTo(X,gy-98.5*u);x.lineTo(X,gy-94*u)}x.moveTo(X0,gy-96.2*u);x.lineTo(X1,gy-96.2*u);x.stroke();
   x.fillStyle='rgba(255,255,255,.22)';x.fillRect(X0,gy-98.5*u,X1-X0,1.3*u)}}
 /* nama stasiun sebelumnya / berikutnya di papan nama */
 x.font='bold '+4.4*u+'px sans-serif';x.fillStyle='rgba(255,255,255,.88)';x.textAlign='left';if(pv&&pv.nm)x.fillText('◀ '+pv.nm,cx-76*u,gy-54.2*u);x.textAlign='right';if(nx&&nx.nm)x.fillText(nx.nm+' ▶',cx+76*u,gy-54.2*u);
 /* menara tangga kaca jembatan penyeberangan (sebagian stasiun) */
 if(st!=0&&hs(s.x*.13)>.35){const X=px+w*.93;if(X>-40&&X<W+40){const g=x.createLinearGradient(0,gy-126*u,0,gy-90*u);g.addColorStop(0,nt?'#ffe9a8':'#cfe9f6');g.addColorStop(1,nt?'#ffb74d':'#7fb3d0');x.fillStyle=g;x.fillRect(X-9*u,gy-124*u,18*u,36*u);x.strokeStyle='#37474f';x.lineWidth=1.2*u;x.strokeRect(X-9*u,gy-124*u,18*u,36*u);
   x.beginPath();x.moveTo(X-9*u,gy-106*u);x.lineTo(X+9*u,gy-106*u);x.moveTo(X,gy-124*u);x.lineTo(X,gy-88*u);x.stroke();x.fillStyle='#455a64';x.fillRect(X-11*u,gy-128*u,22*u,4.5*u);x.fillStyle='#fff';x.font='bold '+3.6*u+'px sans-serif';x.textAlign='center';x.fillText('↑ JPO',X,gy-93.5*u)}}}
function stExtra(s,px,gy,P,w,cx,pl,st){stGrand(s,px,gy,P,w,cx,pl,st);stPigeons(s,px,gy,w);stBeauty(s,px,gy,P,w,cx,pl);[.22,.78].forEach(q=>stClock(px+w*q,gy));
 /* penyangga kanopi */
 x.strokeStyle='#546e7a';x.lineWidth=1.8*u;[.06,.3,.5,.7,.94].forEach(q=>{const X=px+w*q;if(X<-40||X>W+40)return;x.beginPath();x.moveTo(X+2*u,gy-64*u);x.lineTo(X+15*u,gy-77*u);x.moveTo(X+2*u,gy-64*u);x.lineTo(X-11*u,gy-77*u);x.stroke()});
 /* papan informasi digital (LED) */
 const d=new Date(),hh=String(d.getHours()).padStart(2,'0')+(Math.floor(tm*2)%2?':':' ')+String(d.getMinutes()).padStart(2,'0');
 [[.36,0],[.64,1]].forEach(q=>{const bx=px+w*q[0];if(bx<-80||bx>W+80)return;x.strokeStyle='#37474f';x.lineWidth=1.2*u;x.beginPath();x.moveTo(bx-18*u,gy-77*u);x.lineTo(bx-18*u,gy-72*u);x.moveTo(bx+18*u,gy-77*u);x.lineTo(bx+18*u,gy-72*u);x.stroke();
  x.fillStyle='#10171b';x.fillRect(bx-23*u,gy-72*u,46*u,13*u);x.strokeStyle='#546e7a';x.lineWidth=1.4*u;x.strokeRect(bx-23*u,gy-72*u,46*u,13*u);
  x.fillStyle='#ffb300';x.font='bold '+5.4*u+'px monospace';x.textAlign='center';
  if(q[1]==0){x.fillText('JALUR '+((s.ln|0)+1),bx,gy-65.6*u);x.fillText(TR[S.sel].n.toUpperCase().slice(0,15),bx,gy-60.6*u)}else{x.fillText(hh,bx,gy-65.6*u);x.fillText('TEPAT WAKTU',bx,gy-60.6*u)}});
 /* bendera merah putih di atap bangunan */
 if(st==0)flagID(cx,gy-174*u,u*.9);else if(st==1)flagID(px+w*.88,gy-106*u,u);else if(st==2)flagID(cx+60*u,gy-86*u,u);else if(st==3)flagID(cx,gy-116*u,u);
 /* pohon kelapa di sisi bangunan */
 palm(px+w*.1,gy-10*u,.8,1);palm(px+w*.91,gy-10*u,.8,-1);
 /* papan penunjuk di tiang */
 [.18,.82].forEach(q=>{const X=px+w*q;if(X<-60||X>W+60)return;x.fillStyle='#455a64';x.fillRect(X-1*u,gy-58*u,2*u,48*u);x.fillStyle='#1565c0';x.fillRect(X-16*u,gy-58*u,32*u,9*u);x.fillStyle='#fff';x.font='bold '+5*u+'px sans-serif';x.textAlign='center';x.fillText(q<.5?'← LOKET':'EXIT →',X,gy-51.4*u)})}
function pot(X,by,s){if(X<-40||X>W+40)return;x.save();x.translate(X,by);x.scale(s,s);x.fillStyle='#bf6b3a';x.beginPath();x.moveTo(-6,-9);x.lineTo(6,-9);x.lineTo(4.4,0);x.lineTo(-4.4,0);x.fill();x.fillStyle='#8d4a24';x.fillRect(-6.6,-10.6,13.2,2.2);
 x.fillStyle='#2e7d32';[[-5,-14,5.5],[0,-18,6.5],[5,-14,5.5],[-2,-12,5]].forEach(q=>{x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill()});x.fillStyle='#e53935';[[-3,-17],[3,-13],[1,-21]].forEach(q=>{x.beginPath();x.arc(q[0],q[1],1.6,0,7);x.fill()});x.restore()}
function bin(X,by,s){if(X<-40||X>W+40)return;x.save();x.translate(X,by);x.scale(s,s);[['#1565c0',-10],['#2e7d32',0]].forEach(q=>{x.fillStyle=q[0];x.fillRect(q[1],-15,9,15);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(q[1]-.6,-16.6,10.2,2.4);x.fillStyle='rgba(255,255,255,.7)';x.fillRect(q[1]+2.5,-10,4,4)});x.restore()}
function booth(X,by,s){if(X<-90||X>W+90)return;x.save();x.translate(X,by);x.scale(s,s);
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,32,3,0,0,7);x.fill();
 const g=x.createLinearGradient(0,-38,0,0);g.addColorStop(0,'#eceff1');g.addColorStop(1,'#b0bec5');x.fillStyle=g;x.fillRect(-26,-38,52,38);x.fillStyle='#c62828';x.fillRect(-26,-7,52,3.2);
 x.fillStyle='#37474f';x.beginPath();x.moveTo(-31,-38);x.lineTo(-24,-47);x.lineTo(24,-47);x.lineTo(31,-38);x.fill();x.fillStyle='#1a237e';x.fillRect(-21,-45,42,7.4);x.fillStyle='#fff';x.font='bold 5.6px sans-serif';x.textAlign='center';x.fillText('RUANG PPKA',0,-39.4);
 x.fillStyle=TD()==2?'#ffe9a8':'#263238';x.fillRect(-21,-33,26,19);x.save();x.beginPath();x.rect(-21,-33,26,19);x.clip();
 x.fillStyle='#4e5a60';x.fillRect(-21,-18,26,5);x.fillStyle='#f4f6f7';x.fillRect(-12.5,-23,9,8);x.fillStyle='#d32f2f';x.fillRect(-12.5,-19.6,9,1.4);x.fillStyle='#e0ac80';x.beginPath();x.arc(-8,-26,3.6,0,7);x.fill();x.fillStyle='#d32f2f';x.fillRect(-12,-31,8,2.8);x.fillStyle='#ffd54f';x.fillRect(-12,-29.2,8,.8);
 x.fillStyle='#1b2a33';x.fillRect(-1,-27,10,9);['#e53935','#43a047','#ffb300','#e53935'].forEach((c2,i)=>{x.fillStyle=Math.sin(tm*3+i*1.7)>-.2?c2:'#263238';x.beginPath();x.arc(1.4+i*2.3,-24,.8,0,7);x.fill()});x.restore();
 x.strokeStyle='#eceff1';x.lineWidth=1.6;x.strokeRect(-21,-33,26,19);x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.moveTo(-21,-14);x.lineTo(-12,-33);x.lineTo(-7,-33);x.lineTo(-16,-14);x.fill();
 x.fillStyle='#5d4037';x.fillRect(11,-27,11,27);x.fillStyle='#d7ccc8';x.fillRect(12.5,-24.5,8,8);x.fillStyle='#ffd54f';x.beginPath();x.arc(13,-12,.9,0,7);x.fill();x.restore()}
function signal(X,by,s,st){if(X<-60||X>W+60)return;const go=!st.done&&G.pos<st.x+SP-5,h=66*s;x.fillStyle='#455a64';x.fillRect(X-1.2*s,by-h,2.4*s,h);x.fillStyle='#fafafa';x.fillRect(X-1.2*s,by-h+26*s,2.4*s,5*s);x.fillStyle='#212121';x.beginPath();x.roundRect(X-4.4*s,by-h-2*s,8.8*s,22*s,2*s);x.fill();
 [['#e53935',!go],['#43a047',go]].forEach((q,i)=>{const cy=by-h+3.6*s+i*9*s;x.fillStyle=q[1]?q[0]:'#2f2f2f';x.beginPath();x.arc(X,cy,3*s,0,7);x.fill();if(q[1]){x.save();x.globalCompositeOperation='lighter';const gl=x.createRadialGradient(X,cy,0,X,cy,13*s);gl.addColorStop(0,q[0]+'aa');gl.addColorStop(1,q[0]+'00');x.fillStyle=gl;x.beginPath();x.arc(X,cy,13*s,0,7);x.fill();x.restore()}})}
/* gerbang tiket (tap kartu) */
function stGates(px,by,w,sc){const X0=px+w*.052;if(X0<-70||X0>W+70)return;x.save();x.translate(X0,by);x.scale(sc,sc);
 x.fillStyle='rgba(0,0,0,.22)';x.fillRect(-4,-1.4,48,2.6);
 [0,14,28].forEach((q,i)=>{x.fillStyle='#455a64';x.fillRect(q,-14,6,14);x.fillStyle='#78909c';x.fillRect(q,-14,6,2.4);x.fillStyle=Math.sin(tm*2+i)>-.3?'#43a047':'#e53935';x.fillRect(q+1.6,-11.2,2.8,1.8);x.fillStyle='#eceff1';x.fillRect(q+1,-7.6,4,2.4);
  if(i<2){x.fillStyle='rgba(255,255,255,.7)';x.fillRect(q+6,-9.6,8,1.1)}});
 x.fillStyle='#1565c0';x.fillRect(-2,-24,48,7);x.fillStyle='#fff';x.font='bold 5px sans-serif';x.textAlign='center';x.fillText('TAP KARTU',22,-19);x.fillStyle='#455a64';x.fillRect(-1,-17,1.4,17);x.fillRect(43,-17,1.4,17);x.restore()}
/* kucing peron */
function stCat(X,by,s){if(X<-30||X>W+30)return;const t=tm*1.6;x.save();x.translate(X,by);x.scale(s,s);x.fillStyle='#ef6c00';x.beginPath();x.ellipse(0,-4,5.2,3.8,0,0,7);x.fill();x.beginPath();x.arc(4.6,-8.2,3,0,7);x.fill();x.beginPath();x.moveTo(3,-10.2);x.lineTo(3.4,-13);x.lineTo(5,-10.6);x.fill();x.beginPath();x.moveTo(5.4,-10.4);x.lineTo(7,-12.8);x.lineTo(7.2,-9.6);x.fill();
 x.strokeStyle='#ef6c00';x.lineWidth=1.8;x.lineCap='round';x.beginPath();x.moveTo(-5,-3);x.quadraticCurveTo(-10,-4+Math.sin(t)*3,-9,-10+Math.sin(t)*2);x.stroke();x.fillStyle='#fff3e0';x.fillRect(2,-1.6,2.4,1.6);x.fillStyle='#212121';x.fillRect(5.2,-8.8,.9,1.1);x.restore()}
function stProps(s,px,gy,P){const w=SP*P,sc=u*.95,by=gy+19.6*u;stGates(px,by,w,sc);stCat(px+w*(.5+hs(s.x*.9)*.06),gy+19.8*u,sc);
 [.205,.395,.62,.86].forEach(q=>pot(px+w*q,by,sc));bin(px+w*.34,by,sc);bin(px+w*.8,by,sc);booth(px+w*.3,by,sc);signal(px+w*.012,by,u,s)}

/* ---------- SUARA & PENGUMUMAN STASIUN ---------- */
function stnAudio(){const near=(G.m=='play'||G.m=='menu')?zoneF(G.pos):0;crowd(near,G.dw>0?1:0);
 if(G.m!='play')return;{const q=G.r.st[G.ni];if(q&&q.skp&&!q.a3&&q.x>G.pos&&q.x-G.pos<Math.max(1200,G.v*12)){q.a3=1;const c=trCls(TR[S.sel]);if(S.pa)say('Perhatian. Kereta api '+TR[S.sel].n+', kelas '+c.nm+', tujuan '+destName()+', melintas langsung di '+q.nm+' tanpa berhenti. Penumpang dimohon tetap di tempat duduk. Terima kasih.',1)}}const s=nextSt();if(!s||s.done)return;
 if(!s.a0&&G.pos<s.wx&&s.wx-G.pos<2200){s.a0=1;if(s.ln!=G.ln)toast('🔀 Wesel otomatis → JALUR '+(s.ln+1))}
 const d=s.x+SP-5-G.pos;if(d<0)return;const lead=Math.max(1000,G.v*10),tn=TR[S.sel].n;
 if(!s.a1&&d<lead){s.a1=1;if(!S.pa)chime();if(S.pa)say('Perhatian, perhatian. '+tn+', kelas '+trCls(TR[S.sel]).nm+', tujuan akhir '+destName()+locoSay()+' akan segera masuk di stasiun '+s.nm+', jalur '+['satu','dua','tiga','empat'][s.ln|0]+'. Para penumpang dimohon menunggu di belakang garis aman peron. Terima kasih.')}
 if(!s.a2&&d<lead*.6){s.a2=1;bellSt();autoHorn(hornFor(S.sel),1500)}}
/* kalimat lokomotif untuk pengumuman suara, mis. ", ditarik lokomotif C C dua nol tiga nomor sembilan delapan dua dua," */
function locoSay(){const t=TR[S.sel];if(t.k=='steam')return', ditarik lokomotif uap,';if(t.k!='loco'||!t.lv||!t.lv.no)return'';
 const dw=q=>q.replace(/\d/g,d=>['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan'][d]+' ').replace(/\s+/g,' ').trim(),m=/^CC (\d{3})\s*(.*)$/.exec(t.lv.no);
 return m?', ditarik lokomotif C C '+dw(m[1])+(m[2]?', nomor '+dw(m[2]):'')+',':''}
function arriveCue(s){s.arr=tm;airRel();s.dly=0;s.imm=0;{const r=Math.random();if(G.dw0>=8){if(r<.3)s.dly=5+(Math.random()*6|0);else if(r<.55){s.imm=1;G.dw=G.dw0=11;s.dq=1}}}
 setTimeout(()=>{doorBeep(3);hiss(.5,.1,1800)},900);
 if(S.pa)setTimeout(()=>say('Perhatian. '+TR[S.sel].n+', kelas '+trCls(TR[S.sel]).nm+', tujuan akhir '+destName()+locoSay()+' telah tiba di stasiun '+s.nm+'. '+(s.imm?'. Kereta ini langsung diberangkatkan. Penumpang yang akan naik dimohon segera masuk. Terima kasih.':'. Periksa kembali barang bawaan Anda, dan hati-hati melangkah di celah antara kereta dan peron. Terima kasih.'),1),700)}
/* pengumuman pramugari sebelum berangkat */
function departAnn(){if(!S.pa)return;const s0=G.r.st[G.ni-1];if(s0&&s0.dly){const d=s0.dly,rs=['menunggu sinyal aman dari pusat pengendali perjalanan','menunggu persilangan dengan kereta lain','pemeriksaan akhir sarana kereta'][Math.random()*3|0];G.dw+=d;toast('⏳ Keterlambatan keberangkatan ± '+d+' detik');say('Perhatian. Mohon maaf, '+TR[S.sel].n+', kelas '+trCls(TR[S.sel]).nm+', tujuan akhir '+destName()+', mengalami keterlambatan keberangkatan sekitar '+d+' menit karena '+rs+'. Kami mohon penumpang tetap tenang di tempat. Terima kasih atas pengertiannya.',1);return}const q=nextSt(),nx=q&&q.nm||'stasiun berikutnya',sk=G.r.st.slice(G.ni).findIndex(z=>!z.skp)>0;say('Perhatian. '+TR[S.sel].n+', kelas '+trCls(TR[S.sel]).nm+locoSay()+' tujuan akhir '+destName()+' akan segera berangkat. Perhentian berikutnya '+nx+(sk?', stasiun lainnya dilewati':'')+'. Harap penumpang segera naik. Terima kasih.',1)}
function welcomeAnn(){if(!S.pa||G.wel)return;G.wel=1;setTimeout(()=>say('Selamat datang di kereta api '+TR[S.sel].n+', kelas '+trCls(TR[S.sel]).nm+', tujuan akhir '+destName()+'. Kereta ini berhenti di '+stopList(3).join(', ')+'. Selamat menikmati perjalanan.'),900)}
const dwellT=()=>S.pa&&S.snd&&window.speechSynthesis?20:3;
/* aba-aba PPKA lewat radio ke masinis menjelang berangkat, lalu peluit & "berangkat" */
function ppkaCue(s){const tn=TR[S.sel].n,nx=nextSt()&&nextSt().nm||'stasiun berikutnya',k=Math.random()*3|0;
 sayPPKA(k==0?'Sinyal keluar aman. '+tn+locoSay()+' berangkat!':k==1?'PPKA '+s.nm+' ke masinis. Sinyal keluar aman. Silakan berangkat.':'Kereta api tujuan '+nx+', '+tn+locoSay()+' diberangkatkan. Hati-hati.',()=>{s.wr=1})}
function departCue(){doorBeep(5)}
function goHorn(){autoHorn(hornFor(S.sel),700)}

/* loop */
let last=0,dtA=.0167,hiN=0,lastRaf=0,rafI=16.7,rafK=0;
function loop(ts){
 /* layar refresh tinggi (>=105 Hz) dibatasi ~60 fps agar tidak bolak-balik 60-120 fps (penyebab patah-patah & panas) */
 {const di=ts-lastRaf;lastRaf=ts;if(di>0&&di<50)rafI+=(di-rafI)*.1;if(rafI<9.6){const n=Math.max(2,Math.round(1000/60/rafI));if(++rafK<n){requestAnimationFrame(loop);return}}rafK=0} /* gambar tiap n-frame layar: irama rata (120Hz->60, 144Hz->72, 240Hz->60) */
 const raw=Math.min(.05,Math.max(.001,(ts-last)/1000||.0167));last=ts;
 /* waktu frame dihaluskan ke rata-rata (jitter vsync dibuang), lonjakan besar dipakai apa adanya agar gerak tetap akurat */
 dtA+=(raw-dtA)*.08;const dt=Math.abs(raw-dtA)<dtA*.45?dtA:raw;dtS=dt;
 if(G.m!='pause')tm+=dt;upd(dt);draw();
 if(WARM>0)WARM--;
 else if(G.m!='pause'){
  if((S.gq|0)==0){if(dtA>.026)slowN++;else slowN=Math.max(0,slowN-1);fastN=dtA<.0185?fastN+1:0;
  /* turun 1 tingkat bila terus berat; naik lagi bila lancar 15 dtk (tidak bolak-balik: bila turun lagi <40 dtk setelah naik, tingkat itu dikunci) */
  if(slowN>45&&QL<3){const jmp=dtA>.04?2:1;slowN=0;fastN=0;if(tm-QLup<40)QLfl=Math.min(3,QL+jmp);QL=Math.min(3,QL+jmp);ck='';rs()} /* sangat berat (<25 fps): lompat 2 tingkat sekaligus agar tidak macet berulang kali */
  else if(fastN>900&&QL>QLfl){fastN=0;slowN=0;QLup=tm;QL--;ck='';rs()}}
 }
 requestAnimationFrame(loop)}
toMenu();requestAnimationFrame(loop);

/* ---------- 2 JALUR PER STASIUN + WESEL (PINDAH JALUR) ----------
   Jalur 1 = rel dekat peron (lintas utama), Jalur 2 = rel kedua di belakangnya.
   Tiap stasiun menentukan jalur tujuan (s.ln). Perpindahan jalur OTOMATIS di wesel masuk (450 m sebelum stasiun);
   setelah lewat wesel keluar, kereta otomatis kembali ke Jalur 1. */
function swClick(){tone(520,.05,'square',.05);tone(300,.09,'square',.05,0,.06)}
function laneAtPos(p){if(G.lx==null)return G.ln|0;const q=Math.min(1,Math.max(0,(p-G.lx)/WLEN)),s=q*q*(3-2*q);return(G.lb|0)+((G.ln|0)-(G.lb|0))*s}
function laneF(){return laneAtPos(G.pos)}
function swLane(n,x0){G.lb=laneF();G.ln=n;G.lx=x0;clack(1);setTimeout(()=>clack(1),160);toast('🔀 Pindah ke JALUR '+(n+1))}
function weselStep(){const p0=G.wp==null?G.pos:G.wp;G.wp=G.pos;
 {const f=floodW(G.pos)>.6;if(f!=G.fl){if(G.fl!=null&&f)toast('🌊 Jalur banjir! Kurangi kecepatan');G.fl=f}}
 {const b=biomeW(G.pos),d=b[1]>b[2]&&b[1]>b[0]?1:b[2]>b[0]?2:0;if(b[d]>.8&&d!=G.bm){if(G.bm!=null)toast(['🌾 Memasuki area pedesaan','🌲 Memasuki hutan lebat','🏙️ Memasuki perkotaan'][d]);G.bm=d}}
 for(const s of G.r.st){if(s.wx<-1e8)continue;
  if(p0<s.wx&&G.pos>=s.wx&&G.ln!=s.ln)swLane(s.ln,s.wx);
  if(p0<s.ex&&G.pos>=s.ex&&G.ln!=0){G.wl=0;swLane(0,s.ex)}}}
function weselDraw(gy,P,cam){const LY=LANEY*u,yl=k=>gy-k*LY,sm=q=>q*q*(3-2*q),
 /* satu jalur lurus: balas, bantalan, rel */
 ra=(xa,xb,k)=>{xa=Math.max(xa,-30);xb=Math.min(xb,W+30);if(xb<=xa)return;const y=yl(k);x.fillStyle='rgba(40,32,24,.55)';x.fillRect(xa,y+3.2*u,xb-xa,3.8*u);x.fillStyle='#7a6b56';x.fillRect(xa,y,xb-xa,4.8*u);x.fillStyle='#4e342e';for(let X=xa-((cam+xa)%(10*u));X<xb;X+=10*u)x.fillRect(X,y+1*u,5*u,2.7*u);x.fillStyle='#e6edf0';x.fillRect(xa,y,xb-xa,1.6*u)},
 /* lengkung penghubung jalur a -> b (kurva yang sama dengan gerak kereta) */
 cv=(xa,xb,ka,kb)=>{if(xb<-40||xa>W+40)return;const N=12,pts=[];for(let i=0;i<=N;i++){const q=i/N;pts.push([xa+(xb-xa)*q,yl(ka)+(yl(kb)-yl(ka))*sm(q)])}
  const pa=dy=>{x.beginPath();pts.forEach((q,i)=>i?x.lineTo(q[0],q[1]+dy):x.moveTo(q[0],q[1]+dy))};
  x.save();x.lineCap='butt';x.lineJoin='round';x.strokeStyle='rgba(40,32,24,.5)';x.lineWidth=6*u;pa(2.4*u);x.stroke();x.strokeStyle='#7a6b56';x.lineWidth=5*u;pa(1.5*u);x.stroke();
  x.strokeStyle='#4e342e';x.lineWidth=3*u;x.setLineDash([2.6*u,7.4*u]);pa(1.5*u);x.stroke();x.setLineDash([]);x.strokeStyle='#e6edf0';x.lineWidth=1.6*u;pa(0);x.stroke();x.restore()},
 /* persilangan (scissors crossover): dua lengkung bersilang antara jalur p dan p+1 + sambungan berlian */
 xo=(xa,xb,p)=>{if(xb<-40||xa>W+40)return;cv(xa,xb,p,p+1);cv(xa,xb,p+1,p);const cx=(xa+xb)/2,cy=(yl(p)+yl(p+1))/2+1*u;x.fillStyle='#37474f';x.beginPath();x.moveTo(cx-4*u,cy);x.lineTo(cx,cy-2.4*u);x.lineTo(cx+4*u,cy);x.lineTo(cx,cy+2.4*u);x.closePath();x.fill();x.fillStyle='#ffca28';x.fillRect(xa-1*u,Math.min(yl(p),yl(p+1))-5*u,1.6*u,4*u);x.fillRect(xb-.6*u,Math.min(yl(p),yl(p+1))-5*u,1.6*u,4*u)};
 for(const s of G.r.st){if(s.wx<-1e8)continue;const X0=s.wx*P-cam,X1=X0+WLEN*P,X2=s.ex*P-cam,X3=X2+WLEN*P;if(X3<-60||X0>W+60)continue;
  const sx=s.x*P-cam,ex1=sx+SP*P;
  /* 3 jalur tambahan (jalur 2,3,4) di atas jalur utama: terbuka mengipas dari wesel masuk lalu menyatu lagi di wesel keluar */
  for(let k=1;k>=1;k--){ra(X1,X2,k);cv(X0,X1,0,k);cv(X2,X3,k,0)}
  /* persilangan sebelum & sesudah peron */
  const LX=70*P;[[-230,0],[-130,0]].forEach(q=>xo(sx+q[0]*P,sx+q[0]*P+LX,q[1]));[[50,0],[150,0]].forEach(q=>xo(ex1+q[0]*P,ex1+q[0]*P+LX,q[1]));
  const lx=X0-9*u;if(lx>-40&&lx<W+40){const c=['67,160,71','255,179,0','66,165,245','239,83,80'][s.ln|0];x.fillStyle='#455a64';x.fillRect(lx-.8*u,gy+3*u,1.6*u,8*u);x.fillStyle='#212121';x.fillRect(lx-3*u,gy-1.5*u,6*u,5*u);
   x.fillStyle='rgb('+c+')';x.beginPath();x.arc(lx,gy+1*u,1.8*u,0,7);x.fill();if(TD())puff(lx,gy+1*u,12*u,.5,c);
   x.fillStyle='#fff';x.font='bold '+3.6*u+'px sans-serif';x.textAlign='center';x.fillText('WESEL → JALUR '+((s.ln|0)+1),lx,gy-3*u)}}}

/* ---------- BIOMA: kota -> hutan -> pedesaan (bergantian, tidak gunung terus) ---------- */
function bkI(i){if(i<=0)return 2;if(i==1)return 1;const r=hs(i*2.3+5),B=(MD().bw)||[.34,.33];return r<B[0]?1:r<B[0]+B[1]?2:0}
function biomeW(p){const B=4200,i=Math.floor(p/B-.5),u0=(p-(i+.5)*B)/B,t=sst(Math.min(1,Math.max(0,(u0-.3)/.4))),w=[0,0,0];w[bkI(i)]+=1-t;w[bkI(i+1)]+=t;return w}
function skyline(gy,cam,al){if(al<.03)return;const td=TD(),L=[[.1,34,150,td==2?'#26304f':td==1?'#9a8fb0':'#a9bccd'],[.2,28,105,td==2?'#1d2644':td==1?'#8479a0':'#8ea5ba']];
 x.save();x.globalAlpha=Math.min(1,al*1.2);
 L.forEach((l,li)=>{const par=l[0],S=l[1];x.fillStyle=l[3];if(td==2){x.strokeStyle='rgba(255,224,130,.6)';x.lineWidth=2.4*u;x.setLineDash([2*u,4*u])}
  for(let i=Math.floor((cam*par-60)/S);i<=Math.floor((cam*par+W+60)/S);i++){const r=hs(i*1.9+li*17);if(r<.12)continue;const w=(12+hs(i+li*3)*16)*u,h=(24+r*l[2])*u,X=i*S+hs(i+li*5)*10-cam*par,top=gy-26*u-h;
   x.fillRect(X,top,w,h+4*u);if(r>.82)x.fillRect(X+w/2-.7*u,top-14*u,1.4*u,14*u);
   if(td==2){x.beginPath();for(let yy=top+6*u;yy<gy-30*u;yy+=8*u){x.moveTo(X+2*u,yy);x.lineTo(X+w-2*u,yy)}x.stroke()}}
  x.setLineDash([])});x.restore()}
function cityBlock(X,by,r,i,td){const w=(40+r*34)*u,h=(52+hs(i*1.7+3)*88)*u,pal=['#cfd8dc','#b0bec5','#ffe0b2','#c5cae9','#f8bbd0','#b2dfdb','#d7ccc8','#fff3c4'],col=pal[(hs(i*5.3)*8)|0],x0=X-w/2;
 x.fillStyle=col;x.fillRect(x0,by-h,w,h);x.fillStyle='rgba(0,0,0,.14)';x.fillRect(x0+w*.72,by-h,w*.28,h);x.fillStyle=sh(col,-.3);x.fillRect(x0-1.5*u,by-h-3*u,w+3*u,3*u);
 const nr=Math.floor((h-24*u)/(13*u));x.lineWidth=6*u;x.setLineDash([7*u,5*u]);
 for(let j=0;j<nr;j++){x.strokeStyle=td==2?(hs(i*7+j)<.65?'#ffe082':'#37474f'):'#6f9bbd';x.beginPath();x.moveTo(x0+5*u,by-h+9*u+j*13*u);x.lineTo(x0+w-5*u,by-h+9*u+j*13*u);x.stroke()}
 x.setLineDash([]);x.fillStyle='#37474f';x.fillRect(x0+3*u,by-13*u,w-6*u,13*u);if(td==2){x.fillStyle='rgba(255,224,130,.55)';x.fillRect(x0+5*u,by-11*u,w-10*u,9*u)}
 x.fillStyle=['#e53935','#1e88e5','#43a047','#fb8c00'][i&3];x.fillRect(x0+2*u,by-16*u,w-4*u,4*u);
 const q=hs(i*3.3);if(q<.3){x.fillStyle='#546e7a';x.fillRect(X-.6*u,by-h-18*u,1.2*u,15*u)}else if(q<.55){x.fillStyle='#78909c';x.fillRect(x0+w*.3,by-h-10*u,10*u,8*u);x.fillRect(x0+w*.3+3*u,by-h-13*u,4*u,3*u)}}
function cityRow(gy,cam,wC){if(wC<.03)return;const S=100,par=.7,by=gy-22*u,td=TD();
 for(let i=Math.floor((cam*par-120)/S);i<=Math.floor((cam*par+W+120)/S);i++){if(hs(i*2.9+7)>wC*1.05)continue;(MLOOK()=='jawa'?cityBlock:townBlock)(i*S+hs(i+5)*30-cam*par,by,hs(i*1.3+2),i,td)}}
function tree1(X,by,s,id){const r=hs(id*3.1),k=u*s,M=MD(),TC=M.tc||['#165a2e','#1d6b3a','#1b5e20','#2e7d32'];
 if(r<(M.cf==null?.38:M.cf)){x.fillStyle='#3e2d1f';x.fillRect(X-1.6*k,by-14*k,3.2*k,14*k);for(let j=0;j<3;j++){x.fillStyle=j==1?TC[1]:TC[0];const w=(17-j*3.5)*k,y=by-(9+j*18)*k;x.beginPath();x.moveTo(X-w,y);x.lineTo(X,y-30*k);x.lineTo(X+w,y);x.fill()}}
 else{x.fillStyle='#5a3f2b';x.fillRect(X-2.4*k,by-50*k,4.8*k,50*k);x.fillStyle=TC[2];x.beginPath();x.arc(X,by-58*k,18*k,0,7);x.fill();x.fillStyle=TC[3];x.beginPath();x.arc(X-11*k,by-50*k,13*k,0,7);x.fill();x.beginPath();x.arc(X+12*k,by-51*k,14*k,0,7);x.fill();x.fillStyle='rgba(129,199,132,.35)';x.beginPath();x.arc(X-5*k,by-64*k,9*k,0,7);x.fill()}}
function forestRows(gy,cam,wF){if(wF<.03)return;const by=gy-22*u;
 [[.35,44,.55,.8,10],[.55,58,.8,.9,4],[.7,72,1.05,1,0]].forEach((R,ri)=>{const par=R[0],S=R[1];x.globalAlpha=R[3];
  for(let i=Math.floor((cam*par-80)/S);i<=Math.floor((cam*par+W+80)/S);i++){if(hs(i*1.7+ri*31)>wF*1.05)continue;tree1(i*S+hs(i+ri*9)*S*.6-cam*par,by-R[4]*u,R[2]*(MD().ts||1)*(.8+hs(i+ri*5)*.5),i+ri*100)}});x.globalAlpha=1;
 for(let i=Math.floor((cam*.85-40)/40);i<=Math.floor((cam*.85+W+40)/40);i++){if(hs(i+60)>wF*.8)continue;const X=i*40+hs(i+61)*20-cam*.85,b=(9+hs(i+62)*8)*u;x.fillStyle='#2e7d32';x.beginPath();x.ellipse(X,by,b*1.3,b,0,Math.PI,0);x.fill();x.fillStyle='#43a047';x.beginPath();x.ellipse(X-b*.3,by-b*.2,b*.7,b*.6,0,Math.PI,0);x.fill()}}

/* ---------- BENTUK TEROWONGAN (6 gaya) ---------- */
function galRoof(px0,px1,gy,ih){x.fillStyle='#00838f';x.fillRect(px0-10*u,gy-ih-14*u,px1-px0+20*u,9*u);x.fillStyle='#4dd0e1';x.fillRect(px0-10*u,gy-ih-14*u,px1-px0+20*u,2*u);
 x.fillStyle='#455a64';x.fillRect(px0-10*u,gy-ih-5*u,px1-px0+20*u,4*u);x.strokeStyle='#546e7a';x.lineWidth=1.4*u;x.beginPath();
 for(let X=px0;X<px1;X+=46*u){if(X<-60||X>W+60)continue;x.moveTo(X,gy-ih);x.lineTo(X+23*u,gy-ih+20*u);x.lineTo(X+46*u,gy-ih)}x.stroke();
 x.fillStyle='#455a64';for(let X=px0;X<=px1;X+=46*u){if(X<-60||X>W+60)continue;x.fillRect(X-1.5*u,gy-ih,3*u,ih+4*u)}}
function tunGate(sy,px0,px1,gy,ih){[px0-10*u,px1].forEach((X,i)=>{
 if(sy==0){const sg=x.createLinearGradient(X,0,X+10*u,0);sg.addColorStop(0,'#c1b8a8');sg.addColorStop(1,'#8c8374');x.fillStyle=sg;x.fillRect(X,gy-ih-5*u,10*u,ih+9*u);x.fillStyle='rgba(0,0,0,.22)';for(let j=0;j<8;j++)x.fillRect(X,gy-ih+j*11*u,10*u,1.2*u);x.fillStyle='#a49a89';x.fillRect(X-3*u,gy-ih-9*u,16*u,5*u)}
 else if(sy==1){x.fillStyle='#d8c9a6';x.fillRect(X,gy-ih-5*u,10*u,ih+9*u);x.fillStyle='rgba(0,0,0,.16)';for(let j=0;j<8;j++)x.fillRect(X,gy-ih+j*11*u,10*u,1.2*u);
  x.strokeStyle='#cdbb96';x.lineWidth=7*u;x.beginPath();x.arc(X+5*u,gy-ih-5*u,17*u,Math.PI,0);x.stroke();x.fillStyle='#efe2bd';x.fillRect(X+1*u,gy-ih-27*u,8*u,8*u)}
 else if(sy==2){x.fillStyle='#9aa0a4';x.fillRect(X-2*u,gy-ih-8*u,14*u,ih+12*u);x.fillStyle='#fdd835';for(let yy=gy-ih;yy<gy+2*u;yy+=12*u){x.beginPath();x.moveTo(X-2*u,yy);x.lineTo(X+12*u,yy-7*u);x.lineTo(X+12*u,yy-3*u);x.lineTo(X-2*u,yy+4*u);x.fill()}
  x.fillStyle='#b8bec2';x.fillRect(X-8*u,gy-ih-15*u,26*u,7*u);x.fillStyle='#212121';x.fillRect(X-8*u,gy-ih-9*u,26*u,1.4*u)}
 else if(sy==3){for(let j=0;j<7;j++){x.fillStyle=['#7a6552','#5d4c3c','#8b7761'][j%3];x.beginPath();x.ellipse(X+5*u+(hs(j+i*7)-.5)*9*u,gy-ih-8*u+j*(ih+12*u)/6,7.5*u+hs(j+3)*3*u,9*u,0,0,7);x.fill()}
  x.fillStyle='#6b5846';x.beginPath();x.ellipse(X+5*u,gy-ih-12*u,14*u,7*u,0,0,7);x.fill()}
 else if(sy==4){x.fillStyle='#455a64';x.fillRect(X,gy-ih-8*u,5*u,ih+12*u);x.fillStyle='#78909c';x.fillRect(X,gy-ih-8*u,1.6*u,ih+12*u)}
 else{x.fillStyle='#a5503b';x.fillRect(X,gy-ih-5*u,10*u,ih+9*u);x.fillStyle='#7c382a';for(let j=0;j<10;j++)x.fillRect(X,gy-ih+j*9*u,10*u,1.1*u);x.fillStyle='#8d4332';x.fillRect(X-3*u,gy-ih-12*u,16*u,7*u);
  x.fillStyle='#b5604a';x.fillRect(X-2*u,gy-ih-42*u,14*u,30*u);x.fillStyle='#263238';x.fillRect(X+2*u,gy-ih-36*u,6*u,10*u);x.fillStyle='#5d4037';x.beginPath();x.moveTo(X-4*u,gy-ih-42*u);x.lineTo(X+5*u,gy-ih-58*u);x.lineTo(X+14*u,gy-ih-42*u);x.fill()}})}
/* ---------- BENTUK JEMBATAN (6 gaya) ---------- */
function brgTop(q,bx0,bx1,gy){const sy=q.sy|0,yb=gy-4*u,L=bx1-bx0,vis=X=>X>-40&&X<W+40;
 if(sy==0){const A=104*u,ar=t=>yb-A*Math.sin(Math.PI*t);x.strokeStyle='#465a64';x.lineWidth=1.8*u;for(let X=bx0+30*u;X<bx1-10*u;X+=30*u){if(!vis(X))continue;const t=(X-bx0)/L;x.beginPath();x.moveTo(X,ar(t));x.lineTo(X,yb);x.stroke()}
  x.lineCap='round';x.strokeStyle='#37474f';x.lineWidth=7*u;x.beginPath();for(let i=0;i<=40;i++){const X=bx0+L*i/40;i?x.lineTo(X,ar(i/40)):x.moveTo(X,ar(0))}x.stroke();x.strokeStyle='#90a4ae';x.lineWidth=4*u;x.stroke();x.lineCap='butt'}
 else if(sy==1){const yt=gy-72*u;x.strokeStyle='#546e7a';x.lineWidth=2.2*u;x.beginPath();for(let X=bx0;X<bx1;X+=34*u){if(X<-70||X>W+30)continue;const X2=Math.min(X+34*u,bx1);x.moveTo(X,yb);x.lineTo((X+X2)/2,yt);x.lineTo(X2,yb)}x.stroke();
  x.fillStyle='#37474f';x.fillRect(bx0,yt-3*u,L,5*u);x.fillStyle='#78909c';x.fillRect(bx0,yt-3*u,L,1.6*u);x.fillStyle='#37474f';x.fillRect(bx0,yt-3*u,4*u,yb-yt+3*u);x.fillRect(bx1-4*u,yt-3*u,4*u,yb-yt+3*u)}
 else if(sy==2){const hT=128*u;[.28,.72].forEach(f=>{const Xt=bx0+L*f;if(Xt<-300||Xt>W+300)return;x.strokeStyle='rgba(236,239,241,.85)';x.lineWidth=1.1*u;x.beginPath();for(let j=-6;j<=6;j++){if(!j)continue;const X=Xt+j*13*u;if(X<bx0||X>bx1)continue;x.moveTo(Xt,yb-hT+8*u+Math.abs(j)*1.6*u);x.lineTo(X,yb)}x.stroke();
  x.fillStyle='#cfd8dc';x.fillRect(Xt-4*u,yb-hT,8*u,hT);x.fillStyle='#eceff1';x.fillRect(Xt-4*u,yb-hT,2*u,hT);x.fillStyle='#b0bec5';x.fillRect(Xt-6*u,yb-hT-4*u,12*u,5*u)})}
 else if(sy==3){x.fillStyle='#a1887f';x.fillRect(bx0,yb-14*u,L,14*u);x.fillStyle='#8d6e63';for(let X=bx0;X<bx1;X+=14*u){if(!vis(X))continue;x.fillRect(X,yb-18*u,8*u,4*u)}x.fillStyle='rgba(0,0,0,.18)';x.fillRect(bx0,yb-3*u,L,3*u)}
 else if(sy==4){const hT=118*u,Xa=bx0+10*u,Xb=bx1-10*u,top=yb-hT,cy=t=>top+(yb-26*u-top)*4*t*(1-t);
  x.strokeStyle='#8e1b1b';x.lineWidth=1.3*u;x.beginPath();for(let X=Xa+22*u;X<Xb-8*u;X+=22*u){if(!vis(X))continue;const t=(X-Xa)/(Xb-Xa);x.moveTo(X,cy(t));x.lineTo(X,yb)}x.stroke();
  x.strokeStyle='#37474f';x.lineWidth=3*u;x.beginPath();for(let i=0;i<=40;i++){const X=Xa+(Xb-Xa)*i/40;i?x.lineTo(X,cy(i/40)):x.moveTo(X,cy(0))}x.stroke();
  [Xa,Xb].forEach(X=>{if(!vis(X))return;x.fillStyle='#c62828';x.fillRect(X-4*u,top-4*u,8*u,hT+4*u);x.fillStyle='#ef5350';x.fillRect(X-4*u,top-4*u,2*u,hT+4*u);x.fillStyle='#8e1b1b';x.fillRect(X-7*u,top+30*u,14*u,4*u)})}
 else{const A=84*u,ar=t=>yb-A*Math.sin(Math.PI*t);x.strokeStyle='#8e1b1b';x.lineWidth=1.6*u;x.beginPath();for(let X=bx0+28*u;X<bx1-14*u;X+=28*u){if(!vis(X))continue;const t=(X-bx0)/L;x.moveTo(X,ar(t));x.lineTo(Math.min(X+14*u,bx1),yb)}x.stroke();
  x.lineCap='round';x.strokeStyle='#c62828';x.lineWidth=8*u;x.beginPath();for(let i=0;i<=40;i++){const X=bx0+L*i/40;i?x.lineTo(X,ar(i/40)):x.moveTo(X,ar(0))}x.stroke();x.strokeStyle='#ef9a9a';x.lineWidth=2.6*u;x.stroke();x.lineCap='butt'}}
function viaPiers(bx0,bx1,gy){const L=bx1-bx0,n=Math.max(2,Math.round(L/(92*u))),sp=L/n;
 x.fillStyle='#a1887f';x.fillRect(bx0,gy+16*u,L,10*u);
 for(let i=0;i<=n;i++){const X=bx0+sp*i;if(X<-30||X>W+30)continue;const pg=x.createLinearGradient(X-7*u,0,X+7*u,0);pg.addColorStop(0,'#bcaaa4');pg.addColorStop(1,'#795548');x.fillStyle=pg;x.fillRect(X-7*u,gy+16*u,14*u,70*u)}
 x.strokeStyle='#a1887f';x.lineWidth=6*u;for(let i=0;i<n;i++){const c=bx0+sp*(i+.5);if(c<-sp||c>W+sp)continue;x.beginPath();x.arc(c,gy+64*u,sp/2-7*u,Math.PI,0);x.stroke()}}
function pylonPiers(sy,bx0,bx1,gy){const L=bx1-bx0,xs=sy==2?[bx0+L*.28,bx0+L*.72]:[bx0+10*u,bx1-10*u];
 xs.forEach(X=>{if(X<-40||X>W+40)return;const pg=x.createLinearGradient(X-11*u,0,X+11*u,0);pg.addColorStop(0,'#cfd3d6');pg.addColorStop(1,'#7d8387');x.fillStyle=pg;x.fillRect(X-11*u,gy+14*u,22*u,72*u);
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(X,gy+74*u,22*u,4*u,0,0,7);x.fill()})}

/* ---------- PERCANTIK LOKOMOTIF (bentuk tidak diubah) ----------
   Lokomotif digambar dulu ke kanvas sementara, lalu diberi lapisan cahaya/bayangan dengan mode 'source-atop'
   (hanya mengenai piksel lokomotif sendiri, jadi siluet persis sama), lalu ditempel ke kereta. */
var GLC=null;
var GLB=0;
function glossDraw(c,xl,xr,gy,k,ng,fn){if(GLB){fn(c);return}const m=c.getTransform?c.getTransform():null;if(!m||typeof document=='undefined'){fn(c);return}
 const sc=Math.max(Math.hypot(m.a,m.b),Math.hypot(m.c,m.d)),bx=xl-12*k,by=gy-66*k,bw=xr-xl+24*k,bh=72*k,pw=Math.ceil(bw*sc),ph=Math.ceil(bh*sc);
 if(!(pw>2&&ph>2&&pw<4096&&ph<2048)){fn(c);return}
 if(!GLC)GLC=document.createElement('canvas');if(GLC.width!=pw||GLC.height!=ph){GLC.width=pw;GLC.height=ph}
 const q=GLC.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,pw,ph);q.setTransform(sc,0,0,sc,-bx*sc,-by*sc);
 GLB=1;try{fn(q);gloss(q,xl,xr,gy,k,ng,bx,bw)}finally{GLB=0}q.setTransform(1,0,0,1,0,0);c.drawImage(GLC,0,0,pw,ph,bx,by,bw,bh)}
function gloss(q,xl,xr,gy,k,ng,bx,bw){const L=xr-xl,tn=((xl*.173+k*3.1)%1+1)%1,y0=gy-48*k,hh=44*k;q.save();q.globalCompositeOperation='source-atop';
 /* cahaya atas -> bayangan bawah (volume badan) */
 let g=q.createLinearGradient(0,gy-46*k,0,gy-6*k);g.addColorStop(0,'rgba(255,255,255,'+(ng?.10:.28)+')');g.addColorStop(.2,'rgba(255,255,255,'+(ng?.04:.10)+')');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(.8,'rgba(0,0,0,.10)');g.addColorStop(1,'rgba(0,0,0,.30)');q.fillStyle=g;q.fillRect(bx,y0,bw,hh);
 /* penggelapan ujung (ambient occlusion) */
 g=q.createLinearGradient(xl,0,xr,0);g.addColorStop(0,'rgba(0,0,0,.2)');g.addColorStop(.07,'rgba(0,0,0,0)');g.addColorStop(.93,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.2)');q.fillStyle=g;q.fillRect(bx,y0,bw,hh);
 if(!ng){/* kilap memanjang + pantulan matahari */
  g=q.createLinearGradient(xl,0,xr,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.18,'rgba(255,255,255,.24)');g.addColorStop(.82,'rgba(255,255,255,.24)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(xl,gy-37*k,L,.8*k);
  g=q.createRadialGradient(xl+L*.7,gy-38*k,0,xl+L*.7,gy-38*k,22*k);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(xl,y0,L,hh)}
 /* noda cuaca halus (bekas air hujan) */
 for(let i=0;i<6;i++){const px=xl+(.1+hs(tn*50+i)*.8)*L,h2=(8+hs(tn*80+i+9)*14)*k;g=q.createLinearGradient(0,gy-30*k,0,gy-30*k+h2);g.addColorStop(0,'rgba(30,25,20,.07)');g.addColorStop(1,'rgba(30,25,20,0)');q.fillStyle=g;q.fillRect(px,gy-30*k,1.5*k,h2)}
 q.restore()}

function trLw(t){return trLen(t)*TSC}
function car(c,ty,xl,xr,gy,k,t,ng){if(ty=='cc'||ty=='uap'||ty=='bag'||c===x)return car0(c,ty,xl,xr,gy,k,t,ng);return glossDraw(c,xl,xr,gy,k,ng,q=>car0(q,ty,xl,xr,gy,k,t,ng))}
/* ---------- BANJIR ---------- */
function floodZones(r,a,b,tk){if(Math.random()>.6)return;for(let k=0;k<14;k++){const w=700+Math.random()*800,x0=a+350+Math.random()*Math.max(1,b-a-1450-w);if(x0+w>b-1100)continue;if(tk.some(q=>x0-260<q[1]&&x0+w+120>q[0]))continue;
  tk.push([x0,x0+w]);(r.fd=r.fd||[]).push({x:x0,w:Math.round(w)});r.sg=r.sg.filter(s=>s.x<x0-250||s.x>=x0+w+80);let pv=lq(90);r.sg.forEach(s=>{if(s.x<=x0+w+80)pv=s.l});r.sg.push({x:x0-250,l:lq(40)},{x:x0+w+80,l:pv});r.sg.sort((p,q)=>p.x-q.x);break}}
function floodW(p){let w=0;for(const z of(G.r&&G.r.fd)||[]){const e=Math.min((p-(z.x-120))/140,((z.x+z.w+120)-p)/140);if(e>w)w=e}return Math.max(0,Math.min(1,w))}
function floodDraw(gy,fw,hx,cam){const y0=gy+3*u-9*u*fw,a=.82*fw;
 let g=x.createLinearGradient(0,y0,0,H);g.addColorStop(0,'rgba(150,126,86,'+a+')');g.addColorStop(.25,'rgba(112,92,60,'+a+')');g.addColorStop(1,'rgba(70,58,40,'+Math.min(1,a+.1)+')');
 x.fillStyle=g;x.beginPath();x.moveTo(0,H);x.lineTo(0,y0);for(let X=0;X<=W+24;X+=24)x.lineTo(X,y0+Math.sin((X+cam*.9)*.045+tm*2.2)*1.3*u);x.lineTo(W,H);x.closePath();x.fill();
 x.strokeStyle='rgba(255,255,255,'+(.16*fw)+')';x.lineWidth=1.1*u;
 for(let j=0;j<5;j++){const yy=y0+(7+j*9)*u;if(yy>H)break;x.beginPath();for(let X=0;X<=W+30;X+=30){const Y=yy+Math.sin((X+cam*(.9+j*.05))*.05+tm*2+j*1.7)*1.4*u;X?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}
 const sp=Math.min(1,G.v/25),tl=Math.min(trLw(TR[S.sel])*u,hx+20);x.fillStyle='rgba(255,255,255,'+(.5*fw)+')';
 for(let i=0;i<tl/18;i++){const X=hx-i*18-((tm*60*sp)%18),Y=y0+Math.sin(tm*4+i)*1.2*u;x.beginPath();x.ellipse(X,Y,(3+2*Math.sin(i*1.7+tm*3))*u,1.2*u,0,0,7);x.fill()}
 x.beginPath();x.ellipse(hx+6*u,y0,(18+16*sp)*u*fw,3.5*u,0,Math.PI,0);x.fill()}
/* ---------- KARGO: bongkar muat di peron (bukan penumpang) ---------- */
function frtTrain(){return carsOf(TR[S.sel]).some(c=>FR.includes(c))}
function crate(X,by,sz,kd){x.save();x.translate(X,by);
 if(kd==0){x.fillStyle='#a1783f';x.fillRect(-5*sz,-9*sz,10*sz,9*sz);x.strokeStyle='#6b4a1d';x.lineWidth=.8*sz;x.strokeRect(-5*sz,-9*sz,10*sz,9*sz);x.beginPath();x.moveTo(-5*sz,-9*sz);x.lineTo(5*sz,0);x.moveTo(5*sz,-9*sz);x.lineTo(-5*sz,0);x.stroke()}
 else if(kd==1){x.fillStyle='#d9c79a';x.beginPath();x.ellipse(0,-5*sz,5*sz,5.5*sz,0,0,7);x.fill();x.fillStyle='#bba878';x.fillRect(-2*sz,-11*sz,4*sz,2*sz)}
 else if(kd==2){x.fillStyle='#1e88e5';x.fillRect(-4*sz,-10*sz,8*sz,10*sz);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-4*sz,-7*sz,8*sz,1*sz);x.fillRect(-4*sz,-3*sz,8*sz,1*sz)}
 else{x.fillStyle='#c9b58a';x.fillRect(-6*sz,-8*sz,12*sz,8*sz);x.fillStyle='#e0cfa6';x.fillRect(-6*sz,-8*sz,12*sz,2*sz);x.fillStyle='#8d6e63';x.fillRect(-6*sz,0,12*sz,1.5*sz)}
 x.restore()}
function forklift(X,by,sz,d,carry){x.save();x.translate(X,by);x.scale(d*sz,sz);
 x.fillStyle='#fb8c00';x.fillRect(-14,-14,20,10);x.fillStyle='#ffd54f';x.fillRect(-14,-16,20,2);x.fillStyle='#37474f';x.fillRect(-4,-26,2,12);x.fillRect(-14,-26,12,2);
 x.fillStyle='#455a64';x.fillRect(6,-36,3,34);x.fillStyle='#78909c';x.fillRect(9,-5,12,2);x.fillStyle='#111';[[-9,-3],[2,-3]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],3.6,0,7);x.fill()});
 if(carry)crate(15,-5,1.1,0);x.restore()}
function cargoOps(s,px,gy,P,cur,mx,tlp,w,sc){const by=gy+17*u,ts=cur?Math.max(0,G.dw0-G.dw):0,u1=Math.floor(ts/3.4),l1=Math.floor(ts/3.9),
 XA=mx-.22*tlp-60*u,XB=mx-.56*tlp-60*u,XC=mx-.86*tlp-70*u,dn=cur||s.done,sx=s.x|0;
 if(XA<-80||XA>W+80)return;
 for(let i=0;i<Math.min(6,1+(dn?Math.min(u1,5):0));i++)crate(XA-8*u+(i%3)*11*u,by-Math.floor(i/3)*8*u,sc*.95,(i+sx)%4);
 for(let i=0;i<Math.max(0,6-(dn?Math.min(l1,6):0));i++)crate(XB-8*u+(i%3)*11*u,by-Math.floor(i/3)*8*u,sc*.95,(i*3+2+sx)%4);
 x.fillStyle='#fff59d';x.fillRect(XA-14*u,by-30*u,28*u,6.5*u);x.fillRect(XB-14*u,by-30*u,28*u,6.5*u);x.fillStyle='#3e2723';x.font='bold '+3.6*u+'px sans-serif';x.textAlign='center';x.fillText('BONGKAR',XA,by-25.2*u);x.fillText('MUAT',XB,by-25.2*u);
 const wk=(X,kd,dr,seed,carry)=>{pers(X,by,sc,seed,{off:1,vest:'#ff8f00',tp:'#37474f',bt:'#263238',cap:'#ffb300',hj:false,d:dr,wk:cur?tm*3:0});if(carry)crate(X+dr*6*sc,by-15*sc,sc*.8,kd)};
 const pa=(ts/3.4)%1,pb=(ts/3.9)%1,pc=(ts/5.5)%1;
 if(cur){wk(pa<.5?XA+60*u-(XA+56*u-XA)*pa/.5*(56/56):XA+4*u+56*u*(pa-.5)/.5,1,pa<.5?-1:1,.31,pa<.5);
  wk(pb<.5?XB+4*u+56*u*pb/.5:XB+60*u-56*u*(pb-.5)/.5,0,pb<.5?1:-1,.52,pb<.5);
  forklift(pc<.5?XC+70*u-70*u*pc/.5:XC+70*u*(pc-.5)/.5,by+1*u,sc*.9,pc<.5?-1:1,pc<.5)}
 else{wk(XA+30*u,1,-1,.31,false);wk(XB+30*u,0,1,.52,false);forklift(XC+30*u,by+1*u,sc*.9,-1,false)}}


/* ===== ISI PETA: tiap pulau punya lanskap, bangunan, tanaman, dan suasana sendiri ===== */
const MLOOK=()=>MD().look||'jawa';
/* gunung jauh: Jawa = kerucut gunung berapi berasap, Bali = Gunung Agung besar & jarang, Sumatra = punggung bukit bergerigi, Kalimantan = datar */
function peaksFar(gy,cam){const L=MLOOK(),td=TD(),k=u;if(L=='kalimantan')return;
 const sp=L=='sumatra'?520:L=='bali'?1700:1250,par=.045,by=gy-70*k;x.fillStyle=td==2?'#1b2547':td==1?'#7d6f9c':(MD().far||'#7aa5c9');
 for(let i=Math.floor((cam*par-400)/sp);i<=Math.floor((cam*par+W+400)/sp);i++){const r=hs(i*3.7+11);if(L!='sumatra'&&r<.3)continue;
  const X=i*sp+r*sp*.5-cam*par,h=(L=='sumatra'?130+r*110:L=='bali'?200+r*70:170+r*90)*k,bw=(L=='sumatra'?210:L=='bali'?360:300)*k*(.8+r*.4);
  x.beginPath();x.moveTo(X-bw,by+2*k);
  if(L=='sumatra'){x.lineTo(X-bw*.4,by-h*.7);x.lineTo(X-bw*.15,by-h*.6);x.lineTo(X,by-h);x.lineTo(X+bw*.2,by-h*.66);x.lineTo(X+bw*.5,by-h*.78);x.lineTo(X+bw,by+2*k)}
  else{x.quadraticCurveTo(X-bw*.3,by-h*.2,X-bw*.06,by-h);x.lineTo(X+bw*.06,by-h);x.quadraticCurveTo(X+bw*.3,by-h*.2,X+bw,by+2*k)}
  x.fill();
  if(L!='sumatra'&&td<2&&(r>.62||L=='bali')){for(let j=0;j<4;j++){const ph=((tm*.5+j*.25)%1);x.globalAlpha=.3*(1-ph);x.fillStyle='#e8e8ee';x.beginPath();x.arc(X+ph*26*k,by-h-6*k-ph*60*k,(6+ph*14)*k,0,7);x.fill()}x.globalAlpha=1;x.fillStyle=td==1?'#7d6f9c':(MD().far||'#7aa5c9')}}}
/* Bali: laut di cakrawala + perahu jukung */
function mapSea(gy){if(MLOOK()!='bali')return;const td=TD(),k=u,y0=gy-100*k,g=x.createLinearGradient(0,y0,0,gy);
 g.addColorStop(0,td==2?'#0b2a4a':td==1?'#f7a56b':'#53c6dd');g.addColorStop(1,td==2?'#123a5e':td==1?'#c0646b':'#1f8fb8');x.fillStyle=g;x.fillRect(0,y0,W,100*k);
 x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<26;i++){const X=(((hs(i+500)*W*1.2+tm*(4+i%3))%W)+W)%W,Y=y0+6*k+hs(i+520)*70*k;x.fillRect(X,Y,(6+hs(i)*10)*k,1.2*k)}
 for(let i=0;i<2;i++){const X=(((hs(i+540)*W+tm*(6+i*3))%(W+80))+W+80)%(W+80)-40,Y=y0+24*k+i*22*k;x.fillStyle='#6d4c41';x.beginPath();x.moveTo(X-12*k,Y);x.lineTo(X+12*k,Y);x.lineTo(X+8*k,Y+4*k);x.lineTo(X-8*k,Y+4*k);x.fill();
  x.fillStyle=i?'#fff3e0':'#e53935';x.beginPath();x.moveTo(X,Y-1*k);x.lineTo(X,Y-22*k);x.lineTo(X+11*k,Y-2*k);x.fill()}}
/* Bali: sawah terasering bertingkat di lereng */
function terraces(gy,cam,w0){const par=.3,f=.0075,cs=['#7ccb4a','#5fae3a','#8ad655','#4f9a34'];x.globalAlpha=.4+.6*Math.min(1,w0*1.3);
 for(let k=0;k<4;k++){x.fillStyle=cs[k];x.beginPath();x.moveTo(0,H);const pts=[];
  for(let X=0;X<=W+10;X+=10){const w=(X+cam*par)*f,hh=.5+.3*Math.sin(w*3.3)+.2*Math.sin(w*7.1),Y=gy-(36+hh*52)*u+k*11*u*(.6+.4*hh);pts.push([X,Y]);x.lineTo(X,Y)}
  x.lineTo(W+10,H);x.fill();x.strokeStyle='rgba(30,90,30,.45)';x.lineWidth=1.3*u;x.beginPath();pts.forEach((q,j)=>j?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()}x.globalAlpha=1}
/* kabut tipis (Sumatra) & uap rawa (Kalimantan) */
function mapHaze(gy){const L=MLOOK();if(L=='jawa'||L=='bali')return;const g=x.createLinearGradient(0,gy-170*u,0,gy);g.addColorStop(0,'rgba(220,240,225,0)');g.addColorStop(1,L=='sumatra'?'rgba(200,225,235,.32)':'rgba(215,235,200,.3)');x.fillStyle=g;x.fillRect(0,gy-170*u,W,170*u+2)}
/* siluet desa jauh khas tiap pulau (Jawa tetap masjid/rumah) */
function vilMap(X,y,r){const L=MLOOK();if(L=='jawa'||r<.55)return 0;const k=u;
 if(L=='bali'){for(let j=0;j<4;j++){const w=(24-j*5)*k,yy=y-j*8*k;x.fillRect(X-w/2,yy-6*k,w,6*k);x.beginPath();x.moveTo(X-w/2-4*k,yy-6*k);x.lineTo(X,yy-12*k);x.lineTo(X+w/2+4*k,yy-6*k);x.fill()}}
 else if(L=='sumatra'){x.fillRect(X-12*k,y-10*k,24*k,10*k);x.beginPath();x.moveTo(X-16*k,y-10*k);x.quadraticCurveTo(X-12*k,y-16*k,X-10*k,y-26*k);x.quadraticCurveTo(X-3*k,y-14*k,X,y-17*k);x.quadraticCurveTo(X+3*k,y-14*k,X+10*k,y-26*k);x.quadraticCurveTo(X+12*k,y-16*k,X+16*k,y-10*k);x.fill()}
 else{for(const dx of[-9,-3,3,9])x.fillRect(X+dx*k-.8*k,y-5*k,1.6*k,9*k);x.fillRect(X-14*k,y-14*k,28*k,9*k);x.beginPath();x.moveTo(X-17*k,y-14*k);x.lineTo(X,y-24*k);x.lineTo(X+17*k,y-14*k);x.fill()}
 return 1}
/* objek pinggir rel di tiap peta (Jawa memakai gambar bawaan) */
function mapProp(X,by,r,i){const L=MLOOK();
 if(L=='bali'){if(r>.55)palm(X,by,.9,r>.78?-1:1);else if(r<.18)puraGate(X,by,r);else if(r>.3&&r<.42)penjor(X,by,r);else if(r>.42&&r<.5)banana(X,by,r)}
 else if(L=='sumatra'){if(r>.55)tree1(X,by,1.2,i+7);else if(r<.18)rumahGadang(X,by,r,1);else if(r>.3&&r<.42)banana(X,by,r);else if(r>.42&&r<.5)bamboo(X,by,r)}
 else{if(r>.55)oilPalm(X,by,r);else if(r<.18)rumahPanggung(X,by,r);else if(r>.3&&r<.42)nipa(X,by,r);else if(r>.42&&r<.5)klotok(X,by,r)}}
/* Bali: candi bentar (gerbang pura terbelah) */
function puraGate(X,by,r){const k=u;x.save();x.translate(X,by);
 for(const sd of[0,1]){x.save();if(sd)x.scale(-1,1);const P=[[-8,0],[-42,0],[-42,-26],[-36,-26],[-36,-44],[-30,-44],[-30,-58],[-24,-58],[-24,-72],[-8,-72]];
  x.fillStyle='#a1887f';x.beginPath();P.forEach((q,j)=>j?x.lineTo(q[0]*k,q[1]*k):x.moveTo(q[0]*k,q[1]*k));x.fill();
  x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-14*k,-72*k,6*k,72*k);x.strokeStyle='rgba(60,40,30,.35)';x.lineWidth=1*k;x.beginPath();for(let y=-10;y>-70;y-=9){x.moveTo(-40*k,y*k);x.lineTo(-8*k,y*k)}x.stroke();
  x.fillStyle='#5d4037';x.fillRect(-27*k,-76*k,20*k,4*k);x.fillStyle='#d4af37';x.fillRect(-20*k,-82*k,6*k,6*k);x.restore()}
 x.fillStyle='#8d6e63';for(let j=0;j<4;j++)x.fillRect(-8*k,-j*3*k,16*k,3*k);x.restore()}
/* Bali: penjor (tiang bambu melengkung berhias janur) */
function penjor(X,by,r){const k=u,sw=Math.sin(tm*1.3+r*9)*2*k,tx=X+34*k+sw,ty=by-122*k;x.strokeStyle='#c8a165';x.lineWidth=3*k;x.beginPath();x.moveTo(X,by);x.quadraticCurveTo(X+2*k,by-90*k,tx,ty);x.stroke();
 x.strokeStyle='#e6c200';x.lineWidth=2*k;x.beginPath();x.moveTo(tx,ty);x.quadraticCurveTo(tx+8*k+sw,ty+40*k,tx-2*k+sw,by-52*k);x.stroke();
 for(let j=0;j<7;j++){const t=j/6,yy=ty+8*k+t*(by-52*k-ty-8*k);x.fillStyle=j%2?'#fff8e1':'#f9d71c';x.beginPath();x.ellipse(tx+(5+t*-4)*k+sw*(1-t*.3),yy,3.2*k,6*k,.5,0,7);x.fill()}
 x.fillStyle='#e53935';x.beginPath();x.arc(tx,ty,3*k,0,7);x.fill()}
/* Sumatra: rumah gadang (atap bagonjong bertanduk) */
function rumahGadang(X,by,r,sc){const k=u*(sc||1),w=84*k,h=32*k,y0=by-12*k-h;x.fillStyle='#3e2a1c';[.08,.3,.5,.7,.92].forEach(f=>x.fillRect(X+w*f-2*k,by-12*k,4*k,12*k));
 x.fillStyle='#8d5a2b';x.fillRect(X,y0,w,h);x.fillStyle='#c0392b';x.fillRect(X,y0+h-6*k,w,3*k);x.fillStyle='#d4af37';for(let j=0;j<8;j++)x.fillRect(X+5*k+j*10*k,y0+5*k,2.4*k,h-14*k);
 x.fillStyle='#3a2414';x.fillRect(X+w*.45,y0+10*k,w*.1,h-10*k+12*k);
 x.fillStyle='#2b2420';x.beginPath();x.moveTo(X-8*k,y0);x.quadraticCurveTo(X-2*k,y0-14*k,X+w*.08,y0-38*k);x.quadraticCurveTo(X+w*.3,y0-8*k,X+w*.5,y0-14*k);x.quadraticCurveTo(X+w*.7,y0-8*k,X+w*.92,y0-38*k);x.quadraticCurveTo(X+w+2*k,y0-14*k,X+w+8*k,y0);x.closePath();x.fill();
 x.strokeStyle='#d4af37';x.lineWidth=1.3*k;x.beginPath();x.moveTo(X-6*k,y0-1*k);x.lineTo(X+w+6*k,y0-1*k);x.stroke()}
/* Kalimantan: kelapa sawit berbaris */
function oilPalm(X,by,r){const k=u*(.75+r*.3),tx=X+3*k,ty=by-48*k;x.strokeStyle='#6d5a3f';x.lineWidth=6*k;x.beginPath();x.moveTo(X,by);x.lineTo(tx,ty);x.stroke();x.strokeStyle='#5b4a33';x.lineWidth=1*k;x.beginPath();for(let y=by-6*k;y>ty;y-=6*k){x.moveTo(X-3*k,y);x.lineTo(X+3*k,y-2*k)}x.stroke();
 x.strokeStyle='#33691e';x.lineWidth=2.6*k;for(let a=-3.1;a<.1;a+=.42){x.beginPath();x.moveTo(tx,ty);x.quadraticCurveTo(tx+Math.cos(a)*22*k,ty+Math.sin(a)*24*k-6*k,tx+Math.cos(a)*40*k,ty+Math.sin(a)*12*k+14*k);x.stroke()}
 x.fillStyle='#e65100';x.beginPath();x.arc(tx-3*k,ty+4*k,4*k,0,7);x.arc(tx+4*k,ty+5*k,3.6*k,0,7);x.fill()}
/* Kalimantan: nipah di tepi rawa */
function nipa(X,by,r){const k=u;x.strokeStyle='rgba(60,90,100,.5)';x.lineWidth=1.4*k;x.beginPath();x.ellipse(X,by+2*k,24*k,3.5*k,0,0,7);x.stroke();x.strokeStyle='#5d8a2f';x.lineWidth=3*k;
 for(let j=0;j<8;j++){const a=-2.7+j*.28,len=(36+hs(j+r*40)*24)*k;x.beginPath();x.moveTo(X,by);x.quadraticCurveTo(X+Math.cos(a)*len*.5,by+Math.sin(a)*len*.9,X+Math.cos(a)*len*.9,by+Math.sin(a)*len*.55+10*k);x.stroke()}}
/* Kalimantan: rumah panggung di atas air / rumah betang panjang */
function rumahPanggung(X,by,r){const k=u,big=r<.09,w=(big?150:62)*k,h=(big?30:26)*k,py=by-20*k;
 x.fillStyle=TD()==2?'rgba(15,35,55,.8)':'rgba(96,125,139,.55)';x.beginPath();x.ellipse(X+w/2,by+3*k,w*.6,4*k,0,0,7);x.fill();
 x.fillStyle='#4e342e';const n=big?7:3;for(let j=0;j<n;j++)x.fillRect(X+4*k+j*(w-10*k)/(n-1),py,3.4*k,24*k);
 x.fillStyle='#a1783f';x.fillRect(X,py-h,w,h);x.fillStyle='rgba(0,0,0,.18)';for(let j=1;j<(big?14:6);j++)x.fillRect(X+j*w/(big?14:6),py-h,1*k,h);
 x.fillStyle='#5d4037';x.beginPath();x.moveTo(X-6*k,py-h);x.lineTo(X+w*.5,py-h-(big?22:20)*k);x.lineTo(X+w+6*k,py-h);x.fill();
 x.fillStyle=TD()==2?'#ffe082':'#3e2723';for(let j=0;j<(big?5:1);j++)x.fillRect(X+w*(big?.1+j*.18:.4),py-h*.7,9*k,12*k);
 if(big){x.fillStyle='#c62828';for(let j=0;j<6;j++)x.fillRect(X+8*k+j*(w-24*k)/5,py-h-4*k,4*k,4*k)}
 x.strokeStyle='#6d4c41';x.lineWidth=1.6*k;x.beginPath();x.moveTo(X+w+4*k,py);x.lineTo(X+w+18*k,by);x.stroke()}
/* Kalimantan: perahu klotok bertenda */
function klotok(X,by,r){const k=u,bob=Math.sin(tm*1.6+r*7)*1.2*k;x.fillStyle=TD()==2?'rgba(15,35,55,.8)':'rgba(96,125,139,.55)';x.beginPath();x.ellipse(X,by+4*k,34*k,4*k,0,0,7);x.fill();
 x.save();x.translate(0,bob);x.fillStyle='#4e342e';x.beginPath();x.moveTo(X-30*k,by-8*k);x.lineTo(X+30*k,by-8*k);x.lineTo(X+22*k,by+2*k);x.lineTo(X-22*k,by+2*k);x.fill();
 x.fillStyle='#d84315';x.fillRect(X-30*k,by-10*k,60*k,3*k);x.fillStyle='#fdd835';x.beginPath();x.moveTo(X-16*k,by-10*k);x.lineTo(X-12*k,by-26*k);x.lineTo(X+14*k,by-26*k);x.lineTo(X+18*k,by-10*k);x.fill();
 x.fillStyle='#37474f';x.fillRect(X+12*k,by-26*k,2.4*k,10*k);x.restore()}
/* kota non-Jawa: blok rumah khas tiap pulau */
function townBlock(X,by,r,i,td){const L=MLOOK(),k=u;
 if(L=='bali'){const w=(70+r*36)*k,h=(30+hs(i*1.7+3)*16)*k,x0=X-w/2;x.fillStyle='#b08968';x.fillRect(x0,by-h,w,h);x.fillStyle='rgba(0,0,0,.14)';x.fillRect(x0+w*.75,by-h,w*.25,h);x.fillStyle='#6d4c41';x.fillRect(x0-3*k,by-h-4*k,w+6*k,5*k);
  x.fillStyle=td==2?'#ffe082':'#3e2723';x.fillRect(X-8*k,by-h*.7,16*k,h*.7);
  if(hs(i*3.3)<.6){for(let j=0;j<3;j++){const ww=(26-j*7)*k,yy=by-h-4*k-j*10*k;x.fillStyle='#4e342e';x.fillRect(X-ww/2,yy-8*k,ww,8*k);x.fillStyle='#2b2420';x.beginPath();x.moveTo(X-ww/2-4*k,yy-8*k);x.lineTo(X,yy-17*k);x.lineTo(X+ww/2+4*k,yy-8*k);x.fill()}}
  x.fillStyle='#e6c200';x.fillRect(x0+6*k,by-h+6*k,6*k,10*k);x.fillRect(x0+w-12*k,by-h+6*k,6*k,10*k)}
 else if(L=='sumatra'){rumahGadang(X-42*k*(.8+r*.3),by,r,.8+r*.3);if(hs(i*3.3)<.4){x.fillStyle='#78909c';x.fillRect(X+52*k,by-60*k,9*k,60*k);x.fillStyle='#546e7a';x.beginPath();x.moveTo(X+50*k,by-60*k);x.lineTo(X+56.5*k,by-76*k);x.lineTo(X+63*k,by-60*k);x.fill()}}
 else{const w=(80+r*40)*k,h=(34+hs(i*1.7+3)*14)*k,py=by-14*k;x.fillStyle='#4e342e';for(let j=0;j<5;j++)x.fillRect(X-w/2+4*k+j*(w-10*k)/4,py,3.4*k,16*k);
  x.fillStyle=['#8d6e63','#a1783f','#7cb0c9','#c5a36a'][i&3];x.fillRect(X-w/2,py-h,w,h);x.fillStyle='#37474f';x.fillRect(X-w/2-4*k,py-h-5*k,w+8*k,5*k);
  x.fillStyle=td==2?'#ffe082':'#1b2b38';for(let j=0;j<3;j++)x.fillRect(X-w/2+8*k+j*(w-24*k)/3,py-h+8*k,12*k,12*k);
  if(hs(i*3.3)<.35){x.fillStyle='#ef6c00';x.fillRect(X+w/2-8*k,py-h-52*k,5*k,52*k);x.fillRect(X+w/2-26*k,py-h-52*k,34*k,4*k);x.strokeStyle='#424242';x.lineWidth=1*k;x.beginPath();x.moveTo(X+w/2-22*k,py-h-48*k);x.lineTo(X+w/2-22*k,py-h-30*k);x.stroke()}}}
/* Kalimantan: kolam rawa di sawah/rawa + bangau */
function swampLife(gy,cam){const k=u;for(let i=Math.floor((cam*.9-90)/110);i<=Math.floor((cam*.9+W)/110);i++){const r=hs(i+400);if(r<.25)continue;const X=i*110+r*60-cam*.9;
 x.fillStyle=TD()==2?'rgba(20,40,60,.85)':'rgba(122,100,72,.85)';x.beginPath();x.ellipse(X,gy-10*k,(26+r*30)*k,5*k,0,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1*k;x.beginPath();x.moveTo(X-14*k,gy-11*k);x.lineTo(X+10*k,gy-11*k);x.stroke();
 if(r>.78){x.strokeStyle='#cfd8dc';x.lineWidth=1.6*k;x.beginPath();x.moveTo(X+4*k,gy-10*k);x.lineTo(X+4*k,gy-22*k);x.quadraticCurveTo(X+4*k,gy-30*k,X+9*k,gy-30*k);x.stroke();x.fillStyle='#fff';x.beginPath();x.ellipse(X+2*k,gy-24*k,6*k,3.4*k,.3,0,7);x.fill();x.fillStyle='#ffb300';x.fillRect(X+9*k,gy-31*k,5*k,1.4*k)}}}


/* ===== DOUBLE TRAKSI: 2 lokomotif di depan + 13 gerbong (kecepatan, tenaga, dan rem bertambah) ===== */
const dtOn=t=>!!(S.dt&&t===TR[S.sel]&&(t.k=='loco'||t.k=='steam'));
const effT=t=>dtOn(t)?(t._d||(t._d=Object.assign({},t,{v:Math.min(800,Math.round(t.v*1.25)),a:t.a*1.5,b:t.b*1.2}))):t;
function dtAdd(t,r){if(!dtOn(t))return r;r=r.slice();if(t.k=='steam')r.splice(2,0,'tdr','uap');else r.splice(1,0,'cc');return r}
/* loko pertama menghadap depan; loko kedua DIBALIK (diesel: badan dicerminkan; uap: tender bertemu tender, lokonya menghadap ke belakang) */
function dtRev(t,i,ty){return dtOn(t)&&(t.k=='steam'?(i==2&&ty=='tdr')||(i==3&&ty=='uap'):(i==1&&ty=='cc'))}
/* jarak (meter) dari lokomotif depan ke lokomotif kedua */
function dtOffM(t){const cr=carsOf(t),j=t.k=='steam'?2:1;let s=0;for(let i=0;i<j;i++)s+=LEN[cr[i]]*fo(cr[i])+3;return s*TSC/3.67}
/* jarak cerobong/knalpot loko kedua dari ujung depan kereta: loko kedua dibalik, jadi letaknya di sisi belakangnya */
function dtPuffM(t){const cr=carsOf(t),m=TSC/3.67;if(t.k=='steam'){let s=0;for(let i=0;i<4;i++)s+=LEN[cr[i]]*fo(cr[i])+(i<3?3:0);return s*m-2.3}const o=dtOffM(t);return o+LEN.cc*fo('cc')*m-10.4}
/* nomor lokomotif kedua dibuat berbeda (+1) */
function dtNo(t,i,ty){if(i!=1||ty!='cc'||!dtOn(t)||!t.lv||!t.lv.no)return null;const o=t.lv.no;t.lv.no=o.replace(/(\d+)$/,m=>String(+m+1).padStart(m.length,'0'));return o}

/* tombol Double Traksi ada di menu jeda (saat bermain); hanya bisa diganti ketika berhenti di stasiun */
function dtBtn(){const b=$('bd');if(!b)return;const t=TR[S.sel],ok=t.k=='loco'||t.k=='steam';b.textContent='🚂🚂 Double Traksi (2 loko): '+(ok?(S.dt?'NYALA':'MATI'):'tidak tersedia');b.disabled=!ok}
if($('bd'))on('bd',()=>{const t=TR[S.sel];if(!(t.k=='loco'||t.k=='steam')){toast('Double traksi hanya untuk kereta berlokomotif');return}
 if(!(G.v<.5&&atSt())){toast('Berhenti di stasiun dulu untuk memasang/melepas lokomotif kedua');return}
 S.dt^=1;sv();dtBtn();toast(S.dt?'🚂🚂 Double traksi AKTIF: 2 lokomotif + 13 gerbong':'🚂 Kembali ke 1 lokomotif')});

/* ---------- RINTANGAN DI REL ----------
   kcl = kecelakaan (truk terguling + polisi & ambulans), pht = pohon tumbang, lgs = longsor, hwn = kerbau di rel.
   Rambu batas kecepatan rendah dipasang sebelum rintangan. Berhenti sebelum rintangan -> petugas membersihkan (tunggu)
   -> bonus. Hewan: tahan KLAKSON. Bila terlanjur menabrak: denda skor, kereta berhenti, lalu dibersihkan. */
const OBN={kcl:'kecelakaan',pht:'pohon tumbang',lgs:'longsor',hwn:'kerbau di rel'},OBW={kcl:96,pht:74,lgs:84,hwn:64},OBT={kcl:9,pht:6,lgs:8,hwn:3};
function obstZones(r,a,b,tk){if(Math.random()>.8)return;const n=1+(Math.random()<.4?1:0);
 for(let q=0;q<n;q++)for(let k=0;k<24;k++){const kd=['kcl','pht','lgs','hwn'][Math.random()*4|0],w=OBW[kd],x0=a+700+Math.random()*Math.max(1,b-a-2300);
  if(x0+w>b-1300)continue;if(tk.some(z=>x0-360<z[1]&&x0+w+200>z[0]))continue;
  tk.push([x0,x0+w]);(r.ob=r.ob||[]).push({x:Math.round(x0),w,k:kd,st:0,t:0,hh:0,sd:Math.random()*9});
  let pv=lq(90);r.sg.forEach(z=>{if(z.x<=x0+w+60)pv=z.l});r.sg=r.sg.filter(z=>z.x<x0-350||z.x>x0+w+60);r.sg.push({x:x0-350,l:lq(40)},{x:x0+w+60,l:pv});r.sg.sort((p,q)=>p.x-q.x);break}}
function obstStep(dt,len){const L=G.r&&G.r.ob;if(!L)return;
 for(const o of L){if(o.st==3){o.t+=dt;continue}
  const d=o.x-G.pos;if(d>1000||G.pos-len>o.x+o.w+40)continue;
  if(o.st==0){
   if(d<850&&!o.w){o.w=1;toast('⚠ Rintangan di depan: '+OBN[o.k]+'! Kurangi kecepatan')}
   if(o.k=='kcl'&&d>0&&d<560){o.sn=(o.sn||0)-dt;if(o.sn<=0){o.sn=.55;tone(Math.floor(tm*1.8)%2?840:640,.26,'sawtooth',.028)}}
   if(o.k=='hwn'){if(d>0&&d<320&&HD)o.hh+=dt;else o.hh=Math.max(0,o.hh-dt*.5);
    if(o.hh>1.3){o.st=3;o.t=0;G.sc+=150*G.lv;toast('🐃 Kerbau menyingkir! +'+150*G.lv)}
    else if(G.v<.4&&d>2&&d<200&&!o.hn){o.hn=1;toast('📯 Tahan KLAKSON agar kerbau menyingkir')}}
   else if(G.v<.4&&d>2&&d<190){o.st=1;o.t=0;toast('🚨 Petugas membersihkan jalur… mohon tunggu')}
   if(o.st==0&&d<=2){o.st=2;o.t=0;G.sc=Math.max(0,G.sc-500*G.lv);G.v=0;G.pos=o.x-2.4;toast('💥 MENABRAK '+OBN[o.k].toUpperCase()+'! -'+500*G.lv);bad()}}
  else if(o.st==1){o.t+=dt;G.v=0;if(o.t>=OBT[o.k]){o.st=3;o.t=0;G.sc+=200*G.lv;S.coin+=300;G.cg+=300;toast('✅ Jalur aman! +'+200*G.lv+' • +300 🪙');ding()}}
  else if(o.st==2){o.t+=dt;G.v=0;G.pos=Math.min(G.pos,o.x-2.4);if(o.t>=OBT[o.k]+3){o.st=3;o.t=0;toast('✅ Jalur sudah dibersihkan')}}}}
/* gambar (asal = tepi depan rintangan, memanjang ke kanan) */
function obstDraw(gy,P,cam){const L=G.r&&G.r.ob;if(!L)return;const k=u*TSC;
 for(const o of L){const X=o.x*P-cam,wd=o.w*k+160*k;if(X>W+140||X+wd<-140)continue;if(o.st==3&&o.t>1.8)continue;const al=o.st==3?1-o.t/1.8:1;
  x.save();x.translate(X,gy);x.scale(k,k);x.globalAlpha=al;
  /* lampu peringatan merah berkedip di sisi datang */
  {const on=Math.floor(tm*2.4+o.sd)%2;x.fillStyle='#37474f';x.fillRect(-92,-30,1.6,30);x.fillStyle='#fdd835';x.beginPath();x.moveTo(-92.8,-44);x.lineTo(-84,-30);x.lineTo(-101.6,-30);x.closePath();x.fill();x.fillStyle='#212121';x.fillRect(-93,-41,2,6);x.fillRect(-93,-33,2,2);
   x.fillStyle=on?'#ff1744':'#7f1d1d';x.beginPath();x.arc(-92,-48,3,0,7);x.fill();if(on){x.fillStyle='rgba(255,23,68,.28)';x.beginPath();x.arc(-92,-48,10,0,7);x.fill()}}
  if(o.k=='kcl')obKcl(o);else if(o.k=='pht')obPht(o);else if(o.k=='lgs')obLgs(o);else obHwn(o);
  x.restore()}}
function obCone(X,s){x.fillStyle='#ff6d00';x.beginPath();x.moveTo(X,-9*s);x.lineTo(X+3*s,0);x.lineTo(X-3*s,0);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(X-1.7*s,-5.2*s,3.4*s,1.4*s)}
function obMan(X,col,wave){x.fillStyle='#263238';x.fillRect(X-2,-10,1.6,10);x.fillRect(X+.4,-10,1.6,10);x.fillStyle=col;x.fillRect(X-2.6,-20,5.2,10);x.fillStyle='#ffcc80';x.beginPath();x.arc(X,-23,2.6,0,7);x.fill();x.fillStyle=col==='#ffeb3b'?'#f57f17':'#1a237e';x.fillRect(X-3,-26.4,6,2);
 x.strokeStyle=col;x.lineWidth=1.6;x.beginPath();x.moveTo(X+2.4,-18);x.lineTo(X+6,-22-(wave?Math.sin(tm*8)*3:0));x.stroke();if(wave){x.fillStyle='#ff1744';x.fillRect(X+5,-24-Math.sin(tm*8)*3,3,1.6)}}
function obKcl(o){
 x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,-1.4,100,2.8);
 /* truk terguling melintang di atas rel */
 x.save();x.translate(18,-1);x.rotate(-.34);x.fillStyle='#455a64';x.fillRect(0,-27,46,27);x.fillStyle='#607d8b';x.fillRect(0,-27,46,3);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<5;i++)x.fillRect(5+i*8.4,-22,1.2,17);
  x.fillStyle='#e65100';x.fillRect(46,-21,19,21);x.fillStyle='#ff9e40';x.fillRect(46,-21,19,3);x.fillStyle='#81d4fa';x.fillRect(58,-17,6,8);x.fillStyle='#1b1b1b';x.fillRect(46,-1,19,2);
  x.fillStyle='#212121';[8,22,56].forEach(w=>{x.beginPath();x.arc(w,3,5,0,7);x.fill();x.fillStyle='#9e9e9e';x.beginPath();x.arc(w,3,2,0,7);x.fill();x.fillStyle='#212121'});x.restore();
 /* serpihan & asap */
 x.fillStyle='#78909c';[[4,-2,3],[10,-1,2],[64,-1,2.4],[72,-2,3]].forEach(q=>x.fillRect(q[0],q[1]-q[2],q[2]*1.6,q[2]));
 for(let i=0;i<5;i++){const a=((tm*.5+i*.2+o.sd)%1),sz=5+a*13;x.fillStyle='rgba(60,60,60,'+(.5*(1-a))+')';x.beginPath();x.arc(52+Math.sin(a*6+i)*5,-26-a*50,sz,0,7);x.fill()}
 /* mobil polisi */
 {const px=78;x.fillStyle='#fafafa';x.fillRect(px,-12,28,8);x.fillStyle='#1565c0';x.fillRect(px,-8,28,3.4);x.fillStyle='#fafafa';x.fillRect(px+6,-18,15,7);x.fillStyle='#4fc3f7';x.fillRect(px+8,-17,5,5);x.fillRect(px+14,-17,5,5);
  x.fillStyle='#212121';[px+6,px+22].forEach(w=>{x.beginPath();x.arc(w,-3.4,3.6,0,7);x.fill()});const on=Math.floor(tm*5+o.sd)%2;x.fillStyle=on?'#ff1744':'#2979ff';x.fillRect(px+8,-20,5,2.4);x.fillStyle=on?'#2979ff':'#ff1744';x.fillRect(px+13,-20,5,2.4);
  x.fillStyle=on?'rgba(255,23,68,.3)':'rgba(41,121,255,.3)';x.beginPath();x.arc(px+13,-19,13,0,7);x.fill()}
 /* ambulans */
 {const px=112;x.fillStyle='#fafafa';x.fillRect(px,-19,30,15);x.fillStyle='#e53935';x.fillRect(px,-9,30,2);x.fillRect(px+10,-16,2.6,8);x.fillRect(px+7.6,-13.2,7.4,2.6);x.fillStyle='#4fc3f7';x.fillRect(px+22,-17,6,6);x.fillStyle='#212121';[px+6,px+23].forEach(w=>{x.beginPath();x.arc(w,-3.4,3.6,0,7);x.fill()});x.fillStyle=Math.floor(tm*5+o.sd+1)%2?'#ff1744':'#ffcdd2';x.fillRect(px+3,-21,6,2.4)}
 obCone(-6,1);obCone(70,1);obCone(104,1);obCone(144,1);obMan(48,'#ffeb3b',1);obMan(70,'#ffeb3b',0)}
function obPht(o){
 x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,-1.2,76,2.4);
 x.save();x.translate(0,-9);x.rotate(.05);x.fillStyle='#4e342e';x.fillRect(0,-5,72,11);x.fillStyle='#6d4c41';x.fillRect(0,-5,72,3);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<7;i++)x.fillRect(6+i*9.6,-3,1.2,8);
 x.fillStyle='#d7a86e';x.beginPath();x.ellipse(72,.5,3,5.5,0,0,7);x.fill();x.strokeStyle='#8d6e63';x.lineWidth=1;x.beginPath();x.ellipse(72,.5,1.6,3,0,0,7);x.stroke();x.restore();
 [[8,-18,10],[22,-20,13],[40,-18,11],[56,-21,12],[68,-17,9]].forEach((q,i)=>{x.fillStyle=i%2?'#2e7d32':'#388e3c';x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill()});x.fillStyle='#1b5e20';[[16,-24,6],[48,-26,7]].forEach(q=>{x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill()});
 x.fillStyle='#795548';x.fillRect(-4,-8,6,8);obCone(80,1);obCone(-10,1);obMan(88,'#ff6f00',0)}
function obLgs(o){
 x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,-1.2,86,2.4);
 x.fillStyle='#6d4c41';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(10,-14,24,-30);x.quadraticCurveTo(42,-42,58,-28);x.quadraticCurveTo(72,-14,86,0);x.closePath();x.fill();
 x.fillStyle='#8d6e63';x.beginPath();x.moveTo(8,0);x.quadraticCurveTo(20,-18,34,-30);x.quadraticCurveTo(48,-34,60,-22);x.quadraticCurveTo(70,-12,76,0);x.closePath();x.fill();
 [[14,-5,5],[28,-9,6.4],[44,-18,5.6],[60,-8,6],[70,-4,4.4],[36,-26,4.6]].forEach((q,i)=>{x.fillStyle=i%2?'#78909c':'#546e7a';x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.fillRect(q[0]-q[2]*.5,q[1]-q[2]*.7,q[2]*.8,q[2]*.4)});
 x.fillStyle='#5d4037';x.beginPath();x.arc(88,-3,5,0,7);x.fill();
 for(let i=0;i<4;i++){const a=((tm*.9+i*.27+o.sd)%1);x.fillStyle='#795548';x.fillRect(30+i*9+Math.sin(i*3)*5,-34+a*32,2.4,2.4)}
 x.strokeStyle='#ff6d00';x.lineWidth=1.4;x.setLineDash([3,3]);x.beginPath();x.moveTo(-4,-12);x.lineTo(90,-14);x.stroke();x.setLineDash([]);obCone(-8,1);obCone(96,1);obMan(104,'#ff6f00',0)}
function obHwn(o){
 x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,-1.2,70,2.4);
 [[6,1],[30,.92],[52,1.05]].forEach((q,i)=>{x.save();x.translate(q[0],0);x.scale(q[1],q[1]);const gr=Math.sin(tm*1.6+i*2+o.sd)>.2?1:0;
  x.fillStyle='#37474f';x.fillRect(5,-8,2.6,8);x.fillRect(13,-8,2.6,8);x.fillRect(22,-8,2.6,8);x.fillRect(28,-8,2.6,8);
  x.fillStyle='#546e7a';x.beginPath();x.ellipse(18,-15,15,8.6,0,0,7);x.fill();x.fillStyle='#455a64';x.beginPath();x.ellipse(18,-12,13,4.6,0,0,7);x.fill();
  x.fillStyle='#546e7a';x.beginPath();x.ellipse(34,gr?-5:-18,6.4,4.6,gr?.5:-.25,0,7);x.fill();x.strokeStyle='#cfd8dc';x.lineWidth=1.8;x.beginPath();x.moveTo(36,gr?-8:-21);x.quadraticCurveTo(43,gr?-11:-26,38,gr?-13:-27);x.stroke();
  x.fillStyle='#212121';x.fillRect(37,gr?-6:-19,1.6,1.6);x.strokeStyle='#546e7a';x.lineWidth=1.8;x.beginPath();x.moveTo(3,-18);x.quadraticCurveTo(-3,-14+Math.sin(tm*3+i)*3,-1,-7);x.stroke();x.restore()});
 obMan(74,'#43a047',0);x.strokeStyle='#8d6e63';x.lineWidth=1.2;x.beginPath();x.moveTo(78,-18);x.lineTo(84,-1);x.stroke()}

/* ---------- tombol & geser kamera ---------- */
{const b=document.createElement('button');b.className='b bl sm';b.id='camb';b.textContent='🎥 FOKUS: RANGKAIAN';$('topr').appendChild(b);b.addEventListener('click',()=>{au();setCam(CAMM?0:1)});
 const h=document.createElement('div');h.id='camh';h.textContent='↔ Geser layar ke kiri / kanan untuk melihat gerbong';h.style.cssText='position:absolute;left:50%;bottom:calc(120px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:6px 14px;border-radius:20px;background:rgba(15,30,50,.78);color:#fff;font:800 clamp(12px,2.6vw,16px) system-ui,sans-serif;opacity:0;transition:opacity .4s;pointer-events:none;white-space:nowrap;z-index:6';$('hud').appendChild(h);
 const sl=document.createElement('div');sl.id='camsl';sl.style.cssText='position:absolute;left:50%;bottom:calc(86px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(34vw,220px);height:8px;border-radius:6px;background:rgba(255,255,255,.28);opacity:0;transition:opacity .4s;pointer-events:none;z-index:6';sl.innerHTML='<i id="camk" style="position:absolute;top:-3px;width:16px;height:14px;margin-left:-8px;border-radius:5px;background:#ffd54f;box-shadow:0 1px 4px rgba(0,0,0,.5)"></i>';$('hud').appendChild(sl);
 let dg=null;cv.style.touchAction='none';document.documentElement.style.touchAction='none';
 addEventListener('pointerdown',e=>{if(G.m!='play'||!CAMM||e.button>0)return;if(e.target.closest&&e.target.closest('button,.lvw,.lvl,.scr,.ctl'))return;dg={x:e.clientX,p:CPAN,id:e.pointerId}});
 addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;CPAN=Math.max(0,Math.min(camMaxPan(),dg.p+(e.clientX-dg.x)))});
 const up=e=>{if(dg&&e.pointerId===dg.id)dg=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 addEventListener('keydown',e=>{if(G.m!='play'||e.repeat)return;if(e.code=='KeyC')setCam(CAMM?0:1);else if(CAMM&&e.code=='Comma')CPAN=Math.max(0,CPAN-90);else if(CAMM&&e.code=='Period')CPAN=Math.min(camMaxPan(),CPAN+90);else if(CAMM&&e.code=='Home')CPAN=0})}
