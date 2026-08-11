import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Lock, Eye, FileText, Users, Cookie, Mail } from "lucide-react";

const sections = [
  {
    number: "01",
    title: "Information We Collect",
    content: `We collect information you provide directly to us, such as when you create an account, make a reservation, or communicate with our customer support team. This includes your name, email address, phone number, driver's license information, and payment details. We also automatically collect certain information when you visit our website, including your IP address, browser type, device information, and browsing behavior through cookies and similar tracking technologies.`,
  },
  {
    number: "02",
    title: "How We Use Your Information",
    content: `We use the information we collect to provide, maintain, and improve our services. This includes processing your rental reservations, sending booking confirmations and reminders, processing payments, and providing customer support. We may also use your information to send you promotional emails about special offers or new services, though you can opt out of these communications at any time. Additionally, we use data to analyze website performance and ensure the security of our systems.`,
  },
  {
    number: "03",
    title: "Information Sharing & Disclosure",
    content: `We do not sell your personal information to third parties. We may share your information with trusted service providers who assist us in operating our business, such as payment processors, insurance providers, and IT service providers. These partners are contractually obligated to protect your information and use it only for the purposes we specify. We may also disclose information when required by law, to protect our rights, or in connection with a business transaction such as a merger or acquisition.`,
  },
  {
    number: "04",
    title: "Data Security",
    content: `We take the security of your personal information seriously. We implement industry-standard security measures including SSL encryption for data transmission, secure payment processing, and regular security audits. Access to your personal information is restricted to authorized personnel only, and all our employees are trained on data protection practices. While no method of transmission over the internet is 100% secure, we work hard to protect your information.`,
  },
  {
    number: "05",
    title: "Your Privacy Rights",
    content: `You have several rights regarding your personal information. You can access, update, or correct your personal information by logging into your account or contacting our support team. You may also request deletion of your personal information, though certain data may be retained as required by law or for legitimate business purposes. If you wish to opt out of marketing communications, you can use the unsubscribe link in our emails or contact us directly.`,
  },
  {
    number: "06",
    title: "Cookies & Tracking",
    content: `We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. Essential cookies are required for basic website functionality and cannot be disabled. Analytical cookies help us understand how visitors use our site, while marketing cookies enable targeted advertising. You can manage your cookie preferences through your browser settings, though disabling cookies may affect some features of our website.`,
  },
  {
    number: "07",
    title: "Children's Privacy",
    content: `Our services are intended for use by individuals who are at least 18 years old or the minimum age required to enter into a legal contract in their jurisdiction. We do not knowingly collect or solicit personal information from children under the age of 13. If we become aware that we have inadvertently collected personal information from a child under 13, we will take immediate steps to delete that information from our records.`,
  },
  {
    number: "08",
    title: "Changes to This Policy",
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. When we make changes, we will revise the "Last Updated" date at the top of this page and notify you of significant changes through a prominent notice on our website or by sending you an email. We encourage you to review this policy periodically to stay informed about how we protect your information.`,
  },
];

const policyFeatures = [
  {
    icon: <Shield size={28} className="text-white" />,
    title: "Secure by Design",
    description: "Your data is protected with enterprise-grade encryption.",
  },
  {
    icon: <Lock size={28} className="text-white" />,
    title: "No Data Selling",
    description: "We never sell your personal information to third parties.",
  },
  {
    icon: <Eye size={28} className="text-white" />,
    title: "Transparent Practices",
    description: "Clear information about how we collect and use your data.",
  },
  {
    icon: <Users size={28} className="text-white" />,
    title: "User Controlled",
    description: "You control what data you share and can update preferences anytime.",
  },
];

export const metadata = {
  title: "Privacy Policy | Speed Lane Car Rentals",
  description: "Read our Privacy Policy to understand how Speed Lane collects, uses, and protects your personal information. Your privacy is our priority.",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">Privacy Policy</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-5xl">
              Your Privacy Matters to Us
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base">
              At Speed Lane, we are committed to protecting the privacy and security of our customers&apos;
              personal information. This policy explains how we collect, use, and safeguard your data
              when you use our services.
            </p>
            <p className="mt-6 text-sm text-gray-500">
              <FileText size={14} className="inline mr-1" />
              Last Updated: August 11, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Features */}
      <section className="w-full bg-gray-50 px-6 py-14 md:px-10 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {policyFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-md bg-white p-6 shadow-sm border border-gray-100 text-center"
              >
                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-blue-600">
                  {feature.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="w-full bg-white px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-blue-600">Detailed Policy</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
              Understanding Our Practices
            </h2>
          </div>

          <div className="space-y-8">
            {sections.map((section) => (
              <div
                key={section.number}
                className="rounded-md border border-gray-200 bg-white p-6 md:p-8 transition hover:shadow-sm"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold text-sm">
                      {section.number}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Summary Table */}
      <section className="w-full bg-gray-50 px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-blue-600">Data Summary</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
              What Data & Why
            </h2>
          </div>

          <div className="overflow-x-auto rounded-md border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left min-w-[600px]">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold">Data Category</th>
                  <th className="px-6 py-4 text-sm font-semibold">Purpose</th>
                  <th className="px-6 py-4 text-sm font-semibold">Retention</th>
                  <th className="px-6 py-4 text-sm font-semibold">Required?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Personal Info</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Account creation, booking</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Duration + 7 years</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-xs font-medium">Required</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Payment Data</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Processing transactions</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Processed, not stored</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-xs font-medium">Required</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Driver License</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Verification & rental</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Rental period + 1 year</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-xs font-medium">Required</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Usage Analytics</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Improve website experience</td>
                  <td className="px-6 py-4 text-sm text-gray-600">24 months</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-gray-100 text-gray-700 px-3 py-1 text-xs font-medium">Optional</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Marketing Prefs</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Promotional communications</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Until opt-out</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-gray-100 text-gray-700 px-3 py-1 text-xs font-medium">Optional</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    <Cookie size={14} className="inline mr-1" /> Cookies
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">Functionality & analytics</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Varies by cookie type</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-medium">Partial</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-4xl rounded-md bg-blue-600 px-6 py-12 md:px-12 md:py-16">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-blue-500">
              <Mail size={28} className="text-white" />
            </div>
            <h2 className="mt-6 text-2xl font-extrabold leading-tight text-white md:text-3xl">
              Questions About Our Privacy Practices?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-blue-100">
              Our privacy team is here to help. Whether you have questions about this policy,
              want to exercise your data rights, or need clarification on any privacy matter,
              we&apos;re just a message away.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button className="rounded-md cursor-pointer bg-white px-8 py-3 text-sm font-semibold text-blue-600 transition hover:bg-gray-50 w-full sm:w-auto">
                Contact Privacy Team
              </button>
              <button className="rounded-md cursor-pointer border border-white bg-transparent px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 w-full sm:w-auto">
                Submit Data Request
              </button>
            </div>
            <div className="mt-8 pt-8 border-t border-blue-500">
              <p className="text-sm text-blue-100">
                Or reach us directly at: <span className="font-medium text-white">privacy@speedlane.com</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
