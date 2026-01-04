import React from "react";

const blogs = [
  {
    id: 1,
    title: "How to Take Care of Your Pet Daily",
    description:
      "Learn simple daily habits that keep your pets healthy, happy, and active.",
    date: "August 10, 2025",
    emoji: "🐶",
  },
  {
    id: 2,
    title: "Best Food Choices for Healthy Pets",
    description:
      "Choosing the right food is important. Here are some tips to pick the best nutrition for your pets.",
    date: "August 15, 2025",
    emoji: "🥗",
  },
  {
    id: 3,
    title: "Fun Toys That Pets Love",
    description:
      "Discover fun and safe toys that help your pets stay playful and stress-free.",
    date: "August 20, 2025",
    emoji: "🧸",
  },
];

const Blog = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 min-h-screen px-6 py-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-4">
            Pawmart Blog
          </h1>
          <p className="text-gray-700 text-lg">
            Tips, guides, and stories for happy and healthy pets 🐾
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300"
            >
              <div className="text-4xl mb-4">{blog.emoji}</div>

              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {blog.title}
              </h2>

              <p className="text-gray-600 mb-4">
                {blog.description}
              </p>

              <p className="text-sm text-gray-400 mb-4">
                {blog.date}
              </p>

              <button className="text-purple-600 font-semibold hover:underline">
                Read More →
              </button>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <div className="text-center mt-16 text-gray-700">
          <p>
            Stay connected with Pawmart for more pet care tips and updates 💜
          </p>
        </div>
      </div>
    </div>
  );
};

export default Blog;
