import Image from "next/image";

export default function Destinations() {
  return (
    <section className="py-12">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#4B3F2F] mb-8">
          Featured Destinations
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Destination 1 */}
          <div className="bg-[#EADCA6] p-4 rounded-lg shadow-md">
            <Image
              src="/images/paris.jpg"
              alt="Paris"
              width={400}
              height={300}
              className="w-full h-56 object-cover rounded"
            />
            <h3 className="text-xl font-semibold mt-4 text-[#4B3F2F]">Paris</h3>
            <p className="text-[#6B5B3E] mt-2">
              The city of love, lights, and the famous Eiffel Tower.
            </p>
          </div>

          {/* Destination 2 */}
          <div className="bg-[#EADCA6] p-4 rounded-lg shadow-md">
            <Image
              src="/images/maldives.jpg"
              alt="Maldives"
              width={400}
              height={300}
              className="w-full h-56 object-cover rounded"
            />
            <h3 className="text-xl font-semibold mt-4 text-[#4B3F2F]">Maldives</h3>
            <p className="text-[#6B5B3E] mt-2">
              Beautiful beaches and crystal-clear blue waters await you.
            </p>
          </div>

          {/* Destination 3 */}
          <div className="bg-[#EADCA6] p-4 rounded-lg shadow-md">
            <Image
              src="/images/tokyo.jpg"
              alt="Tokyo"
              width={400}
              height={300}
              className="w-full h-56 object-cover rounded"
            />
            <h3 className="text-xl font-semibold mt-4 text-[#4B3F2F]">Tokyo</h3>
            <p className="text-[#6B5B3E] mt-2">
              A perfect blend of modern technology and ancient culture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
