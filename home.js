// Setelah mengubah file ini, jalankan ./build.sh untuk memperbarui home.min.js

let currentTestimonial = 0;
const totalTestimonials = document.querySelectorAll('.testimonial-slide').length;
const track = document.getElementById('testimonialTrack');

function scrollTestimonials(direction) {
  currentTestimonial += direction;
  if (currentTestimonial < 0) currentTestimonial = totalTestimonials - 1;
  else if (currentTestimonial >= totalTestimonials) currentTestimonial = 0;
  track.style.transform = `translateX(-${currentTestimonial * 100}%)`;
}

let touchStartX = 0;
let touchEndX = 0;

track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, {passive: true});
track.addEventListener('touchend', e => { touchEndX = e.changedTouches[0].screenX; handleSwipe(); }, {passive: true});

function handleSwipe() {
  const swipeThreshold = 40;
  if (touchEndX < touchStartX - swipeThreshold) scrollTestimonials(1);
  if (touchEndX > touchStartX + swipeThreshold) scrollTestimonials(-1);
}

function changeMap(card) {
  document.querySelectorAll('.branch-card').forEach(c => {
    c.classList.remove('active');
    const hint = c.querySelector('.branch-map-hint');
    if(hint) hint.innerHTML = 'Lihat Peta →';
  });

  card.classList.add('active');
  const activeHint = card.querySelector('.branch-map-hint');
  if(activeHint) activeHint.innerHTML = 'Peta Ditampilkan';

  document.getElementById('mainMap').src = card.getAttribute('data-src');
  document.getElementById('mapLink').href = card.getAttribute('data-link');
}
