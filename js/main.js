/* Renders the homepage: love letter, our story, memories grid, trip cards, lightbox */
(function () {
  function slugFromParam() {
    const params = new URLSearchParams(window.location.search);
    return params.get("trip");
  }

  function openLightbox(src) {
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    if (!box || !img) return;
    img.src = src;
    box.classList.add("open");
  }

  function closeLightbox() {
    const box = document.getElementById("lightbox");
    if (box) box.classList.remove("open");
  }
  window.closeLightbox = closeLightbox;
  window.openLightbox = openLightbox;

  function renderHomepage() {
    // Hero
    const heroPhoto = document.getElementById("hero-photo");
    if (heroPhoto) {
      heroPhoto.src = HERO_PHOTO;
      heroPhoto.onerror = () => {
        heroPhoto.closest(".hero-photo-wrap").style.display = "none";
      };
    }

    const heroTitle = document.getElementById("hero-title");
    if (heroTitle) heroTitle.textContent = HERO_TITLE;

    const heroSubtitle = document.getElementById("hero-subtitle");
    if (heroSubtitle) heroSubtitle.textContent = HERO_SUBTITLE;

    // Love letter
    const letterEl = document.getElementById("love-letter");
    if (letterEl) {
      letterEl.innerHTML =
        LOVE_LETTER.map((p) => `<p>${p}</p>`).join("") +
        `<p class="signature">— ${PROFILE.authorName}</p>`;
    }

    // Our story
    const storyEl = document.getElementById("our-story");
    if (storyEl) {
      storyEl.innerHTML = OUR_STORY.map((p) => `<p>${p}</p>`).join("");
    }

    // Memories grid
    const memoriesEl = document.getElementById("memories-grid");
    if (memoriesEl) {
      memoriesEl.innerHTML = MEMORIES.map(
        (m) => `
        <div class="memory-card" onclick="openLightbox('${m.photo}')">
          <img src="${m.photo}" alt="${m.caption}" loading="lazy" onerror="this.closest('.memory-card').style.display='none'">
          <div class="caption">${m.caption}</div>
        </div>`
      ).join("");
    }

    // Trip cards
    const tripsEl = document.getElementById("trips-grid");
    if (tripsEl) {
      tripsEl.innerHTML = TRIPS.map(
        (t) => `
        <a class="trip-card" href="trip.html?trip=${encodeURIComponent(t.slug)}">
          <div class="thumb"><img src="${t.cover}" alt="${t.name}" loading="lazy" onerror="this.style.opacity=0.15"></div>
          <div class="info">
            <h3>${t.name}</h3>
            <div class="meta">${t.location} · ${t.dates}</div>
          </div>
        </a>`
      ).join("");
    }

    const dadNameEls = document.querySelectorAll("[data-dad-name]");
    dadNameEls.forEach((elx) => (elx.textContent = PROFILE.dadName));
  }

  function renderTripPage() {
    const slug = slugFromParam();
    const trip = TRIPS.find((t) => t.slug === slug);
    const root = document.getElementById("trip-root");
    if (!root) return;

    if (!trip) {
      root.innerHTML = `
        <div class="container" style="padding-top:80px;">
          <h1 class="section-title">Trip not found</h1>
          <p class="section-intro">This trip doesn't exist yet. Add it inside js/data.js.</p>
        </div>`;
      return;
    }

    document.title = trip.name + " — Our Adventures";

    root.innerHTML = `
      <div class="trip-hero">
        <img src="${trip.cover}" alt="${trip.name}">
        <div class="overlay">
          <h1>${trip.name}</h1>
          <div class="meta">${trip.location} · ${trip.dates}</div>
        </div>
      </div>
      <a class="back-link" href="index.html">&larr; Back to home</a>
      <section class="container trip-story">
        ${trip.story.map((p) => `<p>${p}</p>`).join("")}
      </section>
      <section class="container">
        <h2 class="section-title">Photos</h2>
        <div class="photo-grid">
          ${trip.photos
            .map(
              (p) => `
            <div class="photo" onclick="openLightbox('${p}')">
              <img src="${p}" alt="${trip.name}" loading="lazy" onerror="this.closest('.photo').style.display='none'">
            </div>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHomepage();
    renderTripPage();
  });
})();
