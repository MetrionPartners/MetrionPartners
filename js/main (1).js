
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // =========================================
  // 1. MENÚ DE NAVEGACIÓN MÓVIL
  // =========================================

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
      );
    });

    // Cerrar el menú al seleccionar un enlace.
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
      });
    });

    // Cerrar con Escape.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
      }
    });
  }

  // =========================================
  // 2. DIRECTORIO DE PROFESIONALES (profesionales/index.html)
  // =========================================
  // Crea las tarjetas y las pestañas de área a partir de
  // js/profesionales.js. Cambiar de pestaña no recarga la página.
  // Las pestañas solo aparecen si hay 2 o más áreas.

  const directoryGrid = document.getElementById("directoryGrid");
  const directoryTabs = document.getElementById("directoryTabs");
  const resultCount = document.getElementById("resultCount");
  const noResults = document.getElementById("noResults");

  if (directoryGrid) {
    const base = document.body.dataset.base || "";
    const professionals = Array.isArray(window.PROFESIONALES)
      ? window.PROFESIONALES.filter(function (p) {
          return p && p.nombre;
        })
      : [];

    function slugify(value) {
      return String(value || "")
        .toLocaleLowerCase("es")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }

    function getInitials(name) {
      const words = String(name)
        .split(/\s+/)
        .filter(function (word) {
          return word && !/\.$/.test(word);
        });

      return words
        .slice(0, 2)
        .map(function (word) {
          return word.charAt(0).toLocaleUpperCase("es");
        })
        .join("");
    }

    function createCard(p) {
      const card = document.createElement("article");
      card.className = "professional-card";
      card.dataset.area = p.area || "";

      const picture = document.createElement("div");
      picture.className = "profile-picture";

      if (p.foto) {
        const img = document.createElement("img");
        img.src = base + p.foto;
        img.alt = "Fotografía de " + p.nombre;
        img.className = "profile-photo";
        img.width = 400;
        img.height = 400;
        img.loading = "lazy";
        picture.appendChild(img);
      } else {
        picture.classList.add("profile-placeholder-box");
        picture.setAttribute("aria-hidden", "true");
        picture.textContent = getInitials(p.nombre);
      }

      card.appendChild(picture);

      const badgeText =
        p.distintivo ||
        (p.miembroDesde ? "Miembro seleccionado desde " + p.miembroDesde : "");

      if (badgeText) {
        const badge = document.createElement("span");
        badge.className = "profile-status";
        badge.textContent = badgeText;
        card.appendChild(badge);
      }

      const name = document.createElement("h3");
      name.textContent = p.nombre;
      card.appendChild(name);

      if (p.rol) {
        const role = document.createElement("p");
        role.className = "profile-role";
        role.textContent = p.rol;
        card.appendChild(role);
      }

      if (Array.isArray(p.especialidades) && p.especialidades.length) {
        const tags = document.createElement("div");
        tags.className = "profile-tags";

        p.especialidades.forEach(function (specialty) {
          const tag = document.createElement("span");
          tag.textContent = specialty;
          tags.appendChild(tag);
        });

        card.appendChild(tags);
      }

      if (p.pagina) {
        const link = document.createElement("a");
        link.className = "profile-button";
        link.href = base + p.pagina;
        link.setAttribute("aria-label", "Ver perfil de " + p.nombre);
        link.appendChild(document.createTextNode("Ver perfil "));

        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        link.appendChild(arrow);

        card.appendChild(link);
      }

      return card;
    }

    const cards = professionals.map(function (p) {
      const card = createCard(p);
      directoryGrid.appendChild(card);
      return card;
    });

    // Áreas en el orden en que aparecen en profesionales.js.
    const areas = [];
    professionals.forEach(function (p) {
      if (p.area && areas.indexOf(p.area) === -1) {
        areas.push(p.area);
      }
    });

    const tabButtons = [];

    function showArea(area) {
      let visibleCount = 0;

      cards.forEach(function (card) {
        const matches = !area || card.dataset.area === area;
        card.hidden = !matches;

        if (matches) {
          visibleCount++;
        }
      });

      tabButtons.forEach(function (item) {
        const isActive = item.area === (area || "");
        item.button.className = isActive ? "btn" : "btn btn-outline";
        item.button.setAttribute("aria-pressed", String(isActive));
      });

      if (resultCount) {
        resultCount.hidden = visibleCount === 0;
        resultCount.textContent =
          visibleCount + (visibleCount === 1 ? " perfil" : " perfiles");
      }

      if (noResults) {
        noResults.hidden = visibleCount !== 0;
      }
    }

    function areaFromHash() {
      const slug = window.location.hash.replace(/^#/, "");

      if (!slug) {
        return "";
      }

      return (
        areas.find(function (area) {
          return slugify(area) === slug;
        }) || ""
      );
    }

    if (directoryTabs && areas.length >= 2) {
      const options = [{ label: "Todos", area: "" }].concat(
        areas.map(function (area) {
          return { label: area, area: area };
        })
      );

      options.forEach(function (option) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = option.label;

        button.addEventListener("click", function () {
          showArea(option.area);

          const newHash = option.area ? "#" + slugify(option.area) : "";
          history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search + newHash
          );
        });

        directoryTabs.appendChild(button);
        tabButtons.push({ button: button, area: option.area });
      });

      directoryTabs.hidden = false;

      window.addEventListener("hashchange", function () {
        showArea(areaFromHash());
      });

      showArea(areaFromHash());
    } else {
      showArea("");
    }
  }

  // =========================================
  // 3. FORMULARIO DE SUSCRIPCIÓN EXISTENTE
  // =========================================
  // Conserva la respuesta visual si el formulario
  // aparece en alguna página del sitio.
  // No envía ni almacena información en un servidor.

  const subscribeForm = document.getElementById("subscribeForm");

  if (subscribeForm) {
    subscribeForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let message = subscribeForm.querySelector(".success-message");

      if (!message) {
        message = document.createElement("p");
        message.className = "success-message";
        message.setAttribute("role", "status");
        subscribeForm.appendChild(message);
      }

      message.textContent =
        "La interfaz está preparada, pero el formulario aún necesita conectarse a un servicio para registrar los datos.";
      message.hidden = false;
    });
  }
});
