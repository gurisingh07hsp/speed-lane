// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { Users, Cog, Fuel, Search, Filter, Star, Check, Zap, Shield, Clock } from "lucide-react";

// const categories = [
//   { label: "All Cars", count: 24 },
//   { label: "Sedan", count: 8 },
//   { label: "SUV", count: 6 },
//   { label: "Coupe", count: 3 },
//   { label: "Luxury", count: 3 },
//   { label: "Sport", count: 2 },
//   { label: "Minivan", count: 2 },
// ];

// const allCars = [
//   {
//     name: "Velocity GT",
//     badge: "Sedan",
//     seats: "5 Person",
//     transmission: "Manual",
//     fuel: "Petrol",
//     price: 150,
//     rating: 4.8,
//     reviews: 324,
//     features: ["Bluetooth", "GPS Navigation", "Backup Camera", "Cruise Control", "Air Conditioning"],
//   },
//   {
//     name: "Aero Max",
//     badge: "Coupe",
//     seats: "4 Person",
//     transmission: "Automatic",
//     fuel: "Hybrid",
//     price: 180,
//     rating: 4.9,
//     reviews: 218,
//     features: ["Premium Audio", "Leather Seats", "Sunroof", "Heated Seats", "Parking Sensors"],
//   },
//   {
//     name: "Summit X",
//     badge: "SUV",
//     seats: "7 Person",
//     transmission: "Automatic",
//     fuel: "Diesel",
//     price: 200,
//     rating: 4.7,
//     reviews: 412,
//     features: ["4WD/AWD", "Roof Rails", "Third Row Seats", "Tow Hitch", "Apple CarPlay"],
//   },
//   {
//     name: "Phantom V",
//     badge: "Luxury Sedan",
//     seats: "5 Person",
//     transmission: "Automatic",
//     fuel: "Electric",
//     price: 220,
//     rating: 5.0,
//     reviews: 156,
//     features: ["Massage Seats", "Premium Leather", "Ambient Lighting", "Autopilot", "Premium Audio"],
//   },
//   {
//     name: "Thunderbolt ZR",
//     badge: "Sport Car",
//     seats: "2 Person",
//     transmission: "Manual",
//     fuel: "Petrol",
//     price: 250,
//     rating: 4.9,
//     reviews: 89,
//     features: ["Sport Mode", "Carbon Fiber", "Racing Seats", "Performance Exhaust", "Launch Control"],
//   },
//   {
//     name: "Voyager XL",
//     badge: "Minivan",
//     seats: "8 Person",
//     transmission: "Automatic",
//     fuel: "Diesel",
//     price: 170,
//     rating: 4.6,
//     reviews: 287,
//     features: ["Sliding Doors", "DVD Player", "Captain Chairs", "Storage Galore", "Rear Climate"],
//   },
//   {
//     name: "Eco Cruiser",
//     badge: "Sedan",
//     seats: "5 Person",
//     transmission: "Automatic",
//     fuel: "Hybrid",
//     price: 130,
//     rating: 4.5,
//     reviews: 398,
//     features: ["Eco Mode", "Auto Start/Stop", "Regenerative Braking", "Bluetooth", "Touchscreen"],
//   },
//   {
//     name: "Trailblazer Pro",
//     badge: "SUV",
//     seats: "5 Person",
//     transmission: "Automatic",
//     fuel: "Petrol",
//     price: 190,
//     rating: 4.8,
//     reviews: 276,
//     features: ["Off-Road Mode", "Skid Plates", "All-Terrain Tires", "Roof Rack", "Hill Descent"],
//   },
//   {
//     name: "Urbanite Mini",
//     badge: "Sedan",
//     seats: "4 Person",
//     transmission: "Automatic",
//     fuel: "Electric",
//     price: 120,
//     rating: 4.4,
//     reviews: 187,
//     features: ["Fast Charging", "City Mode", "Compact Size", "Auto Park", "Range 350km"],
//   },
//   {
//     name: "Grand Tourer S",
//     badge: "Coupe",
//     seats: "4 Person",
//     transmission: "Automatic",
//     fuel: "Petrol",
//     price: 210,
//     rating: 4.9,
//     reviews: 134,
//     features: ["Sport Suspension", "Paddle Shifters", "Brembo Brakes", "Aero Package", "Sport Exhaust"],
//   },
//   {
//     name: "Family Cruiser",
//     badge: "Minivan",
//     seats: "7 Person",
//     transmission: "Automatic",
//     fuel: "Petrol",
//     price: 160,
//     rating: 4.7,
//     reviews: 445,
//     features: ["Child Seat Ready", "Extra Storage", "Stow & Go Seats", "Rear Entertainment", "Blind Spot"],
//   },
//   {
//     name: "Everest Platinum",
//     badge: "SUV",
//     seats: "7 Person",
//     transmission: "Automatic",
//     fuel: "Hybrid",
//     price: 240,
//     rating: 4.9,
//     reviews: 192,
//     features: ["Panoramic Roof", "Nappa Leather", "Massage Front", "Head-Up Display", "360 Camera"],
//   },
// ];

