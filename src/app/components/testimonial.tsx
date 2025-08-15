export default function Testimonials() {
  return (
    <div>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            What Our Customers Say
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white shadow-lg rounded-xl p-6 border-t-4 border-[#4C91AD]">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-3">👤</div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    John Doe
                  </h3>
                  <p className="text-sm text-gray-500">Customer</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Amazing service! The team was very professional and my
                experience was smooth from start to finish."
              </p>
              <div className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white shadow-lg rounded-xl p-6 border-t-4 border-[#4C91AD]">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-3">👤</div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    Sarah Smith
                  </h3>
                  <p className="text-sm text-gray-500">Regular Client</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "I love how easy it is to book and the customer support is
                top-notch. Highly recommended!"
              </p>
              <div className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white shadow-lg rounded-xl p-6 border-t-4 border-[#4C91AD]">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-3">👤</div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    David Wilson
                  </h3>
                  <p className="text-sm text-gray-500">Happy Customer</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Excellent experience! Everything was handled smoothly and
                professionally."
              </p>
              <div className="text-yellow-500 text-lg">⭐⭐⭐⭐</div>
            </div>

            {/* Testimonial 4 */}
            <div className="bg-white shadow-lg rounded-xl p-6 border-t-4 border-[#4C91AD]">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-3">👤</div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    Emily Parker
                  </h3>
                  <p className="text-sm text-gray-500">Frequent Traveler</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Booking was so easy and quick! I’m definitely coming back for
                my next trip."
              </p>
              <div className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</div>
            </div>

            {/* Testimonial 5 */}
            <div className="bg-white shadow-lg rounded-xl p-6 border-t-4 border-[#4C91AD]">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-3">👤</div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    Michael Brown
                  </h3>
                  <p className="text-sm text-gray-500">Business Client</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Professional, efficient, and friendly service every single
                time!"
              </p>
              <div className="text-yellow-500 text-lg">⭐⭐⭐⭐</div>
            </div>

            {/* Testimonial 6 */}
            <div className="bg-white shadow-lg rounded-xl p-6 border-t-4 border-[#4C91AD]">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-3">👤</div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    Lisa Johnson
                  </h3>
                  <p className="text-sm text-gray-500">First-time User</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "I was a bit nervous booking for the first time, but it was
                super simple and smooth."
              </p>
              <div className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
