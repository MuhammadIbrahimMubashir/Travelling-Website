import Navbar from "../components/navbar";
import Link from "next/link";

export default function AboutUS() {
  return (
    <div className="bg-gradient-to-br from-[#B1F0F7] to-[#81BFDA] min-h-screen max-w-screen">
      {/*Header*/}
      <div>
        <Navbar />
      </div>
      <div>
        <section className="text-gray-800 py-16">
          <div className="container mx-auto px-6 md:px-12">
            <h2 className="text-4xl font-bold text-center mb-6 border-b-4 border-[#5D9EBC] inline-block pb-2">
              About Our Company
            </h2>

            <div className="mt-8 flex flex-col md:flex-row items-center md:space-x-12">
              {/* Left Side - Image */}
              <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                  alt="Travel"
                  className="rounded-xl shadow-lg border-4 border-white"
                />
              </div>

              {/* Right Side - Text */}
              <div className="md:w-1/2 text-center md:text-left">
                <p className="text-lg mb-6 leading-relaxed">
                  At{" "}
                  <span className="font-semibold text-[#2C5777]">
                    WanderWorld Travels
                  </span>
                  , we specialize in creating unforgettable travel experiences.
                  Our team is passionate about exploring the world and helping
                  you do the same — whether it's a relaxing beach holiday, a
                  thrilling adventure, or a cultural city tour.
                </p>

                <p className="mb-6 leading-relaxed">
                  Founded in 2020, our mission is to make traveling simple,
                  affordable, and full of memories. We partner with trusted
                  guides, hotels, and transport services to ensure your journey
                  is safe and enjoyable from start to finish.
                </p>

                <p className="leading-relaxed font-medium">
                  Let us be your guide to the world — your dream destination is
                  just a trip away!
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div>
        <section className="text-gray-800 py-16">
          <div className="container mx-auto px-6 md:px-12">
            <h2 className="text-4xl font-bold text-center mb-12 border-b-4 border-[#5D9EBC] inline-block pb-2">
              Meet Our Team
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {/* Team Member 1 */}
              <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">🧭</div>
                <h3 className="text-xl font-semibold mb-2">Alex Johnson</h3>
                <p className="text-gray-600">
                  Founder & CEO — Loves exploring hidden travel gems worldwide.
                </p>
              </div>

              {/* Team Member 2 */}
              <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">🌍</div>
                <h3 className="text-xl font-semibold mb-2">Sophia Lee</h3>
                <p className="text-gray-600">
                  Head of Travel Planning — Expert in creating perfect
                  itineraries.
                </p>
              </div>

              {/* Team Member 3 */}
              <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">✈️</div>
                <h3 className="text-xl font-semibold mb-2">Michael Chen</h3>
                <p className="text-gray-600">
                  Marketing Lead — Always seeking the next big travel trend.
                </p>
              </div>

              {/* Team Member 4 */}
              <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">🏖️</div>
                <h3 className="text-xl font-semibold mb-2">Emma Davis</h3>
                <p className="text-gray-600">
                  Customer Experience — Making sure every journey is memorable.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div>
        <section className="text-gray-800 py-16">
          <div className="container mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl font-bold mb-8 border-b-4 border-[#5D9EBC] inline-block pb-2">
              Our Mission & Vision
            </h2>

            <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-8 hover:scale-105 transition-transform">
              {/* Mission */}
              <h3 className="text-2xl font-semibold mb-4">🌟 Our Mission</h3>
              <p className="text-gray-700 mb-8">
                To inspire and enable people to explore the world with ease,
                comfort, and joy. We aim to create unforgettable travel
                experiences that connect cultures, build friendships, and leave
                lasting memories.
              </p>

              {/* Vision */}
              <h3 className="text-2xl font-semibold mb-4">🌏 Our Vision</h3>
              <p className="text-gray-700">
                To become the most trusted travel partner globally, known for
                our dedication to quality, personalized service, and making
                dream destinations accessible for everyone.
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
