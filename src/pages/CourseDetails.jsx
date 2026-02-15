import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Cart } from "../context/CartContext";

const CourseDetails = () => {
  const [courseData, setCourseData] = useState(null);
  let navigate = useNavigate();
  const { id } = useParams();
  let { addToCart } = useContext(Cart);

  const getCourseDetails = async () => {
    let res = await axios.get(`http://localhost:3000/courses/${id}`);
    if (res.status === 200) {
      setCourseData(res.data);
    }
  };

  useEffect(() => {
    getCourseDetails();
  }, [id]);

  if (!courseData) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Course Image */}
        <img
          src={courseData.image}
          alt={courseData.title}
          className="w-full h-64 object-cover"
        />

        {/* Course Content */}
        <div className="p-6 space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">
            {courseData.title}
          </h1>

          <p className="text-gray-600 leading-relaxed">{courseData.desc}</p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-700">
            <span>
              <strong>Author:</strong> {courseData.author}
            </span>
            <span>
              <strong>Duration:</strong> {courseData.duration}
            </span>
          </div>

          <div className="flex items-center justify-between mt-6">
            <span className="text-2xl font-bold text-green-600">
              ${courseData.price}
            </span>

            <button
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              onClick={() => addToCart(courseData)}
            >
              Enroll Now
            </button>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition"
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
