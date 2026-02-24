import React from 'react'

const SubscriptionSection = () => {
  return (
    <div>
      <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Subscribe now & get 20% off
        </h2>

        
        <p className="text-gray-500 mb-10">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>

       
        <div className="flex items-center justify-center">
          <div className="flex w-full max-w-xl shadow-md rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email id"
              className="flex-1 px-4 py-3 outline-none text-gray-700"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 font-medium transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default SubscriptionSection