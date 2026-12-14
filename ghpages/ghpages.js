/* ==========================================================
   LAZLE STYLE · Comportamiento de la página
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  const navLinks = nav.querySelectorAll("a");
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  /* ----- Año actual en el pie ----- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ----- Sombra en la cabecera al hacer scroll ----- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ----- Menú móvil ----- */
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });
  navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ----- Marcar en el menú la sección visible ----- */
  const sections = ["colecciones", "nosotros", "contacto"]
    .map((id) => document.getElementById(id));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((s) => observer.observe(s));

  /* ----- Al pulsar una colección, precargar el mensaje de contacto ----- */
  document.querySelectorAll(".tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const item = tile.dataset.item;
      document.getElementById("mensaje").value = `Hola, me interesan los ${item.toLowerCase()}.`;
    });
  });

  /* ----- Validación del formulario ----- */
  const rules = {
    nombre: (v) => (v.trim().length >= 2 ? "" : "Escribe tu nombre."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Escribe un correo válido, por ejemplo nombre@correo.com."),
    mensaje: (v) => (v.trim().length >= 10 ? "" : "Cuéntanos un poco más (mínimo 10 caracteres)."),
  };

  const validateField = (name) => {
    const input = form.elements[name];
    const message = rules[name](input.value);
    const field = input.closest(".field");
    field.classList.toggle("has-error", Boolean(message));
    field.querySelector(".error").textContent = message;
    return !message;
  };

  Object.keys(rules).forEach((name) => {
    form.elements[name].addEventListener("blur", () => validateField(name));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";

    const allValid = Object.keys(rules).map(validateField).every(Boolean);
    if (!allValid) {
      status.textContent = "Revisa los campos marcados.";
      return;
    }

    // Aquí conectarás tu servicio de envío (Formspree, EmailJS, tu servidor...).
    status.textContent = "Mensaje enviado. Te responderemos pronto.";
    form.reset();
  });
});
