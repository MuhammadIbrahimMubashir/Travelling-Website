import Destinations from "./components/featured";
import Hero from "./components/hero";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/navbar";
import Testimonials from "./components/testimonial";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-[#B1F0F7] to-[#81BFDA] min-h-screen max-w-screen">
      {/*Header*/}
      <div>
        <Navbar />
      </div>
      {/*Hero Section*/}
      <div>
        <Hero />
      </div>
      {/*Featured*/}
      <div>
        <Destinations />
      </div>
      {/*Testimonial*/}
      <div>
        <Testimonials />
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
