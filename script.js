document.addEventListener("DOMContentLoaded", function () {
  // Sélections globales
  const plusBtns = document.querySelectorAll(".plus-btn");
  const minusBtns = document.querySelectorAll(".minus-btn");
  const deleteBtns = document.querySelectorAll(".delete-btn");
  const likeBtns = document.querySelectorAll(".like-btn");

  // 🔄 Mettre à jour le prix total
  function updateTotalPrice() {
    let total = 0;
    const items = document.querySelectorAll(".cart-item");

    items.forEach((item) => {
      const price = parseFloat(item.querySelector(".price").textContent);
      const quantity = parseInt(item.querySelector(".quantity").textContent);
      total += price * quantity;
    });

    document.getElementById("total-price").textContent = total.toFixed(2);
  }

  // ➕ Augmenter la quantité
  plusBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const quantitySpan = btn.parentElement.querySelector(".quantity");
      quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
      updateTotalPrice();
    });
  });

  // ➖ Diminuer la quantité
  minusBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const quantitySpan = btn.parentElement.querySelector(".quantity");
      let quantity = parseInt(quantitySpan.textContent);

      if (quantity > 1) {
        quantitySpan.textContent = quantity - 1;
        updateTotalPrice();
      }
    });
  });

  // 🗑️ Supprimer un article
  deleteBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const item = btn.closest(".cart-item");
      item.remove();
      updateTotalPrice();
    });
  });

  // ❤️ Aimer un article
  likeBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      btn.classList.toggle("liked");
    });
  });

  // Initialisation
  updateTotalPrice();
});
