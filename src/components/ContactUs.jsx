import React, { useState } from "react";
import { Menu } from "lucide-react";
import Navbar from "./Navbar";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [responseMsg, setResponseMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setResponseMsg("All fields are required!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setResponseMsg("Please enter a valid email address!");
      return;
    }

    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.status === 200 || response.ok) {
        setResponseMsg("Form Submitted");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setResponseMsg("Something went wrong. Try again!");
      }
    } catch (error) {
      setResponseMsg("Error: " + error.message);
    }
  };

  return (
    <div className="relative bg-[#FFF7F5] min-h-screen w-full overflow-hidden">
      {/* Header */}

        <Navbar/>

      {/* Background Image */}
      <img
        src="/ContactDesignDown.png"
        alt="Design"
        className="absolute w-[300px] md:w-[400px] top-0 right-0 opacity-80"
      />

      {/* Main Content */}
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 lg:px-24 py-12 gap-12">
        {/* Left Section */}
        <div className="md:w-1/2 text-[#1F1F1F] leading-relaxed text-base md:text-lg font-light font-[instrument-sans]">
          Whether you have an idea, a question, or simply want to explore how V can
          work together, we’re just a message away. Let’s catch up over coffee.
          Great stories always begin with a good conversation.
          <img src="/ContactDesignUp.png" className="absolute left-0 bottom-0 w-[300px] opacity-80"></img>
        </div>

        {/* Right Section - Form */}
        <div className="md:w-1/2 w-full max-w-md rounded-2xl p-2 sm:p-8 z-10">
          <h2 className="text-xl  text-center  text-[#757575] font-[instrument-sans]">
            Join The Story
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-1 focus:outline-none focus:border-[#1F1F1F] bg-white"
            />
            <input
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-1 focus:outline-none focus:border-[#1F1F1F] bg-white"
            />
            <input
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-1 focus:outline-none focus:border-[#1F1F1F] bg-white"
            />
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-1 h-28 resize-none focus:outline-none focus:border-[#1F1F1F] bg-white"
            />
            <div className="flex justify-center">
                <button
              type="submit"
              className="bg-[#F15D2B] text-white p-2 rounded-4xl font-medium hover:bg-gray-800 transition w-fit"
            >
              Submit
            </button>
            </div>
          </form>

          <p className="text-center mt-4 text-sm text-green-600">{responseMsg}</p>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
