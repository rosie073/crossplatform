

// ===== Elements =====
const engineLight = document.getElementById("indicatorLight");
const engineText  = document.getElementById("engineText");
const distanceEl  = document.getElementById("distance");
const fuelEl      = document.getElementById("fuel");
const logBox      = document.getElementById("logContainer");
const canvas      = document.getElementById("speedGauge");
const ctx         = canvas.getContext("2d");

// ===== Vehicle state =====
const vehicle = {
  engineOn: false,
  speed: 0,
  fuel: 100,
  distance: 0
};

// ===== Helpers =====
function logActivity(msg){
  const p = document.createElement("p");
  p.textContent = msg;
  logBox.prepend(p);
}

function drawGauge(speed){
  const cx = canvas.width/2, cy = canvas.height/2, r = 90;

  // clear
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // ring
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI*2);
  ctx.strokeStyle = "#00bfff";
  ctx.lineWidth = 7;
  ctx.stroke();

  // needle
  const angle = ((speed % 180) - 90) * Math.PI/180;
  const nx = cx + (r-18)*Math.cos(angle);
  const ny = cy + (r-18)*Math.sin(angle);

  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(nx, ny);
  ctx.strokeStyle = "#ff3b3b";
  ctx.lineWidth = 4;
  ctx.stroke();

  // hub
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI*2);
  ctx.fillStyle = "#00bfff";
  ctx.fill();

  // label
  ctx.fillStyle = "#111113";
  ctx.font = "600 16px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(String(vehicle.speed), cx, cy + r + 18);
}

// ===== Controls =====
document.getElementById("btnStart").addEventListener("click", () => {
  if (!vehicle.engineOn){
    vehicle.engineOn = true;
    engineLight.classList.add("on");
    engineText.textContent = "Engine On";
    logActivity("Engine Started 🔑");
  }
});

document.getElementById("btnStop").addEventListener("click", () => {
  vehicle.engineOn = false;
  engineLight.classList.remove("on");
  engineText.textContent = "Engine Off";
  logActivity("Engine Stopped ❌");
});

document.getElementById("btnAccelerate").addEventListener("click", () => {
  if (!vehicle.engineOn || vehicle.fuel <= 0){
    logActivity("Can't Accelerate – Engine Off / No Fuel ⚠️");
    return;
  }
  vehicle.speed += 10;
  vehicle.fuel  = Math.max(vehicle.fuel - 5, 0);
  vehicle.distance += 0.5;

  fuelEl.textContent     = `Fuel: ${vehicle.fuel.toFixed(1)}%`;
  distanceEl.textContent = `Distance: ${vehicle.distance.toFixed(2)} km`;
  drawGauge(vehicle.speed);
  logActivity(`Accelerated ➕ Speed: ${vehicle.speed} km/h`);
});

document.getElementById("btnBrake").addEventListener("click", () => {
  if (vehicle.speed > 0){
    vehicle.speed = Math.max(vehicle.speed - 10, 0);
    drawGauge(vehicle.speed);
    logActivity("Braking for a Corner 🅱️");
  }
});

document.getElementById("btnRefuel").addEventListener("click", () => {
  vehicle.fuel = Math.min(vehicle.fuel + 20, 100);
  fuelEl.textContent = `Fuel: ${vehicle.fuel.toFixed(1)}%`;
  logActivity("Refueled +20% ⛽");
});


drawGauge(vehicle.speed);
