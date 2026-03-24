import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const SubscribeSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      toast.error("Please enter an email.");
      return;
    }
    setLoading(true);
    const toastId = toast.loading("Subscribing...");

    try {
      const res = await axios.post(
        "https://quickcart-backend-1-ns7p.onrender.com/api/subscriptions",
        { email: trimmedEmail },
        {
          headers: {
            "Content-Type": "application/json",
          },
          // optional: timeout to avoid hanging forever
          timeout: 1500,
        },
      );
      toast.success( res?.data?.message || "Subscribed successfully!", {
        id: toastId,
        });
       console.log(toast.message);
      setEmail("");
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong. Please try again.";

      toast.error(message, { id: toastId });
      console.error("Subscribe error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
          Subscribe now &amp; get 20% off
        </h2>

        <p className="mt-4 text-slate-500 text-base sm:text-lg">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="mt-8 flex flex-col sm:flex-row w-full rounded-md overflow-hidden border border-slate-300 shadow-sm"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email id"
            className="flex-1 px-4 py-3 text-base text-slate-700 outline-none placeholder-slate-400"
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-orange-600 hover:bg-orange-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-base px-6 py-3 whitespace-nowrap"
          >
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default SubscribeSection;