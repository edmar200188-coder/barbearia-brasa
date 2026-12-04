const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const bookingForm = document.querySelector(".booking-form");
const serviceSelect = bookingForm.querySelector('[name="service"]');
const dateInput = bookingForm.querySelector('[name="date"]');
const formStatus = bookingForm.querySelector(".form-status");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  });
});

document.querySelectorAll(".book-service").forEach((button) => {
  button.addEventListener("click", () => {
    serviceSelect.value = button.dataset.service;
    document.querySelector("#agendar").scrollIntoView({ behavior: "smooth" });
    serviceSelect.focus({ preventScroll: true });
  });
});

const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
dateInput.min = localToday;

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const name = formData.get("name").trim();
  const service = formData.get("service");
  const [year, month, day] = formData.get("date").split("-");
  formStatus.textContent = `Pedido de demonstração registrado, ${name}: ${service} para ${day}/${month}/${year}. Este protótipo não envia nem confirma reservas; entre em contato com a barbearia para combinar seu horário.`;
  bookingForm.reset();
  dateInput.min = localToday;
});

const reviews = [
  {
    quote: "“Fui pelo corte, voltei pela conversa. Agora não deixo ninguém encostar na minha barba.”",
    author: "MARCOS R.",
    since: "CLIENTE DESDE 2019",
  },
  {
    quote: "“Atendimento de primeira, café passado na hora e saí com o corte exatamente como queria.”",
    author: "GABRIEL S.",
    since: "CLIENTE DESDE 2021",
  },
  {
    quote: "“A melhor barbearia do bairro. O cuidado com a barba e o clima da casa fazem toda a diferença.”",
    author: "LEONARDO M.",
    since: "CLIENTE DESDE 2020",
  },
];
let activeReview = 0;
const quote = document.querySelector(".reviews blockquote");
const author = document.querySelector(".review-author");
const reviewCounter = document.querySelector(".review-controls > span");
const reviewButtons = document.querySelectorAll(".review-controls button");

function showReview(index) {
  activeReview = (index + reviews.length) % reviews.length;
  const review = reviews[activeReview];
  quote.textContent = review.quote;
  author.innerHTML = `${review.author} <span>· ${review.since}</span>`;
  reviewCounter.innerHTML = `${String(activeReview + 1).padStart(2, "0")} <i></i> ${String(reviews.length).padStart(2, "0")}`;
}

reviewButtons[0].addEventListener("click", () => showReview(activeReview - 1));
reviewButtons[1].addEventListener("click", () => showReview(activeReview + 1));
