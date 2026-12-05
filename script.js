// ============================================
// бенто. — интерактив
// Выбор вкуса меняет цвет крема на тортике
// ============================================

// Цвета крема для каждого вкуса
const FROSTING_COLORS = {
  strawberry: "#F2A8B8", // клубничный розовый
  pistachio: "#A8B98A",  // фисташковый
  chocolate: "#8C5B3F",  // шоколадный
};

const flavorButtons = document.querySelectorAll(".flavor");
const cakeStage = document.querySelector(".cake-stage");

flavorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const flavor = button.dataset.flavor;

    // Снимаем выделение со всех кнопок и выделяем нажатую
    flavorButtons.forEach((b) => b.classList.remove("is-active"));
    button.classList.add("is-active");

    // Меняем цвет крема через CSS-переменную
    cakeStage.style.setProperty("--frosting", FROSTING_COLORS[flavor]);
  });
});
