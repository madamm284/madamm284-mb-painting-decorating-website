


    /* LIGHTBOX*/
    const lightbox = document.getElementById('lightbox-overlay');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');

    document.body.addEventListener('click', (e) => {
        if (e.target.closest('.hero-images') && e.target.tagName === 'IMG') {
            const clickedImg = e.target;
            
            if (lightbox && lightboxImg) {
                lightbox.style.display = 'flex';   
                lightboxImg.src = clickedImg.src;   
            }
        }
    });

    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });
    }

    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
            }
        });
    }
/*gallery*/

const photos = [
  { cat: "wallpapering", src: "wallpaper/1000099765.webp", alt: "Corridor wallpapering Edinburgh", caption: "Corridor wallpapering" },
  { cat: "wallpapering", src: "wallpaper/1000099768.webp", alt: "Corridor wallpapering Edinburgh", caption: "Corridor wallpapering" },
   { cat: "wallpapering", src: "wallpaper/1000099831.webp", alt: "Corridor wallpapering Edinburgh", caption: "Corridor wallpapering" },
  { cat: "wallpapering", src: "wallpaper/1000099785.webp", alt: "Feature Wall Edinburgh", caption: "Feature Wall" },
  { cat: "wallpapering", src: "wallpaper/1000099786.webp", alt: "Feature Wall Edinburgh", caption: "Bathroom" },
   { cat: "wallpapering", src: "wallpaper/1000099787.webp", alt: "Feature Wall Edinburgh", caption: "Bathroom" },
      { cat: "wallpapering", src: "wallpaper/1000099828.webp", alt: "Feature Wall Edinburgh", caption: "Bathroom" },
      { cat: "wallpapering", src: "wallpaper/1000099827.webp", alt: "Feature Wall Edinburgh", caption: "Bathroom" },
        { cat: "wallpapering", src: "wallpaper/wallpaper1.webp", alt: "Corridor wallpapering Edinburgh", caption: "Corridor wallpapering" },
  { cat: "wallpapering", src: "wallpaper/wallpaper4.webp", alt: "Feature wallpapering Edinburgh", caption: "Feature wall" },
  { cat: "wallpapering", src: "wallpaper/wallpaper5.webp", alt: "Corridor wallpapering Edinburgh", caption: "Corridor wallpapering" },
  { cat: "wallpapering", src: "wallpaper/wallpaper6.webp", alt: "Corridor wallpapering Edinburgh", caption: "Corridor wallpapering" },
    { cat: "wallpapering", src: "wallpaper/wallpaper7.webp", alt: "Corridor wallpapering Edinburgh", caption: "Corridor wallpapering" },


  { cat: "interior", src: "indoor/1000099825.webp", alt: "Living room painting Edinburgh", caption: "Livingroom" },
  { cat: "interior", src: "indoor/1000099824.webp", alt: "Living room painting Edinburgh", caption: "Ceiling" },
  { cat: "interior", src: "indoor/1000099826.webp", alt: "Living room painting Edinburgh", caption: "Ceiling" },
  { cat: "interior", src: "indoor/IMG-20250304-WA0006.webp", alt: "Living room painting Edinburgh", caption: "Livingroom" },
  { cat: "interior", src: "indoor/IMG-20250304-WA0009.webp", alt: "Living room painting Edinburgh", caption: "Livingroom" },
  { cat: "interior", src: "indoor/corridor.webp", alt: "Corridor room painting Edinburgh", caption: "Corridor" },
  { cat: "interior", src: "indoor/bedroom.webp", alt: "Bedroom room painting Edinburgh", caption: "Bedroom " },
  { cat: "interior", src: "indoor/room.webp", alt: "Room room painting Edinburgh", caption: "Bedroom" },
  { cat: "interior", src: "indoor/bedroom1.webp", alt: "Living room painting Edinburgh", caption: "Bedroom" },
    { cat: "interior", src: "indoor/corridor3.webp", alt: "Corridor room painting Edinburgh", caption: "Corridor" },
  { cat: "interior", src: "indoor/1000099744.webp", alt: "Kitchen room painting Edinburgh", caption: "Kitchen,Newheaven" },
  { cat: "interior", src: "indoor/1000099760.webp", alt: "Living room painting Edinburgh", caption: "Livingroom" },
  { cat: "interior", src: "indoor/1000099788.webp", alt: "Living room painting Edinburgh", caption: "Livingroom,Newheaven" },
    { cat: "interior", src: "indoor/1000099816.webp", alt: "Kitchen room painting Edinburgh", caption: "Kitchen" },
  { cat: "interior", src: "indoor/1000099814.webp", alt: "Kitchen painting Edinburgh", caption: "Kitchen" },
  { cat: "interior", src: "indoor/kitchen11.webp", alt: "Kitchen painting Edinburgh", caption: "Kitchen" },
  { cat: "interior", src: "indoor/kitchen.webp", alt: "Foyer room painting Edinburgh", caption: "Foyer" },
  { cat: "interior", src: "indoor/corridor6.webp", alt: "Corridor room painting Edinburgh", caption: "Corridor" },
  { cat: "interior", src: "indoor/ceilings.webp", alt: "Living room painting Edinburgh", caption: "Ceilings" },
 /*woodwork interior*/
   { cat: "interior-woodwork", src: "indoor/1000099721.webp", alt: "Doors  painting Edinburgh", caption: "Doors" },
      { cat: "interior-woodwork", src: "indoor/20180212_100318.webp", alt: "Inside windowes  painting Edinburgh", caption: "Windows,Morninside" },
   { cat: "interior-woodwork", src: "indoor/corridor3.webp", alt: "Railings ,shutters,doors painting Edinburgh", caption: "Railings,shutters,doors Haymarket" },
   { cat: "interior-woodwork", src: "indoor/1000099730.webp", alt: "Door frames, railings and stairs  painting Edinburgh", caption: "Storage letih,Craigleith" },





  


/*exterior*/

  { cat: "exteriorwoodwork", src: "outdoor/20180526_112643.webp", alt: "Exterior house painting Edinburgh", caption: "Window– Cramond" },
    { cat: "exteriorwoodwork", src: "outdoor/1000099805.webp", alt: "Exterior house painting Edinburgh", caption: "Conservatory/balcony " },
        { cat: "exteriorwoodwork", src: "outdoor/1000099807.webp", alt: "Exterior house painting Edinburgh", caption: "Window,door" },

        { cat: "exteriorwoodwork", src: "outdoor/received_10216396027402504.webp", alt: "Exterior house painting Edinburgh", caption: "Window-Morningside " },
            { cat: "exteriorwoodwork", src: "outdoor/1000099839.webp", alt: "Exterior house painting Edinburgh", caption: "Summerhouse,Gilmerton " },
                        { cat: "exteriorwoodwork", src: "outdoor/1000099840.webp", alt: "Exterior house painting Edinburgh", caption: "Summerhouse,inside-Gilmerton " },
            { cat: "exteriorwoodwork", src: "outdoor/1000099842.webp", alt: "Exterior house painting Edinburgh", caption: "Summerhouse,inside-Gilmerton " },
            { cat: "exteriorwoodwork", src: "outdoor/1000099843.webp", alt: "Exterior house painting Edinburgh", caption: "Summerhouse,Gilmerton " },
                        { cat: "exteriorwoodwork", src: "outdoor/1000099784.webp", alt: "Exterior house painting Edinburgh", caption: "Doors,Westend " },




  /*commercial*/
  { cat: "commercial", src: "commercial/1000099780.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
    { cat: "commercial", src: "commercial/1000099778.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
  { cat: "commercial", src: "commercial/1000099779.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
  { cat: "commercial", src: "commercial/1000099777.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
  { cat: "commercial", src: "commercial/1000099775.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
    { cat: "commercial", src: "commercial/1000099776.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
  { cat: "commercial", src: "commercial/1000099774.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
  { cat: "commercial", src: "commercial/1000099773.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
  { cat: "commercial", src: "commercial/1000099772.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
  { cat: "commercial", src: "commercial/1000099771.webp", alt: "Commercial office decorating Edinburgh", caption: "George Mewes Cheese – Stockbridge" },
    { cat: "commercial", src: "commercial/1000099690.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },
        { cat: "commercial", src: "commercial/1000099692.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },
        { cat: "commercial", src: "commercial/1000099691.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },
            { cat: "commercial", src: "commercial/1000099694.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Prep– Craiglockhart" },

    { cat: "commercial", src: "commercial/1000099700.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office After– Craiglockhart" },
    { cat: "commercial", src: "commercial/1000099702.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },
        { cat: "commercial", src: "commercial/1000099703.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },
    { cat: "commercial", src: "commercial/1000099704.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },
    { cat: "commercial", src: "commercial/1000099705.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },
    { cat: "commercial", src: "commercial/1000099706.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },
        { cat: "commercial", src: "commercial/1000099698.webp", alt: "Commercial office decorating Edinburgh", caption: " Scottish Gymnastics Office Before– Craiglockhart" },






  /*industrial*/
   { cat: "industrial", src: "industrial/comm4.webp", alt: "Industrial garage decorating Edinburgh", caption: "Farmer Autocare-Blackhall" },
   { cat: "industrial", src: "industrial/comm3.webp", alt: "Industrial garage decorating Edinburgh", caption: "Farmer Autocare-Blackhall" },
   { cat: "industrial", src: "industrial/comm2.webp", alt: "Industrial garage decorating Edinburgh", caption: "Farmer Autocare-Blackhall" },
   { cat: "industrial", src: "industrial/comm5.webp", alt: "Industrial garage decorating Edinburgh", caption: "Farmer Autocare-Blackhall" },
   { cat: "industrial", src: "industrial/1000097714.webp", alt: "Industrial garage decorating Edinburgh", caption: "Farmer Autocare-Blackhall" },
   { cat: "industrial", src: "industrial/comm10.webp", alt: "Industrial garage decorating Edinburgh", caption: "Farmer Autocare-Blackhall" },
   { cat: "industrial", src: "industrial/comm8.webp", alt: "Industrial garage decorating Edinburgh", caption: "Farmer Autocare-Blackhall" },
      { cat: "industrial", src: "industrial/comm8.webp", alt: "Industrial garage decorating Edinburgh", caption: "Farmer Autocare-Blackhall" },

  ,




];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return; 

  
  grid.innerHTML = photos.map(photo => `
    <figure data-category="${photo.cat}">
      <img src="${photo.src}" alt="${photo.alt}" loading="lazy">
      ${photo.caption ? `<figcaption>${photo.caption}</figcaption>` : ''}
    </figure>
  `).join('');

  const buttons = document.querySelectorAll('.tab-btn');
  const figures = Array.from(grid.querySelectorAll('figure'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  let currentIndex = 0;

  const getVisibleFigures = () => figures.filter(fig => !fig.classList.contains('is-hidden'));

  function filterGallery(category) {
    buttons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === category);
    });

    figures.forEach(fig => {
      const match = category === 'all' || fig.dataset.category === category;
      fig.classList.toggle('is-hidden', !match);
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterGallery(selected);
      const newUrl = selected === 'all' ? 'gallery.html' : `gallery.html?filter=${selected}`;
      window.history.replaceState(null, '', newUrl);
    });
  });

  const params = new URLSearchParams(window.location.search);
  const initialFilter = params.get('filter') || 'all';
  filterGallery(initialFilter);

  if (!lightbox) return;

  function openLightbox(index) {
    const visible = getVisibleFigures();
    if (!visible.length) return;
    currentIndex = (index + visible.length) % visible.length;

    const fig = visible[currentIndex];
    const img = fig.querySelector('img');
    const cap = fig.querySelector('figcaption');

    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = cap ? cap.textContent : '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  figures.forEach(fig => {
    fig.addEventListener('click', () => {
      const visible = getVisibleFigures();
      const idx = visible.indexOf(fig);
      if (idx !== -1) openLightbox(idx);
    });
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => openLightbox(currentIndex - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => openLightbox(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });
});
