export enum VehicleType {
  BICYCLE = "bicycle",
  MOTORCYCLE = "motorcycle",
  CAR = "car"
}


export const getVehicleDisplay = (type: VehicleType): string => {
  const display: { [status: string]: string } = {
    bicycle: "Bike",
    motorcycle: "Moto",
    car: "Carro"
  };
  return display[type];
};


export const getVehicleColor = (status: VehicleType): string => {
    const colors: { [status: string]: string } = {
    bicycle: "#ec720d",
    motorcycle: "#16A34A",
    car:  "#A855F7"
  };
  return colors[status];
};