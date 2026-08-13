/* ============================================
   OREO — Funciones y animaciones
   ============================================ */

// 1) Menú responsive
document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");
  if (burger && menu) {
    burger.addEventListener("click", () => menu.classList.toggle("abierto"));
  }

  // 2) Animación de aparición al hacer scroll
  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // 3) Galleta: click para "mojar en leche"
  const galleta = document.querySelector(".galleta");
  if (galleta) {
    galleta.addEventListener("click", () => {
      galleta.classList.add("mojada");
      setTimeout(() => galleta.classList.remove("mojada"), 900);
    });
  }

  // 4) Contadores animados
  document.querySelectorAll("[data-contador]").forEach((el) => {
    const destino = Number(el.dataset.contador);
    const obs = new IntersectionObserver((ent) => {
      if (!ent[0].isIntersecting) return;
      obs.disconnect();
      let actual = 0;
      const paso = destino / 60;
      const timer = setInterval(() => {
        actual += paso;
        if (actual >= destino) {
          actual = destino;
          clearInterval(timer);
        }
        el.textContent = Math.round(actual).toLocaleString("es");
      }, 20);
    });
    obs.observe(el);
  });

  // 5) Formulario de contacto
  const form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const aviso = document.querySelector(".aviso");
      aviso.textContent = "¡Gracias! Tu mensaje fue enviado 🍪";
      form.reset();
    });
  }
});
