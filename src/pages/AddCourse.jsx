import React, { useState } from 'react'
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'
import { v4 as randomId } from 'uuid';

const AddCourse = () => {
  let navigate = useNavigate();

  let [courseData, setCourseData] = useState({
    title: "",
    image: "",
    price: "",
    duration: "",
    author: "",
    desc: "",
    id: randomId(),
  })

  let { title, image, price, duration, author, desc } = courseData;

  let handleChange = (e) => {
    let name = e.target.name;
    setCourseData({ ...courseData, [name]: e.target.value });
  }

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
      let res = await axios.post("http://localhost:3000/courses", courseData);
      if (res.status === 201) {
        toast.success("Course added successfully");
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
      id: randomId(),
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">
          Add Course
        </h2>

        <input
          type="text"
          name="title"
          placeholder="Course Title"
          value={title}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={image}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          name="price"
          placeholder="Price"
          value={price}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration"
          value={duration}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={author}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <textarea
          name="desc"
          placeholder="Course Description"
          value={desc}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md font-semibold hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default AddCourse;
