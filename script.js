let display = document.getElementById("display");

function press(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

let time = 0;
let interval = null;

function updateDisplay() {
  document.getElementById("time").innerText = time;
}

function startTimer() {
  if (!interval) {
    interval = setInterval(() => {
      time++;
      updateDisplay();
    }, 1000);
  }
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  stopTimer();
  time = 0;
  updateDisplay();
}