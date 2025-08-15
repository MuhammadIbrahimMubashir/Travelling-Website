import Navbar from "../components/navbar";
import Link from "next/link";

export default function Policies() {
  return (
    <div className="bg-gradient-to-br from-[#B1F0F7] to-[#81BFDA] min-h-screen max-w-screen">
      {/*Header*/}
      <div>
        <Navbar />
      </div>

      <div>
        <section className="bg-gradient-to-br text-gray-800 py-16">
          <div className="container mx-auto px-6 md:px-12">
            <h2 className="text-4xl font-bold text-center mb-8 border-b-4 border-[#5D9EBC] inline-block pb-2">
              Privacy Policy
            </h2>

            <div className="bg-white shadow-lg rounded-xl p-8 space-y-6">
              <p>
                At <span className="font-semibold">WanderWorld Travels</span>,
                your privacy is important to us. This Privacy Policy explains
                how we collect, use, and protect your information when you use
                our services.
              </p>

              <h3 className="text-2xl font-semibold">
                1. Information We Collect
              </h3>
              <p>
                We may collect personal details such as your name, email
                address, contact number, and travel preferences to provide you
                with the best service possible.
              </p>

              <h3 className="text-2xl font-semibold">
                2. How We Use Your Information
              </h3>
              <p>
                Your information is used solely for booking arrangements,
                sending travel updates, and improving your travel experience.
              </p>

              <h3 className="text-2xl font-semibold">3. Data Protection</h3>
              <p>
                We use secure technologies to protect your personal data and
                never share it with third parties without your consent.
              </p>

              <h3 className="text-2xl font-semibold">
                4. Changes to This Policy
              </h3>
              <p>
                We may update our Privacy Policy from time to time. Any changes
                will be posted on this page with the updated date.
              </p>

              <p>
                If you have any questions, feel free to contact us at
                <span className="font-semibold"> info@wanderworld.com</span>.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div>
        <section className="text-gray-800 py-16">
          <div className="container mx-auto px-6 md:px-12">
            <h2 className="text-4xl font-bold text-center mb-8 border-b-4 border-[#5D9EBC] inline-block pb-2">
              Terms & Conditions
            </h2>

            <div className="bg-white shadow-lg rounded-xl p-8 space-y-6">
              <p>
                Welcome to{" "}
                <span className="font-semibold">WanderWorld Travels</span>. By
                using our website and services, you agree to follow the terms
                and conditions stated below.
              </p>

              <h3 className="text-2xl font-semibold">1. Booking & Payments</h3>
              <p>
                All bookings must be confirmed with full or partial payment.
                Prices are subject to change without notice until payment is
                made.
              </p>

              <h3 className="text-2xl font-semibold">
                2. Cancellations & Refunds
              </h3>
              <p>
                Cancellations made within 7 days of the trip may not be eligible
                for a full refund. Refunds, if applicable, will be processed
                within 14 working days.
              </p>

              <h3 className="text-2xl font-semibold">3. Travel Requirements</h3>
              <p>
                Customers are responsible for having valid passports, visas, and
                any other travel documents required by their destination.
              </p>

              <h3 className="text-2xl font-semibold">4. Liability</h3>
              <p>
                We are not responsible for delays, cancellations, or changes
                caused by unforeseen circumstances, including weather, strikes,
                or government actions.
              </p>

              <h3 className="text-2xl font-semibold">5. Changes to Terms</h3>
              <p>
                We reserve the right to update these terms at any time. Updates
                will be posted on this page with the effective date.
              </p>

              <p>
                If you have questions about these terms, please contact us at
                <span className="font-semibold"> info@wanderworld.com</span>.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div>
        <section className="text-gray-800 py-16">
          <div className="container mx-auto px-6 md:px-12">
            <h2 className="text-4xl font-bold text-center mb-8 border-b-4 border-[#5D9EBC] inline-block pb-2">
              Cookie Policy
            </h2>

            <div className="bg-white shadow-lg rounded-xl p-8 space-y-6">
              <p>
                At <span className="font-semibold">WanderWorld Travels</span>,
                we use cookies to improve your browsing experience, personalize
                content, and analyze website traffic.
              </p>

              <h3 className="text-2xl font-semibold">1. What Are Cookies?</h3>
              <p>
                Cookies are small text files placed on your device to help
                websites remember your preferences and improve your online
                experience.
              </p>

              <h3 className="text-2xl font-semibold">2. How We Use Cookies</h3>
              <p>
                We use cookies to remember your settings, track website
                performance, and provide relevant travel recommendations.
              </p>

              <h3 className="text-2xl font-semibold">3. Managing Cookies</h3>
              <p>
                You can choose to disable cookies through your browser settings,
                but this may affect certain website features.
              </p>

              <h3 className="text-2xl font-semibold">4. Third-Party Cookies</h3>
              <p>
                Some cookies may be placed by third-party services like
                analytics tools or social media platforms.
              </p>

              <p>
                For more details, contact us at
                <span className="font-semibold"> info@wanderworld.com</span>.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-gray-800 text-center p-6">
        <p>&copy; 2025 TravelGo. All rights reserved.</p>
        <div className="space-x-4 mt-2">
          <Link href="#">Facebook</Link>
          <Link href="#">Instagram</Link>
          <Link href="#">Twitter</Link>
        </div>
      </footer>
    </div>
  );
}