// const sortOptions = ["Price: Low to High", "Price: High to Low", "Rating: Highest First", "Most Reviewed"];

// const benefits = [
//   {
//     icon: <Zap size={24} className="text-white" />,
//     title: "Instant Confirmation",
//     description: "Book and receive confirmation in seconds.",
//   },
//   {
//     icon: <Shield size={24} className="text-white" />,
//     title: "Free Cancellation",
//     description: "Cancel up to 24h before pickup for free.",
//   },
//   {
//     icon: <Clock size={24} className="text-white" />,
//     title: "24/7 Support",
//     description: "We're always here to help you on the road.",
//   },
// ];

// export const metadata = {
//   title: "Our Cars | Speed Lane Car Rentals",
//   description: "Browse our full fleet of 500+ premium vehicles. From economy cars to luxury SUVs and sports cars, find the perfect ride for your journey.",
// };

// export default function OurCarsPage() {
//   return (
//     <div>
//       <Navbar />

//       {/* Hero Section */}
//       <section className="w-full bg-white px-6 py-14 md:px-10 md:py-16">
//         <div className="mx-auto max-w-7xl">
//           <div className="text-center">
//             <p className="text-sm font-semibold text-blue-600">Our Fleet</p>
//             <h1 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-5xl">
//               Find Your Perfect Ride
//             </h1>
//             <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base">
//               Choose from our diverse collection of 500+ well-maintained vehicles. Whether you need a
//               compact car for the city, a spacious SUV for the family, or a luxury vehicle for a special
//               occasion, we have the perfect match for you.
//             </p>
//           </div>

