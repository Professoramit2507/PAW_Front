import React, { useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../Context/AuthContext";
import { Link } from "react-router-dom";

const ListingDetails = () => {
  const { user } = useContext(AuthContext);
  const [listings, setListings] = useState([]);
  const [selectedListing, setSelectedListing] = useState(null);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);

  useEffect(() => {
    if (user?.email) {
      fetch(`https://pawmartserver.vercel.app/pets?owner=${user.email}`)
        .then((res) => res.json())
        .then((data) => setListings(data))
        .catch((err) => console.log(err));
    }
  }, [user]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This listing will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://pawmartserver.vercel.app/pets/${id}`, {
          method: "DELETE",
        })
          .then(() => {
            Swal.fire("Deleted!", "Your listing has been deleted.", "success");
            setListings(listings.filter((listing) => listing._id !== id));
          })
          .catch((err) => console.log(err));
      }
    });
  };

  const handleEdit = (listing) => {
    setSelectedListing(listing);
    setIsUpdateOpen(true);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const updatedListing = {
      name: e.target.name.value,
      category: e.target.category.value,
      location: e.target.location.value,
      price: e.target.price.value,
      description: e.target.description.value,
      image: e.target.image.value,
    };

    fetch(`https://pawmartserver.vercel.app/pets/${selectedListing._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedListing),
    })
      .then((res) => res.json())
      .then((data) => {
        Swal.fire("Updated!", "Your listing has been updated.", "success");
        setListings(
          listings.map((item) =>
            item._id === selectedListing._id ? data : item
          )
        );
        setIsUpdateOpen(false);
        setSelectedListing(null);
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="max-w-7xl mx-auto my-10 px-4">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 animate-text">
        My Listings
      </h1>

      {listings.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You have no listings yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-3xl shadow-xl border border-pink-100">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 text-purple-800">
              <tr>
                <th className="py-3 px-4 text-left">Image</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Category</th>
                <th className="py-3 px-4 text-left">Location</th>
                <th className="py-3 px-4 text-left">Price</th>
                <th className="py-3 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing, idx) => (
                <tr
                  key={listing._id}
                  className={`transition-transform transform hover:scale-105 ${
                    idx % 2 === 0 ? "bg-purple-50" : "bg-pink-50"
                  }`}
                >
                  <td className="py-3 px-4">
                    <img
                      src={listing.image}
                      alt={listing.name}
                      className="w-16 h-16 object-cover rounded-xl border border-purple-200"
                    />
                  </td>
                  <td className="py-3 px-4 font-semibold">{listing.name}</td>
                  <td className="py-3 px-4">{listing.category}</td>
                  <td className="py-3 px-4">{listing.location}</td>
                  <td className="py-3 px-4 text-green-600 font-bold">
                    {listing.price === 0 ? "Free" : `$${listing.price}`}
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(listing)}
                      className="bg-yellow-400 text-white px-4 py-1 rounded-xl font-semibold hover:bg-yellow-500 transition transform hover:scale-105"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(listing._id)}
                      className="bg-red-500 text-white px-4 py-1 rounded-xl font-semibold hover:bg-red-600 transition transform hover:scale-105"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isUpdateOpen && selectedListing && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 relative">
            <h2 className="text-2xl font-bold mb-5 text-center text-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-text">
              Update Listing
            </h2>

            <form onSubmit={handleUpdate} className="space-y-4">
              <input
                type="text"
                name="name"
                defaultValue={selectedListing.name}
                placeholder="Name"
                className="input input-bordered w-full rounded-xl"
                required
              />
              <input
                type="text"
                name="category"
                defaultValue={selectedListing.category}
                placeholder="Category"
                className="input input-bordered w-full rounded-xl"
                required
              />
              <input
                type="text"
                name="location"
                defaultValue={selectedListing.location}
                placeholder="Location"
                className="input input-bordered w-full rounded-xl"
                required
              />
              <input
                type="number"
                name="price"
                defaultValue={selectedListing.price}
                placeholder="Price"
                min="0"
                className="input input-bordered w-full rounded-xl"
                required
              />
              <input
                type="text"
                name="image"
                defaultValue={selectedListing.image}
                placeholder="Image URL"
                className="input input-bordered w-full rounded-xl"
                required
              />
              <textarea
                name="description"
                defaultValue={selectedListing.description}
                placeholder="Description"
                rows="3"
                className="textarea textarea-bordered w-full rounded-xl"
              ></textarea>

              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsUpdateOpen(false)}
                  className="btn btn-outline border-blue-400 text-blue-600 hover:bg-blue-50 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl hover:scale-105 transition-transform border-none"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListingDetails;

