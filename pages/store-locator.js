document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".boutique-card");

  cards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      cards.forEach((item) => item.classList.remove("active-salon"));
      card.classList.add("active-salon");
    });
  });
});
