const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let D={orang:[],nikah:[]},db,v={x:0,y:0,s:1};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const by=id=>D.orang.find(o=>o.id===id);
const pas=id=>D.nikah.filter(n=>n.a===id||n.b===id).map(n=>by(n.a===id?n.b:n.a)).filter(Boolean);
const save=()=>db.transaction('k','readwrite').objectStore('k').put(D,'data').onerror=()=>alert('Gagal menyimpan');

function contoh(){
 const O=(id,nama,jk,ayah,ibu,status='Hidup')=>({id,nama,jk,ayah,ibu,status});
 return {orang:[O('r','Rafael Rahun','L','','','Almarhum'),O('e','Emerensiana Gamut','P','','',''),
 O('fj','Fransiska Jemiarti','P','r','e'),O('fg','Felisima Grasilan','P','r','e'),O('fh','Frederikus Harapan','L','r','e'),
 O('bb','Bernadus Babul','L','',''),O('ta','Tarsisius Arif','L','',''),
 O('c1','Tesa','P','bb','fj'),O('c2','Gilberto','L','bb','fj'),O('c3','Nanda','P','bb','fj'),O('c4','Kamei','L','bb','fj'),O('c5','Alexa','P','ta','fg')],
 nikah:[{a:'r',b:'e'},{a:'bb',b:'fj'},{a:'ta',b:'fg'}]};
}
function generasi(){
 const g={};D.orang.forEach(o=>g[o.id]=1);
 for(let i=0;i<30;i++){let ubah=0;const set=(id,n)=>{if(g[id]<n){g[id]=n;ubah=1}};
  D.orang.forEach(o=>[o.ayah,o.ibu].forEach(p=>g[p]&&set(o.id,g[p]+1)));
  D.nikah.forEach(n=>{set(n.a,g[n.b]);set(n.b,g[n.a])});if(!ubah)break}
 return g;
}
function render(){
 const G=generasi(),seen=new Set();
 const card=(o,ref)=>`<div class="p ${o.jk}${ref?' x':''}" data-id="${o.id}"><b>${esc(o.nama)}</b><small>Generasi ${G[o.id]}</small><small>${mati(o)?'✝ Meninggal':o.status?'● Hidup':''}</small>${o.asal?`<small>Asal: ${esc(o.asal)}</small>`:''}${ref?'<small>(lihat di atas)</small>':''}</div>`;
 // satu kelompok = seseorang beserta semua pasangan yang saling terhubung
 const cluster=o=>{const c=[o];for(let i=0;i<c.length;i++)pas(c[i].id).forEach(p=>c.includes(p)||c.push(p));return c};
 const node=o=>{
  if(seen.has(o.id))return `<li>${card(o,1)}</li>`;
  const c=cluster(o);c.forEach(m=>seen.add(m.id));
  const ids=c.map(m=>m.id),uni={};
  D.orang.forEach(k=>{if(!ids.includes(k.ayah)&&!ids.includes(k.ibu))return;(uni[(k.ayah||'')+'|'+(k.ibu||'')]??=[]).push(k)});
  D.nikah.forEach(n=>{if(!ids.includes(n.a))return;const [a,b]=by(n.a)?.jk==='P'?[n.b,n.a]:[n.a,n.b];uni[a+'|'+b]??=[]});
  const sub=Object.entries(uni).map(([key,kids])=>{
   const nm=key.split('|').map(i=>by(i)?.nama).filter(Boolean).map(esc).join(' ♥ ');
   return `<li><div class="u">${nm}${kids.length?` (${kids.length} anak)`:''}</div>${kids.length?`<ul>${kids.map(node).join('')}</ul>`:''}</li>`}).join('');
  return `<li><div class="cl">${c.map(m=>card(m)).join('')}</div>${sub?`<ul>${sub}</ul>`:''}</li>`;
 };
 const akar=o=>!by(o.ayah)&&!by(o.ibu);
 let html=D.orang.filter(o=>cluster(o).every(akar)).map(o=>seen.has(o.id)?'':node(o)).join('');
 D.orang.forEach(o=>{if(!seen.has(o.id))html+=node(o)});
 $('#tree').innerHTML=html?html.replace(/^/,'<ul style="padding:0;gap:30px" class="top">')+'</ul>':'<p>Belum ada data.</p>';
 const top=$('#tree .top');if(top)top.querySelectorAll(':scope>li').forEach(li=>li.classList.add('root'));
 $('#names').innerHTML=D.orang.map(o=>`<option value="${esc(o.nama)}">`).join('');
 $('#stat').textContent=`${D.orang.length} orang, ${Math.max(0,...Object.values(G))} generasi`;
}

