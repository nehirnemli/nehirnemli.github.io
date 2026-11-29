const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.querySelector("span").textContent = isOpen ? "－" : "＋";
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCard = document.querySelector(".project-card");
const responseNote = document.querySelector("#response-note");
const emptyState = document.querySelector("#empty-state");

const responses = {
  all: "A complete view — start anywhere.",
  interaction: "You chose interaction. Here’s a project built around audience decisions.",
  story: "You chose storytelling. Explore the mystery and follow the clues."
};

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    const matches = filter === "all" || projectCard.dataset.tags.split(" ").includes(filter);
    projectCard.hidden = !matches;
    emptyState.hidden = matches;
    responseNote.textContent = responses[filter];
    if (matches && window.gsap) {
      gsap.fromTo(projectCard, { y: 18, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" });
    }
  });
});

if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.from(".reveal", { y: 24, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" });
}
