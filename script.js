const WHATSAPP_NUMBER = "918601259342";

const yearNode = document.getElementById("year");
const reserveForm = document.getElementById("reserveForm");
const bookingStatus = document.getElementById("bookingStatus");
const dateInput = reserveForm?.querySelector('input[name="date"]');

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (dateInput) {
  dateInput.min = new Date().toISOString().split("T")[0];
}

function setStatus(message, type) {
  if (!bookingStatus) {
    return;
  }
  bookingStatus.textContent = message;
  bookingStatus.className = `status ${type}`;
}

function isPastDate(dateValue) {
  const selected = new Date(`${dateValue}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selected < today;
}

function buildWhatsAppLink(data, phoneDigits) {
  const message = [
    "New Table Reservation - Ajay Hotel",
    `Name: ${data.name.trim()}`,
    `Phone: ${phoneDigits}`,
    `Date: ${data.date}`,
    `Time: ${data.time}`,
    `Guests: ${data.guests}`,
    `Note: ${data.note?.trim() || "N/A"}`,
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

if (reserveForm) {
  reserveForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(reserveForm).entries());
    const phoneDigits = String(data.phone || "").replace(/\D/g, "");

    if (phoneDigits.length !== 10) {
      setStatus("Please enter a valid 10-digit phone number.", "error");
      return;
    }

    if (isPastDate(data.date)) {
      setStatus("Please choose today or a future date.", "error");
      return;
    }

    window.open(buildWhatsAppLink(data, phoneDigits), "_blank", "noopener");
    reserveForm.reset();
    if (dateInput) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }
    setStatus("Reservation details sent. WhatsApp chat opened.", "success");
  });
}