const move=()=>$('#tree').style.transform=`translate(${v.x}px,${v.y}px) scale(${v.s})`;
function zoom(f,cx=$('#view').clientWidth/2,cy=$('#view').clientHeight/2){
 const s=Math.min(3,Math.max(.05,v.s*f)),r=s/v.s;v={s,x:cx-(cx-v.x)*r,y:cy-(cy-v.y)*r};move()}
function fit(){const w=$('#view').clientWidth,t=$('#tree');v.s=Math.min(1,w/t.offsetWidth);v.x=(w-t.offsetWidth*v.s)/2;v.y=0;move()}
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
const mati=o=>o.status==='Meninggal'||o.status==='Almarhum';
function detail(id){
 const o=by(id),names=a=>a.map(x=>esc(x.nama)).join(', ')||'-';
 show(`<h3>${esc(o.nama)}</h3><p>Status: ${mati(o)?'Meninggal':o.status?'Masih hidup':'Belum diisi'}<br>Asal: ${esc(o.asal||'-')}<br>Alamat tempat tinggal: ${esc(o.alamat||'-')}<br>Ayah: ${names([by(o.ayah)].filter(Boolean))}<br>Ibu: ${names([by(o.ibu)].filter(Boolean))}<br>Pasangan: ${names(pas(id))}<br>Anak: ${names(D.orang.filter(k=>k.ayah===id||k.ibu===id))}</p><div class="row act"></div>`);
 if(admin){
  btn(mati(o)?'Ubah status: masih hidup':'Ubah status: meninggal',()=>{o.status=mati(o)?'Hidup':'Meninggal';save();render();detail(id)},'pri');
  btn('Tambah Istri/Suami',()=>form(null,{jk:o.jk==='P'?'L':'P'},id));
  btn('Tambah anak',()=>form(null,{},null,id));
  btn('Ubah data',()=>form(o));
  pas(id).forEach(p=>btn('Lepas pasangan: '+p.nama,()=>{if(confirm('Hapus hubungan pernikahan ini?')){D.nikah=D.nikah.filter(n=>!((n.a===id&&n.b===p.id)||(n.b===id&&n.a===p.id)));save();render();detail(id)}}));
  btn('Hapus orang',()=>{if(!confirm('Hapus '+o.nama+'?'))return;D.orang=D.orang.filter(x=>x!==o);D.orang.forEach(k=>{if(k.ayah===id)k.ayah='';if(k.ibu===id)k.ibu=''});D.nikah=D.nikah.filter(n=>n.a!==id&&n.b!==id);save();render();dlg.close()});
 }
 btn('Tutup',()=>dlg.close());
}
function form(o,awal={},nikahDengan,induk){
 const d={jk:'L',status:'Hidup',...awal,...o};if(d.status==='Almarhum')d.status='Meninggal';
 const opt=(list,val)=>list.map(([k,t])=>`<option value="${esc(k)}"${k===(val||'')?' selected':''}>${esc(t)}</option>`).join('');
 const turun=new Set(o?[o.id]:[]);let n;do{n=turun.size;D.orang.forEach(k=>(turun.has(k.ayah)||turun.has(k.ibu))&&turun.add(k.id))}while(turun.size>n);
 const ortu=jk=>[['','Tidak diketahui'],...D.orang.filter(x=>x.jk===jk&&!turun.has(x.id)).map(x=>[x.id,x.nama])];
 const inp=(k,t)=>`<label>${t}<input name="${k}" value="${esc(d[k])}"${k==='nama'?' required':''}></label>`;
 const sel=(k,t,list)=>`<label>${t}<select name="${k}">${opt(list,d[k])}</select></label>`;
 show(`<form><h3>${o?'Ubah data':'Anggota baru'}</h3>${inp('nama','Nama')}${sel('status','Status',[['Hidup','Masih hidup'],['Meninggal','Meninggal'],['','Belum diisi']])}${inp('asal','Asal')}${inp('alamat','Alamat tempat tinggal')}
 ${sel('jk','Jenis kelamin',[['L','Laki-laki'],['P','Perempuan']])}${induk?(pas(induk).length>1?`<label>Anak dari ${esc(by(induk).nama)} dengan<select name="lain">${opt(pas(induk).map(x=>[x.id,x.nama]),pas(induk)[0].id)}</select></label>`:`<p>Orang tua: <b>${[by(induk),...pas(induk)].map(x=>esc(x.nama)).join(' dan ')}</b></p><input type="hidden" name="lain" value="${pas(induk)[0]?.id||''}">`):''}
 ${nikahDengan||induk?'':`<details${d.ayah||d.ibu?' open':''}><summary style="margin-top:10px">Orang tua (isi hanya untuk anggota keturunan)</summary>${sel('ayah','Ayah',ortu('L'))}${sel('ibu','Ibu',ortu('P'))}</details>`}
 ${nikahDengan||induk?'':sel('tambah','Tambahkan pasangan yang sudah terdaftar',[['','Tidak ada'],...D.orang.filter(x=>x!==o).map(x=>[x.id,x.nama])])}
 <p class="row"><button class="pri">Simpan</button><button type="button" id="batal">Batal</button></p></form>`);
 $('#batal').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=e=>{e.preventDefault();
  const {tambah,lain,...isi}=Object.fromEntries(new FormData(e.target));
  if(induk)Object.assign(isi,by(induk).jk==='P'?{ibu:induk,ayah:lain}:{ayah:induk,ibu:lain});
  if(!isi.nama.trim())return;
  const t=o||{id:uid()};Object.assign(t,isi);if(!o)D.orang.push(t);
  D.orang.forEach(k=>{if((t.jk==='P'&&k.ayah===t.id)||(t.jk==='L'&&k.ibu===t.id))[k.ayah,k.ibu]=[k.ibu,k.ayah]});
  const p=nikahDengan||tambah;if(p&&!pas(t.id).some(x=>x.id===p))D.nikah.push({a:p,b:t.id});
  save();render();dlg.close()};
}
$('#add').onclick=()=>form();$('#zi').onclick=()=>zoom(1.25);$('#zo').onclick=()=>zoom(.8);$('#fit').onclick=fit;
$('#q').onchange=e=>{const o=D.orang.find(x=>x.nama.toLowerCase().includes(e.target.value.toLowerCase()));if(!o||!e.target.value)return;
 const el=$(`.p[data-id="${o.id}"]`),r=el.getBoundingClientRect(),w=view.getBoundingClientRect();
 v.x+=w.left+w.width/2-r.left-r.width/2;v.y+=w.top+w.height/3-r.top;move();el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),2500);e.target.blur()};
