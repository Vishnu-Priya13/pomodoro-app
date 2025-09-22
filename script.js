let sessionTime = 25 * 60;  
let breakTime = 5 * 60;    
let timeLeft = sessionTime;
let timerId = null;
let isSession = true;

const timerDisplay = document.getElementById("timer");
const statusDisplay = document.getElementById("status");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const darkModeToggle = document.getElementById("darkModeToggle");


function updateDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  timerDisplay.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// Start timer
function startTimer() {
  if (timerId) return;
  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      isSession = !isSession;
      timeLeft = isSession ? sessionTime : breakTime;
      statusDisplay.textContent = isSession ? "Session Time" : "Break Time";
      updateDisplay();
    }
  }, 1000);
}


function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}


function resetTimer() {
  pauseTimer();
  isSession = true;
  timeLeft = sessionTime;
  statusDisplay.textContent = "Session Time";
  updateDisplay();
}


function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");


  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    darkModeToggle.textContent = "☀️ Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    darkModeToggle.textContent = "🌙 Dark Mode";
  }
}


function applySavedTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    darkModeToggle.textContent = "☀️ Light Mode";
  } else {
    document.body.classList.remove("dark-mode");
    darkModeToggle.textContent = "🌙 Dark Mode";
  }
}


startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
darkModeToggle.addEventListener("click", toggleDarkMode);


updateDisplay();
applySavedTheme();
