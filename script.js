/* Animación al aparecer */
const observeAnimatedElements = () => {
  const animatedElements = document.querySelectorAll('.animated-element');
  if (!animatedElements.length) return;
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('is-visible'); } });
  },{threshold:0.1});
  animatedElements.forEach(el=>observer.observe(el));
};

/* Efecto 3D sutil en Hero */
const hero3DEffect = () => {
  const hero = document.querySelector('.hero-section'); if(!hero) return;
  const heroContent = hero.querySelector('.animated-element'); if(!heroContent) return;
  hero.addEventListener('mousemove',(e)=>{
    const {clientX,clientY} = e; const {offsetWidth,offsetHeight} = hero;
    const x = 8*((clientY-offsetHeight/2)/offsetHeight);
    const y = -8*((clientX-offsetWidth/2)/offsetWidth);
    heroContent.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
  });
  hero.addEventListener('mouseleave',()=>{ heroContent.style.transform='rotateX(0) rotateY(0)'; });
};

// --- Mapa ---
let map=null, mapInitialized=false;
function initMap(){
  if(mapInitialized) return; mapInitialized=true;
  map = L.map('map').setView([-12.1, -77.0], 11);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const locations = [
  { name: 'LOS PORTALES SA - SEDE HUAMPANI', city: 'LURIGANCHO', address: 'Av. Alameda Ñaña 22', coords: [-11.982882, -76.821943], type: 'client' },
  { name: 'LOS PORTALES S.A (SEDE CHINCHA)', city: 'CHINCHA', address: 'Centro Poblado San Pablo S/N – Chincha Baja', coords: [-13.446573, -76.155348], type: 'client' },
  { name: 'LOS PORTALES S.A (SEDE CHIMBOTE OFICINA II)', city: 'CHIMBOTE', address: 'Av. Anchoveta Los Alamos S/N - Nuevo Chimbote', coords: [-9.117337, -78.521778], type: 'client' },
  { name: 'LOS PORTALES S.A - SEDE CHIMBOTE CASA PILOTO', city: 'CHIMBOTE', address: 'Sol De La Pradera Mz. B Lt. 1 - 34 - 35 NUEVO CHIMBOTE', coords: [null, null], type: 'client' },

  { name: 'LOS PORTALES DEPARTAMENTOS SAC - LOS PORTALES LIMA NORTE', city: 'INDEPENDENCIA', address: 'Av. Industrial 3749 - Proyecto Gran Parque Norte', coords: [-12.052606, -76.966969], type: 'client' },
  { name: 'LOS PORTALES SANTA ROSA - SALA DE VENTAS', city: 'SANTA ROSA', address: 'Av. Alejandro Bertello Asoc. Santa Rosa de Lima Mz. A Lt. 23', coords: [-11.785697, -77.155608], type: 'client' },
  { name: 'LOS PORTALES DEPARTAMENTOS SAC LOBBY PLAZA LORETO', city: 'BREÑA', address: 'Jr. Loreto 1590', coords: [-12.063816, -77.05325], type: 'client' },
  { name: 'LOS PORTALES SA - SEDE CHILCA II', city: 'CAÑETE', address: 'Calle I S/N', coords: [-12.507869, -76.759571], type: 'client' },
  { name: 'SDV GRAN PARQUE FLORES - LOS PORTALES DEPARTAMENTOS SAC', city: 'SAN JUAN DE LURIGANCHO', address: 'Lote 1 de la Mz. F, Frente al Jr. Los Amelos, Asoc. Pro Viviendo San Hilarion', coords: [-12.006331, -77.010913], type: 'client' },
  { name: 'LOS PORTALES SA - SEDE ASIA', city: 'ASIA', address: 'Av. 28 de julio Mz N Lt 3A Centro poblado la capilla', coords: [-12.781043, -76.55665], type: 'client' },
  { name: 'LOS PORTALES S.A (PARACAS)', city: 'PARACAS', address: 'K.m. 18.5 - Carretera Pisco - Paracas', coords: [-13.8118287, -76.24646359999997], type: 'client' },
  { name: 'LOS PORTALES S.A (LIMA NORTE)', city: 'CARABAYLLO', address: 'Av. San Juan De Dios S/N (Paradero Aras ) M.L1 Parcela Fundo Santa Inés', coords: [-11.86009, -77.0501283333], type: 'client' },
  { name: 'LOS PORTALES S.A (BARRANCA)', city: 'BARRANCA', address: 'Antigua Panamericana Norte Km. 197.5 - Urb. Las Brizas', coords: [-10.732286, -77.775259], type: 'client' },
  { name: 'LOS PORTALES S.A (CAÑETE)', city: 'CAÑETE', address: 'Av. Mariscal Benavides Parcela Nro. 4 CAU El Chilcal - San Vicente De Cañete', coords: [null, null], type: 'client' },
  { name: 'LOS PORTALES S.A (SDP - PIURA)', city: 'PIURA', address: 'Av.2 s/n Mz B2 lote 24 urbanización sol de Piura I', coords: [-5.166528762772031, -80.6663298], type: 'client' },
  { name: 'LOS PORTALES S.A (CHIMBOTE)', city: 'CHIMBOTE', address: 'Av. Anchoveta S/N - Sector Los Alamos Parcela B Mz T Lote 1 NUEVO CHIMBOTE', coords: [null, null], type: 'client' },
  { name: 'LOS PORTALES S.A (CHILCA)', city: 'CHILCA', address: 'Panamericana Sur KM 62.5 Caseta De Ventas Chilca', coords: [-12.503661, -76.741062], type: 'client' },
  { name: 'LOS PORTALES S.A (SAN CARLOS ICA)', city: 'ICA', address: 'Urb. Divino Maestro B-22 Frente a Promart', coords: [-14.0803554, -75.7390876], type: 'client' },
  { name: 'LOS PORTALES S.A (CARABAYLLO)', city: 'CARABAYLLO', address: 'Mz. A8 Lot. 31 Urb. Sol de Carabayllo', coords: [-11.870101, -77.047495], type: 'client' },
  { name: 'LOS PORTALES S.A (FLORIDA ICA)', city: 'ICA', address: 'Carretera Panamericana Sur Km. 299', coords: [-14.0767636, -75.73840989999997], type: 'client' },
  { name: 'LOS PORTALES S.A (LIMA)', city: 'CHORRILLOS', address: 'AV. GUARDIA PERUANA 851', coords: [-12.179152, -77.003858], type: 'client' },
  { name: 'LOS PORTALES S.A (OFICINAS) TRUJILLO', city: 'TRUJILLO', address: 'Carretera Panamericana Norte Km. 554 - Alto Salaverry', coords: [-8.192391, -78.973618], type: 'client' },
  { name: 'LOS PORTALES S.A (LOCAL PRINCIPAL- MESANINE)', city: 'MAGDALENA DEL MAR', address: 'Jr. Mariscal La Mar 991-995 Esq. c/ Av El Ejercito 2090', coords: [-12.1115046, -77.0478392], type: 'client' },
  { name: 'LOS PORTALES S.A (CHINCHA)', city: 'CHINCHA', address: 'Av. Oscar R. Benavides 1212 - Antigua Panamericana', coords: [null, null], type: 'client' },
  { name: 'LOS PORTALES S.A (CASAS PILOTO SOL DE ICA)', city: 'ICA', address: 'Urb. Sol de Ica VIII, Ingresando por la Av. La Huelga.', coords: [-14.087861, -75.746028], type: 'client' },
  { name: 'LOS PORTALES S.A (BOULEVARD) - ASIA', city: 'CAÑETE', address: 'Boulevard Asia km. 97.5 Panamericana Sur', coords: [-12.762582, -76.604858], type: 'client' },
  { name: 'LOS PORTALES S.A (CHILCA CASA PILOTO)', city: 'CHILCA', address: 'Kilometro 62.5 Panamericana Sur - La Alameda Lima Sur', coords: [null, null], type: 'client' },
  { name: 'LOS PORTALES S.A (CHILCA SALA DE VENTAS) (HU)', city: 'CHILCA', address: 'Alt Kilometro 61.2 Panamericana Sur - Sala de Ventas HU', coords: [null, null], type: 'client' },
  { name: 'LOS PORTALES S.A (CASA PILOTO) PIURA', city: 'PIURA', address: 'Urb. Sol de Piura I Etapa Mz. B2 Lote 24', coords: [-5.166528762772031, -80.6663298], type: 'client' },
  { name: 'LOS PORTALES DEPARTAMENTOS S.A.C - LOS PORTALES TICINO 2V', city: 'SANTA ANITA', address: 'Cal. Ticino 167', coords: [-12.052794, -76.967078], type: 'client' },
  { name: 'LOS PORTALES S.A (OBRA ICA)', city: 'ICA', address: 'Urb. Sol de Ica Etapa II Mz P Lote 9', coords: [-14.08685, -75.74522], type: 'client' },
  { name: 'LOS PORTALES SA - SEDE PIURA DOS DE MAYO', city: 'PIURA', address: 'Av. Dos Pistas Mz. B3 lote 34 - Urb. Sol de Piura Etapa I', coords: [-5.167649, -80.665683], type: 'client' },
  { name: 'LOS PORTALES S.A (CASETA DE VENTAS ASIA)', city: 'ASIA', address: 'Kilometro 98 Panamericana Sur', coords: [-12.770201, -76.593272], type: 'client' },
  { name: 'LOS PORTALES S.A (CHILCA ALMACEN)', city: 'CHILCA', address: 'Part Alameda Lima Sur', coords: [-12.507764337642696, -76.759471], type: 'client' },
  { name: 'LOS PORTALES S.A (COLONIAL 2) DEPARTAMENTOS', city: 'CERCADO DE LIMA', address: 'Av. Colonial 2140 - Cercado de Lima', coords: [-12.048874, -77.069933], type: 'client' },
];


  const lidermanIcon=L.icon({iconUrl:`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23cc181e" width="36" height="36"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,iconSize:[36,36],iconAnchor:[18,36],popupAnchor:[0,-36]});
  const clientIcon=L.icon({iconUrl:`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%231f2937" width="32" height="32"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,iconSize:[32,32],iconAnchor:[16,32],popupAnchor:[0,-32]});
  locations.forEach(loc=>{
    if(loc.coords[0] && loc.coords[1]){
      const icon = loc.type==='hq'?lidermanIcon:clientIcon;
      const popup = `<div class="popup-title">${loc.name}</div><div class="popup-address">${loc.address}</div>`;
      L.marker(loc.coords,{icon}).addTo(map).bindPopup(popup);
    }
  });
}

// --- App principal ---
document.addEventListener('DOMContentLoaded',()=>{
  const auth = firebase.auth();

  // Contenedores
  const appContainer = document.getElementById('app-container');
  const landingPage = document.getElementById('landing-page');
  const dashboardLayout = document.getElementById('dashboard-layout');
  const mainContent = document.getElementById('main-content');

  // Landing
  const openLoginModalBtn = document.getElementById('open-login-modal-btn');
  const logo = document.getElementById('logo');
  const ctaButton = document.getElementById('cta-button');
  const navLinks = landingPage.querySelectorAll('.nav-link');

  // Modal login
  const loginModal = document.getElementById('login-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const loginSubmitBtn = document.getElementById('login-submit-btn');
  const buttonText = loginSubmitBtn.querySelector('.button-text');
  const spinner = loginSubmitBtn.querySelector('.spinner');

  // Dashboard
  const sidebar = document.getElementById('sidebar');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const sidebarLinks = sidebar.querySelectorAll('.sidebar-link');
  const dashboardViews = dashboardLayout.querySelectorAll('.dashboard-view');
  const logoutBtn = document.getElementById('logout-btn');

  // Animaciones iniciales
  observeAnimatedElements();
  hero3DEffect();

  // Ocultar preloader
  const pageLoader = document.getElementById('page-loader');
  if(pageLoader) pageLoader.classList.add('hidden');

  // Navegación básica
  const showPage=(pageId,isLogin=false)=>{
    const current = document.querySelector('.section.active');
    const next = document.getElementById(pageId);
    if(current && next && current!==next){
      current.classList.add('page-transition-exit');
      current.addEventListener('animationend',()=>{
        current.classList.remove('active','page-transition-exit');
        next.classList.add('active');
        if(isLogin) initMap();
        window.scrollTo(0,0);
      },{once:true});
    }else if(next){ next.classList.add('active'); window.scrollTo(0,0); }
  };

  const toggleModal=(show)=>{
    loginModal.classList.toggle('hidden',!show);
    if(show){ loginForm.reset(); loginError.textContent=''; }
  };

  const setLoadingState=(isLoading)=>{
    loginSubmitBtn.disabled=isLoading;
    buttonText.classList.toggle('hidden',isLoading);
    spinner.classList.toggle('hidden',!isLoading);
  };

  const showDashboardView=(targetId)=>{
    dashboardViews.forEach(v=>v.classList.add('hidden'));
    document.getElementById(targetId)?.classList.remove('hidden');
    sidebarLinks.forEach(link=>{
      if(link.getAttribute('href').startsWith('#')){
        link.classList.toggle('active', link.getAttribute('href')===`#${targetId.split('-')[0]}`);
      }
    });
    if(targetId==='location-content' && map){ setTimeout(()=>map.invalidateSize(),10); }
  };

  // Eventos landing
  openLoginModalBtn.addEventListener('click',()=>toggleModal(true));
  closeModalBtn.addEventListener('click',()=>toggleModal(false));
  loginModal.addEventListener('click',(e)=>{ if(e.target===loginModal) toggleModal(false); });

  logo.addEventListener('click',(e)=>{ e.preventDefault(); showPage('landing-page'); });
  ctaButton?.addEventListener('click',()=>document.getElementById('services-section')?.scrollIntoView({behavior:'smooth'}));
  navLinks.forEach(link=>{
    link.addEventListener('click',(e)=>{
      e.preventDefault();
      document.querySelector(link.getAttribute('href'))?.scrollIntoView({behavior:'smooth'});
    });
  });

  // Sidebar móvil
  hamburgerBtn.addEventListener('click',(e)=>{
    e.stopPropagation();
    sidebar.classList.toggle('active');
    mainContent.classList.toggle('sidebar-active');
  });
  document.addEventListener('click',()=>{
    if(window.innerWidth<768 && sidebar.classList.contains('active')){
      sidebar.classList.remove('active'); mainContent.classList.remove('sidebar-active');
    }
  });

  // Navegación sidebar (solo anclas internas)
  sidebarLinks.forEach(link=>{
    if(link.getAttribute('href').startsWith('#')){
      link.addEventListener('click',(e)=>{
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1)+'-content';
        showDashboardView(targetId);
        if(window.innerWidth<768){ sidebar.classList.remove('active'); mainContent.classList.remove('sidebar-active'); }
      });
    }
  });

  // Login Firebase
  loginForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    setLoadingState(true);
    loginError.textContent='';
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    auth.signInWithEmailAndPassword(email,password)
      .catch(err=>{
        console.error('Error de autenticación:',err);
        loginError.textContent='Credenciales incorrectas.';
        setLoadingState(false);
      });
  });

  logoutBtn.addEventListener('click',()=>auth.signOut());

  // Estado Auth
  auth.onAuthStateChanged(user=>{
    setLoadingState(false);
    if(user){
      toggleModal(false);
      showPage('dashboard-layout',true);
      showDashboardView('dashboard-content');
      // KPIs demo (luego los puedes conectar a Firestore/BI)
      document.getElementById('kpi-incidencias').textContent = '37';
      document.getElementById('kpi-trp').textContent = '12m';
      document.getElementById('kpi-alarmas').textContent = '5';
      document.getElementById('kpi-sedes').textContent = '124';
    }else{
      showPage('landing-page');
      mainContent.classList.remove('sidebar-active'); sidebar.classList.remove('active');
    }
  });
});
