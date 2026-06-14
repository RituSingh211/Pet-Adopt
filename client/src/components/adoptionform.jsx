import { useState } from "react";
import { useLocation } from "react-router-dom";

function AdoptionForm() {
  const location = useLocation();

  // Pet name Pets page se aayega, warna Generic Pet
  const petName = location.state?.petName || "a pet";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    experience: "beginner",
    reason: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Submitted Successfully:", {
      ...formData,
      petName,
    });

    alert(
      `Thank you! Your adoption request for ${petName} has been submitted successfully. ❤️`
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      experience: "beginner",
      reason: "",
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8">

        <h1 className="text-3xl font-bold text-center text-orange-500 mb-2">
          Pet Adoption Form 🐾
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Applying to adopt <span className="font-semibold">{petName}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block font-semibold mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block font-semibold mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                City / State
              </label>

              <input
                type="text"
                name="city"
                placeholder="Delhi"
                value={formData.city}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Previous Pet Experience
            </label>

            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            >
              <option value="beginner">
                First-time pet owner
              </option>

              <option value="intermediate">
                Have owned pets before
              </option>

              <option value="experienced">
                Experienced pet owner
              </option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Why do you want to adopt {petName}?
            </label>

            <textarea
              name="reason"
              rows="4"
              placeholder="Tell us about yourself..."
              value={formData.reason}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold"
          >
            Submit Adoption Application
          </button>

        </form>
      </div>
    </div>
  );
}

export default AdoptionForm;