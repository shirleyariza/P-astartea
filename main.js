const IM={
 "1": "pagina-01.jpg",
 "2": "pagina-02.jpg",
 "3": "pagina-03.jpg",
 "4": "pagina-04.jpg",
 "5": "pagina-05.jpg",
 "6": "pagina-06.jpg",
 "7": "pagina-07.jpg",
 "8": "pagina-08.jpg",
 "9": "pagina-09.jpg",
 "10": "pagina-10.jpg",
 "11": "pagina-11.jpg",
 "12": "pagina-12.jpg",
 "13": "pagina-13.jpg",
 "14": "pagina-14.jpg",
 "15": "pagina-15.jpg",
 "17": "pagina-17.jpg",
 "a1": "foto-01.jpg",
 "a2": "foto-02.jpg",
 "a3": "foto-03.jpg",
 "a4": "foto-04.jpg",
 "a5": "foto-05.jpg",
 "a6": "foto-06.jpg",
 "a7": "foto-07.jpg",
 "a8": "foto-08.jpg",
 "a9": "foto-09.jpg",
 "a10": "foto-10.jpg",
 "a11": "foto-11.jpg",
 "a12": "foto-12.jpg",
 "a13": "foto-13.jpg",
 "a14": "foto-14.jpg",
 "a15": "foto-15.jpg",
 "a16": "foto-16.jpg",
 "a17": "foto-17.jpg",
 "a18": "foto-18.jpg",
 "u1": "pantalla-1.webp",
 "u2": "pantalla-2.webp",
 "u3": "pantalla-3.webp",
 "u4": "pantalla-4.webp",
 "u5": "pantalla-5.webp",
 "u6": "pantalla-6.webp",
 "w1": "reloj-1.webp",
 "w2": "reloj-2.webp",
 "w3": "reloj-3.webp",
 "m1": "inicio-planes-presupuesto.webp",
 "me": "sobre-mi.jpg",
 "f00": "libro-pagina-00.jpg",
 "f01": "libro-pagina-01.jpg",
 "f02": "libro-pagina-02.jpg",
 "f03": "libro-pagina-03.jpg",
 "f04": "libro-pagina-04.jpg",
 "f05": "libro-pagina-05.jpg",
 "f06": "libro-pagina-06.jpg",
 "f07": "libro-pagina-07.jpg",
 "f08": "libro-pagina-08.jpg",
 "f09": "libro-pagina-09.jpg",
 "f10": "libro-pagina-10.jpg",
 "f11": "libro-pagina-11.jpg",
 "f12": "libro-pagina-12.jpg",
 "f13": "libro-pagina-13.jpg",
 "f14": "libro-pagina-14.jpg",
 "f15": "libro-pagina-15.jpg",
 "f16": "libro-pagina-16.jpg",
 "f17": "libro-pagina-17.jpg",
 "f18": "libro-pagina-18.jpg",
 "f19": "libro-pagina-19.jpg",
 "f20": "libro-pagina-20.jpg",
 "f21": "libro-pagina-21.jpg",
 "f22": "libro-pagina-22.jpg",
 "f23": "libro-pagina-23.jpg",
 "f24": "libro-pagina-24.jpg",
 "f25": "libro-pagina-25.jpg",
 "f26": "libro-pagina-26.jpg",
 "f27": "libro-pagina-27.jpg",
 "f28": "libro-pagina-28.jpg",
 "f29": "libro-pagina-29.jpg",
 "f30": "libro-pagina-30.jpg",
 "f31": "libro-pagina-31.jpg",
 "z1": "sazon-lamina-marca.jpg",
 "z2": "sazon-logotipo.jpg",
 "z3": "sazon-letrero-colgante.jpg",
 "z4": "sazon-fachada.jpg",
 "z5": "sazon-atril-de-mesa.jpg",
 "z6": "sazon-volante-1.jpg",
 "z7": "sazon-volante-2.jpg",
 "z8": "sazon-menu-1.jpg",
 "z9": "sazon-menu-2.jpg"
};
const $=s=>document.querySelector(s);
document.querySelectorAll('[data-im]').forEach(e=>{e.src=IM[e.dataset.im]});
$('.band').style.backgroundImage='url('+IM[2]+')';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* libro para hojear */
const FL=Array.from({length:32},(_,i)=>'f'+String(i).padStart(2,'0'));
let book=null;const fct=$('#fct');
function initBook(){
  if(book)return;
  if(!window.St){$('#flip').innerHTML='<p class="fbh">No se pudo cargar el libro. Mira las ilustraciones más abajo.</p>';return}
  book=new St.PageFlip($('#flip'),{width:600,height:600,size:'stretch',minWidth:110,maxWidth:700,minHeight:110,maxHeight:700,showCover:true,maxShadowOpacity:.5,mobileScrollSupport:false,flippingTime:850,usePortrait:false});
  book.loadFromImages(FL.map(k=>IM[k]));
  const upd=()=>{fct.textContent='Página '+(book.getCurrentPageIndex()+1)+' de '+FL.length};
  book.on('flip',upd);upd();
}
$('#fp').onclick=()=>book&&book.flipPrev();
$('#fn').onclick=()=>book&&book.flipNext();
const ff=$('#ff');
if(document.fullscreenEnabled){ff.onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#fbk').requestFullscreen()}else ff.hidden=true;
addEventListener('keydown',e=>{if(!book||V.miron.hidden||lb.open)return;if(e.key=='ArrowRight')book.flipNext();if(e.key=='ArrowLeft')book.flipPrev()});

/* galerías */
const lb=$('#lb'),lbi=$('#lbi');let L=[],gi=0;
function show(i){gi=(i+L.length)%L.length;lbi.src=IM[L[gi]];lbi.alt='Imagen '+(gi+1)+' de '+L.length}
function gallery(el,list){
  list.forEach(([k,c],i)=>{
    const b=document.createElement('button');b.className='gi '+c;b.setAttribute('aria-label','Ver la imagen '+(i+1)+' en grande');
    const im=new Image();im.src=IM[k];im.alt='';b.append(im);
    b.onclick=()=>{L=list.map(x=>x[0]);show(i);lb.showModal()};el.append(b);
  });
}
gallery($('#gal'),[[1,''],[17,''],[3,'s2'],[5,'s4'],[4,'s2'],[6,'s2'],[7,'s2'],[8,'s2'],[9,'s4'],[10,'s2'],[11,'s2'],[12,'s2'],[13,'s2'],[14,'s4'],[15,'s4']]);
gallery($('#pho'),[['a17','pb'],['a1',''],['a7',''],['a2',''],['a3',''],['a4','pb pr'],['a5',''],['a8',''],['a6',''],['a9',''],['a10',''],['a11',''],['a12',''],['a13',''],['a14',''],['a15',''],['a16',''],['a18','']]);
gallery($('#szl'),[['z1','lam']]);
gallery($('#szh'),[['z3',''],['z4',''],['z2',''],['z5','']]);
gallery($('#szg'),[['z6',''],['z7',''],['z8',''],['z9','']]);
$('#lp').onclick=()=>show(gi-1);$('#ln').onclick=()=>show(gi+1);$('#lx').onclick=()=>lb.close();
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key=='ArrowRight')show(gi+1);if(e.key=='ArrowLeft')show(gi-1)});
/* app: video y pantallas */
const VID='uniplata.mp4',vid=$('#vid');
if(VID)vid.src=VID;
vid.poster=IM.u1;
gallery($('#mk'),[['m1','mk']]);
gallery($('#aps'),[['u1',''],['u2',''],['u3',''],['u4',''],['u5',''],['u6','']]);
gallery($('#wts'),[['w1',''],['w2',''],['w3','']]);
if(!RM)new IntersectionObserver(([e])=>{e.isIntersecting?vid.play().catch(()=>{}):vid.pause()},{threshold:.5}).observe(vid);
/* vistas */
const V={miron:$('#v-miron'),addams:$('#v-addams'),app:$('#v-app'),sazon:$('#v-sazon')},H=$('#home');
function setView(k){H.hidden=!!k;for(const n in V)V[n].hidden=n!=k}
function route(){
  const h=location.hash.slice(1);
  if(V[h]){setView(h);scrollTo({top:0,behavior:'instant'});if(h=='miron')initBook()}
  else if(h=='contacto'){$('#contacto').scrollIntoView()}
  else{setView(null);const e=h&&document.getElementById(h);e?e.scrollIntoView():scrollTo({top:0,behavior:'instant'})}
}
addEventListener('hashchange',route);route();
