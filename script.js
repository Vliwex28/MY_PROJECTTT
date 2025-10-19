document.addEventListener("DOMContentLoaded", () => {
  const reserveBtn = document.getElementById("reserveBtn");
  reserveBtn.addEventListener("click", () => {
    alert("Reservation confirmed! ☕");
  });

  const buyButtons = document.querySelectorAll(".buyBtn");
  buyButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert(`Product ${index + 1} added to cart 🛒`);
    });
  });
});
