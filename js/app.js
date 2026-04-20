const canvas = document.getElementById("clockCanvas");
const ctx = canvas.getContext("2d");

const radius = canvas.width / 2;
ctx.translate(radius, radius); // Move origin to center

let isNightMode = false;

// Toggle button for changing form night to day mode
const toggleBtn = document.getElementById("toggleMode");
toggleBtn.addEventListener("click", () => {
  isNightMode = !isNightMode;
  toggleBtn.textContent = isNightMode 
    ? "Switch to Day Mode" 
    : "Switch to Night Mode";
});

// Main animation loop
function animate() {
  drawClock();
  requestAnimationFrame(animate);
}

// Draw entire clock
function drawClock() {
  drawFace();
  drawNumbers();
  drawTime();
}

// this draw the clock face
function drawFace() {
  ctx.beginPath();
  ctx.arc(0, 0, radius - 5, 0, 2 * Math.PI);
  ctx.fillStyle = isNightMode ? "#1e1e1e" : "#ffffff";
  ctx.fill();

  ctx.strokeStyle = isNightMode ? "#ffffff" : "#000000";
  ctx.lineWidth = 4;
  ctx.stroke();
}

// Draw numbers
function drawNumbers() {
  ctx.font = "18px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = isNightMode ? "#ffffff" : "#000000";

  for (let num = 1; num <= 12; num++) {
    let angle = num * Math.PI / 6;
    let x = Math.sin(angle) * (radius - 30);
    let y = -Math.cos(angle) * (radius - 30);
    ctx.fillText(num.toString(), x, y);
  }
}

// Draw hands
function drawTime() {
  const now = new Date();

  let hour = now.getHours();
  let minute = now.getMinutes();
  let second = now.getSeconds();

  // Hour hand
  hour = hour % 12;
  let hourAngle =
    (hour * Math.PI / 6) +
    (minute * Math.PI / (6 * 60)) +
    (second * Math.PI / (360 * 60));

  drawHand(hourAngle, radius * 0.5, 6);

  // Minute hand
  let minuteAngle =
    (minute * Math.PI / 30) +
    (second * Math.PI / (30 * 60));

  drawHand(minuteAngle, radius * 0.75, 4);

  // Second hand
  let secondAngle = second * Math.PI / 30;
  drawHand(secondAngle, radius * 0.85, 2, "red");
}

// Generic hand drawing function
function drawHand(angle, length, width, color = null) {
  ctx.beginPath();
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.strokeStyle = color || (isNightMode ? "#ffffff" : "#000000");

  ctx.moveTo(0, 0);
  ctx.rotate(angle);
  ctx.lineTo(0, -length);
  ctx.stroke();
  ctx.rotate(-angle);
}

// Start the animation
animate();