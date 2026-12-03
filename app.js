const gifts = [
  ['Cartita','Para empezar diciembre','Si pudiera envolver algo para ti, envolvería ese ratito de felicidad que me da ver tu nombre en mi pantalla.'],
  ['Te amo','Eres como un lirio tan delicada por fuera,','Pero con una belleza que se destaca entre todo lo demás.'],
  ['Recuerdo','¿Recuerdas nuestra primera plática?','Del por que mi hermana no ha tenido hijos jakajaka.'],
  ['Risas','Tu manera de reír','Me encanta cuando nos reímos, escuchar tu risa me quita todos mis problemas.'],
  ['Cancioncita','Siempre te dedicare','Donde nadie Pueda ir(Manuel Medrano).'],
  ['Plan','Tenemos planeado las pijamas y el chocolate','lo mejor es pasar tiempo contigo.'],
  ['Cartita','Lo cotidiano','Me gusta que hasta un «¿que haces o ya comiste?» pueda sonar a «estoy pensando en ti».'],
  ['Cupón','Abrazo sin cronómetro','Canjéalo cuando nos veamos. Tú decides cuándo se acaba.'],
  ['Amor','Estoy muy orgulloso de ti','No se si te lo he dicho antes, pero quiero que sepas que eres increíble, y eres por quien siempre me esfuerzo.'],
  ['Cartita','Así, tal cual','Me gustas cuando estás con toda la energía y cuando solo quieres descansar. Siempre me alegra compartir un ratito contigo.'],
  ['Recuerdo','El dia de la salchipapa','Se que nunca se te olvidara ese momento jakajka.'],
  ['Plan','Tememos una cena pendiente jijiij',' Quiero que sea ese dia ya.'],
  ['Cartita','No se que haria sin ti','Estoy feliz de tener a alguien como tu.'],
  ['Cupón','Tú tienes el control','Puedes hacer conmigo lo que quieras , incluso romperme el corazon jakajkajka.'],
  ['Pregunta','¿Te esta gustado el regalo?','¿Que tal estos 3 meses conmigo?, te gustaria que cambie algo? quiero ser lo mejor para ti.'],
  ['Cartita','Ojala siempre me elijas','Por que me puede faltar el mundo, pero que jamas me faltes tu.'],
  ['Yoyito','Si pudiera darte una sola cosa en la vida','Te daria la capacidad de verte a través de mis ojos, para que te des cuenta de lo especial que eres.'],
  ['Cartita','Me gusta escucharte','Asi sea hables por 1000 horas , no me cansaria de escuchar tu voz , mi dulce habloncita.'],
  ['Felicidad','Nunca dejes de decirme que me amas','Cuando recibo un te amo de la nada de ti , me llena de alegría que me gustaria saltar de felicidad.'],
  ['Cupón','Un audio para ti','Cuando quieras, pídeme un audio. Puede ser de buenas noches, una historia o un chiste mal contado.'],
  ['Cartita','Un poquito más','Cuando nos despedimos y me quedo con ganas de otros cinco minutos, casi siempre es porque contigo se me va volando el tiempo.'],
  ['Pregunta','Algo para el próximo año','¿Qué cosa chiquita te gustaría que hiciéramos juntos el próximo año? Puede ser tan simple como probar un postre nuevo.'],
  ['Cartita','La víspera','ya queda el último regalito. solo quería decirte gracias por dejarme compartir tantas cosas bonitas conmigo y permitirme estar en tu vida.'],
  ['Carta de Navidad','Ya estamos en navidad yyyy Feliz Navidad, mi amor','Quería que al abrir cada regalito encontraras un ratito para sonreír. Me hace feliz saber que ahora tienes estas palabras guardadas para volver a ellas cuando quieras.\n\nMe quedan muchas ganas de planes sencillos contigo: otra pelicula o serie, otro sabor de helado y otro abrazo antes de despedirnos. Te amo mucho pero demasiado mami , y espero estar otro año a tu lado , se que habra dias dificiles pero incluso esos quiero pasarlos a tu lado, aveces puedo comportarme de forma tonta , y te pido disculpas , hare todo lo posible por mejorar , por que quiero ser yo , no quiero que te vayas de mi vida , te amo y siempre pero siempre te amare, Estoy tragado de ti, y no me da pena decirlo, estoy profundamente perdido por ti, el mejor regalo de este año fuistes tu, ojala hubieras llegado antes , pero llegaste justo cuando mas te necesitaba, estoy muy enamorado de ti Hannah , y te prometo hacerte la mujer mas feliz con mucho cariño tu hombrecito bello.']
];
const grid = document.querySelector('#grid');
const dialog = document.querySelector('#letter');
const closeButton = dialog.querySelector('button');
const storageKey = 'diciembre-contigo-2026';
let musicContainer;
let opened = new Set();
try { opened = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]')); } catch {}
function stopMusic() {
  musicContainer?.remove();
  musicContainer = undefined;
}
dialog.addEventListener('close', stopMusic);
function decorate(button, day) {
  button.classList.toggle('opened', opened.has(day));
  button.querySelector('.mark').textContent = opened.has(day) ? '♥' : '';
  button.setAttribute('aria-label', day + ' de diciembre' + (opened.has(day) ? ', ya abierto' : ', listo para abrir'));
}
function updateProgress() {
  document.querySelector('#progress').textContent = opened.size + ' de 24 abiertos';
}
gifts.forEach(([kind,title,message], index) => {
  const day = index + 1;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'day';
  button.innerHTML = '<span class="gift" aria-hidden="true"></span><span class="num">' + day + '</span><span class="mark" aria-hidden="true"></span>';
  decorate(button, day);
  button.addEventListener('click', () => {
    stopMusic();
    document.querySelector('#tag').textContent = day + ' de diciembre · ' + kind;
    document.querySelector('#letter-title').textContent = title;
    document.querySelector('#message').textContent = message;
    if (kind === 'Cancioncita') {
      musicContainer = document.createElement('div');
      musicContainer.className = 'music-player';
      const player = document.createElement('iframe');
      player.title = 'Reproductor de YouTube';
      player.src = 'https://www.youtube-nocookie.com/embed/dR-T5nnkjvQ?autoplay=1&playsinline=1';
      player.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
      player.allowFullscreen = true;
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      musicContainer.append(player);
      const link = document.createElement('a');
      link.href = 'https://www.youtube.com/watch?v=dR-T5nnkjvQ';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Abrir en YouTube';
      musicContainer.append(link);
      dialog.querySelector('form').before(musicContainer);
    }
    closeButton.textContent = 'Guardar la cartita';
    opened.add(day);
    try { localStorage.setItem(storageKey, JSON.stringify([...opened])); } catch {}
    updateProgress();
    decorate(button, day);
    dialog.showModal();
  });
  grid.append(button);
});
updateProgress();
function refreshCalendar() {
  [...grid.children].forEach((button, index) => decorate(button, index + 1));
}
window.addEventListener('focus', refreshCalendar);
setInterval(refreshCalendar, 60000);
