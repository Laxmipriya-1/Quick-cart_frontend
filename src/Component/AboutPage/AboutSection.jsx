import React from "react";

const AboutSection = () => {
  return (
    <div className="w-full">

      {/* ================= ABOUT QUICKCART ================= */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">About QuickCart</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your one-stop destination for a seamless online shopping experience —
            fast, reliable, and built to deliver happiness with every order.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
            <p className="text-gray-600 mb-6">
              QuickCart was founded with a mission to make shopping simpler and faster for everyone.
              Whether you're looking for the latest gadgets, premium electronics, or daily essentials,
              we bring you the best products from trusted brands — all at unbeatable prices.
            </p>

            <h3 className="text-xl font-semibold mb-3">What We Offer</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
              <li>Wide range of high-quality products</li>
              <li>Fast & reliable doorstep delivery</li>
              <li>Secure payment and easy returns</li>
              <li>24/7 customer support</li>
            </ul>

            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition">
              Explore Products →
            </button>
          </div>

          <div className="flex justify-center">
            <img
              src="https://img.freepik.com/premium-vector/digital-nomad-concept-illustration_114360-1082.jpg"
              alt="delivery illustration"
              className="w-80"
            />
          </div>
        </div>
      </section>

      {/* ================= OUR MISSION ================= */}
      <section className="bg-gray-100 py-16 text-center px-6">
        <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
          At <span className="text-orange-500 font-semibold">QuickCart</span>,
          we believe that technology and convenience should go hand in hand.
          Our goal is to empower customers with a seamless and secure shopping
          experience that saves time, money, and effort.
        </p>
      </section>

      {/* ================= OUR ACHIEVEMENTS ================= */}
      <section className="py-16 text-center bg-white">
        <h2 className="text-3xl font-semibold mb-12">Our Achievements</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto px-6">
          <div>
            <h1 className="text-4xl font-bold text-orange-500">50,000+</h1>
            <p className="text-gray-600 mt-3">Happy Customers</p>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-orange-500">1,000+</h1>
            <p className="text-gray-600 mt-3">Products Listed</p>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-orange-500">500+</h1>
            <p className="text-gray-600 mt-3">Verified Sellers</p>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-orange-500">99+%</h1>
            <p className="text-gray-600 mt-3">Customer Satisfaction</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutSection;