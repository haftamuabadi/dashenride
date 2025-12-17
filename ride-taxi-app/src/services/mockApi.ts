import { Driver } from '../types/Driver';


const drivers: Driver[] = [
{ id: 1, name: 'Ali', car: 'Toyota Prius', eta: 3, location: { lat: 9.0216, lng: 38.7468 } },
{ id: 2, name: 'Sara', car: 'Honda Civic', eta: 5, location: { lat: 9.0250, lng: 38.7480 } },
{ id: 3, name: 'Kebede', car: 'Blue Toyota', eta: 7, location: { lat: 9.0190, lng: 38.7450 } },
];


export function getAvailableDrivers(): Driver[] {
return drivers;
}


interface RideRequest {
from: string;
to: string;
}


export async function requestRide({ from, to }: RideRequest) {
await new Promise((res) => setTimeout(res, 600));


const driver = drivers[Math.floor(Math.random() * drivers.length)];


return {
id: Date.now(),
from,
to,
driver,
status: 'assigned' as const,
};
}