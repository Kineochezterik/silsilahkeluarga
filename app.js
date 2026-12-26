// tombol mata untuk menampilkan atau menyembunyikan kata sandi
function mata(input){
 const garis='<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
 const w=document.createElement('div'),b=document.createElement('button');
 w.className='sandi';b.type='button';b.className='mata';
 const gambarMata=()=>{const lihat=input.type==='text';
  b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${garis}${lihat?'<path d="M4 4l16 16"/>':''}</svg>`;
  b.setAttribute('aria-label',lihat?'Sembunyikan kata sandi':'Tampilkan kata sandi')};
 b.onclick=()=>{input.type=input.type==='password'?'text':'password';gambarMata();input.focus()};
 input.before(w);w.append(input,b);gambarMata();
}
// ikon berhasil: gelembung kaca dengan tanda centang (gaya ada di index.html)
const CENTANG='<span class="centang" aria-hidden="true"><svg viewBox="0 0 24 24"><path pathLength="1" d="M6 12.500l4 4 8-9"/></svg></span>';
// ikon hapus: bentuknya sama dengan ikon berhasil, berwarna merah lembut
const SAMPAH='<span class="centang buang" aria-hidden="true"><svg viewBox="0 0 24 24"><path pathLength="1" d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></span>';
// ikon popup lain dalam gelembung kaca yang sama
const gelembung=(kelas,d)=>`<span class="centang ${kelas}" aria-hidden="true"><svg viewBox="0 0 24 24"><path pathLength="1" d="${d}"/></svg></span>`;
const PERHATIAN=gelembung('awas','M12 4L2.500 20h19zM12 10v4M12 17v.01');
const PUTUS=gelembung('putus','M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20zM12 7l-2 4 4 2-2 4');
const BERKAS=gelembung('berkas','M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 17v-5M9.500 14l2.500-2.500 2.500 2.500');
const KUNCI=gelembung('kunci','M8 11a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM11 12l8-8M16 7l3 3');
// siluet pengganti foto
const SILUET={L:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4.500"/><path d="M3.500 22c0-5 4-7.500 8.500-7.500s8.500 2.500 8.500 7.500z"/></svg>',
 P:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="3.800" r="2.600"/><circle cx="12" cy="10" r="4.600"/><path d="M3.500 22c.500-5 4-6.500 6-6.500L12 18l2-2.500c2 0 5.500 1.500 6.500 6.500z"/></svg>'};
function pesan(teks,{judul='Perhatian',ikon=PERHATIAN,ok='Oke',batal,isian,token,otomatis}={}){
 return new Promise(selesai=>{
  const d=document.createElement('dialog');d.className='pop';
  d.innerHTML=`<form method="dialog"><div class="ikon">${ikon}</div><h3></h3><p></p>${isian?`<input type="password" aria-label="${token?'Token GitHub':'Kata sandi baru'}" autocomplete="${token?'off':'new-password'}" autocapitalize="off" spellcheck="false">`:''}<div class="aksi">${batal?`<button type="button">${typeof batal==='string'?batal:'Batal'}</button>`:''}<button class="pri">${ok}</button></div></form>`;
  d.querySelector('h3').textContent=judul;d.querySelector('p').textContent=teks;
  const tutup=hasil=>{d.close();d.remove();selesai(hasil)};
  d.querySelector('form').onsubmit=e=>{e.preventDefault();tutup(isian?d.querySelector('input').value:true)};
  if(batal)d.querySelector('[type=button]').onclick=()=>tutup(false);
  d.oncancel=e=>{e.preventDefault();tutup(false)};
  if(isian)mata(d.querySelector('input'));
  document.body.append(d);d.showModal();
  if(otomatis)setTimeout(()=>d.isConnected&&tutup(true),otomatis);
 });
}
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let D={orang:[],nikah:[]},db,v={x:0,y:0,s:1};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const by=id=>D.orang.find(o=>o.id===id);
const pas=id=>D.nikah.filter(n=>n.a===id||n.b===id).map(n=>by(n.a===id?n.b:n.a)).filter(Boolean);
let save=()=>new Promise(ok=>{const gagal=()=>{pesan('Gagal menyimpan');ok(false)};
 try{const t=db.transaction('k','readwrite');t.objectStore('k').put(D,'data');t.oncomplete=()=>ok(true);t.onabort=gagal}catch{gagal()}});
const sukses=(teks,judul='Berhasil')=>pesan(teks,{judul,ikon:CENTANG,otomatis:2500});
// simpan dulu; popup berhasil hanya muncul bila benar-benar tersimpan
const beres=async(teks,judul='Data tersimpan')=>{if(!await save())return;
 if(repoGH()&&!localStorage.ghToken)return pesan(teks+' Baru tersimpan di HP ini. Aktifkan kirim otomatis di Menu admin agar terlihat di HP lain.',{judul:'Belum terkirim'});
 sukses(teks,judul)};

function contoh(){
 const O=(id,nama,jk,ayah,ibu,status='Hidup')=>({id,nama,jk,ayah,ibu,status});
 return {orang:[O('r','Rafael Rahun','L','','','Almarhum'),O('e','Emerensiana Gamut','P','','',''),
 O('fj','Fransiska Jemiarti','P','r','e'),O('fg','Felisima Grasilan','P','r','e'),O('fh','Frederikus Harapan','L','r','e'),
 O('bb','Bernadus Babul','L','',''),O('ta','Tarsisius Arif','L','',''),
 O('c1','Tesa','P','bb','fj'),O('c2','Gilberto','L','bb','fj'),O('c3','Nanda','P','bb','fj'),O('c4','Kamei','L','bb','fj'),O('c5','Alexa','P','ta','fg')],
 nikah:[{a:'r',b:'e'},{a:'bb',b:'fj'},{a:'ta',b:'fg'}]};
}
// Asal mengikuti garis ayah. Bila ayah (dan leluhur ayah) belum punya Asal, dipakai Asal yang diisi sendiri.
function asalDari(o,lewat=new Set()){
 if(!o)return '';
 lewat.add(o.id);const ayah=by(o.ayah);
 return (ayah&&!lewat.has(ayah.id)&&asalDari(ayah,lewat))||o.asal||'';
}
function generasi(){
 const g={};D.orang.forEach(o=>g[o.id]=1);
 // berhenti bila tidak ada lagi yang berubah; batas jumlah orang hanya jaga-jaga bila datanya berputar
 for(let i=0;i<=D.orang.length;i++){let ubah=0;const set=(id,n)=>{if(g[id]<n){g[id]=n;ubah=1}};
  D.orang.forEach(o=>[o.ayah,o.ibu].forEach(p=>g[p]&&set(o.id,g[p]+1)));
  D.nikah.forEach(n=>{set(n.a,g[n.b]);set(n.b,g[n.a])});if(!ubah)break}
 return g;
}
// ===== Gambar pohon: setiap pasangan punya garis sendiri ke anak-anaknya =====
const LK=130,CELAH=30,WARNA=['#c0392b','#1f6fb2','#2e8b57','#8e44ad','#d17a00','#00838f'];
function render(){
 const G=generasi(),seen=new Set(),kartu=[],garis=[];
 const card=(o,ref)=>{const e=document.createElement('div');e.className=`p ${o.jk}${ref?' x':''}`;e.dataset.id=o.id;
  e.innerHTML=`${foto(o)}<b>${esc(o.nama)}</b>${dariLuar(o)?'':`<small>Generasi ${G[o.id]}</small>`}${lencana(o)}${asalDari(o)?`<small>Asal: ${esc(asalDari(o))}</small>`:''}${ref?'<small>(lihat di atas)</small>':''}`;
  kartu.push(e);return e};
 // satu kelompok = seseorang beserta semua pasangan yang saling terhubung
 const mitra=id=>[...pas(id),...D.orang.filter(k=>k.ayah===id||k.ibu===id).map(k=>by(k.ayah===id?k.ibu:k.ayah)).filter(Boolean)];
 const cluster=o=>{const c=[o];for(let i=0;i<c.length;i++)mitra(c[i].id).forEach(p=>c.includes(p)||c.push(p));return c};
 let H=0,dasar=0;
 const tampung=document.createElement('div');
 const kelompok=(isi,x,y,lebar)=>{const d=document.createElement('div');d.className='cl';d.style.cssText=`left:${x}px;top:${y}px;width:${lebar}px;height:${H}px`;
  isi.forEach(([e,dx])=>{e.style.left=dx+'px';e.style.height=H+'px';d.append(e)});tampung.append(d);dasar=Math.max(dasar,y+H)};
 // node mengembalikan: lebar, titik tengah kartu orang tersebut (untuk garis dari orang tuanya), dan fungsi penempatan
 const node=o=>{
  if(seen.has(o.id)){const e=card(o,1);return {w:LK,ax:LK/2,taruh:(x,y)=>kelompok([[e,0]],x,y,LK)}}
  const c=cluster(o);c.forEach(m=>seen.add(m.id));
  // daftar pasangan (termasuk orang tua tunggal) beserta anaknya masing-masing
  const uni=new Map();
  const ambil=(a,b)=>{const ids=[a,b].filter(i=>c.includes(by(i))),k=[...ids].sort().join('|');
   if(!uni.has(k))uni.set(k,{ids,anak:[]});return uni.get(k)};
  D.nikah.forEach(n=>{if(c.includes(by(n.a))&&by(n.b))ambil(n.a,n.b)});
  D.orang.forEach(k=>{if(c.includes(by(k.ayah))||c.includes(by(k.ibu)))ambil(k.ayah,k.ibu).anak.push(k)});
  // susunan baris: orang dengan pasangan terbanyak di tengah, pasangannya di kiri dan kanan
  const teman=m=>[...uni.values()].filter(u=>u.ids.length===2&&u.ids.includes(m.id)).map(u=>by(u.ids.find(i=>i!==m.id)));
  const pusat=[...c].sort((a,b)=>teman(b).length-teman(a).length||(a.jk==='P')-(b.jk==='P'))[0];
  const baris=[pusat],antre=[pusat];
  while(antre.length){const m=antre.shift();let ke=0;
   teman(m).filter(p=>!baris.includes(p)).forEach(p=>{
    const i=baris.indexOf(m),kiri=m===pusat?teman(m).length>1&&ke++%2===0:i===0;
    if(kiri)baris.splice(m===pusat?0:i,0,p);else if(m===pusat)baris.push(p);else baris.splice(i+1,0,p);
    antre.push(p)})}
  c.forEach(m=>baris.includes(m)||baris.push(m));
  const tengah=i=>i*(LK+CELAH)+LK/2,lebarBaris=baris.length*(LK+CELAH)-CELAH;
  // titik turun setiap pasangan; pasangan yang tidak bersebelahan dihubungkan lewat bawah kartu
  let bawah=0;
  const daftar=[...uni.values()].map(u=>{
   const i=u.ids.map(id=>baris.indexOf(by(id))).sort((a,b)=>a-b);
   if(i.length===1)return {...u,i,dx:tengah(i[0])};
   if(i[1]-i[0]===1)return {...u,i,dx:tengah(i[0])+(LK+CELAH)/2};
   const jauh=i[0]===baris.indexOf(pusat)?i[1]:i[0],arah=jauh===i[1]?-1:1;
   return {...u,i,dx:tengah(jauh)+arah*(LK+CELAH)/2,lewat:bawah++};
  }).sort((a,b)=>a.dx-b.dx);
  daftar.forEach((u,n)=>u.warna=daftar.length>1?WARNA[n%WARNA.length]:'');
  // anak dikelompokkan per pasangan, urutannya sama dengan urutan garis turun
  const punya=daftar.filter(u=>u.anak.length);let lebarAnak=0;
  punya.forEach((u,n)=>{if(n)lebarAnak+=50;u.awal=lebarAnak;
   u.kid=u.anak.map((k,j)=>{if(j)lebarAnak+=24;const s=node(k);s.x=lebarAnak;lebarAnak+=s.w;return s});u.akhir=lebarAnak});
  // geser barisan anak agar batas antar kelompok berada di antara titik turun pasangannya
  let geser=0;
  if(punya.length===1){const u=punya[0];geser=u.dx-(u.kid[0].x+u.kid[0].ax+u.kid.at(-1).x+u.kid.at(-1).ax)/2}
  else if(punya.length)geser=punya.slice(1).reduce((t,u,n)=>t+(punya[n].dx+u.dx)/2-(punya[n].akhir+u.awal)/2,0)/(punya.length-1);
  const kiri=Math.min(0,punya.length?geser:0),w=Math.max(lebarBaris,punya.length?geser+lebarAnak:0)-kiri;
  const els=baris.map((m,i)=>{const e=card(m);
   // tanda warna di kartu pasangan, sama dengan warna garisnya
   const u=daftar.length>1&&m!==pusat&&daftar.find(u=>u.ids.includes(m.id)&&u.ids.includes(pusat.id));
   if(u)e.style.borderBottom='5px solid '+u.warna;
   return [e,tengah(i)-LK/2]});
  return {w,ax:tengah(baris.indexOf(o))-kiri,taruh:(x,y)=>{
   const x0=x-kiri;kelompok(els,x0,y,lebarBaris);
   const rel=y+H+12+bawah*12,anakY=rel+Math.max(0,punya.length-1)*12+28;
   daftar.forEach(u=>{
    const dx=x0+u.dx;let mulai=y+H;
    if(u.i.length===2){
     if(u.lewat===undefined){mulai=y+H/2;garis.push([`M${x0+tengah(u.i[0])+LK/2} ${mulai}h${CELAH}`,u.warna])}
     else{mulai=y+H+12+u.lewat*12;const geserPort=(u.lewat-(bawah-1)/2)*14;
      garis.push([`M${x0+tengah(u.i[0])+geserPort} ${y+H}V${mulai}H${x0+tengah(u.i[1])+geserPort}V${y+H}`,u.warna])}
     garis.push([`M${dx-4} ${mulai}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`,u.warna,1]);
    }
    if(!u.anak.length)return;
    const by0=rel+punya.indexOf(u)*12;
    u.kid.forEach(s=>{const ax=x0+geser+s.x+s.ax;garis.push([`M${dx} ${mulai}V${by0}H${ax}V${anakY}`,u.warna]);s.taruh(x0+geser+s.x,anakY)});
   });
  }};
 };
 const akar=o=>!by(o.ayah)&&!by(o.ibu);
 const pohon=[];
 D.orang.filter(o=>cluster(o).every(akar)).forEach(o=>{if(!seen.has(o.id))pohon.push(node(o))});
 D.orang.forEach(o=>{if(!seen.has(o.id))pohon.push(node(o))});
 if(!pohon.length)$('#tree').innerHTML='<p>Belum ada data.</p>';
 else{
  // ukur kartu tertinggi dulu supaya semua baris dan garis sejajar
  const ukur=document.createElement('div');ukur.className='kanvas';ukur.append(...kartu);$('#tree').replaceChildren(ukur);
  H=Math.max(...kartu.map(e=>e.offsetHeight));
  let x=0;pohon.forEach(p=>{p.taruh(x,0);x+=p.w+60});
  const lebar=x-60,svg=`<svg width="${lebar}" height="${dasar}" aria-hidden="true">${garis.map(([d,w,isi])=>`<path d="${d}" style="stroke:${w||'var(--line)'};fill:${isi?w||'var(--line)':'none'}"/>`).join('')}</svg>`;
  ukur.style.cssText=`width:${lebar}px;height:${dasar}px`;ukur.innerHTML=svg;ukur.append(...tampung.children);
 }
 $('#names').innerHTML=D.orang.map(o=>`<option value="${esc(o.nama)}">`).join('');
 $('#stat').textContent=`${D.orang.length} orang, ${Math.max(0,...Object.values(G))} generasi`;
}

const move=()=>$('#tree').style.transform=`translate(${v.x}px,${v.y}px) scale(${v.s})`;
function zoom(f,cx=$('#view').clientWidth/2,cy=$('#view').clientHeight/2){
 const s=Math.min(3,Math.max(.05,v.s*f)),r=s/v.s;v={s,x:cx-(cx-v.x)*r,y:cy-(cy-v.y)*r};move()}
function fit(min=0){const w=$('#view').clientWidth,t=$('#tree');v.s=Math.min(1,Math.max(min,w/t.offsetWidth));v.x=(w-t.offsetWidth*v.s)/2;v.y=0;move()}
// tampilan awal: jangan lebih kecil dari 70% dan pusatkan leluhur pertama; "Pas layar" tetap menampilkan semua
function awal(){fit(.7);const a=$('#tree .cl'),w=$('#view').clientWidth;
 if(a&&$('#tree').offsetWidth*v.s>w){const r=a.getBoundingClientRect(),k=$('#view').getBoundingClientRect();v.x+=k.left+w/2-r.left-r.width/2;move()}}
let lebar=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lebar){lebar=innerWidth;awal()}});
const P=new Map();let jarak=0,geser=0;
const view=$('#view'),pos=e=>{const r=view.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
view.onpointerdown=e=>{if(!P.size)geser=0;P.set(e.pointerId,pos(e));jarak=0};
onpointermove=e=>{const a=P.get(e.pointerId);if(!a)return;const b=pos(e);P.set(e.pointerId,b);
 if(P.size===1){v.x+=b.x-a.x;v.y+=b.y-a.y;geser+=Math.abs(b.x-a.x)+Math.abs(b.y-a.y);move()}
 else{const[p,q]=[...P.values()],d=Math.hypot(p.x-q.x,p.y-q.y);geser=99;if(jarak)zoom(d/jarak,(p.x+q.x)/2,(p.y+q.y)/2);jarak=d}};
onpointerup=onpointercancel=e=>{P.delete(e.pointerId);jarak=0};
view.onclick=e=>{const c=e.target.closest('.p');if(c&&geser<8)detail(c.dataset.id)};

const dlg=$('#dlg');
const show=h=>{dlg.innerHTML=h;dlg.open||dlg.showModal()};
const btn=(t,f,c='')=>{const b=document.createElement('button');b.textContent=t;b.className=c;b.onclick=f;(dlg.querySelector('.act')||dlg).append(b)};
const nomorWa=h=>{const n=h.replace(/\D/g,'');return h.trim().startsWith('+')?n:n.startsWith('0')?'62'+n.slice(1):n.startsWith('8')?'62'+n:n};
// tautan Facebook/Instagram: menerima username, @username, atau link profil
function akun(jenis,isi){
 const t=String(isi||'').trim();if(!t)return '-';
 const host=jenis==='fb'?'facebook.com':'instagram.com';
 let url='',cari=false;
 if(t.toLowerCase().includes(host)){
  try{const u=new URL(/^https?:/i.test(t)?t:'https://'+t);if(u.hostname===host||u.hostname.endsWith('.'+host))url='https://'+u.host+u.pathname+u.search}catch{}
 }else{
  const n=t.replace(/^@/,'');
  if(jenis==='fb'){
   // nama tampilan tidak unik: langsung ke profil hanya untuk @username atau yang mengandung titik/angka
   cari=!(/^[A-Za-z0-9.]+$/.test(n)&&(t.startsWith('@')||/[.\d]/.test(n)));
   url=cari?'https://www.facebook.com/search/people/?q='+encodeURIComponent(n):'https://www.facebook.com/'+n;
  }
  else if(/^[A-Za-z0-9._]+$/.test(n))url='https://www.instagram.com/'+n+'/';
 }
 if(!url)return esc(t);
 let label=cari?'Cari: '+t.replace(/^@/,''):t;
 if(t.toLowerCase().includes(host)){const b=new URL(url).pathname.split('/').filter(Boolean)[0];label=!b||b==='profile.php'||b==='share'?'Buka profil':b}
 const ikon=jenis==='fb'?'<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7.5c0-.8.4-1.2 1.3-1.2H16V3z"/>':'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>';
 return `<a class="wa ${jenis}" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${cari?'Cari di':'Buka'} ${jenis==='fb'?'Facebook':'Instagram'} ${esc(label)}"><svg viewBox="0 0 24 24" aria-hidden="true">${ikon}</svg>${esc(label)}</a>`;
}
const mati=o=>o.status==='Meninggal'||o.status==='Almarhum';
// ikon status: denyut jantung = hidup, lilin = meninggal
const lencana=o=>mati(o)?'<span class="st wafat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c3 3 3 6 0 7-3-1-3-4 0-7zM9 12h6v9H9zM6 21h12"/></svg>Meninggal</span>':o.status?'<span class="st hidup"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h5l2.500-7 5 14 2.500-7h5"/></svg>Hidup</span>':'';
// pasangan dari luar keluarga: tidak punya orang tua di silsilah dan menikah dengan anggota keluarga
function dariLuar(o){
 const punyaOrtu=x=>by(x.ayah)||by(x.ibu);if(punyaOrtu(o))return false;
 // bila keduanya tanpa orang tua (leluhur pertama), keluarga = yang pasangannya lebih banyak, lalu yang laki-laki
 return pas(o.id).some(p=>punyaOrtu(p)||pas(p.id).length>pas(o.id).length||(pas(p.id).length===pas(o.id).length&&p.jk==='L'&&o.jk==='P'));
}
function detail(id){
 const o=by(id),names=a=>a.map(x=>esc(x.nama)).join(', ')||'-';
 show(`${foto(o).replace('class="foto','class="foto besar')}<h3 style="text-align:center">${esc(o.nama)}</h3><table class="data"><tr><th>Status</th><td>:</td><td>${lencana(o)||'Belum diisi'}</td></tr><tr><th>Asal</th><td>:</td><td>${esc(asalDari(o)||'-')}</td></tr><tr><th>Alamat tempat tinggal</th><td>:</td><td>${esc(o.alamat||'-')}</td></tr><tr><th>No. telepon</th><td>:</td><td>${o.hp?`<a class="wa" href="https://wa.me/${nomorWa(o.hp)}" target="_blank" rel="noopener" aria-label="Chat WhatsApp ${esc(o.hp)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.800 13.500L3 21l4.600-1.200A9 9 0 1 0 12 3z"/></svg>${esc(o.hp)}</a>`:'-'}</td></tr><tr><th>Facebook</th><td>:</td><td>${akun('fb',o.fb)}</td></tr><tr><th>Instagram</th><td>:</td><td>${akun('ig',o.ig)}</td></tr><tr><th>Ayah</th><td>:</td><td>${names([by(o.ayah)].filter(Boolean))}</td></tr><tr><th>Ibu</th><td>:</td><td>${names([by(o.ibu)].filter(Boolean))}</td></tr><tr><th>Pasangan</th><td>:</td><td>${names(pas(id))}</td></tr><tr><th>Anak</th><td>:</td><td>${names(D.orang.filter(k=>k.ayah===id||k.ibu===id))}</td></tr></table><div class="row act"></div>`);
 if(admin){
  btn('Tambah Istri/Suami',()=>form(null,{jk:o.jk==='P'?'L':'P'},id));
  btn('Tambah anak',()=>form(null,{},null,id));
  btn('Ubah data',()=>form(o));
  pas(id).forEach(p=>btn('Lepas pasangan: '+p.nama,async()=>{
   // pasangan dari luar keluarga ikut dihapus, anaknya tetap ada
   const luar=[[p,o],[o,p]].find(([a,b])=>!a.ayah&&!a.ibu&&pas(a.id).length===1&&D.orang.every(k=>(k.ayah!==a.id&&k.ibu!==a.id)||k.ayah===b.id||k.ibu===b.id));
   const teks=luar?`${luar[0].nama} akan dihapus dari silsilah. Anaknya tetap tercatat pada ${luar[1].nama}.`:'Keduanya anggota keluarga, jadi datanya tetap ada. Hanya hubungan pernikahannya yang dilepas.';
   if(!await pesan(teks,{judul:'Lepas pasangan?',ikon:PUTUS,ok:'Lepas',batal:1}))return;
   D.nikah=D.nikah.filter(n=>!((n.a===id&&n.b===p.id)||(n.b===id&&n.a===p.id)));
   if(luar){const x=luar[0].id;D.orang=D.orang.filter(k=>k.id!==x);D.orang.forEach(k=>{if(k.ayah===x)k.ayah='';if(k.ibu===x)k.ibu=''})}
   render();detail(luar?luar[1].id:id);beres('Pasangan berhasil dilepas.','Berhasil dilepas')}));
  btn('Hapus orang',async()=>{if(!await pesan('Data '+o.nama+' akan dihapus dan tidak bisa dikembalikan.',{judul:'Hapus anggota?',ikon:SAMPAH,ok:'Hapus',batal:1}))return;D.orang=D.orang.filter(x=>x!==o);D.orang.forEach(k=>{if(k.ayah===id)k.ayah='';if(k.ibu===id)k.ibu=''});D.nikah=D.nikah.filter(n=>n.a!==id&&n.b!==id);render();dlg.close();beres(o.nama+' berhasil dihapus.','Berhasil dihapus')});
 }
 if(!admin)btn('Lapor data salah',()=>chatAdmin(o));
 btn('Tutup',()=>dlg.close());
}
// teruskan Asal ayah ke anak, cucu, dan seterusnya lewat garis laki-laki.
// Yang diperbarui hanya Asal yang masih kosong atau sama dengan Asal lama ayahnya.
function turunkanAsal(ayah,lama){
 if(!ayah.asal)return;
 D.orang.filter(k=>k.ayah===ayah.id&&k.asal!==ayah.asal&&(!k.asal||k.asal===lama)).forEach(k=>{const l=k.asal;k.asal=ayah.asal;turunkanAsal(k,l)});
}
function form(o,awal={},nikahDengan,induk){
 const d={jk:'L',status:'Hidup',...awal,...o};if(d.status==='Almarhum')d.status='Meninggal';
 const opt=(list,val)=>list.map(([k,t])=>`<option value="${esc(k)}"${k===(val||'')?' selected':''}>${esc(t)}</option>`).join('');
 const turun=new Set(o?[o.id]:[]);let n;do{n=turun.size;D.orang.forEach(k=>(turun.has(k.ayah)||turun.has(k.ibu))&&turun.add(k.id))}while(turun.size>n);
 const ortu=jk=>[['','Tidak diketahui'],...D.orang.filter(x=>x.jk===jk&&!turun.has(x.id)).map(x=>[x.id,x.nama])];
 const inp=(k,t)=>`<label>${t}<input name="${k}" value="${esc(d[k])}"${k==='nama'?' required':''}></label>`;
 const sel=(k,t,list)=>`<label>${t}<select name="${k}">${opt(list,d[k])}</select></label>`;
 show(`<form><h3>${o?'Ubah data':'Anggota baru'}</h3>${inp('nama','Nama')}${sel('status','Status',[['Hidup','Masih hidup'],['Meninggal','Meninggal'],['','Belum diisi']])}${inp('asal','Asal')}${inp('alamat','Alamat tempat tinggal')}
 <label>No. telepon (opsional)<input name="hp" type="tel" value="${esc(d.hp)}"></label>${inp('fb','Link profil Facebook (opsional, salin dari profilnya)')}${inp('ig','Nama pengguna atau link Instagram (opsional)')}<label>Foto profil (opsional)<input name="file" type="file" accept="image/*"></label>${d.foto?'<label><input name="buang" type="checkbox" style="width:auto"> Hapus foto</label>':''}
 ${sel('jk','Jenis kelamin',[['L','Laki-laki'],['P','Perempuan']])}${induk?(pas(induk).length>1?`<label>Anak dari ${esc(by(induk).nama)} dengan<select name="lain">${opt(pas(induk).map(x=>[x.id,x.nama]),pas(induk)[0].id)}</select></label>`:`<p>Orang tua: <b>${[by(induk),...pas(induk)].map(x=>esc(x.nama)).join(' dan ')}</b></p><input type="hidden" name="lain" value="${pas(induk)[0]?.id||''}">`):''}
 ${o||nikahDengan||induk?'':sel('pasangan','Istri/Suami dari (kosongkan jika menambah anak)',[['','Bukan istri/suami'],...D.orang.map(x=>[x.id,x.nama])])}
 ${nikahDengan||induk||(o&&!o.ayah&&!o.ibu&&pas(o.id).length)?'':sel('ayah','Ayah',ortu('L'))+sel('ibu','Ibu',ortu('P'))}
 <p class="row"><button class="pri">Simpan</button><button type="button" id="batal">Batal</button></p></form>`);
 $('#batal').onclick=()=>dlg.close();
 // istri/suami dipilih: jenis kelamin disesuaikan, pilihan Ayah dan Ibu disembunyikan
 const pilih=dlg.querySelector('[name=pasangan]');
 if(pilih)pilih.onchange=()=>{const s=by(pilih.value);if(s)dlg.querySelector('[name=jk]').value=s.jk==='P'?'L':'P';
  ['ayah','ibu'].forEach(n=>{const el=dlg.querySelector(`[name=${n}]`);el.disabled=!!s;el.closest('label').style.display=s?'none':''})};
 [['ayah','ibu'],['ibu','ayah']].forEach(([x,y])=>{const el=dlg.querySelector(`[name=${x}]`),lain=dlg.querySelector(`[name=${y}]`);if(el)el.onchange=()=>{const p=pas(el.value)[0];if(p&&!lain.value&&[...lain.options].some(q=>q.value===p.id))lain.value=p.id}});
 // Asal mengikuti Asal ayah; bisa diisi manual hanya bila ayah belum punya Asal
 const kolomAsal=dlg.querySelector('[name=asal]');let asalOtomatis='';
 const isiAsal=()=>{const a=dlg.querySelector('[name=ayah]');
  const id=induk?(by(induk).jk==='P'?dlg.querySelector('[name=lain]').value:induk):a?(a.disabled?'':a.value):o?.ayah;
  const ikut=asalDari(by(id));
  if(ikut)kolomAsal.value=ikut;else if(asalOtomatis&&kolomAsal.value===asalOtomatis)kolomAsal.value='';
  asalOtomatis=ikut;kolomAsal.readOnly=!!ikut};
 ['ayah','ibu','lain','pasangan'].forEach(n=>dlg.querySelector(`[name=${n}]`)?.addEventListener('change',isiAsal));
 isiAsal();
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();
  const {lain,file,buang,pasangan,...isi}=Object.fromEntries(new FormData(e.target));
  if(induk)Object.assign(isi,by(induk).jk==='P'?{ibu:induk,ayah:lain}:{ayah:induk,ibu:lain});
  if(!isi.nama.trim())return;
  if(buang)isi.foto='';
  if(file?.size)try{isi.foto=await kecil(file)}catch{return pesan('Foto tidak bisa dibaca. Coba gambar JPG atau PNG.')}
  const t=o||{id:uid()},asalLama=t.asal;Object.assign(t,isi);if(!o)D.orang.push(t);
  D.orang.forEach(k=>{if((t.jk==='P'&&k.ayah===t.id)||(t.jk==='L'&&k.ibu===t.id))[k.ayah,k.ibu]=[k.ibu,k.ayah]});
  const p=nikahDengan||pasangan;if(p&&!pas(t.id).some(x=>x.id===p))D.nikah.push({a:p,b:t.id});
  turunkanAsal(t,asalLama);
  render();dlg.close();beres(o?'Perubahan data '+t.nama+' berhasil disimpan.':t.nama+' berhasil ditambahkan.')};
}
$('#add').onclick=()=>form();$('#zi').onclick=()=>zoom(1.25);$('#zo').onclick=()=>zoom(.8);$('#fit').onclick=()=>fit();
let cariTerakhir;
function keAnggota(e){
 cariTerakhir=e.target.value;
 const q=e.target.value.trim().toLowerCase();if(!q)return;
 let cocok=D.orang.filter(x=>x.nama.trim().toLowerCase()===q);
 if(!cocok.length)cocok=D.orang.filter(x=>x.nama.toLowerCase().includes(q));
 if(!cocok.length)return pesan('Nama "'+e.target.value+'" tidak ditemukan.');
 e.target.blur();
 if(cocok.length===1)keKartu(cocok[0].id);else pilihAnggota(cocok);
}
// lebih dari satu nama cocok: tampilkan semuanya beserta pembedanya
function pilihAnggota(daftar){
 const G=generasi(),nama=a=>a.filter(Boolean).map(x=>x.nama).join(' dan ');
 show(`<h3>${daftar.length} anggota ditemukan</h3><div class="act" style="display:grid;gap:8px"></div>`);
 // warna bergantian dari palet, agar pilihan mudah dibedakan
 const palet=[['#00995E','#fff'],['#FB7DA8','#2b0513'],['#552CB7','#fff'],['#FFC567','#2b1a00'],['#FD5A46','#210500'],['#058CD7','#fff']];
 daftar.forEach((o,i)=>{const ortu=nama([by(o.ayah),by(o.ibu)]),teman=nama(pas(o.id)),asal=asalDari(o);
  btn('',()=>{dlg.close();keKartu(o.id)});
  const b=dlg.querySelector('.act').lastChild;b.style.textAlign='left';
  const [latar,teks]=palet[i%palet.length];b.style.setProperty('background',latar,'important');b.style.setProperty('color',teks,'important');
  b.innerHTML=`<b>${esc(o.nama)}</b><br><small>${esc([ortu&&'Anak dari '+ortu,teman&&(o.jk==='P'?'Istri dari ':'Suami dari ')+teman,!dariLuar(o)&&'Generasi '+G[o.id],asal&&'Asal: '+asal].filter(Boolean).join(' · '))}</small>`});
 btn('Tutup',()=>dlg.close());
}
function keKartu(id){
 if(v.s<1){v.s=1;move()} // perbesar supaya kartu yang dicari terbaca
 const el=$(`.p[data-id="${id}"]`),r=el.getBoundingClientRect(),w=view.getBoundingClientRect();
 v.x+=w.left+w.width/2-r.left-r.width/2;v.y+=w.top+w.height/3-r.top;move();el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),2500)}
