import Link from "next/link";

export default function Navbar() {
  return (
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
  );
}
