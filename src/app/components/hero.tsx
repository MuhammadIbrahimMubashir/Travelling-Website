import Image from "next/image";

export default function Hero() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container mx-auto flex mt-[-70px] py-24 items-center justify-center flex-col">
        <Image
          src="/images/travel.jpg"
          alt="Travel"
          width={1350}
          height={800}
          className="w-full max-w-6xl mb-10 object-cover object-center rounded-lg shadow-lg"
          priority
        />
        <div className="text-center lg:w-2/3 w-full">
          <h1 className="title-font sm:text-5xl text-4xl mb-4 font-bold text-gray-900">
            Explore The World With Us
          </h1>
          <p className="mb-8 leading-relaxed text-gray-700 text-lg">
            Your journey starts here — discover new destinations today!
          </p>
        </div>
      </div>
    </section>
  );
}
