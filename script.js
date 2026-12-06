const container = document.getElementById("myButton");
const flipCard = document.querySelector(".flip-card");
const credits = document.querySelector(".credits");
const paper = document.querySelector(".paper");

container.addEventListener("click", () => {
  if (container.classList.contains("open")) return;

  container.classList.add("open");

  // Show Kuba's text after the paper expands.
  setTimeout(() => {
    flipCard.classList.add("show");
  }, 750);

  // Flip to Klárka's text.
  setTimeout(() => {
    flipCard.classList.add("flipped");
  }, 14000);

  // Flip back, hide the card, and show credits.
  setTimeout(() => {
    flipCard.classList.remove("flipped");
  }, 27000);

  setTimeout(() => {
    flipCard.classList.remove("show");
    paper.classList.add("credits-mode");
    credits.style.display = "block";
  }, 28000);
});

