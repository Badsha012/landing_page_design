const weddingDate = new Date("2026-12-12T17:30:00+06:00");

const countdownParts = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};

function updateCountdown() {
  const now = new Date();
  const diff = Math.max(weddingDate.getTime() - now.getTime(), 0);

  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  countdownParts.days.textContent = String(days);
  countdownParts.hours.textContent = String(hours).padStart(2, "0");
  countdownParts.minutes.textContent = String(minutes).padStart(2, "0");
  countdownParts.seconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const form = document.querySelector("#rsvpForm");
const status = document.querySelector("#formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());
  const saved = JSON.parse(localStorage.getItem("wedding-rsvps") || "[]");
  saved.push({
    ...data,
    submittedAt: new Date().toISOString(),
  });

  localStorage.setItem("wedding-rsvps", JSON.stringify(saved));
  form.reset();
  status.textContent = "Thank you. Your RSVP has been saved on this device.";
});
