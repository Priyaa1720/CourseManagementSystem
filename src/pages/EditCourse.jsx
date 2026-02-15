import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const EditCourse = () => {
  let { id } = useParams();
  let navigate = useNavigate();
  let [courseData, setCourseData] = useState({
    title: "",
    image: "",
    price: "",
    duration: "",
    author: "",
    desc: "",
  });
  let { title, image, price, desc, duration, author } = courseData;

  let handleChange = (e) => {
    let name = e.target.name;
    setCourseData({ ...courseData, [name]: e.target.value });
  };

  let getCourse = async () => {
    let res = await axios.get(`http://localhost:3000/courses/${id}`);
    if (res.data) {
      console.log(res.data);
      setCourseData(res.data);
    }
  };

  useEffect(() => {
    getCourse();
  }, [id]);

  let handleSubmit = async (e) => {
    e.preventDefault();
    if (
      title.trim() &&
      image.trim() &&
      price.trim() &&
      desc.trim() &&
      duration.trim() &&
      author.trim()
    ) {
      let res = await axios.put(
        `http://localhost:3000/courses/${id}`,
        courseData
      );
      console.log(res);
      if (res.status == 200) {
        toast.success("course edited successfully");
        navigate("/");
      }
    }
    setCourseData({
      title: "",
      image: "",
      price: "",
      duration: "",
      author: "",
      desc: "",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-semibold text-gray-700 text-center">
          Edit Course
        </h2>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={title}
            onChange={handleChange}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Image URL
          </label>
          <input
            type="text"
            name="image"
            value={image}
            onChange={handleChange}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Price
          </label>
          <input
            type="text"
            name="price"
            value={price}
            onChange={handleChange}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Duration
          </label>
          <input
            type="text"
            name="duration"
            value={duration}
            onChange={handleChange}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Author
          </label>
          <input
            type="text"
            name="author"
            value={author}
            onChange={handleChange}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Description
          </label>
          <textarea
            name="desc"
            value={desc}
            onChange={handleChange}
            rows="4"
            className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
        >
          Edit Course
        </button>
      </form>
    </div>
  );
};

export default EditCourse;

// ! useParams() -> it is a hook present in  react-router-dom it is used to accept the dynamic parameter from the url

