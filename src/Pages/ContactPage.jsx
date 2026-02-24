import React from 'react'

const ContactPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">
          Get in <span className="text-orange-500">Touch</span>
        </h1>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          We'd love to hear from you! Whether you have a question, feedback,
          or just want to say hello — we're always here to help.
        </p>
      </div>

      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
       
        <div className="bg-white rounded-xl shadow p-8">
          <h2 className="text-xl font-semibold mb-6">Send us a Message</h2>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message here..."
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        
        <div className="space-y-6">
          
          <div className="bg-white rounded-xl shadow p-8">
            <h2 className="text-xl font-semibold mb-4">
              Contact Information
            </h2>

            <div className="space-y-3 text-gray-700">
              <p>📞 +1 234 567 890</p>
              <p>✉️ contact@quickcart.in</p>
              <p>📍 123 QuickCart Street, Bhubaneswar, Odisha, India</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow overflow-hidden">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Bhubaneswar%20Odisha%20India&output=embed"
              className="w-full h-64 border-0"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage