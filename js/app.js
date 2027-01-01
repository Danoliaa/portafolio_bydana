/* ===== EDITA AQUÍ TUS VIDEOS =====
   type:   "redes" o "eventos"
   format: "vertical" (reel 9:16) o "horizontal" (16:9)
   src:    ruta del video dentro de la carpeta del sitio
   thumb:  (opcional) imagen de portada, por ejemplo "img/01.webp"
   desc:   (opcional) descripción corta que aparece debajo del título */
const VIDEOS = [
  {title:"Reel dinámico para redes", type:"redes", format:"vertical", src:"videos/01.mp4", thumb:"img/01.webp"},
  {title:"Inauguración de Restaurante", type:"eventos", format:"vertical", src:"videos/02.mp4", thumb:"img/02.webp"},
    {title:"Reel corto", type:"redes", format:"vertical", src:"videos/11.mp4", desc:"Reel corto para redes sociales"},
  {title:"Invitación a Evento", type:"eventos", format:"vertical", src:"videos/03.mp4", thumb:"img/03.jpg"},
  {title:"Reel Inspirador", type:"redes", format:"vertical", src:"videos/04.mp4", thumb:"img/04.webp"},
  {title:"Contenido Divertido", type:"redes", format:"vertical", src:"videos/05.mp4", thumb:"img/05.webp"},
  {title:"Evento corporativo", type:"eventos", format:"vertical", src:"videos/06.mp4", thumb:"img/06.webp"},
  {title:"Reel Entrevista", type:"redes", format:"vertical", src:"videos/07.mp4", thumb:"img/07.webp"},
  {title:"Evento Académico", type:"eventos", format:"vertical", src:"videos/08.mp4", thumb:"img/08.jpg"},
  {title:"Historia Interesante", type:"redes", format:"vertical", src:"videos/09.mp4", thumb:"img/09.webp"},
  {title:"Marca de pizza", type:"redes", format:"vertical", src:"videos/10.mp4", desc:"Edición fluida y atractiva para una marca de pizza"}
 
];

const grid = document.getElementById('grid');
const dlg = document.getElementById('player');
const vid = document.getElementById('vid');
const titleEl = document.getElementById('player-title');
const KIND = {redes: 'Contenido para redes', eventos: 'Eventos'};
let current = 'todos';

function render() {
  grid.innerHTML = '';
  VIDEOS
    .filter(v => current === 'todos' || v.type === current)
    .forEach((v, i) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card ' + v.format;
      card.style.setProperty('--d', (i * 45) + 'ms');
      card.setAttribute('aria-label', 'Reproducir ' + v.title);

      const media = v.thumb
        ? `<img src="${v.thumb}" alt="" loading="lazy" decoding="async">`
        : `<video src="${v.src}#t=0.1" preload="metadata" muted playsinline></video>`;

      card.innerHTML = `
        <span class="thumb">${media}<span class="play" aria-hidden="true"></span></span>
        <span class="info">
          <span class="title">${v.title}</span>
          <span class="kind">${KIND[v.type]}</span>
          ${v.desc ? `<span class="desc">${v.desc}</span>` : ''}
        </span>`;

      card.addEventListener('click', () => openPlayer(v));
      grid.appendChild(card);
    });
}

function openPlayer(v) {
  titleEl.textContent = v.title;
  vid.src = v.src;
  dlg.showModal();
  vid.play().catch(() => {}); // si el navegador bloquea el autoplay, quedan los controles
}

dlg.querySelector('.close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => { vid.pause(); vid.removeAttribute('src'); vid.load(); });

document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    current = btn.dataset.filter;
    document.querySelectorAll('.filters button')
      .forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    render();
  });
});

render();
