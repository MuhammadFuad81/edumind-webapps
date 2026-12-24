/* Edumind Academy | Blue Ocean Strategy Canvas Sekolah Islam | 1.0.0 */
(()=>{
'use strict';
const root=document.getElementById('eaBOS01');
if(!root||root.dataset.ready)return;
root.dataset.ready='starting';
const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const V='1.0.0',APP='ea-bos-canvas',KEY=APP+'-tab',title='Blue Ocean Strategy Canvas Sekolah Islam',uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join(''),clone=x=>JSON.parse(JSON.stringify(x)),trim=s=>s.trim().replace(/\s+/g,' '),norm=s=>trim(s).toLowerCase(),fmt=t=>new Date(t).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}),non=s=>!!s.trim();
const paths={plus:'M12 4v16M4 12h16',folder:'M2 19V5a1 1 0 011-1h6l3 3h9a1 1 0 011 1v11a1 1 0 01-1 1H3a1 1 0 01-1-1M3 11h18',chart:'M3 4v16h18M6 14l5-5 4 3 6-8',upload:'M12 16V3m-5 5 5-5 5 5M3 15v6h18v-6',exit:'M10 3H4v18h6M9 12h12l-5-5m5 5-5 5',help:'M22 12a10 10 0 11-20 0 10 10 0 0120 0M9 9a3 3 0 116 0c0 2-3 2-3 5m0 3v.2',right:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4l6-6m-6 6 6 6',eye:'M2 12Q12 -3 22 12Q12 27 2 12M15 12a3 3 0 11-6 0 3 3 0 016 0',hide:'M3 3l18 18M3 10l-1 2q5 8 13 6m5-3 2-3Q17 4 9 6',down:'M12 3v13l-5-5m5 5 5-5M3 17v4h18v-4',copy:'M8 8h13v13H8zM4 16H3V3h13v1',up:'M12 20V4m-6 6 6-6 6 6',dn:'M12 4v16l6-6m-6 6-6-6',del:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3M10 10v7m4-7v7',home:'M2 11l10-8 10 8M5 10v11h14V10M10 21v-7h4v7'};
const ic=n=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const art=`<svg class="art" viewBox="0 0 520 278" aria-hidden="true"><defs><linearGradient id="eabGlow" x2=".1" y2="1"><stop stop-color="#ffe8a0"/><stop offset="1" stop-color="#ec9b54"/></linearGradient><linearGradient id="eabWave"><stop stop-color="#2eb0cb"/><stop offset="1" stop-color="#38cfbd"/></linearGradient></defs><circle cx="369" cy="150" r="113" stroke="#d6f8ff" stroke-opacity=".18" fill="none"/><circle cx="369" cy="150" r="140" stroke="#d6f8ff" stroke-opacity=".12" fill="none"/><circle cx="369" cy="150" r="86" fill="url(#eabGlow)"/><g fill="none" stroke="white" stroke-width="2.3" stroke-linecap="round"><path d="M118 70q9-1 15 5 4-10 17-12M171 43q7 0 11 4 4-7 11-7M410 56q9-1 14 4 5-6 12-7"/></g><path d="M0 152Q80 117 200 161T520 144V280H0Z" fill="#0d739e"/><path d="M0 178C162 254 301 103 520 158V280H0Z" fill="url(#eabWave)"/><g transform="translate(215 12) rotate(-6 70 160)"><path d="M74 0V163" stroke="#072e51" stroke-width="4"/><path d="M72 5l-35 7 35 9" fill="#f6bd54"/><path d="M68 14Q8 77 4 147Q35 135 68 142" fill="#edf9ff"/><path d="M68 14Q31 85 35 136L4 147Q8 77 68 14" fill="#b2daef"/><path d="M80 33Q110 99 144 149L80 142" fill="white"/><path d="M80 33L95 139L144 149" fill="#d6eff8"/><path d="M-9 151Q63 163 158 154L130 180H12Z" fill="#082a4d"/><path d="M0 157q75 8 148 2" stroke="#efb548" stroke-width="4"/></g><path d="M0 184C150 105 285 270 520 157V280H0Z" fill="#07558a"/><path d="M0 198C175 106 280 294 520 181" stroke="#77eee7" stroke-opacity=".68" stroke-width="2" fill="none"/><path d="M0 241Q145 185 281 225T520 197V280H0Z" fill="#073563"/><path d="M0 265C187 305 323 176 520 233V280H0Z" fill="#0c2446"/><g fill="none" stroke="#aadaf4" stroke-opacity=".4"><path d="M0 262Q150 204 307 247M318 268Q407 218 520 247M405 195l33-11M370 201l23-5M56 224l30-7"/></g></svg>`;
const btn=(a,t,c='',icon='',more='')=>`<button type="button" data-do="${E(a)}" class="${c}" ${more}>${icon?ic(icon):''}${t}</button>`,box=(x,c='')=>`<section class="box ${c}">${x}</section>`,info=(x,c='muted')=>`<div class="${c}">${x}</div>`;
const main=$('main'),dlg=$('dialog');
let logged=false,db,rows=[],P=null,view='home',step=0,dirty=false,fail='',conflict=false,pending=false,timer,toaster,filter='',busy=false,mode='chart',sim=false,revView=false,active=null;
const name=p=>p.label.trim()||[p.unit,p.scope==='Umum'?'Pemetaan umum':p.field].filter(Boolean).join(' · ')||'Tanpa judul';
function toast(msg){$('.toast').textContent=msg;$('.toast').hidden=false;clearTimeout(toaster);toaster=setTimeout(()=>$('.toast').hidden=true,4200)}
function modal(title,contents,actions=btn('close','Tutup')){dlg.innerHTML=`<h2 id="eaDialogHeading">${E(title)}</h2>${contents}<div class="flex mt">${actions}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function guard(msg,label,fn,red=false){
 active=fn;modal(label,`<p>${E(msg)}</p>`,btn('close','Batal')+btn('confirm',E(label),red?'red':'main'))}
const subjects={
'Diniah':[
['Praktik ibadah','Murid mempraktikkan ibadah di bawah bimbingan guru.'],['Koreksi tata cara','Guru memberi contoh lalu menyimak perbaikan praktik.'],['Penerapan adab','Murid mengambil keputusan dalam situasi nyata dan merefleksikannya.'],['Praktik fikih','Murid menyelesaikan persoalan fikih sederhana sesuai jenjang.'],['Refleksi ibadah','Murid membicarakan tantangan menjaga kebiasaan baik dengan pembimbing.']],
'Al-Qur’an':[
['Setoran tambahan sore','Seluruh kelas dijadwalkan mengikuti setoran wajib setelah jam sekolah.'],['Tahsin','Murid memperoleh bimbingan untuk memperbaiki ketepatan bacaan.'],['Setoran reguler','Murid mendapat giliran menyampaikan hafalan selama jam belajar.'],['Umpan balik individual','Guru memberi arahan khusus berdasarkan bacaan masing-masing murid.'],['Murajaah terbimbing','Murid mengulang hafalan dengan pendampingan guru dalam jam reguler.'],['Latihan mandiri dengan panduan','Murid berlatih mengikuti petunjuk yang dapat digunakan sendiri.'],['Coba ulang setelah koreksi','Murid mencoba kembali bagian yang dikoreksi sebelum pulang.']],
'Adiwiyata':[
['Merawat lingkungan','Murid menjalankan tanggung jawab merawat area bersama.'],['Budidaya tanaman','Murid merawat dan mencatat pertumbuhan tanaman.'],['Penghematan air','Murid memeriksa pemakaian air dan mencoba perbaikan.'],['Pemilahan sampah','Murid terlibat dalam pemilahan dan tindak lanjut sampah.'],['Audit lingkungan','Murid menelusuri masalah lingkungan serta mengusulkan tindakan.']],
'Bilingual':[
['Percakapan spontan','Murid merespons situasi baru dalam bahasa sasaran tanpa naskah.'],['Menyimak interaktif','Murid menyimak dan menanggapi petunjuk dalam bahasa sasaran.'],['Presentasi lisan','Murid memaparkan gagasan dan menerima pertanyaan.'],['Koreksi pelafalan','Murid mendapat kesempatan mengulang setelah koreksi pengucapan.'],['Literasi dua bahasa','Murid menyampaikan kembali isi bacaan dalam bahasa lain.']],
'Karakter':[
['Refleksi tanggung jawab','Murid menjelaskan tanggung jawab yang dituntaskan dan kendalanya.'],['Memimpin diskusi','Murid mendapat giliran memandu teman dan merangkum keputusan.'],['Presentasi karya','Murid menunjukkan karya dan arah perbaikan kepada guru atau keluarga.'],['Pemulihan konflik','Murid berlatih mendengar pihak lain dan menyepakati perbaikan.'],['Kemandirian belajar','Murid menyusun rencana belajar lalu memeriksa kemajuannya.']],
'Olimpiade':[
['Latihan pemecahan masalah','Murid sasaran mengikuti latihan soal nonrutin.'],['Diskusi strategi','Murid membandingkan beberapa jalan penyelesaian bersama pembimbing.'],['Akses pembinaan','Murid dapat mencoba pembinaan awal sebelum seleksi.'],['Telaah kesalahan','Murid mengurai kekeliruan dan mengerjakan kembali tugas sejenis.'],['Simulasi kompetisi','Murid berlatih dalam kondisi kompetisi dan menerima umpan balik.']],
'ICT/Teknologi':[
['Karya digital','Murid membuat dan memperbaiki karya digitalnya.'],['Akses perangkat','Murid mendapat waktu memadai untuk berpraktik langsung.'],['Pemrograman dasar','Murid membuat dan menguji urutan instruksi.'],['Literasi informasi','Murid membandingkan sumber informasi daring dengan bimbingan.'],['Privasi digital','Murid berlatih melindungi informasi pribadi lewat simulasi.']],
'Entrepreneur':[
['Riset pengguna','Murid mewawancarai calon pengguna untuk mengetahui kebutuhan.'],['Pembuatan prototipe','Murid membuat contoh solusi untuk diuji.'],['Perhitungan biaya','Murid menghitung bahan, harga dan kemungkinan pengeluaran.'],['Uji penawaran','Murid mendemonstrasikan solusi dan memperoleh tanggapan.'],['Perbaikan produk','Murid mengubah rancangan berdasarkan masukan pengguna.']],
'Akademik':[
['Revisi pekerjaan','Murid memperbaiki tugas dengan arahan yang spesifik.'],['Pendampingan belajar','Murid mendapat bantuan sesuai kesulitan yang teramati.'],['Pengayaan','Murid mendapat tantangan lanjutan setelah menguasai materi.'],['Penerapan konsep','Murid menggunakan konsep untuk memecahkan masalah sehari-hari.'],['Umpan balik formatif','Murid membahas hasil belajarnya dengan guru sebelum penilaian akhir.']],
'Kinestetik':[
['Koreksi gerak individual','Murid mencoba ulang gerakan setelah arahan pelatih.'],['Akses fasilitas','Murid mendapat giliran memakai ruang dan alat latihan.'],['Latihan koordinasi','Murid mengikuti latihan koordinasi sesuai kemampuan.'],['Permainan beregu','Murid menjalani peran nyata dalam permainan tim.'],['Refleksi teknik','Murid menilai kemajuan geraknya bersama guru.']]};
const fields=Object.keys(subjects),bank=Object.entries(subjects).flatMap(([area,ff])=>ff.map(([n,d])=>({area,n,d})));
const sample=()=>({s:'?',v:'',total:'',why:''}),factor=(n='',d='')=>({id:uid(),n,d,a:sample(),b:sample(),u:sample(),review:false});
const blank=code=>({id:uid(),code,revision:0,version:1,time:Date.now(),step:1,unit:'',scope:'Umum',field:'',label:'',school:'',audience:'',question:'',competitor:'',ref:'',scale:'cakupan',period:'',srcA:'',srcB:'',factors:[],priority:'',evidence:'',guess:'',verify:'',who:'',remove:'',reduce:'',raise:'',create:'',benefit:'',limit:'',keep:'',test:'',notes:'',result:'validasi',confirmed:false,history:[]});
function demo(){
 const p=Object.assign(blank('BOS-001'),{school:'SD Islam Tunas Amanah',unit:'SD kelas IV, 24 murid',scope:'Bidang',field:fields[1],label:'Murajaah terbimbing',audience:'Keluarga yang kesulitan menjemput anak pada sore hari.',question:'Bagaimana murid mendapat koreksi hafalan sebelum pulang tanpa mengurangi tahsin?',competitor:'SD Islam B',scale:'pekan',period:'Empat pekan belajar biasa (simulasi)',srcA:'Jadwal dan daftar giliran kelas IV',srcB:'Jadwal kelas pembanding yang ditinjau tim',evidence:'Percakapan awal menunjukkan kendala jemputan pada sebagian keluarga. Keterwakilan keluarga belum dipastikan.',guess:'Murid lebih mandiri setelah latihan. Keluarga yang semula terkendala jadwal sore mungkin kembali mempertimbangkan layanan.',verify:'Apakah perubahan jam mengatasi kendala penjemputan?',who:'Keluarga yang pernah mengesampingkan program tahfiz.',remove:'Penyalinan ganda jika catatan utama tetap tersedia.',reduce:'Ketergantungan pada setoran sore wajib.',raise:'Keteraturan dan kegunaan arahan individual.',create:'Giliran mencoba ulang setelah koreksi sebelum pulang.',benefit:'Murid dapat memperbaiki bacaan dengan bimbingan langsung.',keep:'Tahsin, setoran reguler dan pembelajaran di kelas asal guru pendamping.',limit:'Satu kelas, delapan pekan. Pagu tambahan Rp1.620.000. Periksa ketersediaan guru pengganti.',test:'Bandingkan kemandirian murid yang sama setelah jeda tujuh hari. Periksa mutu bacaan dan tanyakan akses keluarga secara terpisah.',result:'rancang',confirmed:true});
 p.factors=subjects[fields[1]].slice(0,6).map(([n,d],i)=>{let f=factor(n,d);['a','b','u'].forEach((k,j)=>{f[k].s='V';f[k].v=String([[4,4,4,2,0,1],[2,4,4,2,2,1],[0,4,4,4,4,4]][j][i])});return f});
 p.priority=p.factors[4].id;return p
}


const same=(a,b)=>norm(a)===norm(b);
const versionData=p=>{const {history,...flat}=p;return flat};
function schema(p,deep=true){
 const check=(obj,model,skip=[])=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).length===Object.keys(model).length&&Object.entries(model).every(([k,v])=>Object.hasOwn(obj,k)&&(skip.includes(k)||(typeof obj[k]===typeof v&&(typeof v!=='string'||obj[k].length<=5000))));
 const id=t=>/^[a-f0-9]{24}$/.test(t),num=n=>Number.isSafeInteger(n)&&n>0,validSample=a=>check(a,sample())&&['?','V','P'].includes(a.s);
 if(!check(p,deep?blank(''):versionData(blank('')),['history','factors'])||!id(p.id)||!num(p.version)||!Number.isSafeInteger(p.revision)||p.revision<0||!num(p.time)||p.time>8640000000000000||![1,2,3,4,5].includes(p.step)||!['Umum','Bidang'].includes(p.scope)||!['',...fields].includes(p.field)||!['pekan','cakupan'].includes(p.scale)||!['validasi','rancang'].includes(p.result)||!Array.isArray(p.factors))return false;
 if(!p.factors.every(f=>check(f,factor(),['a','b','u'])&&id(f.id)&&['a','b','u'].every(k=>validSample(f[k])))||new Set(p.factors.map(f=>f.id)).size!==p.factors.length||p.priority&&!p.factors.some(f=>f.id===p.priority))return false;
 return !deep||(Array.isArray(p.history)&&p.history.length===p.version-1&&p.history.every((h,i)=>schema(h,false)&&h.version===i+1))
}
const codeOK=c=>/^[A-Z0-9][A-Z0-9_-]{0,35}$/i.test(c);
function validCode(p){return codeOK(p.code)&&!rows.some(q=>q.id!==p.id&&same(q.code,p.code))}
function nextCode(){let i=1,c;do c='BOS-'+String(i++).padStart(3,'0');while(rows.some(r=>same(r.code,c)));return c}
async function openDB(){
 try{db=await new Promise((resolve,reject)=>{let a=indexedDB.open(APP,1);a.onupgradeneeded=()=>a.result.createObjectStore('plans',{keyPath:'id'});a.onsuccess=()=>resolve(a.result);a.onerror=a.onblocked=()=>reject()});db.onversionchange=()=>{db.close();db=null};await refresh()}catch{db=null}
}
function refresh(){if(!db)return Promise.resolve();return new Promise(resolve=>{try{let a=db.transaction('plans').objectStore('plans').getAll();a.onsuccess=()=>{rows=a.result.sort((a,b)=>b.time-a.time);resolve()};a.onerror=()=>{db=null;resolve()}}catch{db=null;resolve()}})}
function commit(plan,del=false){
 return new Promise((resolve,reject)=>{
 if(!db)return reject('storage');
 let tx=db.transaction('plans','readwrite'),s=tx.objectStore('plans'),req=s.getAll(),why='storage',copy=clone(plan);
 req.onsuccess=()=>{
 const old=req.result.find(x=>x.id===copy.id);
 if((old?old.revision:0)!==copy.revision){why='conflict';tx.abort();return}
 if(!del&&req.result.some(x=>same(x.code,copy.code)&&x.id!==copy.id)){why='duplicate';tx.abort();return}
 copy.revision++;copy.time=Date.now();if(del)s.delete(copy.id);else s.put(copy)
 };
 tx.oncomplete=()=>{plan.revision=copy.revision;plan.time=copy.time;resolve()};tx.onabort=()=>reject(why);tx.onerror=()=>{}
 })
}
let saving,changes=0;
function state(){return revView?'Arsip • hanya baca':sim?'Simulasi • sementara':conflict?'Konflik versi':fail?'Belum tersimpan':dirty||saving?'Menyimpan…':'Tersimpan di browser'}
function stateUI(){
 const s=$('#bosStatus'),bar=$('#bosProblem');if(s)s.textContent=state();
 if(bar)bar.innerHTML=fail?info(`<b>Belum tersimpan.</b> ${E(fail)}<div class="flex mt">${btn('export','Unduh cadangan')+ (conflict?btn('reload','Muat versi terbaru')+btn('fork','Simpan salinan'):btn('retry','Coba simpan lagi'))}</div>`,'warn'):''
}
function touch(invalidate=true){
 if(revView||!P)return;if(invalidate)P.confirmed=false;
 if(sim)return;changes++;dirty=true;clearTimeout(timer);if(!conflict)timer=setTimeout(save,340);stateUI()
}
async function save(){
 clearTimeout(timer);
 if(saving){await saving;if(dirty&&!fail)return save();return !dirty}
 if(!P||sim||revView||!dirty)return true;
 if(conflict)return false;
 if(!codeOK(P.code)){fail='Gunakan kode 1–36 karakter berupa huruf, angka, tanda hubung atau garis bawah.';stateUI();return false}
 const plan=P,tick=changes;fail='';
 saving=commit(plan).then(()=>{if(plan===P){dirty=tick!==changes;fail=''}}).catch(err=>{if(plan!==P)return;conflict=err==='conflict';fail=conflict?'Versi di tab lain berubah. Pilih cara melanjutkan.':err==='duplicate'?'Kode sudah ada. Ubah di langkah Fokus.':'Penyimpanan lokal tidak tersedia atau penuh. Unduh cadangan sebelum menutup.'}).finally(()=>{saving=null;stateUI()});
 await saving;if(dirty&&!fail)return save();return !dirty
}
async function leave(fn){
 if(await save())return fn();
 guard('Perubahan yang belum disimpan akan hilang. Batalkan dan unduh cadangan terlebih dahulu jika masih diperlukan.','Tinggalkan tanpa menyimpan',fn,true)
}
function download(p){
 const blob=new Blob([JSON.stringify({product:APP,schema:1,appVersion:V,plan:p},null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(codeOK(p.code)?p.code:'BOS')+'-v'+p.version+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
let incoming=null;
async function restore(file){
 if(!file||!logged)return;
 try{
 const data=JSON.parse(await file.text());if(!logged)return;
 if(data.product!==APP||data.schema!==1||typeof data.appVersion!=='string'||!schema(data.plan))throw Error();
 await refresh();const q=incoming=data.plan,old=rows.find(x=>same(x.code,q.code));
 modal('Periksa cadangan',`<p><b>${E(name(q))}</b></p><p>${E(q.code)} · Versi ${q.version} · ${q.factors.length} faktor · ${q.history.length} arsip</p><p>${E(q.unit)} · ${fmt(q.time)}</p>${old?info('Ada rencana berkode sama. Pilih salinan untuk mempertahankan keduanya.','warn'):''}`,btn('close','Batal')+btn('import','Pulihkan sebagai '+(old||!codeOK(q.code)?'salinan':'rencana'),'main')+(old?btn('replace','Ganti versi lokal','red'):''))
 }catch{modal('Berkas ditolak','<p>Gunakan cadangan JSON dari aplikasi Canvas ini dengan struktur versi 1. Data lokal tetap utuh.</p>')}
}
async function applyImport(old=null){
 let q=clone(incoming);
 if(old){q.id=old.id;q.revision=old.revision}else{q.id=uid();q.revision=0;if(!validCode(q))q.code=nextCode()}
 try{await commit(q);incoming=null;await refresh();openPlan(q);toast('Cadangan dipulihkan.')}catch{modal('Pemulihan dibatalkan','<p>Versi lokal berubah atau penyimpanan tidak tersedia. Tidak ada data yang diganti. Periksa daftar rencana dan coba lagi.</p>')}
}
function goTop(){root.scrollIntoView({block:'start'});main.focus({preventScroll:true})}
function header(){
 $('#bosNav').innerHTML=btn('help','Panduan','link','help')+(logged?btn('logout','Keluar','','exit'):'');
 $('.product').textContent=logged?'Strategy Canvas':'Aplikasi Webinar'
}
function session(){try{return sessionStorage.getItem(KEY)==='open'}catch{return false}}
let memory=false;
function login(){
 logged=false;view='login';rows=[];P=null;pending=false;dirty=conflict=sim=revView=false;incoming=active=null;fail='';clearTimeout(timer);dlg.close();$('.toast').hidden=true;header();
 main.innerHTML=`<div class="login"><div class="sea"><span class="kicker">Webinar Executive Masterclass</span><h1>Blue Ocean<br>Strategy Canvas<br><span>Sekolah Islam</span></h1><p>Petakan layanan sekolah dan temukan satu keunggulan yang layak diuji.</p>${art}</div>
 <form id="bosForm"><h2>Masuk ke Canvas</h2><p class="dim">Gunakan akses dari Edumind Academy.</p>
 <div class="col mt"><label><span>Nama pengguna</span><input id="bosUser" autocomplete="username" autocapitalize="none" required placeholder="Masukkan nama pengguna"></label>
 <div class="pass"><label><span>Kata sandi</span><input id="bosPassword" type="password" autocomplete="current-password" required placeholder="Masukkan kata sandi"></label>${btn('eye','','square link','eye','aria-label="Tampilkan kata sandi"')}</div>
 <div class="error" role="alert" id="bosError"></div><button type="submit" class="main">Masuk ${ic('right')}</button>
 <small class="dim">Rencana disimpan di browser ini. Gunakan perangkat tepercaya dan unduh cadangan secara berkala.</small></div></form></div>`
}
root.addEventListener('submit',async e=>{
 if(e.target.id!=='bosForm')return;e.preventDefault();if(pending)return;pending=true;
 const err=$('#bosError'),pass=$('#bosPassword'),user=$('#bosUser');err.textContent='';
 try{
 let raw=new TextEncoder(),key=await crypto.subtle.importKey('raw',raw.encode(pass.value),'PBKDF2',false,['deriveBits']);
 let bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:raw.encode('EA/BOS/v1/7ztpK4pC'),iterations:120000},key,256);
 if(user.value.trim()==='edumind'&&Array.from(new Uint8Array(bits),x=>x.toString(16).padStart(2,'0')).join('')==='54820582daafedbc80a437ccfff750db2a2030a449e99748ef5ffaee3307d47c'){
 try{sessionStorage.setItem(KEY,'open');memory=!session()}catch{memory=true}
 logged=true;await home()
 }else{err.textContent='Nama pengguna atau kata sandi belum sesuai. Silakan coba lagi.';pass.select()}
 }catch{err.textContent='Buka di browser modern melalui HTTPS, localhost atau berkas pratinjau lokal.'}finally{pending=false}
});
function logout(){try{sessionStorage.removeItem(KEY)}catch{}memory=false;login();goTop()}
function help(){
 modal('Panduan singkat',`<ol><li><b>Fokus.</b> Pilih satu kelompok keluarga dan satu keputusan rapat.</li><li><b>Faktor.</b> Mulai dengan 3–6 layanan yang dialami murid. Tambah dari bank atau tulis sendiri.</li><li><b>Kurva.</b> Bandingkan dengan ukuran yang sama. Kosong berarti belum diketahui. Nol berarti memang tidak ada.</li><li><b>Arah.</b> Pilih prioritas dan tindakan yang sesuai bukti. Catat dugaan secara terpisah.</li><li><b>Hasil.</b> Konfirmasi kesimpulan bersama tim. Cetak laporan atau salin ringkasan ke Bonus 02.</li></ol>
 <p>Gunakan <b>Coba simulasi</b> untuk melihat contoh lengkap. Perubahan simulasi bersifat sementara.</p>${info('Login hanya membatasi akses dasar. Data lokal tidak dienkripsi. Hindari nama murid, nomor kontak dan informasi pribadi. Pindah browser, pindah alamat situs atau menghapus data situs dapat memutus akses ke rencana. Unduh cadangan JSON sebelum berpindah.','warn')}<p class="sm mt">Akses bermasalah? Hubungi penyelenggara webinar Edumind Academy. Versi ${V}.</p>`)
}
async function home(list=false){
 view='home';P=null;incoming=null;active=null;dirty=sim=conflict=revView=false;fail='';filter='';header();await refresh();if(!logged)return;
 let html=`<div class="sea hero"><span class="kicker">Ruang kerja strategi</span><h1>Blue Ocean Strategy Canvas<br>Sekolah Islam</h1><p>Mulai dari kebutuhan keluarga. Pilih satu perubahan layanan untuk dibahas bersama tim.</p>${art}</div>`;
 html+='<div class="grid menu mt">'+[['new','plus','Buat Canvas','Mulai analisis baru'],['list','folder','Lanjutkan rencana',rows.length+' rencana lokal'],['demo','chart','Coba simulasi','SD Islam Tunas Amanah'],['restore','upload','Pulihkan cadangan','Buka berkas JSON']].map(([a,i,n,d])=>btn(a,`<span class="tile">${ic(i)}</span><strong>${n}</strong><small>${d}</small>`)).join('')+'</div>';
 if(!db)html+='<div class="mt">'+info('Penyimpanan lokal tidak tersedia. Selama bekerja, unduh cadangan sebelum menutup halaman.','warn')+'</div>';
 html+=box(`<div class="row"><h2>Rencana saya</h2><small class="dim">Tersimpan di browser ini</small></div><div id="bosList" tabindex="-1" class="col mt">${rows.map(item).join('')||info('Belum ada rencana tersimpan. Pilih <b>Buat Canvas</b> atau pelajari contoh melalui <b>Coba simulasi</b>.')}</div>`,'mt');
 main.innerHTML=html;if(list)$('#bosList').focus();else goTop()
}
function item(p){return `<div class="surface"><div class="row"><div><span class="badge">${E(p.code)} · v${p.version}</span><h3 style="margin:8px 0 4px">${E(name(p))}</h3><small class="dim">${E(p.unit)} · Langkah ${p.step} · ${fmt(p.time)}</small></div>${btn('open:'+p.id,'Buka','main','folder')}</div><div class="flex mt">${btn('dupe:'+p.id,'Gandakan','','copy')+btn('backup:'+p.id,'Cadangan','','down')+btn('eval:'+p.id,'Salin untuk evaluasi')+(p.history.length?btn('history:'+p.id,'Riwayat ('+p.history.length+')'):'')+btn('delete:'+p.id,'Hapus','red','del')}</div></div>`}
function openPlan(p,isSim=false,fresh=false,archive=false){
 view='plan';P=clone(p);step=P.step;filter=P.field;mode='chart';sim=isSim;revView=archive;fail='';conflict=dirty=false;render();if(fresh)touch(false)
}
function copyPlan(p,scale=false){
 let n=clone(p);n.id=uid();n.code=nextCode();n.revision=0;n.version=1;n.history=[];n.confirmed=false;n.label=name(p).slice(0,139)+' (salinan)';
 if(scale){n.scale=n.scale==='pekan'?'cakupan':'pekan';n.factors=n.factors.map(f=>factor(f.n,f.d));n.priority='';n.period=n.srcA=n.srcB='';n.step=3}
 openPlan(n,sim,true)
}
function evaluate(p){
 let n=clone(p);n.history.push(versionData(p));n.version++;n.step=3;n.confirmed=false;n.period='';n.srcA='';n.srcB='';n.notes='';n.factors.forEach(f=>{f.a=sample();f.b=sample();f.review=false});openPlan(n,false,true)
}


const get=k=>k.split('.').reduce((a,b)=>a[b],P),set=(k,v)=>{let b=k.split('.'),end=b.pop();b.reduce((a,b)=>a[b],P)[end]=v};
function field(k,label,ph='',type='input',opts=null){
 const v=get(k),attr=`data-key="${k}" aria-label="${E(label)}"`,tip=`placeholder="${E(ph)}"`;
 return `<label><span>${E(label)}</span>${opts?`<select ${attr}>${opts.map(o=>{let [key,n]=Array.isArray(o)?o:[o,o];return `<option value="${E(key)}" ${key===v?'selected':''}>${E(n)}</option>`}).join('')}</select>`:type==='area'?`<textarea ${attr} ${tip} rows="2" maxlength="2000">${E(v)}</textarea>`:`<input ${attr} ${tip} value="${E(v)}" ${type==='num'?'inputmode="numeric" maxlength="8"':'maxlength="'+(k==='code'?36:180)+'"'}>`}<span class="error" data-err="${k}"></span></label>`
}
const select=(k,l,opts)=>field(k,l,'','',opts),area=(k,l,ph)=>field(k,l,ph,'area'),intro=(h,d)=>`<span class="kicker">Langkah ${step} dari 5</span><h1>${h}</h1><p class="dim">${d}</p>`;
function focusPage(){
 return box(intro('Tentukan fokus analisis','Sepakati satu keputusan rapat. Nama sekolah dan pembanding bisa dilengkapi nanti.')+`<div class="col mt"><div class="grid">${field('unit','Unit atau jenjang','Misalnya SD kelas IV, 24 murid')+select('scope','Cakupan analisis',[['Umum','Pemetaan sekolah secara umum'],['Bidang','Pendalaman satu bidang']])}</div>${P.scope==='Bidang'?select('field','Bidang keunggulan',[['','Pilih bidang'],...fields]):''}
 ${area('audience','Keluarga yang ingin dijangkau','Siapa yang belum terlayani atau mengalami kesulitan?')+area('question','Keputusan yang ingin diambil','Contoh: Bagaimana murid memperoleh koreksi hafalan sebelum pulang?')}
 <details class="surface"><summary>Identitas dan pembanding</summary><div class="grid">${field('code','Kode rencana')+field('label','Nama rencana (opsional)','Otomatis dari unit dan fokus')+field('school','Sekolah atau alias (opsional)')+field('competitor','Satu pembanding (opsional)','Pilihan lain yang dipertimbangkan keluarga')+field('ref','Lembaga rujukan (opsional)','Tempat belajar praktik baik')}</div><p class="dim sm mt">Pembanding adalah pilihan keluarga. Lembaga rujukan digunakan untuk belajar. Pertahankan kode jika sudah digunakan di Planner.</p></details>
 ${info('Gunakan informasi kelompok. Hindari nama anak dan kontak pribadi. Draf dapat dilanjutkan meskipun belum lengkap.')}</div>`)
}
function factorPage(){
 const f=P.factors;
 return box(intro('Pilih faktor layanan','Mulai dengan 3–6 hal yang dapat diamati. Pilih contoh dari bank faktor atau gunakan rumusan sendiri.')+
 `<div class="row mt"><h2>Faktor pilihan (${f.length})</h2><div class="flex">${btn('bank','Bank faktor','main','plus')+btn('custom','Tulis sendiri','','plus')}</div></div>
 <div class="col mt">${f.map((x,i)=>`<div class="surface" data-factor="${i}"><div class="row"><b class="num">${i+1}</b><div class="flex">${btn('up:'+i,'Naik','link','up',i===0?'disabled':'')+btn('dn:'+i,'Turun','link','dn',i===f.length-1?'disabled':'')+btn('del:'+i,'','square red','del','aria-label="Hapus faktor '+(i+1)+'"')}</div></div><div class="grid mt">${field('factors.'+i+'.n','Nama faktor','Contoh: Umpan balik individual')+area('factors.'+i+'.d','Apa yang diamati?','Kegiatan atau kesempatan yang diterima murid')}</div><div class="rev"></div></div>`).join('')||info('Belum ada faktor. Bank faktor menyediakan '+bank.length+' contoh yang dapat diedit.')}</div>`)
}
function showBank(){
 modal('Bank faktor',`<div class="grid"><label><span>Bidang</span><select id="bosFilter"><option value="">Semua bidang</option>${fields.map(k=>`<option ${filter===k?'selected':''}>${k}</option>`).join('')}</select></label><label><span>Cari faktor</span><input id="bosSearch" placeholder="Kata kunci"></label></div><div class="bank mt"></div>`,btn('close','Selesai memilih','main'));bankList()
}
function bankList(){
 const term=norm($('#bosSearch').value);
 $('.bank').innerHTML=bank.map(({n,d,area},i)=>{
 if((filter&&area!==filter)||!norm(n+' '+d+' '+area).includes(term))return '';
 const exists=P.factors.some(f=>same(f.n,n));
 return btn('add:'+i,`<span><small>${area}</small>${n}<small>${d}</small></span>${exists?'✓':ic('plus')}`,'','',exists?'disabled':'')
 }).join('')||'Tidak ada faktor yang cocok.'
}
const lanes={a:'Sekolah kita',b:'Pembanding',u:'Usulan'},statuses=[['?','Belum diketahui'],['V','Terverifikasi'],['P','Perkiraan']],keys=['a','b','u'],week=()=>P.scale==='pekan',unit=()=>week()?'pekan':'kategori cakupan',source=k=>k==='a'?P.srcA:P.srcB,int=s=>/^[0-9]{1,8}$/.test(s);
function score(f,k){
 const o=f[k];if((k!=='u'&&o.s==='?')||!int(o.v))return null;
 if(week())return +o.v<=4?+o.v:null;
 return int(o.total)&&+o.total>0&&+o.total>=+o.v?Math.ceil(4*Number(o.v)/Number(o.total)):null
}
function verified(f,k){return !f.review&&f[k].s==='V'&&score(f,k)!==null&&non(P.period)&&(non(f[k].why)||non(source(k)))}
function problems(){
 const issues=[];
 const add=(page,key,text)=>issues.push({page,key,text});
 if(!sim&&!revView&&rows.some(r=>r.id!==P.id&&same(r.code,P.code)))add(1,'code','Kode sudah digunakan. Ganti kode rencana.');
 if(!codeOK(P.code))add(1,'code','Periksa kode rencana. Gunakan huruf, angka, tanda hubung atau garis bawah.');
 for(const [k,l] of [['unit','unit atau jenjang'],['audience','keluarga sasaran'],['question','keputusan rapat'],...(P.scope==='Bidang'?[['field','bidang keunggulan']]:[])])if(!non(P[k]))add(1,k,'Lengkapi '+l+'.');
 if(!P.factors.length)add(2,'','Pilih satu faktor atau lebih.');
 let needPeriod=false;
 P.factors.forEach((f,i)=>{
 const p='factors.'+i+'.',n='Faktor '+(i+1)+'. ';
 if(!non(f.n))add(2,p+'n',n+'Isi nama layanan.');else if(P.factors.some((a,j)=>j!==i&&same(f.n,a.n)))add(2,p+'n',n+'Nama sudah dipakai.');
 if(!non(f.d))add(2,p+'d',n+'Jelaskan apa yang diamati.');
 if(f.review)add(3,'review'+i,n+'Tinjau nilai setelah perubahan definisi.');
 for(const k of keys){
 let o=f[k],t=p+k+'.',v=n+lanes[k]+'. ';
 if(k==='u'?o.v===''&&(week()||o.total===''):o.s==='?')continue;
 if(score(f,k)===null)add(3,t+(week()||!int(o.v)?'v':'total'),v+(week()?'Pilih 0–4 pekan.':'Gunakan jumlah bulat. Sasaran harus positif dan minimal sebesar jumlah terlayani.'));
 if(k==='u')continue;
 if(o.s==='V'){needPeriod=true;if(!non(source(k))&&!non(o.why))add(3,t+'why',v+'Isi sumber khusus atau sumber bersama.')}
 if(o.s==='P'&&!non(o.why))add(3,t+'why',v+'Tambahkan alasan perkiraan.')
 }
 });
 if(needPeriod&&!non(P.period))add(3,'period','Isi periode untuk data terverifikasi.');
 const required=P.result==='validasi'?[['guess','dugaan'],['verify','pertanyaan verifikasi'],['who','sumber yang akan ditanya']]:[['priority','faktor prioritas'],['evidence','bukti kebutuhan keluarga'],['benefit','manfaat'],['limit','batas sumber daya'],['keep','layanan yang dijaga'],['test','cara menguji']];
 for(const [k,n] of required)if(!non(P[k]))add(4,k,'Lengkapi '+n+'.');
 if(P.result==='rancang'){
 if(![P.remove,P.raise,P.create,P.reduce].some(non))add(4,'remove','Pilih minimal satu tindakan ERRC.');
 if(P.priority&&!P.factors.some(f=>f.id===P.priority&&verified(f,'a')))add(3,'','Lengkapi data terverifikasi sekolah untuk faktor prioritas atau gunakan Perlu validasi.')
 }
 return issues
}
function metrics(f,i,k){
 let o=f[k],key='factors.'+i+'.'+k+'.',show=k==='u'||o.s!=='?';
 return `<div class="surface col"><strong style="color:${colors[k]}">${lanes[k]}</strong>${k==='u'?'<span class="sm dim">Target opsional, belum terealisasi</span>':select(key+'s','Status '+lanes[k].toLowerCase(),statuses)}
 ${show?(week()?select(key+'v','Jumlah pekan',[['','Belum diisi'],...['0','1','2','3','4']]):field(key+'v','Murid terlayani','Jumlah','num')+field(key+'total','Murid sasaran','Jumlah','num')):''}
 ${k!=='u'?field(key+'why',o.s==='P'?'Alasan perkiraan':o.s==='V'?'Sumber khusus':'Catatan (opsional)',o.s==='V'?'Atau pakai sumber bersama':''):''}</div>`
}
function comparePage(){
 let prev=P.history.at(-1);
 return box(intro('Bandingkan layanan','Gunakan definisi, kelompok sasaran dan periode yang sebanding. Pembanding dapat dikosongkan.')+
 `<div class="row mt"><h2>${week()?'Keteraturan layanan':'Cakupan layanan'}</h2>${btn('scale','Ganti ukuran')}</div>${info(week()?'Hitung pekan saat setiap murid sasaran mendapat sedikitnya satu giliran terjadwal dalam empat pekan biasa. Dua pertemuan pada pekan yang sama tetap dihitung satu.':'Isi jumlah murid terlayani dan sasaran. Kategori 0 berarti 0%, kategori 1 hingga 25%, kategori 2 di atas 25% hingga 50%, kategori 3 di atas 50% hingga 75%, dan kategori 4 di atas 75%.')}
 <div class="tri mt">${field('period','Periode pengamatan','Contoh: 4 pekan awal semester')+field('srcA','Sumber bersama sekolah','Contoh: Jadwal giliran')+field('srcB','Sumber bersama pembanding','Bila tersedia')}</div>
 <p class="sm dim mt">Sumber bersama berlaku untuk nilai terverifikasi tanpa sumber khusus. Pilih Belum diketahui bila hanya mengetahui nama program. Nilai nol berarti layanan memang tidak tersedia.</p>
 ${prev?info('Versi evaluasi. Masukkan realisasi dari bukti yang sebanding. Usulan sebelumnya dipertahankan untuk ditinjau.','notice'):''}`)+
 `<div class="mt" id="bosViz">${visual()}</div><div class="col mt">${P.factors.map((f,i)=>{let old=prev?.factors.find(o=>o.id===f.id);return box(`<h3><span class="num">${i+1}</span> ${E(f.n)||'Tanpa nama'}</h3><p class="dim">${E(f.d)}</p>
 ${old?info('Versi sebelumnya · Sekolah '+showValue(old,'a')+' · Usulan '+showValue(old,'u')):''}
 <div class="tri mt">${keys.map(k=>metrics(f,i,k)).join('')}</div>
 ${f.review?`<div class="warn mt" id="review${i}">Definisi berubah. Periksa dan perbarui semua nilai yang masih relevan. ${btn('review:'+i,'Sudah ditinjau')}</div>`:''}`)}).join('')||info('Pilih faktor di langkah 2 untuk memulai.')}</div>
 <div class="mt">${btn('tochart','Lihat kurva dan tabel','','chart')}</div>`
}
const colors={a:'#125db8',b:'#b55208',u:'#00786a'};
function showValue(f,k){
 const o=f[k],v=score(f,k);
 if(v===null)return k==='u'?'—':o.s==='?'?'Belum diketahui':'Belum lengkap';
 return (week()?v+' pekan':o.v+'/'+o.total+' · kategori '+v)+(k==='u'?'':o.s==='P'?' (perkiraan)':!verified(f,k)?' (tinjau)':'')
}
function stats(){
 let count=0,equal=0,up=0,down=0,stay=0;
 for(const f of P.factors){
 let [a,b,u]=keys.map(k=>score(f,k));
 if(verified(f,'a')&&verified(f,'b')){count++;if(a===b)equal++}
 if(a!==null&&u!==null&&!f.review){if(u===a)stay++;else if(u>a)up++;else down++}
 }
 return (count?`${count} pasangan terverifikasi. ${equal} sama dan ${count-equal} berbeda berdasarkan ${unit()}.`:'Belum ada pasangan terverifikasi.')+(count<P.factors.length?' '+(P.factors.length-count)+' faktor belum dapat dibandingkan dengan pasti.':'')+(up+down+stay?` Perubahan usulan terhadap data terisi (termasuk perkiraan): ${up} naik, ${down} turun, ${stay} tetap.`:'')
}
function marker(k,x,y,hollow=false){
 const attr=`stroke="${colors[k]}" stroke-width="2" fill="${hollow?'white':colors[k]}"`;
 return k==='a'?`<circle cx="${x}" cy="${y}" r="4.5" ${attr}/>`:k==='b'?`<rect x="${x-6.5}" y="${y-6.5}" width="13" height="13" ${attr}/>`:`<path d="M${x} ${y-5}l5 9h-10Z" ${attr}/>`
}
function chart(){
 const ff=P.factors,w=Math.max(570,ff.length*92),x=i=>46+(w-79)*i/(ff.length-1),y=n=>226-n*50;
 let s='';
 for(let n=0;n<=4;n++)s+=`<path d="M37 ${y(n)}H${w-16}" stroke="#c3d4e5"/><text x="16" y="${y(n)+6}">${n}</text>`;
 ff.forEach((f,i)=>s+=`<text x="${x(i)}" y="256">${i+1}</text>`);
 let dots='';
 for(const k of ['b','a','u']){
 let last=null;
 ff.forEach((f,i)=>{const v=score(f,k),px=x(i),py=y(v);
 if(v!==null){
 if(last!==null)s+=`<path d="M${x(i-1)} ${y(last)} L${px} ${py}" stroke="${colors[k]}" stroke-width="${k==='b'?5:3}" stroke-dasharray="${k==='u'?'9 6':k==='b'?'12 2':'none'}" fill="none"/>`;
 dots+=`<g><title>${E(f.n)} · ${lanes[k]} · ${showValue(f,k)}</title>${marker(k,px,py,k!=='u'&&!verified(f,k))}</g>`
 }last=v})
 }
 return `<div class="chart"><svg viewBox="0 0 ${w} 270" style="min-width:${Math.max(260,ff.length*47)}px" font-size="20" fill="#294563" text-anchor="middle" role="img" aria-label="Kurva nilai menurut nomor faktor. Rincian di tabel.">${s+dots}</svg></div>
 <div class="flex legend">${keys.map(k=>`<b style="color:${colors[k]}"><svg width="20" height="20">${marker(k,10,10)}</svg>${lanes[k]}</b>`).join('')}</div><p class="sm dim mt">Sumbu tegak menunjukkan ${unit()}. Nomor faktor mengikuti tabel. Penanda berongga menunjukkan perkiraan atau data yang perlu ditinjau. Garis putus-putus hijau adalah usulan.</p>`
}
function visual(report=false){
 const enough=keys.some(k=>P.factors.filter(f=>score(f,k)!==null).length>=2);
 return box(`<div class="row"><h2>Kurva nilai</h2>${!report&&enough?btn('toggle',mode==='chart'?'Tabel saja':'Tampilkan grafik','','chart'):''}</div>
 ${enough?(report||mode==='chart'?chart():''):'<p class="sm dim">Grafik muncul setelah dua faktor memiliki nilai pada seri yang sama.</p>'}
 ${P.factors.length?`<div class="sheet"><table><thead><tr><th>Faktor layanan</th>${keys.map(k=>'<th>'+lanes[k]+'</th>').join('')}</tr></thead><tbody>${P.factors.map((f,i)=>`<tr><td><b>${i+1}. ${E(f.n)||'Tanpa nama'}</b></td>${keys.map(k=>`<td data-col="${lanes[k]}">${showValue(f,k)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="mt">${info(E(stats()),'notice')}</div>`:''}`)
}


const errc=[['remove','Hapus','Pekerjaan apa yang dapat dihentikan tanpa mengurangi layanan dasar?'],['reduce','Kurangi','Beban apa yang dapat dikurangi? Bagaimana kebutuhan yang tersisa dilayani?'],['raise','Tingkatkan','Apa yang perlu lebih teratur atau berguna?'],['create','Ciptakan','Kesempatan baru apa yang dibutuhkan murid dan keluarga?']];
function direction(){
 return box(intro('Pilih satu arah perubahan','Bicarakan hasil kurva dan bukti keluarga. Jika informasi terbatas, pilih Perlu validasi.')+info(E(stats()))+
 `<div class="col mt">${select('result','Hasil yang ingin disiapkan',[['validasi','Perlu validasi'],['rancang','Siap dirancang']])+
 select('priority','Faktor prioritas',[['','Pilih satu faktor'],...P.factors.map((f,i)=>[f.id,(i+1)+'. '+f.n])])}
 <div class="grid">${area('evidence','Bukti awal kebutuhan keluarga','Ringkas temuan, sumber dan keterbatasannya.')+area('guess','Dugaan yang perlu diuji','Apa yang masih belum pasti?')+area('verify','Pertanyaan verifikasi','Apa yang perlu ditanyakan?')+area('who','Sumber yang akan ditanya','Misalnya keluarga yang batal mendaftar tanpa menyebutkan nama.')}</div>${info(P.result==='rancang'?'Siapkan data terverifikasi pada faktor prioritas sekolah, bukti kebutuhan keluarga, satu tindakan, manfaat, batas, layanan yang dijaga, dan cara menguji.':'Cukup isi fokus, satu faktor, dugaan, pertanyaan verifikasi serta sumber yang akan ditanya. Bagian lainnya opsional.')}</div>`)+
 box(`<h2>Empat tindakan ERRC</h2><p class="dim">Isi tindakan yang sesuai hasil rapat. Tidak semua kotak harus terisi.</p>
 <div class="grid">${errc.map(([k,l,d])=>area(k,l,d)).join('')}</div><div id="bosHint"></div>
 <div class="grid mt">${area('benefit','Manfaat yang diharapkan','Apa yang berubah bagi murid dan keluarga?')+area('limit','Batas sumber daya','Waktu guru, biaya, fasilitas atau jangkauan')+area('keep','Layanan yang harus dijaga','Apa yang tidak boleh terganggu?')+area('test','Cara menguji','Bukti atau perubahan apa yang akan dilihat tim?')}</div>
 <div class="mt">${area('notes','Catatan evaluasi dari Planner (opsional)','Hanya untuk laporan internal. Jangan masukkan data pribadi.')}</div>`,'mt')
}
function hints(){
 if($('#bosHint')){
 const cut=[P.remove,P.reduce].some(non),grow=[P.raise,P.create].some(non);
 $('#bosHint').innerHTML=cut===grow?'':`<div class="mt">${info(cut?'Manfaat apa yang akan dirasakan keluarga setelah layanan dikurangi?':'Waktu dan biaya apa yang bisa dialihkan agar beban guru tetap wajar?','warn')}</div>`
 }
}
const statusName=()=>P.result==='rancang'?'Siap dirancang':'Perlu validasi';
function lines(privateReport=false){
 const arr=[],pri=P.factors.find(f=>f.id===P.priority);
 const add=(label,val)=>{if(val&&non(val))arr.push(label+': '+trim(val))};
 function safeName(t){let str=trim(t);for(const key of ['school','competitor'])if(non(P[key])&&trim(P[key]).length>2)str=str.replace(new RegExp(trim(P[key]).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),key==='school'?'Sekolah sendiri':'Pembanding');return str}
 add('Rencana',P.code+' · v'+P.version+(sim?' · Simulasi':'')+' · '+(P.confirmed&&!problems().length?statusName():'Draf'));
 if(privateReport){add('Sekolah',P.school);add('Pembanding',P.competitor);add('Rujukan',P.ref)}
 add('Unit',P.unit);add('Fokus',P.scope==='Bidang'?P.field:'Pemetaan umum');add('Keluarga sasaran',P.audience);add('Keputusan',P.question);add('Kebutuhan dan bukti',P.evidence||'Belum ada bukti');add('Prioritas',pri?.n);
 add('Periode',P.period);add('Sumber sekolah',P.srcA);add('Sumber pembanding',P.srcB);
 if(!privateReport){
 add('Urutan nilai','sekolah sendiri / pembanding / usulan, dalam '+unit()+'.');
 P.factors.forEach((f,i)=>{add((i+1)+'. '+f.n,keys.map(k=>showValue(f,k)).join(' / ')+[f.a.why,f.b.why].map((v,j)=>non(v)?' · '+['sekolah','pembanding'][j]+': '+v:'').join(''))});
 add('Temuan pola',stats())
 }
 for(const [k,n] of errc)add(n,P[k]);
 for(const [k,n] of [['benefit','Manfaat'],['guess','Dugaan'],['limit','Batas sumber daya'],['keep','Layanan yang dijaga'],['test','Cara menguji'],['verify','Pertanyaan verifikasi'],['who','Sumber verifikasi']])add(n,P[k]);
 if(privateReport)add('Catatan evaluasi',P.notes);
 return privateReport?arr:arr.map(safeName).join('\n')
}
function resultPage(){
 let issues=problems(),confirmed=P.confirmed&&!issues.length,dir=P.result==='rancang'?'Mode 02 · Perancangan Inovasi dan Diferensiasi':'Mode 01 · Eksplorasi Peluang Baru';
 const decision=revView?'':box(`<h2>Kesimpulan bersama tim</h2>${issues.length?info(`<b>Masih berupa draf.</b> Lengkapi bagian berikut untuk hasil “${statusName()}”.<div class="col" style="gap:1px">${issues.map((o,i)=>btn('issue:'+i,E(o.text),'link')).join('')}</div>`,'warn'):`<label class="check"><input type="checkbox" id="bosConfirm" ${confirmed?'checked':''}>Tim menyetujui status “${statusName()}” berdasarkan bukti saat ini.</label>`}
 <div class="flex mt">${btn('print',confirmed?'Cetak / Simpan PDF':'Cetak draf','','')+btn('summary','Salin Ringkasan','main','copy',confirmed?'':'disabled')}</div>
 <div class="sm dim mt">${confirmed?'Tempel hasil yang sudah ditinjau ke Bonus 02. '+dir:'Salin Ringkasan tersedia setelah isian lengkap dan tim menyetujui hasil.'}</div>`,'noprint');
 return decision+box(`<div class="row"><span class="kicker">Blue Ocean Strategy Canvas Sekolah Islam</span><span class="tag">${confirmed?statusName():'Draf'}${sim?' · Simulasi':''}</span></div><h1>${E(name(P))}</h1><p class="dim sm">${E(P.code)} · Versi ${P.version} · ${fmt(P.time)} · Edumind Academy</p>
 ${visual(true)}
 <h2 class="mt">Keputusan dan bukti rapat</h2>${lines(true).map(s=>{let j=s.indexOf(':');return `<p><b>${E(s.slice(0,j))}</b> ${E(s.slice(j+1))}</p>`}).join('')}
 <h2>Definisi dan sumber tiap faktor</h2>
 ${P.factors.map((f,i)=>`<div class="surface mt"><b>${i+1}. ${E(f.n)}</b><div>${E(f.d)}</div>${['a','b'].map(k=>`<div class="sm">${lanes[k]} · ${statuses.find(s=>s[0]===f[k].s)[1]}${f.review?' · Tinjau definisi':''} · ${E(f[k].why||(f[k].s==='V'?source(k):'')||'—')}</div>`).join('')}</div>`).join('')}
 <p class="sm dim mt">${week()?'Skala 0–4 menunjukkan jumlah pekan ketika setiap murid memperoleh giliran terjadwal selama empat pekan.':'Kategori 0 berarti 0%. Batas atas kategori 1, 2, 3, 4 berturut-turut 25%, 50%, 75%, dan 100%.'} Kurva menggambarkan layanan yang tersedia. Mutu dan manfaat perlu diperiksa secara terpisah.</p>`,'mt')+(revView?btn('print','Cetak arsip','noprint'):'')
}
function render(top=true){
 if(!P||!logged)return;
 const prev=window.scrollY;
 let header=`<div class="noprint"><div class="row">${btn('home','Beranda','link','home')}<div class="flex">${sim?btn('restart','Ulangi simulasi'):revView?'':btn('export','Cadangan','','down')}<span class="sm dim" id="bosStatus" role="status">${state()}</span></div></div>
 <div class="flex mt"><span id="bosCode" class="badge">${E(P.code)} · v${P.version}</span>${sim?'<span class="badge gold">Simulasi</span>':revView?'<span class="badge gold">Arsip</span>':''}<strong id="bosName">${E(name(P))}</strong></div><div id="bosProblem" role="alert"></div>
 ${revView?'':`<nav class="steps" aria-label="Langkah Canvas">${['Fokus','Faktor','Kurva','Arah','Hasil'].map((l,i)=>btn('step:'+(i+1),`<span>${i+1}</span>${l}`,'','',i+1===step?'aria-current="step"':'')).join('')}</nav>`}</div>`;
 const end=revView?'':`<div class="row sticky mt">${btn(step===1?'home':'step:'+(step-1),step===1?'Beranda':'Kembali','','back')}<small>Langkah ${step} dari 5</small>${step===5?btn('home','Ke beranda','main','home'):btn('step:'+(step+1),(step===4?'Lihat hasil':'Lanjut')+ic('right'),'main')}</div>`;
 main.innerHTML=header+[focusPage,factorPage,comparePage,direction,resultPage][step-1]()+end;
 stateUI();hints();checkInputs();
 if(top)goTop();else window.scrollTo(0,prev)
}
function checkInputs(){
 all('[data-err]').forEach(x=>{x.textContent='';x.previousElementSibling.removeAttribute('aria-invalid')});
 problems().filter(o=>o.page===step&&o.key).forEach(({key,text})=>{
 let e=$('[data-err="'+key+'"]');if(!e)return;
 if(!get(key)&&(!key.startsWith('factors.')||key.endsWith('.n')||key.endsWith('.d'))&&key!=='code')return;
 e.textContent=text;e.previousElementSibling.setAttribute('aria-invalid','true')
 })
}
function move(n){
 step=P.step=n;touch(false);render()
}
function point(o){
 move(o.page);
 const el=o.key&&($('[data-key="'+o.key+'"]')||$('#'+o.key));if(!el){toast(o.text);return}
 if(el.closest('details'))el.closest('details').open=true;
 el.focus();el.scrollIntoView({block:'center'});const m=$('[data-err="'+o.key+'"]');if(m)m.textContent=o.text
}
function clipboard(){
 modal('Ringkasan untuk Bonus 02',`<p>Mode yang disarankan · ${P.result==='validasi'?'01 Eksplorasi Peluang Baru':'02 Perancangan Inovasi dan Diferensiasi'}</p>${info('Periksa dan samarkan identitas di teks bebas sebelum menyalin. Hanya teks di bawah yang akan disalin.','warn')}<label class="mt"><span>Pratinjau yang dapat disunting</span><textarea id="bosCopy" rows="11">${E(lines())}</textarea></label><div role="status" id="bosCopied"></div>`,btn('close','Tutup')+btn('manual','Pilih teks')+btn('copy','Salin teks','main','copy'))
}
root.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.key;
 if(el.id==='bosSearch'){bankList();return}
 if(el.id==='bosFilter'){filter=el.value;bankList();return}
 if(el.id==='bosCopy'){$('#bosCopied').textContent='';return}
 if(!logged||!P||revView)return;
 if(el.id==='bosConfirm'){P.confirmed=el.checked;touch(false);render(false);return}
 if(!k)return;
 set(k,el.value);
 if(k==='code'){P.code=el.value.trim().toUpperCase();$('#bosCode').textContent=P.code+' · v'+P.version}
 if(k==='scope'){P.scale=P.factors.length?P.scale:P.scope==='Umum'?'cakupan':'pekan';if(P.scope==='Umum')P.field='';filter=P.field}
 if(k==='field')filter=P.field;
 if(k.endsWith('.s')){let ob=get(k.slice(0,-2));if(ob.s==='?'){ob.v=ob.total=ob.why=''}else ob.why=''}
 if(k.match(/\.(n|d)$/)){
 const f=P.factors[k.split('.')[1]];
 if(keys.some(l=>f[l].v!=='')){f.review=true;el.closest('.surface').querySelector('.rev').innerHTML=info('Periksa ulang nilai di langkah Kurva.','warn')}
 }
 touch();
 if(['scope','result'].includes(k)||k.endsWith('.s')){render(false);$('[data-key="'+k+'"]')?.focus({preventScroll:true});return}
 $('#bosName').textContent=name(P);
 if($('#bosViz'))$('#bosViz').innerHTML=visual();
 hints();checkInputs()
});
function askScale(){
 const change=()=>{P.scale=week()?'cakupan':'pekan';P.factors.forEach(f=>{f.a=sample();f.b=sample();f.u=sample()});touch();render()};
 const has=P.factors.some(f=>keys.some(k=>f[k].v||f[k].total||f[k].why||f[k].s!=='?'))||P.history.length;
 guard((has?'Data lama dipertahankan. Buka salinan dengan faktor yang sama dan nilai kosong. ':'')+'Gunakan '+(week()?'cakupan murid terlayani terhadap murid sasaran?':'jumlah pekan terjadwal untuk semua murid dalam empat pekan?'),has?'Buat salinan':'Ganti ukuran',has?()=>leave(()=>copyPlan(P,true)):change)
}
root.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled||busy)return;
 const [a,x]=b.dataset.do.split(':'),i=Number(x);busy=true;
 try{
 if(a==='close'){dlg.close();return}
 if(a==='help')return help();
 if(a==='eye'){const pw=$('#bosPassword'),show=pw.type==='password';pw.type=show?'text':'password';b.setAttribute('aria-label',show?'Sembunyikan kata sandi':'Tampilkan kata sandi');b.innerHTML=ic(show?'hide':'eye');return}
 if(!logged)return;
 if(a==='confirm'){dlg.close();const f=active;active=null;await f?.();return}
 if(a==='logout')return guard('Sesi tab ini akan ditutup. Rencana yang tersimpan tetap ada di browser.','Keluar',()=>leave(logout));
 if(a==='home'){await leave(()=>home());return}
 if(a==='list'){await home(true);$('#bosList')?.scrollIntoView({block:'center'});return}
 if(a==='new'){await refresh();openPlan(blank(nextCode()),false,true);return}
 if(a==='demo')return openPlan(demo(),true);
 if(a==='restart')return guard('Semua perubahan pada contoh akan dikembalikan ke data semula.','Ulangi simulasi',()=>openPlan(demo(),true));
 if(a==='restore'){$('#bosFile').value='';$('#bosFile').click();return}
 if(a==='import'){dlg.close();await applyImport();return}
 if(a==='replace'){
 const old=rows.find(q=>same(q.code,incoming.code));download(old);
 return guard('Unduhan cadangan lama telah diminta. Pastikan berkas sudah tersedia sebelum mengganti rencana beserta riwayatnya.','Ganti rencana',()=>applyImport(old),true)
 }
 if(['open','dupe','delete','backup','eval','history'].includes(a)){
 const p=rows.find(q=>q.id===x);
 if(!p)return toast('Muat ulang daftar rencana.');
 if(a==='open')return openPlan(p);
 if(a==='backup')return download(p);
 if(a==='dupe')return guard('Buat rencana terpisah dengan kode baru?','Gandakan',()=>copyPlan(p));
 if(a==='eval')return guard('Versi sekarang akan diarsipkan. Versi berikutnya memakai kode yang sama. Isi ulang realisasi dan sumber untuk periode baru.','Mulai evaluasi',()=>evaluate(p));
 if(a==='delete')return guard('Hapus '+p.code+' beserta semua versinya dari browser ini? Unduh cadangan lebih dahulu bila diperlukan.','Hapus rencana',async()=>{try{await commit(p,true);await home(true)}catch{await home();toast('Penghapusan dibatalkan. Periksa versi dan penyimpanan lokal.')}},true);
 if(a==='history')return modal('Arsip '+p.code,`<div class="col">${p.history.map((v,j)=>btn('archive:'+x+'-'+j,'Versi '+v.version+' · '+fmt(v.time))).join('')}</div>`)
 }
 if(a==='archive'){let [id,num]=x.split('-'),h=clone(rows.find(p=>p.id===id).history[num]);h.step=5;h.history=[];dlg.close();openPlan(h,false,false,true);return}
 if(!P)return;
 if(a==='step')return move(i);
 if(a==='export')return download(P);
 if(a==='fork'){await refresh();copyPlan(P);return}
 if(a==='reload'){return guard('Perubahan yang belum disimpan di tab ini akan hilang.','Muat versi terbaru',async()=>{await refresh();const t=rows.find(o=>o.id===P.id);if(t)openPlan(t);else await home()})}
 if(a==='retry'){await save();return}
 if(a==='bank')return showBank();
 if(a==='add'){const f=bank[i];if(!P.factors.some(o=>same(o.n,f.n))){P.factors.push(factor(f.n,f.d));touch();render(false);let t=$('.bank').scrollTop;bankList();$('.bank').scrollTop=t}return}
 if(a==='custom'){P.factors.push(factor());touch();render(false);all('[data-key$=".n"]').at(-1).focus();return}
 if(a==='del')return guard('Hapus faktor dan semua nilainya dari versi ini?','Hapus faktor',()=>{if(P.priority===P.factors[i].id)P.priority='';P.factors.splice(i,1);touch();render(false)},true);
 if(a==='up'||a==='dn'){let j=i+(a==='up'?-1:1);if(!P.factors[j])return;P.factors.splice(j,0,P.factors.splice(i,1)[0]);touch();render(false);$('[data-factor="'+j+'"]').scrollIntoView({block:'center'});return}
 if(a==='scale')return askScale();
 if(a==='review'){P.factors[i].review=false;touch();render(false);return}
 if(a==='toggle'){mode=mode==='chart'?'table':'chart';$('#bosViz').innerHTML=visual();return}
 if(a==='tochart')return $('#bosViz').scrollIntoView({block:'start'});
 if(a==='issue')return point(problems()[i]);
 if(a==='summary'&&P.confirmed&&!problems().length)return clipboard();
 if(a==='manual'){const txt=$('#bosCopy');txt.focus();txt.select();return}
 if(a==='copy'){
 const txt=$('#bosCopy'),out=$('#bosCopied');try{if(!non(txt.value))return out.textContent='Teks masih kosong.';await navigator.clipboard.writeText(txt.value);out.textContent='Tersalin. Tempel ke Bonus 02.'}catch{txt.focus();txt.select();out.textContent='Pilih Salin pada perangkat atau tekan Ctrl+C.'}return
 }
 if(a==='print')window.print()
 }finally{busy=false}
});
$('#bosFile').addEventListener('change',e=>restore(e.target.files[0]));
window.addEventListener('beforeunload',e=>{if(dirty){save();e.preventDefault();e.returnValue=''}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&dirty)save()});
window.addEventListener('pageshow',()=>{if(logged&&!memory&&!session())login()});
async function start(){
 logged=session();await openDB();if(logged)await home();else login();
 root.dataset.ready=V;
}
start().catch(()=>{main.textContent='Canvas tidak berhasil dimuat. Muat ulang halaman.'})
})();