//           {/* Search Bar */}
//           <div className="mt-10 max-w-5xl mx-auto rounded-md border border-gray-200 bg-white shadow-sm p-4 md:p-6">
//             <div className="grid gap-4 md:grid-cols-4">
//               <div>
//                 <label className="block text-xs font-medium text-gray-500 mb-1">Pickup Location</label>
//                 <div className="relative">
//                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input
//                     type="text"
//                     placeholder="City, Airport..."
//                     className="w-full rounded-md border border-gray-200 pl-9 pr-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-gray-500 mb-1">Pickup Date</label>
//                 <input
//                   type="date"
//                   className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-gray-500 mb-1">Return Date</label>
//                 <input
//                   type="date"
//                   className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
//                 />
//               </div>
//               <div className="flex items-end">
//                 <button className="w-full rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 cursor-pointer flex items-center justify-center gap-2">
//                   <Search size={16} />
//                   Search Cars
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Benefits */}
//           <div className="mt-8 max-w-5xl mx-auto grid gap-4 sm:grid-cols-3">
//             {benefits.map((benefit) => (
//               <div key={benefit.title} className="flex items-center gap-3 justify-center">
//                 <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 shrink-0">
//                   {benefit.icon}
//                 </div>
//                 <div>
//                   <p className="font-semibold text-sm text-gray-900">{benefit.title}</p>
//                   <p className="text-xs text-gray-500">{benefit.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Filter & Cars Grid */}
//       <section className="w-full bg-gray-50 px-6 py-14 md:px-10 md:py-16">
//         <div className="mx-auto max-w-7xl">
//           <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
//             {/* Sidebar Filters */}
//             <aside className="space-y-6">
//               {/* Categories */}
//               <div className="rounded-md bg-white p-6 shadow-sm border border-gray-100">
//                 <div className="flex items-center gap-2 mb-5">
//                   <Filter size={18} className="text-blue-600" />
//                   <h3 className="font-bold text-gray-900">Vehicle Type</h3>
//                 </div>
//                 <div className="space-y-2">
//                   {categories.map((cat, idx) => (
//                     <button
//                       key={cat.label}
//                       className={`w-full flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition cursor-pointer ${
//                         idx === 0
//                           ? "bg-blue-600 text-white"
//                           : "text-gray-700 hover:bg-gray-50"
//                       }`}
//                     >
//                       <span>{cat.label}</span>
//                       <span
//                         className={`text-xs rounded-full px-2 py-0.5 ${
//                           idx === 0 ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-500"
//                         }`}
//                       >
//                         {cat.count}
//                       </span>
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Price Range */}
//               <div className="rounded-md bg-white p-6 shadow-sm border border-gray-100">
//                 <h3 className="font-bold text-gray-900 mb-5">Price Range</h3>
//                 <div className="space-y-4">
//                   <div className="space-y-2">
//                     <div className="flex items-center justify-between text-sm">
//                       <span className="text-gray-500">Min: $100</span>
//                       <span className="text-gray-500">Max: $300</span>
//                     </div>
//                     <input
//                       type="range"
//                       min="100"
//                       max="300"
//                       defaultValue="300"
//                       className="w-full accent-blue-600"
//                     />
//                   </div>
//                   <div className="grid grid-cols-2 gap-2 pt-2">
//                     <div>
//                       <label className="text-xs text-gray-500">Min ($)</label>
//                       <input
//                         type="number"
//                         defaultValue={100}
//                         className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-xs text-gray-500">Max ($)</label>
//                       <input
//                         type="number"
//                         defaultValue={300}
//                         className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Transmission */}
//               <div className="rounded-md bg-white p-6 shadow-sm border border-gray-100">
//                 <h3 className="font-bold text-gray-900 mb-5">Transmission</h3>
//                 <div className="space-y-3">
//                   {[
//                     { label: "Automatic", count: 18, checked: true },
//                     { label: "Manual", count: 6, checked: true },
//                   ].map((opt) => (
//                     <label key={opt.label} className="flex items-center justify-between cursor-pointer">
//                       <div className="flex items-center gap-3">
//                         <input
//                           type="checkbox"
//                           defaultChecked={opt.checked}
//                           className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
//                         />
//                         <span className="text-sm text-gray-700">{opt.label}</span>
//                       </div>
//                       <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">
//                         {opt.count}
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               {/* Fuel Type */}
//               <div className="rounded-md bg-white p-6 shadow-sm border border-gray-100">
//                 <h3 className="font-bold text-gray-900 mb-5">Fuel Type</h3>
//                 <div className="space-y-3">
//                   {[
//                     { label: "Petrol", count: 10, checked: true },
//                     { label: "Diesel", count: 5, checked: true },
//                     { label: "Hybrid", count: 5, checked: true },
//                     { label: "Electric", count: 4, checked: true },
//                   ].map((opt) => (
//                     <label key={opt.label} className="flex items-center justify-between cursor-pointer">
//                       <div className="flex items-center gap-3">
//                         <input
//                           type="checkbox"
//                           defaultChecked={opt.checked}
//                           className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
//                         />
//                         <span className="text-sm text-gray-700">{opt.label}</span>
//                       </div>
//                       <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">
//                         {opt.count}
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//                 <button className="mt-6 w-full rounded-md border border-gray-200 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 cursor-pointer">
//                   Clear All Filters
//                 </button>
//               </div>
//             </aside>

//             {/* Main Content */}
//             <div>
//               {/* Sort & Results Count */}
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//                 <p className="text-sm text-gray-600">
//                   Showing <span className="font-semibold text-gray-900">{allCars.length}</span> vehicles
//                 </p>
//                 <div className="flex items-center gap-2">
//                   <label className="text-sm text-gray-600">Sort by:</label>
//                   <select className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100">
//                     {sortOptions.map((opt) => (
//                       <option key={opt}>{opt}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               {/* Cars Grid */}
//               <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
//                 {allCars.map((car) => (
//                   <div
//                     key={car.name}
//                     className="rounded-md bg-white shadow-sm border border-gray-100 overflow-hidden transition hover:shadow-md group"
//                   >
//                     <div className="h-52 w-full bg-gray-300 relative">
//                       <span className="absolute top-3 left-3 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-medium text-white">
//                         {car.badge}
//                       </span>
//                       <div className="absolute top-3 right-3 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 flex items-center gap-1 shadow-sm">
//                         <Star size={12} className="fill-yellow-400 text-yellow-400" />
//                         <span className="text-xs font-semibold text-gray-900">{car.rating}</span>
//                         <span className="text-xs text-gray-400">({car.reviews})</span>
//                       </div>
//                     </div>

