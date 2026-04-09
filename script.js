const typingArea = document.getElementById("typing-area");
const moodDisplay = document.getElementById("mood-display");

let keyTimes = [];
let lastMouseX = 0;
let lastMouseY = 0;
let idleTimer;

function setMood(mood) {
  let bg = "", msg = "";

  switch(mood) {
    case "calm":
      bg = "linear-gradient(135deg, #89f7fe, #66a6ff)";
      msg = "Calm 😌, keep typing smoothly!";
      break;
    case "stressed":
      bg = "linear-gradient(135deg, #f857a6, #ff5858)";
      msg = "Stressed 😵! Take a deep breath!";
      break;
    case "angry":
      bg = "linear-gradient(135deg, #ff4e50, #f9d423)";
      msg = "Angry 😡, chill bro!";
      break;
    case "bored":
      bg = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
      msg = "Bored 😴, maybe scroll some memes!";
      break;
  }

  document.body.style.background = bg;
  moodDisplay.textContent = msg;
}

// --- Typing speed detection (smoothed)
typingArea.addEventListener("keydown", () => {
  const now = Date.now();
  keyTimes.push(now);

  // Keep last 5 key times
  if(keyTimes.length > 5) keyTimes.shift();

  // Calculate avg interval between last keys
  const avgDiff = keyTimes.length > 1
    ? (keyTimes[keyTimes.length-1] - keyTimes[0]) / (keyTimes.length-1)
    : 0;

  // Only trigger if user is typing fast
  if(avgDiff < 150) setMood("stressed");
  else if(avgDiff >= 150) setMood("calm");

  resetIdle(); // reset idle timer
});

// --- Mouse movement detection
document.addEventListener("mousemove", e => {
  const dx = Math.abs(e.clientX - lastMouseX);
  const dy = Math.abs(e.clientY - lastMouseY);
  if(dx + dy > 50) setMood("angry");

  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
  resetIdle();
});

// --- Idle detection
function resetIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => setMood("bored"), 5000);
}

document.addEventListener("mousemove", resetIdle);
document.addEventListener("keydown", resetIdle);
resetIdle();