const categories = document.getElementById("categories");

const modal = document.getElementById("modal");

const modalImage = document.getElementById("modalImage");

const closeButton = document.getElementById("closeModal");

let certificates = [];

fetch("data/certificates.json")
  .then((response) => response.json())
  .then((data) => {
    certificates = data;

    renderCategories();

    openCertificateFromHash();
  });

function createCard(certificate) {
  const card = document.createElement("div");

  card.className = "gallery-item";

  if (certificate.layout === "wide") {
    card.classList.add("wide");
  }

  card.innerHTML = `
        <img
            src="${certificate.image}"
            alt="${certificate.title}">
    `;

  card.addEventListener("click", () => {
    history.pushState(null, "", "#" + certificate.id);

    openModal(certificate);
  });

  return card;
}

function renderCategories() {
  categories.innerHTML = "";

  const grouped = {};

  certificates.forEach((certificate) => {
    if (!grouped[certificate.category]) {
      grouped[certificate.category] = [];
    }

    grouped[certificate.category].push(certificate);
  });

  Object.entries(grouped).forEach(([category, items]) => {
    const section = document.createElement("section");

    section.className = "category";

    const title = document.createElement("h3");

    title.textContent = category;

    const gallery = document.createElement("div");

    gallery.className = "gallery";

    items.forEach((certificate) => {
      gallery.appendChild(createCard(certificate));
    });

    section.appendChild(title);

    section.appendChild(gallery);

    categories.appendChild(section);
  });
}

function openModal(certificate) {
  modalImage.src = certificate.image;

  modalImage.alt = certificate.title;

  modal.classList.remove("hidden");

  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.add("hidden");

  document.body.style.overflow = "";

  history.pushState(
    "",
    document.title,
    window.location.pathname + window.location.search,
  );
}

function openCertificateFromHash() {
  const id = window.location.hash.substring(1);

  if (!id) return;

  const certificate = certificates.find((item) => item.id === id);

  if (certificate) {
    openModal(certificate);
  }
}

window.addEventListener("hashchange", () => {
  if (window.location.hash) {
    openCertificateFromHash();
  } else {
    closeModal();
  }
});

closeButton.addEventListener("click", closeModal);

modal.querySelector(".overlay").addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});
