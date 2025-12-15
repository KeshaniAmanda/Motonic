import React from "react";

import breadcrumb from "../assets/images/breadcrumb.jpg";
import blog1 from "../assets/images/b1.jpg";
import userImg1 from "../assets/images/44.jpg";

import recent1 from "../assets/images/rp1.jpg";
import recent2 from "../assets/images/rp2.jpg";
import recent3 from "../assets/images/rp3.jpg";

import comment1 from "../assets/images/jh.jpg";
import comment2 from "../assets/images/jh1.jpg";
import comment3 from "../assets/images/jh2.jpg";
import comment4 from "../assets/images/jh3.jpg";

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

// BLOG DATA
const blogData = [
  {
    image: blog1,
    author: "Lily Anne",
    authorImg: userImg1,
    date: "October 12, 2018",
    title: "Important tips for your favorite car",
    text1:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form by injected humour. If you are going to use a passage of Lorem Ipsum, be sure there isn't anything embarrassing hidden in the middle of text.",
    highlight:
      "“If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.”",
    text2:
      "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC.",
    text3:
      "Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of ‘de Finibus Bonorum et Malorum’.",
  },
];

// AUTHOR CARD
const BlogAuthor = () => {
  return (
    <div className="w-full mt-10">
      <div className="p-8 rounded-xl shadow-sm flex items-center gap-8 bg-white">
        <img
          src={recent2}
          alt="Author"
          className="w-28 h-28 rounded-full object-cover"
        />

        <div>
          <h3 className="text-2xl font-semibold text-gray-800">Henry Joyes</h3>

          <p className="mt-2 text-gray-600 leading-relaxed max-w-3xl">
            Lorem Ipsum available, but the majority have suffered alteration
            in some form, by injected humour.
          </p>

          <div className="flex items-center gap-5 mt-4 text-xl text-gray-700">
            <FaFacebookF className="cursor-pointer hover:text-blue-600" />
            <FaTwitter className="cursor-pointer hover:text-blue-500" />
            <FaLinkedinIn className="cursor-pointer hover:text-blue-700" />
            <FaInstagram className="cursor-pointer hover:text-pink-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

// POST COMMENT FORM
const PostComment = () => (
  <div className="mt-16">
    <h3 className="text-2xl font-semibold text-gray-800 mb-6">Post Comments</h3>

    <textarea
      className="w-full h-56 p-4 border border-gray-300 rounded-lg bg-gray-50"
      placeholder="Write Your Comments..."
    />

    <input
      type="text"
      className="w-full mt-6 p-4 border border-gray-300 rounded-lg bg-gray-50"
      placeholder="Website"
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <input
        type="text"
        className="p-4 border border-gray-300 rounded-lg bg-gray-50"
        placeholder="Name"
      />
      <input
        type="email"
        className="p-4 border border-gray-300 rounded-lg bg-gray-50"
        placeholder="Email"
      />
    </div>

    <button className="mt-6 bg-orange-400 text-white px-8 py-3 rounded-lg hover:bg-orange-500 transition">
      Post Comment
    </button>
  </div>
);

// COMMENTS SECTION
const CommentsSection = () => {
  const comments = [
    { name: "John Abraham", img: comment1, date: "October 28, 2018", text: "I will give you a complete account of the system." },
    { name: "Lily Watson", img: comment2, date: "October 28, 2018", text: "I will give you a complete account of the system." },
    { name: "John Abraham", img: comment3, date: "October 28, 2018", text: "I will give you a complete account of the system." },
    { name: "John Abraham", img: comment4, date: "October 28, 2018", text: "I will give you a complete account of the system." },
  ];

  return (
    <div className="mt-16 bg-white">
      <h3 className="text-2xl font-semibold mb-6">Comments</h3>

      <div className="space-y-8">
        {comments.map((c, i) => (
          <div key={i} className="rounded-xl p-6 flex gap-5 shadow-sm bg-white">
            <img src={c.img} alt={c.name} className="w-20 h-20 rounded-full" />
            <div>
              <h4 className="text-lg font-semibold text-gray-800">{c.name}</h4>
              <p className="text-sm text-gray-500">{c.date}</p>
              <p className="text-gray-700 mt-2 mb-3">{c.text}</p>

              <button className="px-5 py-2 bg-orange-50 rounded-full text-gray-800 hover:bg-orange-100">
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// MAIN PAGE
const BlogSinglePage = () => {
  return (
    <div className="w-full bg-white">

      {/* TOP BANNER */}
      <div
        className="relative w-full h-72 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${breadcrumb})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white">
          <h1 className="text-4xl font-bold">Latest News</h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-gray-200">Home</span>
            <span>/</span>
            <span className="text-orange-500 font-semibold">Blog</span>
          </div>
        </div>
      </div>

      {/* BODY GRID */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-8 space-y-16">
          {blogData.map((post, i) => (
            <div key={i} className="bg-white rounded-xl shadow p-4">
              <img src={post.image} className="w-full rounded-lg" alt="" />

              <div className="flex items-center gap-3 mt-5">
                <img src={post.authorImg} className="w-10 h-10 rounded-full" />
                <p className="text-gray-700">
                  By{" "}
                  <span className="text-orange-500 font-semibold">
                    {post.author}
                  </span>{" "}
                  | <span className="ml-2">{post.date}</span>
                </p>
              </div>

              <h2 className="text-xl font-bold mt-3">{post.title}</h2>

              <p className="text-gray-600 mt-3">{post.text1}</p>

              <div className="bg-orange-50 p-8 rounded-lg border-l-4 border-orange-500 mt-8 mb-8">
                <p className="text-gray-700 italic text-lg">{post.highlight}</p>
              </div>

              <p className="text-gray-600 mb-4">{post.text2}</p>
              <p className="text-gray-600">{post.text3}</p>
            </div>
          ))}

          {/* TAGS + SOCIAL */}
          <div className="w-full bg-white p-8 rounded-xl shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              {["Business", "New Brand", "Car"].map((tag) => (
                <span
                  key={tag}
                  className="px-6 py-2 bg-orange-50 text-gray-700 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map(
                (Icon, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-full hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
                  >
                    <Icon />
                  </div>
                )
              )}
            </div>
          </div>

          <BlogAuthor />

          <div className="flex justify-between items-center mt-14">
            <button className="px-10 py-4 bg-orange-50 rounded-full">
              Previous
            </button>
            <button className="px-10 py-4 bg-orange-50 rounded-full">
              Next Post
            </button>
          </div>

          <CommentsSection />

          <PostComment />
        </div>

        {/* SIDEBAR */}
        <div className="lg:col-span-4 space-y-10">
          {/* SEARCH */}
          <div className="p-6 bg-white shadow-sm rounded-xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Search <span className="text-orange-500">―</span>
            </h3>

            <div className="flex items-center bg-white rounded-lg overflow-hidden">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 outline-none"
              />

              <button className="bg-orange-600 px-4 py-2 text-white hover:bg-orange-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            </div>
          </div>

          {/* CATEGORIES */}
          <div className="p-6 bg-white shadow-sm rounded-xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Categories <span className="text-orange-500">―</span>
            </h3>

            <ul className="space-y-3 text-gray-700">
              {[
                "Engine Repair",
                "Tires Replacement",
                "Transmission",
                "Diagnostic",
                "Batteries Replacement",
                "Break Repair",
              ].map((cat) => (
                <li key={cat} className="border-b pb-2 border-gray-200">
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          {/* RECENT POSTS */}
          <div className="p-6 bg-white shadow-sm rounded-xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Recent Posts <span className="text-orange-500">―</span>
            </h3>

            <div className="space-y-4">
              {[recent1, recent2, recent3].map((img, i) => (
                <div key={i} className="flex gap-3">
                  <img src={img} className="w-20 h-16 object-cover rounded" />
                  <p className="text-gray-700 text-sm">
                    Explorer of the truth, the master-builder of human happiness.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* TAGS */}
          <div className="p-6 bg-white shadow-sm rounded-xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Tags <span className="text-orange-500">―</span>
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Repair",
                "Tires",
                "Car",
                "Replacement",
                "Online",
                "Clean",
                "Break",
                "Battery",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1 bg-orange-50 text-gray-700 rounded-lg text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogSinglePage;