const hash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
let admin=false,lokal=null,terbit=null;
const unduh=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='data.json';a.click()};
function merek(){
 const m=D.app||{},nama=m.nama||'Rahun Family';document.title=nama;
 const h=$('h1');h.textContent=(m.logo?'':'🌳 ')+nama;
 if(m.logo){const i=new Image();i.src=m.logo;i.style.cssText='width:28px;height:28px;border-radius:6px;vertical-align:middle;margin-right:8px';h.prepend(i)}
}
const gambar=(src,n)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),m=Math.min(i.width,i.height);c.width=c.height=n;c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,n,n);ok(c.toDataURL('image/png'))};i.onerror=no;i.src=src});
const kirim=(url,nama)=>{const a=document.createElement('a');a.href=url;a.download=nama;a.click()};
function formMerek(){
 show(`<form><h3>Nama dan logo</h3><label>Nama aplikasi<input id="an" required maxlength="30" value="${esc(D.app?.nama||'Rahun Family')}"></label><label>Logo / ikon (gambar persegi paling bagus)<input id="al" type="file" accept="image/*"></label><p class="row"><button class="pri">Simpan</button><button type="button" id="batal">Batal</button></p></form>`);
 $('#batal').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();
  const nama=$('#an').value.trim(),f=$('#al').files[0];if(!nama)return;
  let logo=D.app?.logo;
  if(f){const u=URL.createObjectURL(f);try{logo=await gambar(u,512)}catch{return alert('Gambar tidak bisa dibaca')}finally{URL.revokeObjectURL(u)}}
  D.app={nama,logo};save();merek();dlg.close()};
}
async function fileIkon(){
 const nama=D.app?.nama||'Rahun Family';
 kirim(URL.createObjectURL(new Blob([JSON.stringify({name:nama,short_name:nama.slice(0,12),start_url:'./index.html',scope:'./',display:'standalone',background_color:'#e8dfc8',theme_color:'#5a2e14',icons:[192,512].map(n=>({src:`icon-${n}.png`,sizes:`${n}x${n}`,type:'image/png'}))})],{type:'application/json'})),'manifest.json');
 if(D.app?.logo)for(const n of[192,512])kirim(await gambar(D.app.logo,n),`icon-${n}.png`);
}
function mode(a){admin=a;D=(a?lokal||terbit:terbit||lokal)||contoh();if(a)lokal=D;$('#add').hidden=!a;$('#menu').textContent=a?'Menu admin':'Login admin';dlg.close();merek();render();fit()}
function login(){
 show(`<form><h3>Login admin</h3><label>Kata sandi<input type="password" id="pw" required></label><p class="row"><button class="pri">Masuk</button><button type="button" id="batal">Batal</button></p></form>`);
 $('#batal').onclick=()=>dlg.close();
 dlg.querySelector('form').onsubmit=async e=>{e.preventDefault();
  const sandi=lokal?.sandi||terbit?.sandi||await hash('rahun123');
  if(await hash($('#pw').value)===sandi)mode(true);else alert('Kata sandi salah')};
}
$('#menu').onclick=()=>{
 if(!admin)return login();
 show('<h3>Menu admin</h3><div class="row act"></div>');
 btn('Simpan data untuk pengguna',unduh,'pri');
 btn('Pulihkan dari file',()=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{const x=JSON.parse(await i.files[0].text());if(!Array.isArray(x.orang)||!Array.isArray(x.nikah)||x.orang.some(o=>!/^[\w-]+$/.test(o.id)||!['L','P'].includes(o.jk)))throw 0;if(confirm('Ganti semua data dengan isi file ini?')){D=lokal=x;save();merek();render();fit();dlg.close()}}catch{alert('File tidak valid')}};i.click()});
 btn('Ubah nama dan logo',formMerek);
 btn('Simpan file nama dan ikon',fileIkon);
 btn('Ganti kata sandi',async()=>{const p=prompt('Kata sandi baru (minimal 6 karakter)');if(p===null)return;if(p.length<6)return alert('Terlalu pendek');D.sandi=await hash(p);save();alert('Diganti. Simpan data untuk pengguna, lalu unggah agar berlaku di HP lain.')});
 btn('Keluar',()=>mode(false));
 btn('Tutup',()=>dlg.close());
};
$('#theme').onclick=()=>{localStorage.tema=document.documentElement.classList.toggle('dark')?'dark':''};
if(localStorage.tema)document.documentElement.classList.add('dark');
const req=indexedDB.open('silsilah',1);
req.onupgradeneeded=()=>req.result.createObjectStore('k');
req.onsuccess=()=>{db=req.result;const g=db.transaction('k').objectStore('k').get('data');g.onsuccess=async()=>{lokal=g.result||null;
 try{const r=await fetch('data.json',{cache:'no-store'});if(r.ok)terbit=await r.json()}catch{}
 mode(false)}};
req.onerror=()=>alert('Penyimpanan tidak bisa dibuka (jangan pakai mode samaran)');
navigator.storage?.persist?.();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