$('#q').onchange=keAnggota;
// Enter pada nama yang sama tidak memicu onchange, jadi ditangani di sini
$('#q').onkeydown=e=>{if(e.key==='Enter'&&e.target.value===cariTerakhir)keAnggota(e)};
// memilih nama dari daftar saran langsung berpindah, tanpa perlu menekan Enter
$('#q').oninput=e=>{if((!e.inputType||e.inputType==='insertReplacementText')&&D.orang.some(o=>o.nama===e.target.value))keAnggota(e)};
const hash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
let admin=false,lokal=null,terbit=null;
const unduh=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='data.json';a.click();sukses('File data.json sedang diunduh.','Data disimpan')};
// ikon tab mengikuti logo dari admin; tanpa logo kembali ke favicon bawaan
const ikonAsal=[...document.querySelectorAll('link[rel=icon]')],sentuhAsal=$('link[rel=apple-touch-icon]').getAttribute('href');
async function pasangIkon(logo){
 if(/^data:image\//.test(logo||''))try{logo=await gambar(logo,192)}catch{}
 const ada=/^data:image\//.test(logo||'');
 document.querySelectorAll('link[rel=icon]').forEach(l=>l.remove());
 if(ada){const l=document.createElement('link');l.rel='icon';l.type='image/png';l.href=logo;document.head.append(l)}
 else document.head.append(...ikonAsal);
 $('link[rel=apple-touch-icon]').href=ada?logo:sentuhAsal;
}
function merek(){
 const m=D.app||{},nama=m.nama||'Silsilah Keluarga';document.title=nama;pasangIkon(m.logo);
 const h=$('h1');h.textContent=nama;
 const i=new Image();i.src=m.logo||'icon-192.png';i.alt='';i.style.cssText='width:36px;height:36px;border-radius:8px;vertical-align:middle;margin-right:8px';i.onclick=()=>$('#menu').click();h.prepend(i);
}
const gambar=(src,n)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),m=Math.min(i.width,i.height);c.width=c.height=n;c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,n,n);ok(c.toDataURL('image/png'))};i.onerror=no;i.src=src});
const foto=o=>o.foto&&/^data:image\//.test(o.foto)?`<img class="foto" src="${esc(o.foto)}" alt="Foto ${esc(o.nama)}">`:`<div class="foto${o.jk==='P'?' P':''}">${SILUET[o.jk==='P'?'P':'L']}</div>`;
const kecil=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const c=document.createElement('canvas'),m=Math.min(i.width,i.height);c.width=c.height=240;c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,240,240);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};i.onerror=no;i.src=u});
const kirim=(url,nama)=>{const a=document.createElement('a');a.href=url;a.download=nama;a.click()};
function formMerek(){
 show(`<form><h3>Nama dan logo</h3><label>Nama aplikasi<input id="an" required maxlength="30" value="${esc(D.app?.nama||'Silsilah Keluarga')}"></label><label>Logo / ikon (gambar persegi paling bagus)<input id="al" type="file" accept="image/*"></label><p class="row"><button class="pri">Simpan</button><button type="button" id="batal">Batal</button></p></form>`);
 $('#batal').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();
  const nama=$('#an').value.trim(),f=$('#al').files[0];if(!nama)return;
  let logo=D.app?.logo;
  if(f){const u=URL.createObjectURL(f);try{logo=await gambar(u,512)}catch{return pesan('Gambar tidak bisa dibaca')}finally{URL.revokeObjectURL(u)}}
  D.app={nama,logo};merek();dlg.close();beres('Nama dan logo berhasil disimpan.')};
}
// ikon maskable: logo di tengah latar putih supaya tidak terpotong
const ikonPenuh=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=512;
 x.fillStyle='#fff';x.fillRect(0,0,512,512);x.drawImage(i,82,82,348,348);ok(c.toDataURL('image/png'))};i.onerror=no;i.src=src});
