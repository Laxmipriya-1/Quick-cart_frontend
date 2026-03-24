
import React, { useState } from "react";
import toast from "react-hot-toast";

const ContactPage = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "https://quickcart-backend-1-ns7p.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {

        toast.success(data.message);   // ✅ Toast message

        setFormData({
          name: "",
          email: "",
          message: ""
        });

      } else {
        toast.error("Failed to send message");
      }

    } catch (error) {
      console.error(error);
      toast.error("Server error");
    }

    setLoading(false);
  };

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

          <form className="space-y-4" onSubmit={handleSubmit}>
            
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition"
            >
              {loading ? "Sending..." : "Send Message"}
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
  );
};

export default ContactPage;




