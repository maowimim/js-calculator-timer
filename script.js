// ================= CALCULATOR =================
let display = document.getElementById("display");

function press(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = Function("return " + display.value)();
  } catch {
    display.value = "Error";
  }
}

// ================= TIMER =================
let interval = null;
let timeLeft = 0;

function startTimer() {
  let input = prompt("Enter minutes (example: 5)");

  if (!input || isNaN(input)) return;

  timeLeft = parseInt(input) * 60;

  updateDisplay();

  clearInterval(interval);

  interval = setInterval(() => {
    timeLeft--;

    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(interval);
      interval = null;
      timeLeft = 0;
      updateDisplay();
      alert("⏰ Time's up!");
    }
  }, 1000);
}

function updateDisplay() {
  let min = Math.floor(timeLeft / 60);
  let sec = timeLeft % 60;

  document.getElementById("time").innerText =
    `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  stopTimer();
  timeLeft = 0;
  updateDisplay();
}