//                     <div className="p-5">
//                       <div className="flex items-start justify-between">
//                         <h3 className="text-lg font-bold text-gray-900">{car.name}</h3>
//                       </div>

//                       <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
//                         <span className="flex items-center gap-1">
//                           <Users size={13} />
//                           {car.seats}
//                         </span>
//                         <span className="text-gray-300">|</span>
//                         <span className="flex items-center gap-1">
//                           <Cog size={13} />
//                           {car.transmission}
//                         </span>
//                         <span className="text-gray-300">|</span>
//                         <span className="flex items-center gap-1">
//                           <Fuel size={13} />
//                           {car.fuel}
//                         </span>
//                       </div>

//                       {/* Features */}
//                       <div className="mt-4 grid grid-cols-2 gap-1.5">
//                         {car.features.slice(0, 4).map((f) => (
//                           <div key={f} className="flex items-center gap-1.5 text-xs text-gray-600">
//                             <Check size={12} className="text-blue-600 shrink-0" />
//                             <span className="truncate">{f}</span>
//                           </div>
//                         ))}
//                       </div>

//                       <div className="mt-5 pt-5 border-t border-gray-100 flex items-center justify-between">
//                         <div>
//                           <p className="text-2xl font-extrabold text-blue-600">
//                             ${car.price}
//                             <span className="text-sm font-medium text-gray-500">/Day</span>
//                           </p>
//                         </div>
//                         <button className="rounded-md cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
//                           Book Now
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Pagination */}
//               <div className="mt-12 flex items-center justify-center gap-2">
//                 <button className="w-10 h-10 rounded-md border border-gray-200 bg-white text-gray-600 flex items-center justify-center transition hover:bg-gray-50 cursor-pointer">
//                   ‹
//                 </button>
//                 {[1, 2, 3].map((page) => (
//                   <button
//                     key={page}
//                     className={`w-10 h-10 rounded-md flex items-center justify-center text-sm font-semibold transition cursor-pointer ${
//                       page === 1
//                         ? "bg-blue-600 text-white"
//                         : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
//                     }`}
//                   >
//                     {page}
//                   </button>
//                 ))}
//                 <span className="w-10 h-10 flex items-center justify-center text-gray-400">
//                   ...
//                 </span>
//                 <button className="w-10 h-10 rounded-md border border-gray-200 bg-white text-gray-700 flex items-center justify-center text-sm font-semibold transition hover:bg-gray-50 cursor-pointer">
//                   8
//                 </button>
//                 <button className="w-10 h-10 rounded-md border border-gray-200 bg-white text-gray-600 flex items-center justify-center transition hover:bg-gray-50 cursor-pointer">
//                   ›
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Us for Rental */}
//       <section className="w-full bg-white px-6 py-14 md:px-10 md:py-20">
//         <div className="mx-auto max-w-6xl">
//           <div className="text-center">
//             <p className="text-sm font-semibold text-blue-600">Why Book With Us</p>
//             <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
//               The Smart Choice for Car Rental
//             </h2>
//           </div>

//           <div className="mt-10 grid gap-8 md:grid-cols-3">
//             {[
//               {
//                 title: "No Hidden Fees",
//                 desc: "What you see is what you pay. Transparent pricing with no surprise charges at pickup.",
//               },
//               {
//                 title: "Flexible Pickup",
//                 desc: "Choose from multiple pickup locations including airports, city centers, and hotels.",
//               },
//               {
//                 title: "Well-Maintained Fleet",
//                 desc: "Every car is professionally serviced, cleaned, and safety-checked before every rental.",
//               },
//             ].map((item) => (
//               <div
//                 key={item.title}
//                 className="rounded-md border border-gray-100 bg-gray-50 p-8 text-center"
//               >
//                 <div className="w-14 h-14 mx-auto rounded-full bg-blue-600 flex items-center justify-center">
//                   <Check size={26} className="text-white" />
//                 </div>
//                 <h3 className="mt-5 text-lg font-bold text-gray-900">{item.title}</h3>
//                 <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// }


import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Cog, Fuel, Search, Filter, Star, Check, Zap, Shield, Clock, ChevronDown } from "lucide-react";

