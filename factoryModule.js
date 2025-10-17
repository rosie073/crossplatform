export function createVehicle(type='vehicle'){
  return { type, speed:0, fuel:100, engineOn:false,
    describe(){ console.log(`This is a ${this.type} vehicle.`); }
  };
}
