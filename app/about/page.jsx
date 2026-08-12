import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Clock, Users, Award, Heart, ThumbsUp } from "lucide-react";

const values = [
  {
    icon: <Shield size={32} className="text-white" />,
    title: "Safety First",
    description: "Every vehicle in our fleet undergoes rigorous safety inspections and regular maintenance to ensure your peace of mind on every journey.",
  },
  {
    icon: <Clock size={32} className="text-white" />,
    title: "Always On Time",
    description: "We value your time. Our streamlined booking and pickup process ensures you get on the road quickly, with no unnecessary delays.",
  },
  {
    icon: <Users size={32} className="text-white" />,
    title: "Customer Focused",
    description: "Our dedicated support team is available 24/7 to assist you with any questions or concerns, making your rental experience smooth.",
  },
  {
    icon: <Award size={32} className="text-white" />,
    title: "Quality Assured",
    description: "We maintain the highest standards in vehicle quality, cleanliness, and service excellence to exceed your expectations.",
  },
];

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "500+", label: "Premium Vehicles" },
  { value: "50+", label: "Locations" },
  { value: "15+", label: "Years Experience" },
];

const team = [
  { name: "Michael Chen", role: "Founder & CEO" },
  { name: "Sarah Williams", role: "Operations Director" },
  { name: "David Park", role: "Fleet Manager" },
  { name: "Emma Johnson", role: "Customer Success Lead" },
];

export const metadata = {
  title: "About Us | Speed Lane Car Rentals",
  description: "Learn about Speed Lane - your trusted car rental partner with 15+ years of experience, 500+ premium vehicles, and 10,000+ happy customers.",
};

export default function AboutPage() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">About Speed Lane</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-5xl">
              Your Trusted Partner for Every Journey
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base">
              For over 15 years, Speed Lane has been committed to providing exceptional car rental services.
              Whether you&apos;re traveling for business or leisure, we offer a diverse fleet of well-maintained
              vehicles at competitive prices, backed by outstanding customer service.
            </p>
          </div>

          <div className="mt-10 h-72 w-full rounded-md md:h-150">
            <img src={'/about-hero.jpg'} alt="Hero Image" className="w-full h-full"/>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full bg-blue-600 px-6 py-14 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-extrabold text-white md:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-blue-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100">
                  <Heart size={20} className="text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
                To make car rental accessible, affordable, and worry-free for everyone. We strive to
                provide our customers with the highest quality vehicles, transparent pricing, and
                exceptional service so they can focus on enjoying their journey.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100">
                  <ThumbsUp size={20} className="text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
                To be the most trusted and preferred car rental company, known for our commitment
                to excellence, innovation, and customer satisfaction. We aim to expand our reach
                while maintaining the personal touch that has made us a favorite among travelers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="w-full bg-gray-50 px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">Our Core Values</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
              What Drives Us Every Day
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-md bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-600">
                  {value.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-900">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">Meet Our Team</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
              The People Behind Speed Lane
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-600">
              Our experienced team is dedicated to making your rental experience seamless and enjoyable.
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="h-48 w-full rounded-md bg-gray-300" />
                <h3 className="mt-4 text-lg font-bold text-gray-900">{member.name}</h3>
                <p className="mt-1 text-sm text-blue-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl rounded-md bg-blue-600 px-6 py-12 md:px-12 md:py-16">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:gap-12">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-2xl font-extrabold leading-tight text-white md:text-3xl">
                Ready to Start Your Journey?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100">
                Book your perfect ride today and experience the Speed Lane difference.
                Our fleet is ready, our team is standing by.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="rounded-md cursor-pointer bg-white px-8 py-3 text-sm font-semibold text-blue-600 transition hover:bg-gray-50">
                Browse Our Cars
              </button>
              <button className="rounded-md cursor-pointer border border-white bg-transparent px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