async function fileIkon(){
 const nama=D.app?.nama||'Silsilah Keluarga';
 kirim(URL.createObjectURL(new Blob([JSON.stringify({name:nama,short_name:nama.slice(0,12),start_url:'./index.html',scope:'./',display:'standalone',background_color:'#e4f0ee',theme_color:'#c32148',icons:[...[192,512].map(n=>({src:`icon-${n}.png`,sizes:`${n}x${n}`,type:'image/png'})),{src:'icon-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]})],{type:'application/json'})),'manifest.json');
 if(D.app?.logo)for(const n of[192,512])kirim(await gambar(D.app.logo,n),`icon-${n}.png`);
 if(D.app?.logo)kirim(await ikonPenuh(D.app.logo),'icon-maskable-512.png');
 sukses('File nama dan ikon sedang diunduh.');
}
function mode(a){admin=a;D=(a?lokal||terbit:terbit||lokal)||contoh();if(a)lokal=D;$('#add').hidden=!a;$('#menu').textContent=a?'Menu admin':'Login admin';dlg.close();merek();render();awal()}
function login(){
 show(`<form><h3>Login admin</h3><label>Kata sandi<input type="password" id="pw" required></label><p class="row"><button class="pri">Masuk</button><button type="button" id="batal">Batal</button></p></form>`);
 mata($('#pw'));
 $('#batal').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();
  const isian=$('#pw').value,tombol=dlg.querySelector('.pri');tombol.disabled=true;tombol.textContent='Memeriksa data…';
  const server=await ambil();if(server)terbit=server;
  // kata sandi ikut data server, kecuali HP ini punya perubahan yang belum terkirim
  const sumber=!server||await belumTerkirim(server)?lokal||terbit:terbit;
  const sandi=sumber?.sandi||lokal?.sandi||await hash('rahun123');
  if(await hash(isian)!==sandi){tombol.disabled=false;tombol.textContent='Masuk';return pesan('Kata sandi salah')}
  await samakan(server);mode(true);sukses('Anda masuk sebagai admin.','Login berhasil');
  if(localStorage.belumKirim&&localStorage.ghToken)terbitkan()};
}
$('#menu').onclick=()=>{
 if(!admin)return login();
 show('<h3>Menu admin</h3><div class="row act"></div>');
 btn('Simpan data untuk pengguna',unduh,'pri');
 btn('Pulihkan dari file',()=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{const x=JSON.parse(await i.files[0].text());if(!Array.isArray(x.orang)||!Array.isArray(x.nikah)||x.orang.some(o=>!/^[\w-]+$/.test(o.id)||!['L','P'].includes(o.jk)))throw 0;if(await pesan('Semua data diganti dengan isi file ini.',{judul:'Pulihkan data?',ikon:BERKAS,ok:'Ganti',batal:1})){D=lokal=x;merek();render();fit();dlg.close();beres('Data berhasil dipulihkan dari file.','Berhasil dipulihkan')}}catch{pesan('File tidak valid')}};i.click()});
 btn('Ubah nama dan logo',formMerek);
 btn('Simpan file nama dan ikon',fileIkon);
 btn('Ganti kata sandi',async()=>{const p=await pesan('Minimal 6 karakter.',{judul:'Kata sandi baru',ikon:KUNCI,ok:'Simpan',batal:1,isian:1});if(p===false)return;if(p.length<6)return pesan('Terlalu pendek');D.sandi=await hash(p);if(await save())pesan('Kata sandi diganti. Simpan data untuk pengguna, lalu unggah agar berlaku di HP lain.',{judul:'Berhasil',ikon:CENTANG})});
 btn('Keluar',()=>{mode(false);sukses('Anda sudah keluar dari admin.')});
 btn('Tutup',()=>dlg.close());
};
$('#theme').onclick=()=>{localStorage.tema=document.documentElement.classList.toggle('dark')?'dark':''};
if(localStorage.tema)document.documentElement.classList.add('dark');
const req=indexedDB.open('silsilah',1);
req.onupgradeneeded=()=>req.result.createObjectStore('k');
req.onsuccess=()=>{db=req.result;const g=db.transaction('k').objectStore('k').get('data');g.onsuccess=async()=>{lokal=g.result||null;
 try{const r=await fetch('data.json',{cache:'no-store'});if(r.ok)terbit=await r.json()}catch{}
 if(!window.FIREBASE?.apiKey)mode(false)}};
req.onerror=()=>pesan('Penyimpanan tidak bisa dibuka (jangan pakai mode samaran)');
navigator.storage?.persist?.();
// saat aplikasi dibuka lagi, muat ulang sendiri bila file di server sudah berubah
let tanda;
async function cekBaru(){
 try{const t=(await Promise.all(['index.html','app.js','data.json'].map(f=>fetch(f,{cache:'no-cache'}).then(r=>r.ok?r.text():'')))).join('\n');
  if(tanda===undefined)tanda=t;
  else if(t!==tanda&&!admin&&!dlg.open)location.reload()}catch{}
}
if(location.protocol.startsWith('http')){cekBaru();addEventListener('online',cekBaru);setInterval(()=>{if(!document.hidden)cekBaru()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)cekBaru()});addEventListener('pageshow',e=>{if(e.persisted)cekBaru()})}
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');

// ===== Publikasi otomatis: kirim data.json ke GitHub setiap kali admin menyimpan =====
// Token hanya disimpan di HP admin, tidak pernah ditulis ke dalam file aplikasi.
const repoGH=()=>{if(!location.hostname.endsWith('.github.io'))return null;
 const pemilik=location.hostname.split('.')[0],bagian=location.pathname.split('/').slice(1,-1);
 return {api:`https://api.github.com/repos/${pemilik}/${bagian[0]||location.hostname}/contents/${[...bagian.slice(1),'data.json'].join('/')}`}};
const base64=t=>{let s='';new TextEncoder().encode(t).forEach(b=>s+=String.fromCharCode(b));return btoa(s)};
// ===== Sinkronisasi antar perangkat =====
// localStorage.dasar = sidik data server yang menjadi asal salinan di HP ini
const salin=x=>JSON.parse(JSON.stringify(x));
const sidik=x=>hash(JSON.stringify(x));
const kepalaGH=(token,jenis='object')=>({Authorization:'Bearer '+token,Accept:`application/vnd.github.${jenis}+json`});
// baca data.json langsung dari GitHub (selalu terbaru, tanpa menunggu GitHub Pages)
async function bacaGH(r,token){
 const h=await fetch(r.api,{headers:kepalaGH(token),cache:'no-store'});
 if(h.status===404)return {};
 if(!h.ok)throw h.status;
 const j=await h.json();let teks;
 if(j.content)teks=new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\s/g,'')),c=>c.charCodeAt(0)));
 else{const m=await fetch(r.api,{headers:kepalaGH(token,'raw'),cache:'no-store'});if(!m.ok)throw m.status;teks=await m.text()} // file di atas 1 MB
 let data=null;try{data=JSON.parse(teks)}catch{}
 return {sha:j.sha,data};
}
async function ambil(){
 const r=repoGH(),token=localStorage.ghToken;
 if(r&&token)try{const x=await bacaGH(r,token);if(x.data?.orang)return x.data}catch{if(lokal)return null}
 try{const h=await fetch('data.json?segar='+Date.now(),{cache:'no-store'});if(h.ok){const d=await h.json();if(d.orang)return d}}catch{}
 return null;
}
async function belumTerkirim(server){
 const dasar=localStorage.dasar;
 return !!(lokal&&server&&dasar&&await sidik(server)===dasar&&await sidik(lokal)!==dasar);
}
const simpanSalinan=data=>new Promise(ok=>{const t=db.transaction('k','readwrite');t.objectStore('k').put(data,'data');t.oncomplete=()=>ok(true);t.onabort=()=>ok(false)});
async function pakaiServer(server){
 lokal=salin(server);
 if(await simpanSalinan(lokal)){localStorage.dasar=await sidik(server);delete localStorage.belumKirim}
}
// tentukan data mana yang dipakai admin saat login
async function samakan(server){
 if(!server)return pesan('Data server tidak bisa diambil. Yang tampil adalah salinan di HP ini dan mungkin belum terbaru.');
 if(!lokal)return pakaiServer(server);
 const s=await sidik(server),l=await sidik(lokal),dasar=localStorage.dasar;
 if(l===s||l===dasar)return pakaiServer(server); // HP ini tidak punya perubahan sendiri
 if(s===dasar)return; // hanya HP ini yang berubah: pertahankan
 if(await pesan('Data di HP ini berbeda dengan data server. Pilih data yang dipakai. Jika memakai data server, perubahan yang hanya ada di HP ini hilang.',{judul:'Data berbeda',ok:'Data server',batal:'Data HP ini'}))await pakaiServer(server);
}

