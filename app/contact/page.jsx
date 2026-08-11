import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: <MapPin size={24} className="text-white" />,
    title: "Our Location",
    details: ["123 Main Street, Downtown", "Los Angeles, CA 90001"],
  },
  {
    icon: <Phone size={24} className="text-white" />,
    title: "Phone Number",
    details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
  },
  {
    icon: <Mail size={24} className="text-white" />,
    title: "Email Address",
    details: ["hello@speedlane.com", "support@speedlane.com"],
  },
  {
    icon: <Clock size={24} className="text-white" />,
    title: "Working Hours",
    details: ["Mon - Fri: 8:00 AM - 10:00 PM", "Sat - Sun: 9:00 AM - 8:00 PM"],
  },
];

const faqs = [
  {
    question: "How do I book a car?",
    answer: "You can book a car directly through our website by browsing our fleet, selecting your preferred vehicle, and choosing your rental dates. You can also call our customer support team for assistance.",
  },
  {
    question: "What documents do I need to rent a car?",
    answer: "You will need a valid driver's license held for at least 1 year, a credit card in the driver's name, and a valid ID or passport for international customers.",
  },
  {
    question: "Can I cancel or modify my reservation?",
    answer: "Yes, you can cancel or modify your reservation up to 24 hours before your scheduled pickup time without any cancellation fees. Changes are subject to availability.",
  },
  {
    question: "Is insurance included in the rental?",
    answer: "Basic insurance coverage is included in all our rentals. We also offer additional protection options such as Collision Damage Waiver (CDW) and Personal Accident Insurance for enhanced coverage.",
  },
];

export const metadata = {
  title: "Contact Us | Speed Lane Car Rentals",
  description: "Get in touch with Speed Lane. We're here to help with your car rental needs. Call, email, or visit us at our Los Angeles location.",
};

export default function ContactPage() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">Get In Touch</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-5xl">
              We&apos;re Here to Help You
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base">
              Have questions about our services or need help booking a vehicle? Our friendly team
              is just a message, call, or visit away. We&apos;d love to hear from you!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="w-full px-6 pb-14 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="rounded-md bg-white p-6 shadow-sm border border-gray-100 transition hover:shadow-md"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-600">
                  {info.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-900">{info.title}</h3>
                <div className="mt-3 space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-sm text-gray-600">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="w-full bg-gray-50 px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100">
                  <MessageCircle size={20} className="text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Send Us a Message</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>

              <form className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 transition bg-white">
                    <option>General Inquiry</option>
                    <option>Booking Assistance</option>
                    <option>Rental Extension</option>
                    <option>Feedback / Complaint</option>
                    <option>Partnership Opportunity</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-md cursor-pointer bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Map / Location */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100">
                  <MapPin size={20} className="text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Visit Our Office</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                Come by our office for in-person assistance. We&apos;d be happy to help you find
                the perfect vehicle for your needs.
              </p>

              <div className="mt-8 flex-1 rounded-md bg-gray-300 min-h-[400px] lg:min-h-[500px]" />

              <div className="mt-6 rounded-md bg-white p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900">Speed Lane Headquarters</h3>
                <p className="mt-2 text-sm text-gray-600">
                  123 Main Street, Downtown District<br />
                  Los Angeles, California 90001<br />
                  United States
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="rounded-md cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                    Get Directions
                  </button>
                  <button className="rounded-md cursor-pointer border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50">
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">Frequently Asked Questions</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
              Got Questions? We&apos;ve Got Answers
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-md border border-gray-200 bg-white p-6 transition hover:shadow-sm"
              >
                <h3 className="text-lg font-bold text-gray-900 flex items-start gap-3">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-sm font-bold shrink-0">
                    Q
                  </span>
                  {faq.question}
                </h3>
                <div className="mt-3 ml-11">
                  <p className="text-sm leading-relaxed text-gray-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
