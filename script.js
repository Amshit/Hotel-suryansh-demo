const toast = document.getElementById("toast");
const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3500);
}

document.getElementById("year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const today = new Date().toISOString().split("T")[0];
document.getElementById("checkin").min = today;
document.getElementById("checkout").min = today;

document.getElementById("checkin").addEventListener("change", e => {
  document.getElementById("checkout").min = e.target.value || today;
});

document.getElementById("availabilityBtn").addEventListener("click", () => {
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;

  if (!checkin || !checkout) {
    showToast("Please choose both check-in and check-out dates.");
    return;
  }

  if (checkout <= checkin) {
    showToast("Check-out must be after check-in.");
    return;
  }

  showToast("Demo inquiry ready. Connect this button to the hotel's real booking system.");
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  if (!name) {
    showToast("Please enter your name.");
    return;
  }

  showToast(`Thanks, ${name}. This demo form is ready to connect to email or a booking system.`);
  event.target.reset();
});
