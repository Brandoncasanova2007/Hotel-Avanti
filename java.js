const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Gracias por contactarnos, te responderemos pronto.");
});

// Botón flotante de WhatsApp
const whatsappBtn = document.createElement("a");
whatsappBtn.href = "https://wa.me/591XXXXXXXXX";
whatsappBtn.textContent = "💬";
whatsappBtn.style.position = "fixed";
whatsappBtn.style.bottom = "20px";
whatsappBtn.style.right = "20px";
whatsappBtn.style.fontSize = "30px";
document.body.appendChild(whatsappBtn);