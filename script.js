// Replace this with the lodge's WhatsApp number: country code + number, without "+".
const LODGE_WHATSAPP_NUMBER = "0739470516";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", navigation.classList.contains("open"));
});
navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navigation.classList.remove("open"));
});

const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (LODGE_WHATSAPP_NUMBER === "0739470516") {
    document.getElementById("bookingMessage").textContent =
      "Please add the lodge WhatsApp number in script.js before using this booking form.";
    return;
  }
  const data = new FormData(bookingForm);
  const message = [
    "Hello Said's Dream Lodge, I would like to request a reservation.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("0739470516")}`,
    `Check-in: ${data.get("checkin")}`,
    `Check-out: ${data.get("checkout")}`,
    `Guests: ${data.get("guests")}`,
    `Room preference: ${data.get("room")}`,
    `Additional request: ${data.get("note") || "None"}`,
    "Please confirm availability and price."
  ].join("\n");
  window.open(`https://wa.me/${0739470516}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  document.getElementById("bookingMessage").textContent = "WhatsApp has opened. Send the message to submit your request.";
});

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (LODGE_WHATSAPP_NUMBER === "0739470516") {
    document.getElementById("contactMessage").textContent =
      "Message sent successfully!";
    return;
  }
  const data = new FormData(contactForm);
  const message = [
    "Hello Said's Dream Lodge.",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Message: ${data.get("message")}`
  ].join("\n");
  window.open(`https://wa.me/${0739470516}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  document.getElementById("contactMessage").textContent = "WhatsApp has opened. Send the message to contact the lodge.";
});

const checkin = bookingForm.elements.checkin;
const checkout = bookingForm.elements.checkout;
checkin.addEventListener("change", () => {
  checkout.min = checkin.value;
  if (checkout.value && checkout.value < checkin.value) checkout.value = "";
});