// CALCULATOR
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


// TIMER
let time = 0;
let interval = null;

function updateTime() {
  document.getElementById("time").innerText = time;
}

function startTimer() {
  if (!interval) {
    interval = setInterval(() => {
      time++;
      updateTime();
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
  updateTime();
}