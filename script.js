/*
  ================================
  HER SPECIAL DAY - JAVASCRIPT
  ================================
*/

/*
  CHANGE THIS DATE.
  Example:
  const birthday = new Date("2026-08-20T00:00:00");
*/
const birthday = new Date("2026-08-16T00:00:00");

const screens = document.querySelectorAll(".screen");

function showScreen(id) {
  screens.forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* -------------------------------
   COUNTDOWN
-------------------------------- */
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

let countdown;

function updateCountdown() {
  const difference = birthday.getTime() - Date.now();

  if (difference <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";

    clearInterval(countdown);

    // Birthday has arrived → show gift.
    setTimeout(() => showScreen("giftScreen"), 700);
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
countdown = setInterval(updateCountdown, 1000);

/* Testing button: lets you preview the next screen */
document.getElementById("testButton").addEventListener("click", () => {
  clearInterval(countdown);
  showScreen("giftScreen");
});

/* -------------------------------
   GIFT
-------------------------------- */
document.getElementById("giftButton").addEventListener("click", () => {
  showScreen("birthdayScreen");
});

/* -------------------------------
   NEXT BUTTONS
-------------------------------- */
document.querySelectorAll(".next").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.target);
  });
});

/* -------------------------------
   RESTART
-------------------------------- */
document.getElementById("restartButton").addEventListener("click", () => {
  const video = document.querySelector("video");

  if (video) {
    video.pause();
    video.currentTime = 0;
  }

  showScreen("countdownScreen");
  updateCountdown();
  countdown = setInterval(updateCountdown, 1000);
});
