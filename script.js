// ===== 1. Savat hisoblagichi =====
let cart = 0;

const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const toast = document.getElementById("toast");
const addButtons = document.querySelectorAll(".add-btn");

// Xabar (toast) ko'rsatish
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

// "Qo'shish" tugmalariga bosilganda savatga qo'shamiz
addButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    cart = cart + 1;
    cartCount.textContent = cart;
    showToast("✅ " + btn.dataset.name + " savatga qo'shildi");
  });
});

// Savat tugmasi bosilganda nechta mahsulot borligini aytamiz
cartBtn.addEventListener("click", function () {
  if (cart === 0) {
    showToast("🧺 Savat hozircha bo'sh");
  } else {
    showToast("🧺 Savatda " + cart + " ta mahsulot bor");
  }
});

// ===== 2. Chegirma taymeri (bugun yarim tungacha) =====
function updateTimer() {
  const now = new Date();
  const end = new Date();
  end.setHours(23, 59, 59, 0);

  let left = Math.max(0, Math.floor((end - now) / 1000));

  const hours = Math.floor(left / 3600);
  const minutes = Math.floor((left % 3600) / 60);
  const seconds = left % 60;

  document.getElementById("tHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("tMinutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("tSeconds").textContent = String(seconds).padStart(2, "0");
}

updateTimer();
setInterval(updateTimer, 1000);

// ===== 3. Buyurtma formasi =====
const form = document.getElementById("orderForm");
const phoneInput = document.getElementById("phone");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // sahifa yangilanishini to'xtatamiz

  const phone = phoneInput.value.trim();

  // Telefon raqamida kamida 9 ta raqam bo'lishi kerak
  const digits = phone.replace(/\D/g, "");

  if (digits.length < 9) {
    formMsg.style.color = "#f87171";
    formMsg.textContent = "Iltimos, to'g'ri telefon raqam kiriting.";
    return;
  }

  formMsg.style.color = "#4ade80";
  formMsg.textContent = "Rahmat! Tez orada sizga qo'ng'iroq qilamiz 📞";
  form.reset();
});