let antre=Promise.resolve();
function terbitkan(){
 localStorage.belumKirim='1';
 const isi=salin(D); // dibekukan sekarang, supaya logout tidak mengubah yang dikirim
 return antre=antre.then(async()=>{
  const r=repoGH(),token=localStorage.ghToken;if(!r||!token)return;
  try{
   const lama=await bacaGH(r,token);
   if(lama.data){
    const s=await sidik(lama.data);
    if(s!==localStorage.dasar&&s!==await sidik(isi)&&!await pesan('Data server sudah diubah dari HP lain. Jika ditimpa, perubahan dari HP itu hilang.',{judul:'Data server lebih baru',ok:'Timpa',batal:'Jangan kirim'}))return;
   }
   const h=await fetch(r.api,{method:'PUT',headers:kepalaGH(token),body:JSON.stringify({message:'Perbarui data keluarga',content:base64(JSON.stringify(isi)),sha:lama.sha})});
   if(!h.ok)throw h.status;
   localStorage.dasar=await sidik(isi);terbit=isi;delete localStorage.belumKirim;
   if(!admin){D=salin(isi);merek();render()}
   sukses('Data terkirim ke server.','Terkirim');
  }catch(e){pesan(e===401?'Token di perangkat ini salah atau kedaluwarsa (401). Buka Menu admin, pilih Ganti token GitHub.':typeof e==='number'?`GitHub menolak (kode ${e}). Periksa token dan izinnya.`:'Data tersimpan di HP ini, tetapi belum terkirim. Akan dikirim saat online, atau saat Anda login admin lagi.')}
 });
}
const simpanLokal=save;
save=async()=>{const ok=await simpanLokal();if(ok&&admin&&localStorage.ghToken)terbitkan();return ok};
addEventListener('online',()=>{if(admin&&localStorage.belumKirim&&localStorage.ghToken)terbitkan()});
const menuLama=$('#menu').onclick;
$('#menu').onclick=()=>{menuLama();if(!admin)return;
 btn(localStorage.ghToken?'Ganti token GitHub':'Aktifkan kirim otomatis',async()=>{
  if(!repoGH())return pesan('Buka aplikasi lewat alamat github.io terlebih dahulu.');
  const isian=await pesan('Tempel token GitHub Anda.',{judul:'Token GitHub',ikon:KUNCI,ok:'Simpan',batal:1,isian:1,token:1});
  if(!isian)return;
  // buang spasi, baris baru, dan karakter tak terlihat yang sering ikut tersalin di HP
  const t=isian.replace(/[\s\u200B-\u200D\u2060\uFEFF"']/g,'');
  if(!/^(ghp_|github_pat_)\w+$/.test(t))return pesan('Ini bukan token GitHub. Token diawali ghp_ atau github_pat_. Salin ulang seluruhnya.');
  try{const h=await fetch('https://api.github.com/user',{headers:kepalaGH(t),cache:'no-store'});
   if(h.status===401)return pesan('GitHub tidak mengenali token ini (401). Mungkin tidak tersalin lengkap, sudah kedaluwarsa, atau sudah diganti.')}
  catch{return pesan('Token belum bisa diperiksa. Sambungkan internet lalu coba lagi.')}
  localStorage.ghToken=t;terbitkan()});
 if(localStorage.ghToken){
  btn('Kirim data sekarang',terbitkan);
  btn('Hapus token dari HP ini',()=>{delete localStorage.ghToken;dlg.close();sukses('Token dihapus.')});
 }
};

// ===== File APK untuk dibagikan ke anggota keluarga =====
const unduhApk=()=>kirim('Silsilah-Keluarga.apk','Silsilah-Keluarga.apk');
if(navigator.userAgent.includes('SilsilahAPK'))$('#apk').hidden=true;
else{$('#apk').onclick=unduhApk;addEventListener('appinstalled',unduhApk)}

// ===== Warna tombol menurut fungsinya (warnanya ada di index.html) =====
const WARNA_TOMBOL=[[/^Chat admin/,'hijau'],[/^Lapor/,'jingga'],[/^Simpan file/,'kuning'],[/^Ganti kata sandi/,'jingga'],[/^(Ganti token|Aktifkan)/,'biru'],[/^Kirim data/,'hijau'],[/^(Batal|Jangan kirim)$/,'batal'],[/^Tambah/,'tambah'],[/^(Hapus|Keluar)/,'maroon'],
 [/^(Simpan|Masuk|Oke)/,'hijau'],[/^(Ubah|Ganti|Login|Menu)/,'ungu'],[/^Lepas/,'jingga'],[/^(Pulihkan|＋|－)/,'pink'],[/^Pas layar/,'kuning']];
function warnaiTombol(){document.querySelectorAll('button:not(.mata)').forEach(b=>{
 b.dataset.w=b.id==='theme'?'kuning':(WARNA_TOMBOL.find(([pola])=>pola.test(b.textContent.trim()))||[,'biru'])[1]})}
new MutationObserver(warnaiTombol).observe(document.body,{childList:true,subtree:true,characterData:true});
warnaiTombol();

// ===== Chat admin lewat WhatsApp (pesan saat offline ditahan WhatsApp lalu terkirim saat online) =====
function chatAdmin(o){
 if(!D.wa)return pesan('Nomor WhatsApp admin belum diisi. Admin dapat mengisinya di Menu admin.');
 const awal=o?`Halo Admin, data "${o.nama}" di Silsilah Keluarga perlu diperbaiki.\nYang salah: `:localStorage.drafChat||'Halo Admin, ';
 show(`<h3>Chat admin</h3><label for="isiChat">Pesan Anda</label><textarea id="isiChat"></textarea><p style="font-size:13px;color:var(--mut)">Jika Anda merasa data anggota keluarga ada yang salah, silakan hubungi Admin.</p><div class="row act"><a class="wa" id="kirimChat" target="_blank" rel="noopener">Kirim lewat WhatsApp</a></div>`);
 const isi=$('#isiChat'),a=$('#kirimChat');
 const perbarui=()=>{a.href=`https://wa.me/${nomorWa(D.wa)}?text=${encodeURIComponent(isi.value.trim())}`;if(!o)localStorage.drafChat=isi.value};
 isi.value=awal;perbarui();isi.oninput=perbarui;
 a.onclick=e=>{if(!isi.value.trim()){e.preventDefault();pesan('Tulis pesan terlebih dahulu.')}};
 btn('Tutup',()=>dlg.close());
}
$('#chat').onclick=()=>chatAdmin();
function formNomorAdmin(){
 show(`<form><h3>Nomor WhatsApp admin</h3><label>Contoh: 081234567890 (kosongkan untuk menonaktifkan)<input id="wa" type="tel" value="${esc(D.wa)}"></label><p class="row"><button class="pri">Simpan</button><button type="button" id="batal">Batal</button></p></form>`);
 $('#batal').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=e=>{e.preventDefault();const n=$('#wa').value.trim();
  if(n&&nomorWa(n).length<9)return pesan('Nomor tidak valid.');
  D.wa=n;dlg.close();beres('Nomor admin berhasil disimpan.')};
}
const menuChat=$('#menu').onclick;
$('#menu').onclick=()=>{menuChat();if(admin)btn('Nomor WhatsApp admin',formNomorAdmin)};
