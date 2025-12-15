import React from "react";

// 🔹 Top Banner Image
import breadcrumb from "../assets/images/breadcrumb.jpg";

// 🔹 Blog Images
import b1 from "../assets/images/blog1.jpg";
import b2 from "../assets/images/blog2.jpg";
import b3 from "../assets/images/blog3.jpg";
import b4 from "../assets/images/b3.png";
import b5 from "../assets/images/b2.jpg";
import b6 from "../assets/images/blog6.jpg";

// 🔹 Author Images
import a1 from "../assets/images/author1.jpg";
import a2 from "../assets/images/author1.jpg";
import a3 from "../assets/images/author1.jpg";
import a4 from "../assets/images/author1.jpg";
import a5 from "../assets/images/author1.jpg";
import a6 from "../assets/images/author1.jpg";

// 🔹 Blog Data
const blogPosts = [
  {
    title: "Important tips for your favorite car.",
    description: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
    image: b1,
    author: "Lily Anne",
    authorImg: a1,
    date: "October 12, 2018",
  },
  {
    title: "How to maintain your vehicle professionally.",
    description: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
    image: b2,
    author: "Lily Anne",
    authorImg: a2,
    date: "October 12, 2018",
  },
  {
    title: "Simple car safety checks you should do weekly.",
    description: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
    image: b3,
    author: "Lily Anne",
    authorImg: a3,
    date: "October 12, 2018",
  },
  {
    title: "How to choose the right tires for your car.",
    description: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
    image: b4,
    author: "Lily Anne",
    authorImg: a4,
    date: "October 12, 2018",
  },
  {
    title: "Why regular car servicing is important.",
    description: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
    image: b5,
    author: "Lily Anne",
    authorImg: a5,
    date: "October 12, 2018",
  },
  {
    title: "Tips to improve your car's fuel efficiency.",
    description: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
    image: b6,
    author: "Lily Anne",
    authorImg: a6,
    date: "October 12, 2018",
  },
];

const BlogGridPage = () => {
  return (
    <div className="w-full bg-white">

      {/* 🔶 Top Banner Section */}
      <div
        className="relative w-full h-72 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${breadcrumb})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white">
          <h1 className="text-4xl font-bold">Blog Grid</h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-gray-200">Home</span>
            <span>/</span>
            <span className="text-orange-500 font-semibold">Blog Grid</span>
          </div>
        </div>
      </div>

      {/* 🔶 Blog Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
              >
                {/* Image */}
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[220px] object-cover"
                />

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4 hover:text-orange-500 transition">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4">
                    {post.description}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <img
                      src={post.authorImg}
                      alt={post.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <p className="text-sm text-gray-500">
                      By <span className="text-orange-500">{post.author}</span> | {post.date}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default BlogGridPage;
