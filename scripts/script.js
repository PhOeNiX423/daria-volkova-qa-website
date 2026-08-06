const gallery = document.getElementById("gallery");

const modal = document.getElementById("modal");

const modalImage = document.getElementById("modalImage");

const closeButton = document.getElementById("closeModal");

let certificates = [];

fetch("data/certificates.json")
  .then((response) => response.json())
  .then((data) => {
    certificates = data;

    certificates.forEach(createCard);

    openCertificateFromHash();
  });

function createCard(certificate) {
  const card = document.createElement("div");

  card.className = "gallery-item";

  card.innerHTML = `
        <img
            src="${certificate.image}"
            alt="${certificate.title}">
    `;

  card.addEventListener("click", () => {
    history.pushState(null, "", "#" + certificate.id);

    openModal(certificate);
  });

  gallery.appendChild(card);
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
