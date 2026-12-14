const cards = [...document.querySelectorAll(".card")];
const filterButtons = document.querySelectorAll("[data-filter]");
const effectButtons = document.querySelectorAll("[data-effect]");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxTitle = document.querySelector(".lightbox-title");
const lightboxCounter = document.querySelector(".lightbox-counter");

let visibleCards = cards; // cards in the selected category
let currentIndex = 0;

// Highlight the selected button within its group
function setActive(buttons, selected) {
  buttons.forEach((button) => {
    const isSelected = button === selected;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", isSelected);
  });
}

function filterGallery(category) {
  cards.forEach((card) => {
    card.hidden = category !== "all" && card.dataset.category !== category;
  });
  visibleCards = cards.filter((card) => !card.hidden);
}

function showImage(index) {
  // Wrap around at both ends
  currentIndex = (index + visibleCards.length) % visibleCards.length;
  const image = visibleCards[currentIndex].querySelector("img");

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxTitle.textContent = image.alt;
  lightboxCounter.textContent = `${currentIndex + 1} of ${visibleCards.length}`;

  // Restart the fade animation
  lightboxImage.classList.remove("changing");
  void lightboxImage.offsetWidth;
  lightboxImage.classList.add("changing");
}

function setEffect(button) {
  lightboxImage.style.filter = button.dataset.effect;
  setActive(effectButtons, button);
}

function openLightbox(card) {
  setEffect(effectButtons[0]);
  showImage(visibleCards.indexOf(card));
  lightbox.showModal();
}

// ---------- Events ----------
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActive(filterButtons, button);
    filterGallery(button.dataset.filter);
  });
});

effectButtons.forEach((button) => {
  button.addEventListener("click", () => setEffect(button));
});

cards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
});

document.querySelector(".prev").addEventListener("click", () => showImage(currentIndex - 1));
document.querySelector(".next").addEventListener("click", () => showImage(currentIndex + 1));
document.querySelector(".close").addEventListener("click", () => lightbox.close());

// Clicking the dark background closes the viewer
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

// Arrow keys navigate (the Escape key is handled by <dialog>)
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showImage(currentIndex - 1);
  if (event.key === "ArrowRight") showImage(currentIndex + 1);
});
