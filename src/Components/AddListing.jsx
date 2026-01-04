import React, { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

const AddListing = () => {
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    location: "",
    description: "",
    image: "",
    date: "",
    email: user?.email || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "category") {
      if (value === "Pets") {
        setFormData((prev) => ({ ...prev, category: value, price: 0 }));
      } else {
        setFormData((prev) => ({ ...prev, category: value, price: "" }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("https://pawmartserver.vercel.app/listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          toast.success("Listing added successfully!");
          setFormData({
            name: "",
            category: "",
            price: "",
            location: "",
            description: "",
            image: "",
            date: "",
            email: user?.email || "",
          });
        } else {
          toast.error("Something went wrong!");
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to save listing!");
      });
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-gradient-to-r from-pink-100 via-purple-100 to-indigo-100 rounded-3xl shadow-2xl border border-pink-200">
      <Toaster position="top-center" reverseOrder={false} />
      <h2 className="text-3xl font-extrabold text-center text-pink-600 mb-8 animate-bounce">
         Add Your Listing 
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Name */}
        <div>
          <label className="block font-bold mb-2 text-pink-700">
            Product / Pet Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter name"
            className="w-full px-4 py-3 rounded-2xl border-2 border-pink-300 focus:ring-2 focus:ring-pink-400 focus:outline-none bg-pink-50 placeholder-pink-300 transition transform hover:scale-105"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block font-bold mb-2 text-purple-700">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-2xl border-2 border-purple-300 focus:ring-2 focus:ring-purple-400 focus:outline-none bg-purple-50 placeholder-purple-300 transition transform hover:scale-105"
          >
            <option value="">Select Category</option>
            <option value="Pets">Pets</option>
            <option value="Dogs">Dogs</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block font-bold mb-2 text-green-700">Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            min="0"
            readOnly={formData.category === "Pets"}
            placeholder="Enter price"
            className={`w-full px-4 py-3 rounded-2xl border-2 border-green-300 focus:ring-2 focus:ring-green-400 focus:outline-none transition transform hover:scale-105 ${
              formData.category === "Pets" ? "bg-gray-100" : "bg-green-50"
            }`}
          />
          {formData.category === "Pets" && (
            <small className="text-gray-600 italic">Price is 0 for Pets</small>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="block font-bold mb-2 text-yellow-700">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            placeholder="Enter location"
            className="w-full px-4 py-3 rounded-2xl border-2 border-yellow-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-yellow-50 transition transform hover:scale-105"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-bold mb-2 text-indigo-700">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            required
            placeholder="Write short description..."
            className="w-full px-4 py-3 rounded-2xl border-2 border-indigo-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none bg-indigo-50 transition transform hover:scale-105"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block font-bold mb-2 text-pink-700">Image (URL)</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
            placeholder="Enter image URL"
            className="w-full px-4 py-3 rounded-2xl border-2 border-pink-300 focus:ring-2 focus:ring-pink-400 focus:outline-none bg-pink-50 transition transform hover:scale-105"
          />
          {formData.image && (
            <img
              src={formData.image}
              alt="Preview"
              className="mt-3 w-40 h-40 object-cover rounded-2xl border-2 border-purple-300 shadow-lg animate-pulse"
            />
          )}
        </div>

        {/* Date */}
        <div>
          <label className="block font-bold mb-2 text-green-700">Date (Pick Up)</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-2xl border-2 border-green-300 focus:ring-2 focus:ring-green-400 focus:outline-none bg-green-50 transition transform hover:scale-105"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-bold mb-2 text-blue-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            readOnly
            className="w-full px-4 py-3 rounded-2xl border-2 border-blue-300 bg-blue-50 text-blue-700 focus:outline-none transition transform hover:scale-105"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-extrabold text-xl hover:scale-110 transition transform shadow-2xl animate-bounce"
        >
           Submit
        </button>
      </form>
    </div>
  );
};

export default AddListing;


