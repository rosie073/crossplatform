export const VehicleDashboard = (() => {
  let vehicle = null;
  return {
    setVehicle(v){ vehicle = v; },
    startEngine(){ if (vehicle){ vehicle.engineOn = true; } },
    stopEngine(){ if (vehicle){ vehicle.engineOn = false; vehicle.speed = 0; } },
    accelerate(){ if (vehicle && vehicle.engineOn && vehicle.fuel>0){ vehicle.speed+=10; vehicle.fuel-=5; } },
    brake(){ if (vehicle){ vehicle.speed = Math.max(vehicle.speed-10, 0); } },
    refuel(pct=100){ if (vehicle){ vehicle.fuel = Math.min(vehicle.fuel + pct, 100); } },
    getStatus(){ return vehicle; }
  };
})();
