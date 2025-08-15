import Link from "next/link";

export default function Contact() {
  return (
    <div className="bg-gradient-to-br from-[#B1F0F7] to-[#81BFDA] min-h-screen max-w-screen">
      {/*Header*/}
      <div>
        <header className="text-gray-800 body-font">
          <div className="container mx-auto flex flex-wrap px-5 p-5 flex-col md:flex-row items-center">
            <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center space-x-4">
              <Link
                href="/"
                className="px-4 py-2 mt-3 rounded-lg bg-[#81BFDA] text-white font-medium transition-all duration-300 hover:bg-[#69a7c3] hover:shadow-lg hover:-translate-y-1"
              >
                Home Page
              </Link>
              <Link
                href="/about"
                className="px-4 py-2 mt-3 rounded-lg bg-[#81BFDA] text-white font-medium transition-all duration-300 hover:bg-[#69a7c3] hover:shadow-lg hover:-translate-y-1"
              >
                About Us Page
              </Link>
              <Link
                href="/policies"
                className="px-4 py-2 mt-3 rounded-lg bg-[#81BFDA] text-white font-medium transition-all duration-300 hover:bg-[#69a7c3] hover:shadow-lg hover:-translate-y-1"
              >
                Policies Page
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 mt-3 rounded-lg bg-[#81BFDA] text-white font-medium transition-all duration-300 hover:bg-[#69a7c3] hover:shadow-lg hover:-translate-y-1"
              >
                Contact Us Page
              </Link>
            </nav>
          </div>
        </header>
      </div>

      <section className="text-gray-800 py-16">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-4xl font-bold text-center mb-8 border-b-4 border-[#5D9EBC] inline-block pb-2">
            Contact Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white shadow-lg rounded-xl p-8">
              <form className="space-y-6">
                <div>
                  <label className="block font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#5D9EBC]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#5D9EBC]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Message</label>
                  <textarea
                    placeholder="Type your message"
                    rows={5}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#5D9EBC]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-[#5D9EBC] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#4a91a8] transition"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Details + Map */}
            <div className="space-y-6">
              <div className="bg-white shadow-lg rounded-xl p-6">
                <h3 className="text-2xl font-semibold mb-4">
                  Our Contact Details
                </h3>
                <p>
                  <span className="font-semibold">Phone:</span> +92 300 1234567
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  info@wanderworld.com
                </p>
                <p>
                  <span className="font-semibold">Address:</span> 123 Main
                  Street, Karachi, Pakistan
                </p>
              </div>

              {/* Google Map */}
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.1398791454763!2d67.00113631500214!3d24.86073498405939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33bcdcf0ed5f7%3A0xcbe8f7bb236a7fcd!2sKarachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1685000000000!5m2!1sen!2s"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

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
