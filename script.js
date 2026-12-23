// PERSONALIZE YOUR INVITATION HERE
// Format: YYYY-MM-DDTHH:MM:SS (24-hour time)
const weddingDate = "2026-12-29T19:00:00";
// Add the hosts' WhatsApp number with country code, digits only.
// Pakistan example: 923001234567
const whatsappNumber = "923137823352";

const target = new Date(weddingDate).getTime();
function updateCountdown() {
  const distance = target - Date.now();
  const ids = ["days", "hours", "minutes", "seconds"];
  if (Number.isNaN(target)) {
    ids.forEach((id) => (document.getElementById(id).textContent = "--"));
    return;
  }
  if (distance <= 0) {
    ids.forEach((id) => (document.getElementById(id).textContent = "00"));
    return;
  }
  const values = [
    Math.floor(distance / 86400000),
    Math.floor((distance / 3600000) % 24),
    Math.floor((distance / 60000) % 60),
    Math.floor((distance / 1000) % 60),
  ];
  ids.forEach(
    (id, i) =>
      (document.getElementById(id).textContent = String(values[i]).padStart(
        2,
        "0",
      )),
  );
}
updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("rsvpForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const attendance = document.getElementById("attendance").value;
  const guests = document.getElementById("guests").value;
  const status = document.getElementById("formMessage");
  if (!name || !attendance) {
    status.textContent = "Please complete the required fields.";
    return;
  }
  if (whatsappNumber.includes("X")) {
    status.textContent =
      "Add the hosts' WhatsApp number in script.js to enable sending.";
    return;
  }
  const message = `Wedding RSVP\nName: ${name}\nAttendance: ${attendance}\nNumber of guests: ${guests}`;
  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener",
  );
  status.textContent = "Opening WhatsApp…";
});
