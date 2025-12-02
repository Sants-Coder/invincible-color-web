/*GLOBAL HELPERS*/
const body = document.body;
const carousels = document.querySelectorAll('.carousel');
const images = document.querySelectorAll('.carousel img');
const cursor = document.getElementById('cursor');

/* Safety checks */
if (!carousels.length) {
  console.warn('Nenhum carrossel encontrado.');
}

/*THEME SWITCH: click image -> add class to body
   (removes previous theme classes starting with "tema-")*/
function setTheme(themeClass) {
  // remove any existing tema-* classes
  [...body.classList].forEach(c => {
    if (c.startsWith('tema-')) body.classList.remove(c);
  });
  if (themeClass) body.classList.add(themeClass);
}

images.forEach(img => {
  img.addEventListener('click', () => {
    const tema = img.dataset.tema;
    setTheme(tema);
  });

  // keyboard accessible: Enter / Space activates the same behavior
  img.tabIndex = 0;
  img.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const tema = img.dataset.tema;
      setTheme(tema);
    }
  });
});

/*DRAG TO SCROLL (mouse)*/
carousels.forEach(carousel => {
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  carousel.addEventListener('mousedown', (e) => {
    isDown = true;
    carousel.classList.add('dragging');
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
    e.preventDefault();
  });

  document.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    carousels.forEach(c => c.classList.remove('dragging'));
  });

  carousel.addEventListener('mouseleave', () => {
    isDown = false;
    carousel.classList.remove('dragging');
  });

  carousel.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 1.5;
    carousel.scrollLeft = scrollLeft - walk;
  });
});

/*WHEEL SMOOTH SCROLL WITH EASING (professional feel)*/
function easeOutCubic(t){ return 1 - Math.pow(1 - t, 3); }

carousels.forEach(carousel => {
  let isAnimating = false;

  carousel.addEventListener('wheel', (e) => {
    // when ctrl+wheel (zoom) or pinch occurs, do default
    if (e.ctrlKey) return;

    e.preventDefault();

    // convert vertical delta into horizontal distance
    const distance = e.deltaY * 0.6; // tweak multiplier for feel
    const duration = 320; // ms

    const start = carousel.scrollLeft;
    const startTime = performance.now();

    if (isAnimating) {
      // small optimization: jump to final quickly if multiple wheels
      carousel.scrollLeft += distance;
      return;
    }

    isAnimating = true;

    function animate(now){
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      carousel.scrollLeft = start + distance * eased;
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        isAnimating = false;
      }
    }
    requestAnimationFrame(animate);
  }, { passive: false });
});

/*CURSOR: smooth follow + hover grow on interactive elements*/
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let currentX = cursorX;
let currentY = cursorY;
const CURSOR_EASE = 0.18;

document.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
  // keep visible
  cursor.style.opacity = '1';
});

document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
document.addEventListener('mouseenter', () => cursor.style.opacity = '1');

function updateCursor(){
  currentX += (cursorX - currentX) * CURSOR_EASE;
  currentY += (cursorY - currentY) * CURSOR_EASE;
  cursor.style.left = currentX + 'px';
  cursor.style.top = currentY + 'px';
  requestAnimationFrame(updateCursor);
}
requestAnimationFrame(updateCursor);

// grow cursor when hovering interactive elements
const interactiveSelector = 'a, button, .carousel img, .nav-bar a';
function bindCursorHover(){
  const elems = document.querySelectorAll(interactiveSelector);
  elems.forEach(el => {
    el.addEventListener('pointerenter', () => cursor.classList.add('cursor--hover'));
    el.addEventListener('pointerleave', () => cursor.classList.remove('cursor--hover'));
  });
}
bindCursorHover();
// observe DOM changes to re-bind interactive elements if needed
const mo = new MutationObserver(bindCursorHover);
mo.observe(document.body, { childList:true, subtree:true });

/*Accessibility: keyboard scroll inside carousel (arrow keys)*/
document.addEventListener('keydown', (e) => {
  const active = document.activeElement;
  if (active && active.classList && active.classList.contains('carousel')) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      active.scrollBy({ left: 260, behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      active.scrollBy({ left: -260, behavior: 'smooth' });
    }
  }
});
