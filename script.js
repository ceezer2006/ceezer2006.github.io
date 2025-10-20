document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const popup = document.getElementById("popup");
  const popupMessage = document.getElementById("popup-message");

  // Optional loader hide (if you have loader styles)
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => loader.style.display = "none", 500);
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        showPopup("✅ Message sent successfully!", true);
        form.reset();
      } else {
        showPopup("❌ Failed to send message. Please try again.", false);
      }
    } catch (error) {
      showPopup("❌ Network error. Please try again later.", false);
    }
  });

  function showPopup(message, success) {
    popupMessage.textContent = message;
    popup.classList.add(success ? "success" : "error");
    popup.style.display = "flex";

    setTimeout(() => {
      popup.style.display = "none";
      popup.classList.remove("success", "error");
    }, 3000);
  }
});
