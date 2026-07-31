import { Users, Cog, Fuel } from "lucide-react";

const cars = [
  {
    name: "Velocity GT",
    badge: "Sedan",
    seats: "5 Person",
    transmission: "Manual",
    fuel: "Petrol",
    price: 150,
  },
  {
    name: "Aero Max",
    badge: "Coupe",
    seats: "4 Person",
    transmission: "Automatic",
    fuel: "Hybrid",
    price: 180,
  },
  {
    name: "Summit X",
    badge: "SUV",
    seats: "7 Person",
    transmission: "Automatic",
    fuel: "Diesel",
    price: 200,
  },
  {
    name: "Phantom V",
    badge: "Luxury Sedan",
    seats: "5 Person",
    transmission: "Automatic",
    fuel: "Electric",
    price: 220,
  },
  {
    name: "Thunderbolt ZR",
    badge: "Sport Car",
    seats: "2 Person",
    transmission: "Manual",
    fuel: "Petrol",
    price: 250,
  },
  {
    name: "Voyager XL",
    badge: "Minivan",
    seats: "8 Person",
    transmission: "Automatic",
    fuel: "Diesel",
    price: 170,
  },
];

export default function CarListingSection() {
  return (
    <section className="w-full bg-white px-6 py-14 md:px-10 mt-20">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-semibold text-blue-600">
            Find Your Perfect Ride
          </p>
          <h2 className="mx-auto mt-2 max-w-2xl text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
            From fuel-efficient economy cars to luxury SUVs.
          </h2>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.name} car={car} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <button className="rounded-md cursor-pointer bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
            View All Car
          </button>
        </div>
      </div>
    </section>
  );
}

function CarCard({ car }) {
  return (
    <div>
      <div className="h-52 w-full rounded-md bg-gray-300" />

      <div className="mt-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-gray-900">{car.name}</h3>
        <span className="rounded-full bg-blue-600 px-3 py-1 text-[11px] font-medium text-white">
          {car.badge}
        </span>
      </div>

      <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <Users size={14} />
          {car.seats}
        </span>
        <span className="text-gray-300">|</span>
        <span className="flex items-center gap-1">
          <Cog size={14} />
          {car.transmission}
        </span>
        <span className="text-gray-300">|</span>
        <span className="flex items-center gap-1">
          <Fuel size={14} />
          {car.fuel}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-2xl font-extrabold text-blue-600">
          ${car.price}
          <span className="text-sm font-medium text-gray-500">/Day</span>
        </p>
        <button className="rounded-md cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
          Book Now
        </button>
      </div>
    </div>
  );
}