const foods = [
  "قورمه‌سبزی",
  "قیمه",
  "ماکارونی",
  "پیتزا",
];

const button = document.querySelector(".button");
const result = document.querySelector(".result");

function pickDinner() {
  const i = Math.floor(Math.random() * foods.length);
  result.textContent = foods[i];
}

button.onclick = pickDinner;
