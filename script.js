
// ---------- 1. 你來過幾次 ----------

const VISIT_KEY = "visitCount";

let visits = Number(localStorage.getItem(VISIT_KEY)) || 0;

visits = visits + 1;

localStorage.setItem(VISIT_KEY, visits);

document.getElementById("visitText").textContent =
  "你在這個瀏覽器來過 " + visits + " 次";


// ---------- 2. 換顏色，並且記住 ----------

const THEME_KEY = "theme";

const buttons = document.querySelectorAll(".themes button");

function showTheme(name) {
  document.documentElement.dataset.theme = name;

  buttons.forEach(function (btn) {
    btn.classList.toggle("on", btn.dataset.theme === name);
  });
}

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    localStorage.setItem(THEME_KEY, btn.dataset.theme);

    showTheme(btn.dataset.theme);
  });
});

// 一打開就使用上次選擇的顏色
showTheme(localStorage.getItem(THEME_KEY) || "blue");


// ---------- 3. 網頁畫面切換 ----------

// 找到所有上方導覽列按鈕
const navButtons = document.querySelectorAll(".nav-btn");

// 找到所有不同的畫面
const screens = document.querySelectorAll(".screen");

// 切換畫面的函式
function showPage(pageName) {

  // 將所有畫面隱藏
  screens.forEach(function (screen) {
    screen.classList.remove("active");
  });

  // 將所有導覽按鈕取消選取
  navButtons.forEach(function (button) {
    button.classList.remove("active");
  });

  // 找到要顯示的畫面
  const targetScreen = document.getElementById(pageName);

  // 找到對應的導覽按鈕
  const targetButton = document.querySelector(
    '.nav-btn[data-page="' + pageName + '"]'
  );

  // 顯示指定畫面
  if (targetScreen && targetButton) {
    targetScreen.classList.add("active");
    targetButton.classList.add("active");
  }
}

// 幫每個導覽按鈕加入點擊事件
navButtons.forEach(function (button) {

  button.addEventListener("click", function () {

    // 取得按鈕對應的畫面名稱
    const pageName = button.dataset.page;

    // 切換到指定畫面
    showPage(pageName);

  });

});
