document.addEventListener("DOMContentLoaded", () => {
  const checkbox = document.getElementById("langganan");
  
  if (checkbox) {
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        alert("Terima kasih telah berlangganan newsletter!");
      } else {
        alert("Langganan dibatalkan.");
      }
    });
  }
});