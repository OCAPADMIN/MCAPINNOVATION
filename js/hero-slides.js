(() => {
  const hero = document.querySelector('.hero');
  const content = document.querySelector('.hero-content');
  const eyebrow = document.getElementById('hero-eyebrow');
  const title = document.getElementById('hero-title');
  const description = document.getElementById('hero-description');
  const counter = document.getElementById('hero-slide-count');
  if (!hero || !content || !title || !description) return;

  // Añade aquí las imágenes conforme se vayan creando. Las rutas se resuelven desde style.css.
  const slides = [
    {
      image: "../images/portada0.png",
      mobilePosition: "72% center",
      eyebrow: "MCAP · Innovation Beyond Machinery",
      title: "Centros de mecanizado  <br/>de <strong> alta precisión </strong><br/><em>en España y Portugal</em>",
      description: "MCAP acerca a la industria soluciones de mecanizado de altas prestaciones, con maquinaria de STARRAG y otros fabricantes especializados. Tecnología, capacidad y rendimiento para afrontar los procesos de fabricación más exigentes",
      en: {
        eyebrow: "MCAP · Innovation Beyond Machinery",
        title: "Advanced technology for the challenges of <br/><em>industry.</em>",
        description: "MCAP brings high-performance machining solutions to industry, with machinery from STARRAG and other specialist manufacturers. Technology, capacity and performance to tackle the most demanding manufacturing processes"
      },
      pt: {
        eyebrow: "MCAP · Innovation Beyond Machinery",
        title: "Centros de maquinagem <br/>de <strong>alta precisão</strong><br/><em> em Portugal e Espanha</em>",
        description: "A MCAP leva à indústria soluções de maquinagem de elevado desempenho, com maquinaria da STARRAG e de outros fabricantes especializados. Tecnologia, capacidade e desempenho para enfrentar os processos de fabrico mais exigentes"
      }
     },
    {
      image: "../images/portada0.png",   // imagen de respaldo si el vídeo no se puede reproducir
      video: true,                        // usa el <video id="hero-video"> (videos/maquina.mp4)
      mobilePosition: "center center",
      eyebrow: "MCAP · Maquinaria en acción",
      title: "Tecnología que trabaja<br><em>al más alto nivel.</em>",
      description: "Soluciones de mecanizado de altas prestaciones en funcionamiento real: potencia, precisión y fiabilidad para los procesos de fabricación más exigentes.",
      en: {
        eyebrow: "MCAP · Machinery in action",
        title: "Technology working<br><em>at the highest level.</em>",
        description: "High-performance machining solutions in real operation: power, precision and reliability for the most demanding manufacturing processes."
      },
      pt: {
        eyebrow: "MCAP · Maquinaria em ação",
        title: "Tecnologia a trabalhar<br><em>ao mais alto nível.</em>",
        description: "Soluções de maquinagem de elevado desempenho em funcionamento real: potência, precisão e fiabilidade para os processos de fabrico mais exigentes."
      }
    },
    {
      image: "../images/portada1.png",
      mobilePosition: "15% center",
      eyebrow: "MCAP · Soluciones industriales",
      title: "Más que máquinas. Soluciones para toda la vida productiva.<br><em>Impulsamos resultados.</em>",
      description: "En MCAP ofrecemos mucho más que maquinaria industrial. Acompañamos a nuestros clientes con asesoramiento especializado, suministro de recambios, instalación y asistencia técnica para contribuir a la continuidad y el rendimiento de sus equipos.",
      en: {
        eyebrow: "MCAP · Industrial solutions",
        title: "More than machines. Solutions for the entire production life.<br><em>We drive results.</em>",
        description: "At MCAP we offer much more than industrial machinery. We support our customers with specialist advice, spare parts supply, installation and technical support to help ensure the continuity and performance of their equipment."
      },
      pt: {
        eyebrow: "MCAP · Soluções industriais",
        title: "Mais do que máquinas. Soluções para toda a vida produtiva.<br><em>Impulsionamos resultados.</em>",
        description: "Na MCAP oferecemos muito mais do que maquinaria industrial. Acompanhamos os nossos clientes com aconselhamento especializado, fornecimento de peças sobresselentes, instalação e assistência técnica para contribuir para a continuidade e o desempenho dos seus equipamentos."
      }
    },
    {
      image: "../images/portada6.png",
      mobilePosition: "78% center",
      eyebrow: "MCAP · Tecnología para cada sector",
      title: "Un mismo objetivo.<br><em>Industrias diferentes.</em>",
      description: "Trabajamos con soluciones de mecanizado orientadas a sectores donde la precisión, la productividad y la fiabilidad son fundamentales. Aeronáutica, energía, automoción, moldes y mecanizado pesado son algunos de los ámbitos en los que la tecnología industrial marca la diferencia.",
      en: {
        eyebrow: "MCAP · Technology for every sector",
        title: "One shared goal.<br><em>Different industries.</em>",
        description: "We work with machining solutions aimed at sectors where precision, productivity and reliability are essential. Aerospace, energy, automotive, moulds and heavy machining are some of the fields where industrial technology makes the difference."
      },
      pt: {
        eyebrow: "MCAP · Tecnologia para cada setor",
        title: "Um mesmo objetivo.<br><em>Indústrias diferentes.</em>",
        description: "Trabalhamos com soluções de maquinagem orientadas para setores em que a precisão, a produtividade e a fiabilidade são fundamentais. Aeronáutica, energia, automóvel, moldes e maquinagem pesada são alguns dos âmbitos em que a tecnologia industrial faz a diferença."
      }
    },
    {
      image: "../images/portada2.png",
      mobilePosition: "98% center",
      eyebrow: "MCAP · Precisión en cada proceso",
      title: "La precisión marca<br><em>la diferencia.</em>",
      description: "Cada proceso de fabricación exige un nivel de precisión, estabilidad y fiabilidad determinado. En MCAP trabajamos con tecnología y soluciones industriales diseñadas para responder a los requisitos más exigentes del mecanizado, desde la selección del equipo hasta su puesta en funcionamiento.",
      en: {
        eyebrow: "MCAP · Precision in every process",
        title: "Precision makes<br><em>the difference.</em>",
        description: "Every manufacturing process demands a certain level of precision, stability and reliability. At MCAP we work with technology and industrial solutions designed to meet the most demanding machining requirements, from equipment selection through to commissioning."
      },
      pt: {
        eyebrow: "MCAP · Precisão em cada processo",
        title: "A precisão faz<br><em>a diferença.</em>",
        description: "Cada processo de fabrico exige um determinado nível de precisão, estabilidade e fiabilidade. Na MCAP trabalhamos com tecnologia e soluções industriais concebidas para responder aos requisitos mais exigentes da maquinagem, desde a seleção do equipamento até à sua entrada em funcionamento."
      }
    }
  ];

  const videoWrap = document.getElementById('hero-video-wrap');
  const video = document.getElementById('hero-video');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pauseTimer;
  const videoStart = 0; // segundo desde el que empieza el vídeo

  // Activa el vídeo (desde el segundo 0) o lo apaga según la diapositiva
  function applyMedia(slide) {
    if (!videoWrap || !video) return;
    window.clearTimeout(pauseTimer);
     if (slide.video && !reduceMotion) {
    try { video.currentTime = videoStart; } catch (e) {}   // antes: = 0
      const p = video.play();
      if (p && p.catch) p.catch(() => videoWrap.classList.remove('is-active'));
      videoWrap.classList.add('is-active');
    } else {
      videoWrap.classList.remove('is-active');
      pauseTimer = window.setTimeout(() => video.pause(), 700);
    }
  if (video) {
  video.addEventListener('loadedmetadata', () => {
    if (video.currentTime < videoStart) video.currentTime = videoStart;
  });
}
  }
  let current = 0;
  const changeEveryMs = 5000;
  const fadeMs = 450;


  const getLang = () => (window.MCAP_I18N && window.MCAP_I18N.lang) || 'es';

  // Pinta el texto de una diapositiva en el idioma activo (es / en / pt)
  function renderText(slide) {
    const t = slide[getLang()] || slide;  // es = campos base; en / pt = traducciones
    eyebrow.textContent = t.eyebrow;
    title.innerHTML = t.title;
    description.textContent = t.description;
    if (counter) counter.innerHTML = `Innovation beyond machinery&nbsp;&nbsp; / &nbsp;&nbsp;${String(current + 1).padStart(2, '0')}&mdash;${String(slides.length).padStart(2, '0')}`;
  }

  function showSlide(index) {
    hero.classList.add('is-changing');
    content.classList.add('is-changing');
    window.setTimeout(() => {
      current = index;
      const slide = slides[current];
      hero.style.setProperty('--hero-image', `url('${slide.image}')`);
      hero.style.setProperty('--hero-mobile-position', slide.mobilePosition || 'center center');
      renderText(slide);
      applyMedia(slide);
      hero.classList.remove('is-changing');
      content.classList.remove('is-changing');
    }, fadeMs);
  }


  // La primera escena aparece desde el primer instante; las siguientes rotan cada 5 s.
  hero.style.setProperty('--hero-image', `url('${slides[0].image}')`);
  hero.style.setProperty('--hero-mobile-position', slides[0].mobilePosition || 'center center');
  // Si el idioma guardado no es español, la primera diapositiva ya sale traducida
  renderText(slides[0]);
  applyMedia(slides[0]);
  // Al pulsar ES / EN / PT se traduce la diapositiva visible sin esperar a la siguiente
  document.addEventListener('mcap:languagechange', () => renderText(slides[current]));
  window.setInterval(() => showSlide((current + 1) % slides.length), changeEveryMs);
})();