const categories = [
  { label: "All Cars", count: 24 },
  { label: "Sedan", count: 8 },
  { label: "SUV", count: 6 },
  { label: "Coupe", count: 3 },
  { label: "Luxury", count: 3 },
  { label: "Sport", count: 2 },
  { label: "Minivan", count: 2 },
];

const allCars = [
  {
    name: "Velocity GT",
    badge: "Sedan",
    seats: "5 Person",
    transmission: "Manual",
    fuel: "Petrol",
    price: 150,
    rating: 4.8,
    reviews: 324,
    features: ["Bluetooth", "GPS Navigation", "Backup Camera", "Cruise Control", "Air Conditioning"],
  },
  {
    name: "Aero Max",
    badge: "Coupe",
    seats: "4 Person",
    transmission: "Automatic",
    fuel: "Hybrid",
    price: 180,
    rating: 4.9,
    reviews: 218,
    features: ["Premium Audio", "Leather Seats", "Sunroof", "Heated Seats", "Parking Sensors"],
  },
  {
    name: "Summit X",
    badge: "SUV",
    seats: "7 Person",
    transmission: "Automatic",
    fuel: "Diesel",
    price: 200,
    rating: 4.7,
    reviews: 412,
    features: ["4WD/AWD", "Roof Rails", "Third Row Seats", "Tow Hitch", "Apple CarPlay"],
  },
  {
    name: "Phantom V",
    badge: "Luxury Sedan",
    seats: "5 Person",
    transmission: "Automatic",
    fuel: "Electric",
    price: 220,
    rating: 5.0,
    reviews: 156,
    features: ["Massage Seats", "Premium Leather", "Ambient Lighting", "Autopilot", "Premium Audio"],
  },
  {
    name: "Thunderbolt ZR",
    badge: "Sport Car",
    seats: "2 Person",
    transmission: "Manual",
    fuel: "Petrol",
    price: 250,
    rating: 4.9,
    reviews: 89,
    features: ["Sport Mode", "Carbon Fiber", "Racing Seats", "Performance Exhaust", "Launch Control"],
  },
  {
    name: "Voyager XL",
    badge: "Minivan",
    seats: "8 Person",
    transmission: "Automatic",
    fuel: "Diesel",
    price: 170,
    rating: 4.6,
    reviews: 287,
    features: ["Sliding Doors", "DVD Player", "Captain Chairs", "Storage Galore", "Rear Climate"],
  },
  {
    name: "Eco Cruiser",
    badge: "Sedan",
    seats: "5 Person",
    transmission: "Automatic",
    fuel: "Hybrid",
    price: 130,
    rating: 4.5,
    reviews: 398,
    features: ["Eco Mode", "Auto Start/Stop", "Regenerative Braking", "Bluetooth", "Touchscreen"],
  },
  {
    name: "Trailblazer Pro",
    badge: "SUV",
    seats: "5 Person",
    transmission: "Automatic",
    fuel: "Petrol",
    price: 190,
    rating: 4.8,
    reviews: 276,
    features: ["Off-Road Mode", "Skid Plates", "All-Terrain Tires", "Roof Rack", "Hill Descent"],
  },
  {
    name: "Urbanite Mini",
    badge: "Sedan",
    seats: "4 Person",
    transmission: "Automatic",
    fuel: "Electric",
    price: 120,
    rating: 4.4,
    reviews: 187,
    features: ["Fast Charging", "City Mode", "Compact Size", "Auto Park", "Range 350km"],
  },
  {
    name: "Grand Tourer S",
    badge: "Coupe",
    seats: "4 Person",
    transmission: "Automatic",
    fuel: "Petrol",
    price: 210,
    rating: 4.9,
    reviews: 134,
    features: ["Sport Suspension", "Paddle Shifters", "Brembo Brakes", "Aero Package", "Sport Exhaust"],
  },
  {
    name: "Family Cruiser",
    badge: "Minivan",
    seats: "7 Person",
    transmission: "Automatic",
    fuel: "Petrol",
    price: 160,
    rating: 4.7,
    reviews: 445,
    features: ["Child Seat Ready", "Extra Storage", "Stow & Go Seats", "Rear Entertainment", "Blind Spot"],
  },
  {
    name: "Everest Platinum",
    badge: "SUV",
    seats: "7 Person",
    transmission: "Automatic",
    fuel: "Hybrid",
    price: 240,
    rating: 4.9,
    reviews: 192,
    features: ["Panoramic Roof", "Nappa Leather", "Massage Front", "Head-Up Display", "360 Camera"],
  },
];

