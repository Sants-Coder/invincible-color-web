const body = document.body;
const carousels = document.querySelectorAll('.carousel');
const images = document.querySelectorAll('.carousel img');
const cursor = document.getElementById('cursor');

if (!carousels.length) {
  console.warn('Nenhum carrossel encontrado.');
}

function setTheme(themeClass) {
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
  img.tabIndex = 0;
  img.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const tema = img.dataset.tema;
      setTheme(tema);
    }
  });
});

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

function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

carousels.forEach(carousel => {
  let isAnimating = false;

  carousel.addEventListener('wheel', (e) => {
    if (e.ctrlKey) return;

    e.preventDefault();

    const distance = e.deltaY * 0.6;
    const duration = 320;

    const start = carousel.scrollLeft;
    const startTime = performance.now();

    if (isAnimating) {
      carousel.scrollLeft += distance;
      return;
    }

    isAnimating = true;

    function animate(now) {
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

let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let currentX = cursorX;
let currentY = cursorY;
const CURSOR_EASE = 0.18;

document.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
  cursor.style.opacity = '1';
});

document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
document.addEventListener('mouseenter', () => cursor.style.opacity = '1');

function updateCursor() {
  currentX += (cursorX - currentX) * CURSOR_EASE;
  currentY += (cursorY - currentY) * CURSOR_EASE;
  cursor.style.left = currentX + 'px';
  cursor.style.top = currentY + 'px';
  requestAnimationFrame(updateCursor);
}
requestAnimationFrame(updateCursor);

const interactiveSelector = 'a, button, .carousel img, .nav-bar a';
function bindCursorHover() {
  const elems = document.querySelectorAll(interactiveSelector);
  elems.forEach(el => {
    el.addEventListener('pointerenter', () => cursor.classList.add('cursor--hover'));
    el.addEventListener('pointerleave', () => cursor.classList.remove('cursor--hover'));
  });
}
bindCursorHover();

const mo = new MutationObserver(bindCursorHover);
mo.observe(document.body, { childList: true, subtree: true });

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

const variantData = {
  "tema-classic": {
    title: "Mark Grayson — Classic",
    image: "img/variantes-historias/classic.png",
    text: `O início de tudo. Mark ainda acredita que ser um herói
    significa simplesmente fazer o bem. As cores são vivas, o
    mundo ainda parece simples — e as consequências ainda não
    chegaram.`
  },

  "tema-blue": {
    title: "Mark Grayson — Blue Suit",
    image: "img/variantes-historias/blue.jpg",
    text: `Uma fase de transição. O uniforme muda, mas o conflito
    interno começa a crescer. Mark tenta equilibrar identidade,
    responsabilidade e expectativa.`
  },

  "tema-no-goggles": {
    title: "Mark Grayson — No Goggles",
    image: "img/variantes-historias/no-goggles.jpg",
    text: `Sem máscara, sem filtros. Aqui Mark encara o mundo
    de frente, expondo fragilidades que antes eram escondidas
    atrás do símbolo do herói.`
  },

  "tema-hair": {
    title: "Mark Grayson — Long Hair",
    image: "img/variantes-historias/long-hair.jpg",
    text: `O tempo passou. As cicatrizes também. Esta versão carrega
    o peso da experiência, decisões difíceis e perdas irreversíveis.`
  },

  "tema-retro": {
    title: "Mark Grayson — Retro",
    image: "img/variantes-historias/retro.jpg",
    text: `Uma releitura visual que remete às origens clássicas,
    refletindo um herói ainda moldado por ideais mais simples
    e narrativas diretas.`
  },

  "tema-classic-yellow": {
    title: "Mark Grayson — Classic Yellow",
    image: "img/variantes-historias/classic-yellow.jpg",
    text: `A estética clássica em sua forma mais icônica.
    Um símbolo de esperança, coragem e identidade heroica
    ainda intacta.`
  },

  "tema-sheisty": {
    title: "Mark Grayson — Sheisty",
    image: "img/variantes-historias/sheisty.jpg",
    text: `Mais agressivo, mais instintivo. Aqui Mark começa
    a operar em zonas morais mais cinzentas, onde o certo
    e o errado já não são tão claros.`
  },

  "tema-sinister": {
    title: "Mark Grayson — Sinister",
    image: "img/variantes-historias/sinister.jpg",
    text: `Uma das fases mais sombrias. A violência aumenta,
    a empatia diminui e o herói se aproxima perigosamente
    de seus próprios antagonistas.`
  },

  "tema-dark": {
    title: "Mark Grayson — Dark Phase",
    image: "img/variantes-historias/dark.jpg",
    text: `O idealismo ruiu. O mundo não é mais preto e branco.
    Mark age com brutalidade, movido por sobrevivência
    e desilusão.`
  },

  "tema-prison": {
    title: "Mark Grayson — Prison",
    image: "img/variantes-historias/prison.jpg",
    text: `Confinamento, culpa e reflexão. Esta fase simboliza
    o momento em que o herói é forçado a encarar as
    consequências diretas de suas ações.`
  },

  "tema-viltrumite": {
    title: "Mark Grayson — Viltrumite",
    image: "img/variantes-historias/viltrumite.jpg",
    text: `O legado Viltrumita se impõe. A força aumenta,
    mas o conflito interno também. O sangue fala mais
    alto do que a moral.`
  },

  "tema-mark-with-the-mustache": {
    title: "Mark Grayson — Mustache",
    image: "img/variantes-historias/mustache.jpg",
    text: `Uma variação curiosa e simbólica, representando
    um Mark moldado por diferentes escolhas culturais
    e identitárias.`
  },

  "tema-mohawk": {
    title: "Mark Grayson — Mohawk",
    image: "img/variantes-historias/mohawk.jpg",
    text: `Rebeldia visual e ideológica. Esta versão rejeita
    padrões, autoridades e expectativas impostas.`
  },

  "tema-flaxan": {
    title: "Mark Grayson — Flaxan",
    image: "img/variantes-historias/flaxan.jpg",
    text: `Marcado pela guerra contra os Flaxans, este Mark
    carrega traumas profundos e uma visão ainda mais
    dura da realidade.`
  },

  "tema-omni": {
    title: "Mark Grayson — Omni Influence",
    image: "img/variantes-historias/ominn.jpg",
    text: `A sombra de Omni-Man domina. Aqui, Mark luta
    contra o próprio legado, tentando decidir se ainda
    é dono de suas escolhas.`
  }
};

const variantSection = document.querySelector('.variant-section');
const variantTitle = document.getElementById('variantTitle');
const variantText = document.getElementById('variantDescription');
const variantImage = document.getElementById('variantImage');

function getFallbackVariant(img) {
  return {
    title: "Mark Grayson — Variante",
    image: img.src,
    text: `
      Esta é uma das múltiplas variantes de Mark Grayson no multiverso de Invencível.
      Cada versão carrega escolhas, traumas e consequências únicas que moldam sua identidade.
    `
  };
}

function openVariant(img) {
  const tema = img.dataset.tema;
  const data = variantData[tema] || getFallbackVariant(img);

  variantTitle.textContent = data.title;
  variantText.textContent = data.text.trim();
  variantImage.src = data.image;
  variantImage.alt = data.title;

  variantSection.classList.add('active');
  variantSection.setAttribute('aria-hidden', 'false');

  //requestAnimationFrame(() => {
  //  variantSection.scrollIntoView({
   //   behavior: 'smooth',
    //  block: 'start'
   // });
 // });
}

images.forEach(img => {
  img.addEventListener('click', () => openVariant(img));

  // acessibilidade (teclado)
  img.tabIndex = 0;
  img.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openVariant(img);
    }
  });
});
