import { EventEmitter } from './observerModule.js';
import { registerButtonEvent } from './eventModule.js';
import { accelerate, burnFuel } from './compositionModule.js';
import { createVehicle } from './factoryModule.js';
import { VehicleDashboard } from './patternModule.js';

const bus = new EventEmitter();
const car = createVehicle('car');
VehicleDashboard.setVehicle(car);

const engineStatus = document.getElementById('engineStatus');
const speedDisplay = document.getElementById('speedDisplay');
const fuelDisplay  = document.getElementById('fuelDisplay');
const messageArea  = document.getElementById('messageArea');

registerButtonEvent('btnStart',      bus, 'start');
registerButtonEvent('btnStop',       bus, 'stop');
registerButtonEvent('btnAccelerate', bus, 'accelerate');
registerButtonEvent('btnBrake',      bus, 'brake');
registerButtonEvent('btnRefuel',     bus, 'refuel');

bus.on('start', () => {
  VehicleDashboard.startEngine();
  engineStatus.textContent = 'Engine: ON';
  messageArea.textContent = '✅ Engine started successfully!';
  messageArea.style.color = '#28a745';
});

bus.on('stop', () => {
  VehicleDashboard.stopEngine();
  engineStatus.textContent = 'Engine: OFF';
  speedDisplay.textContent = 'Speed: 0 km/h';
  messageArea.textContent = '🛑 Engine stopped.';
  messageArea.style.color = '#e53935';
});

bus.on('accelerate', () => {
  const s = VehicleDashboard.getStatus();
  if (s.engineOn && s.fuel > 0){
    s.speed = accelerate(s.speed);
    s.fuel  = burnFuel(s.fuel);
    speedDisplay.textContent = `Speed: ${s.speed} km/h`;
    fuelDisplay.textContent  = `Fuel: ${s.fuel}%`;
    messageArea.textContent  = '🚗 Accelerating...';
    messageArea.style.color  = '#6a5acd';
    if (s.fuel <= 20){
      fuelDisplay.classList.add('low-fuel');
      messageArea.textContent = '⚠️ Low fuel! Please refuel soon.';
      messageArea.style.color = '#e53935';
    } else fuelDisplay.classList.remove('low-fuel');
  } else {
    messageArea.textContent = '⚠️ Please start the engine or refuel first.';
    messageArea.style.color = '#e53935';
  }
});

bus.on('brake', () => {
  const s = VehicleDashboard.getStatus();
  s.speed = Math.max(s.speed - 10, 0);
  speedDisplay.textContent = `Speed: ${s.speed} km/h`;
  messageArea.textContent = '🅱️ Braking...';
  messageArea.style.color = '#999';
});

bus.on('refuel', () => {
  VehicleDashboard.refuel(20); // +20%
  const s = VehicleDashboard.getStatus();
  fuelDisplay.textContent = `Fuel: ${s.fuel}%`;
  fuelDisplay.classList.remove('low-fuel');
  messageArea.textContent = '⛽ Vehicle refueled +20%';
  messageArea.style.color = '#2196f3';
});
