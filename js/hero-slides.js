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
      title: "Tecnología avanzada para los desafíos de <br><em>la industria.</em>",
      description: "MCAP acerca a la industria soluciones de mecanizado de altas prestaciones, con maquinaria de STARRAG y otros fabricantes especializados. Tecnología, capacidad y rendimiento para afrontar los procesos de fabricación más exigentes"
     },
    {
      image: "../images/portada1.png",
      mobilePosition: "15% center",
      eyebrow: "MCAP · Soluciones industriales",
      title: "Más que máquinas. Soluciones para toda la vida productiva.<br><em>Impulsamos resultados.</em>",
      description: "En MCAP ofrecemos mucho más que maquinaria industrial. Acompañamos a nuestros clientes con asesoramiento especializado, suministro de recambios, instalación y asistencia técnica para contribuir a la continuidad y el rendimiento de sus equipos."
    },
    {
      image: "../images/portada6.png",
      mobilePosition: "78% center",
      eyebrow: "MCAP · Tecnología para cada sector",
      title: "Un mismo objetivo.<br><em>Industrias diferentes.</em>",
      description: "Trabajamos con soluciones de mecanizado orientadas a sectores donde la precisión, la productividad y la fiabilidad son fundamentales. Aeronáutica, energía, automoción, moldes y mecanizado pesado son algunos de los ámbitos en los que la tecnología industrial marca la diferencia."
    },
    {
      image: "../images/portada2.png",
      mobilePosition: "98% center",
      eyebrow: "MCAP · Precisión en cada proceso",
      title: "La precisión marca<br><em>la diferencia.</em>",
      description: "Cada proceso de fabricación exige un nivel de precisión, estabilidad y fiabilidad determinado. En MCAP trabajamos con tecnología y soluciones industriales diseñadas para responder a los requisitos más exigentes del mecanizado, desde la selección del equipo hasta su puesta en funcionamiento."
    }
  ];

  let current = 0;
  const changeEveryMs = 5000;
  const fadeMs = 450;


  function showSlide(index) {
    hero.classList.add('is-changing');
    content.classList.add('is-changing');
    window.setTimeout(() => {
      current = index;
      const slide = slides[current];
      hero.style.setProperty('--hero-image', `url('${slide.image}')`);
      hero.style.setProperty('--hero-mobile-position', slide.mobilePosition || 'center center');
      eyebrow.textContent = slide.eyebrow;
      title.innerHTML = slide.title;
      description.textContent = slide.description;
      if (counter) counter.innerHTML = `Innovation beyond machinery&nbsp;&nbsp; / &nbsp;&nbsp;${String(current + 1).padStart(2, '0')}&mdash;04`;
      hero.classList.remove('is-changing');
      content.classList.remove('is-changing');
    }, fadeMs);
  }


  // La primera escena aparece desde el primer instante; las siguientes rotan cada 5 s.
  hero.style.setProperty('--hero-image', `url('${slides[0].image}')`);
  hero.style.setProperty('--hero-mobile-position', slides[0].mobilePosition || 'center center');
  window.setInterval(() => showSlide((current + 1) % slides.length), changeEveryMs);
})();