const sortOptions = ["Price: Low to High", "Price: High to Low", "Rating: Highest First", "Most Reviewed"];

const benefits = [
  {
    icon: <Zap size={24} className="text-white" />,
    title: "Instant Confirmation",
    description: "Book and receive confirmation in seconds.",
  },
  {
    icon: <Shield size={24} className="text-white" />,
    title: "Free Cancellation",
    description: "Cancel up to 24h before pickup for free.",
  },
  {
    icon: <Clock size={24} className="text-white" />,
    title: "24/7 Support",
    description: "We're always here to help you on the road.",
  },
];

const mobileFilters = [
  { label: "Vehicle Type", options: categories.map((c) => c.label) },
  { label: "Price Range", options: ["$100 - $150", "$150 - $200", "$200 - $250", "$250+"] },
  { label: "Transmission", options: ["Automatic", "Manual"] },
  { label: "Fuel Type", options: ["Petrol", "Diesel", "Hybrid", "Electric"] },
];

export const metadata = {
  title: "Our Cars | Speed Lane Car Rentals",
  description: "Browse our full fleet of 500+ premium vehicles. From economy cars to luxury SUVs and sports cars, find the perfect ride for your journey.",
};

export default function OurCarsPage() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">Our Fleet</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-5xl">
              Find Your Perfect Ride
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base">
              Choose from our diverse collection of 500+ well-maintained vehicles. Whether you need a
              compact car for the city, a spacious SUV for the family, or a luxury vehicle for a special
              occasion, we have the perfect match for you.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-10 max-w-5xl mx-auto rounded-md border border-gray-200 bg-white shadow-sm p-4 md:p-6">
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Pickup Location</label>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City, Airport..."
                    className="w-full rounded-md border border-gray-200 pl-9 pr-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Pickup Date</label>
                <input
                  type="date"
                  className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Return Date</label>
                <input
                  type="date"
                  className="w-full rounded-md border border-gray-200 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div className="flex items-end">
                <button className="w-full rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 cursor-pointer flex items-center justify-center gap-2">
                  <Search size={16} />
                  Search Cars
                </button>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="mt-8 max-w-5xl mx-auto grid gap-4 sm:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-center gap-3 justify-center">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">{benefit.title}</p>
                  <p className="text-xs text-gray-500">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Cars Grid */}
      <section className="w-full bg-gray-50 px-6 py-14 md:px-10 md:py-16">
        <div className="mx-auto max-w-7xl">
          {/* Mobile Filters - horizontal scrollable dropdowns */}
          <div className="mb-6 lg:hidden">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-blue-600" />
                <span className="text-sm font-bold text-gray-900">Filters</span>
              </div>
              <button className="cursor-pointer text-xs font-semibold text-blue-600">Clear All</button>
            </div>
            <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden">
              {mobileFilters.map((filter) => (
                <div key={filter.label} className="relative shrink-0">
                  <select
                    defaultValue=""
                    className="cursor-pointer appearance-none whitespace-nowrap rounded-full border border-gray-200 bg-white py-2 pl-4 pr-8 text-xs font-medium text-gray-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="" disabled>
                      {filter.label}
                    </option>
                    {filter.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            {/* Sidebar Filters */}
            <aside className="hidden space-y-6 lg:block">
              {/* Categories */}
              <div className="rounded-md bg-white p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-5">
                  <Filter size={18} className="text-blue-600" />
                  <h3 className="font-bold text-gray-900">Vehicle Type</h3>
                </div>
                <div className="space-y-2">
                  {categories.map((cat, idx) => (
                    <button
                      key={cat.label}
                      className={`w-full flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition cursor-pointer ${
                        idx === 0
                          ? "bg-blue-600 text-white"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`text-xs rounded-full px-2 py-0.5 ${
                          idx === 0 ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="rounded-md bg-white p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-5">Price Range</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Min: $100</span>
                      <span className="text-gray-500">Max: $300</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="300"
                      defaultValue="300"
                      className="w-full accent-blue-600"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div>
                      <label className="text-xs text-gray-500">Min ($)</label>
                      <input
                        type="number"
                        defaultValue={100}
                        className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">Max ($)</label>
                      <input
                        type="number"
                        defaultValue={300}
                        className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Transmission */}
              <div className="rounded-md bg-white p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-5">Transmission</h3>
                <div className="space-y-3">
                  {[
                    { label: "Automatic", count: 18, checked: true },
                    { label: "Manual", count: 6, checked: true },
                  ].map((opt) => (
                    <label key={opt.label} className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          defaultChecked={opt.checked}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{opt.label}</span>
                      </div>
                      <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">
                        {opt.count}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Fuel Type */}
              <div className="rounded-md bg-white p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-5">Fuel Type</h3>
                <div className="space-y-3">
                  {[
                    { label: "Petrol", count: 10, checked: true },
                    { label: "Diesel", count: 5, checked: true },
                    { label: "Hybrid", count: 5, checked: true },
                    { label: "Electric", count: 4, checked: true },
                  ].map((opt) => (
                    <label key={opt.label} className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          defaultChecked={opt.checked}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{opt.label}</span>
                      </div>
                      <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">
                        {opt.count}
                      </span>
                    </label>
                  ))}
                </div>
                <button className="mt-6 w-full rounded-md border border-gray-200 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 cursor-pointer">
                  Clear All Filters
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div>
              {/* Sort & Results Count */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <p className="text-sm text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{allCars.length}</span> vehicles
                </p>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-600">Sort by:</label>
                  <select className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100">
                    {sortOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Cars Grid */}
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {allCars.map((car) => (
                  <div
                    key={car.name}
                    className="rounded-md bg-white shadow-sm border border-gray-100 overflow-hidden transition hover:shadow-md group"
                  >
                    <div className="h-52 w-full bg-gray-300 relative">
                      <span className="absolute top-3 left-3 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-medium text-white">
                        {car.badge}
                      </span>
                      <div className="absolute top-3 right-3 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 flex items-center gap-1 shadow-sm">
                        <Star size={12} className="fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-semibold text-gray-900">{car.rating}</span>
                        <span className="text-xs text-gray-400">({car.reviews})</span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg font-bold text-gray-900">{car.name}</h3>
                      </div>

                      <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Users size={13} />
                          {car.seats}
                        </span>
                        <span className="text-gray-300">|</span>
                        <span className="flex items-center gap-1">
                          <Cog size={13} />
                          {car.transmission}
                        </span>
                        <span className="text-gray-300">|</span>
                        <span className="flex items-center gap-1">
                          <Fuel size={13} />
                          {car.fuel}
                        </span>
                      </div>

                      {/* Features */}
                      <div className="mt-4 grid grid-cols-2 gap-1.5">
                        {car.features.slice(0, 4).map((f) => (
                          <div key={f} className="flex items-center gap-1.5 text-xs text-gray-600">
                            <Check size={12} className="text-blue-600 shrink-0" />
                            <span className="truncate">{f}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 pt-5 border-t border-gray-100 flex items-center justify-between">
                        <div>
                          <p className="text-2xl font-extrabold text-blue-600">
                            ${car.price}
                            <span className="text-sm font-medium text-gray-500">/Day</span>
                          </p>
                        </div>
                        <button className="rounded-md cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-12 flex items-center justify-center gap-2">
                <button className="w-10 h-10 rounded-md border border-gray-200 bg-white text-gray-600 flex items-center justify-center transition hover:bg-gray-50 cursor-pointer">
                  ‹
                </button>
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    className={`w-10 h-10 rounded-md flex items-center justify-center text-sm font-semibold transition cursor-pointer ${
                      page === 1
                        ? "bg-blue-600 text-white"
                        : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <span className="w-10 h-10 flex items-center justify-center text-gray-400">
                  ...
                </span>
                <button className="w-10 h-10 rounded-md border border-gray-200 bg-white text-gray-700 flex items-center justify-center text-sm font-semibold transition hover:bg-gray-50 cursor-pointer">
                  8
                </button>
                <button className="w-10 h-10 rounded-md border border-gray-200 bg-white text-gray-600 flex items-center justify-center transition hover:bg-gray-50 cursor-pointer">
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us for Rental */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">Why Book With Us</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
              The Smart Choice for Car Rental
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "No Hidden Fees",
                desc: "What you see is what you pay. Transparent pricing with no surprise charges at pickup.",
              },
              {
                title: "Flexible Pickup",
                desc: "Choose from multiple pickup locations including airports, city centers, and hotels.",
              },
              {
                title: "Well-Maintained Fleet",
                desc: "Every car is professionally serviced, cleaned, and safety-checked before every rental.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-md border border-gray-100 bg-gray-50 p-8 text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-blue-600 flex items-center justify-center">
                  <Check size={26} className="text-white" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
