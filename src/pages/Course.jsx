import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { Auth } from "../context/AuthContext";

const Course = ({
  onDelete,
  title,
  desc,
  image,
  duration,
  price,
  author,
  id,
}) => {
  let { user } = useContext(Auth);
  return (
    <div className="bg-white w-full sm:w-[300px] rounded-xl shadow-md hover:shadow-xl transition flex flex-col overflow-hidden">
      {/* Image */}
      <img src={image} alt={title} className="h-44 w-full object-cover" />

      {/* Content */}
      <div className="p-4 flex flex-col gap-3 flex-grow">
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {title}
        </h2>

        <div className="flex justify-between text-sm text-gray-500">
          <span className="font-semibold text-blue-600">${price}</span>
          <span>{parseInt(duration)} months</span>
        </div>

        <p className="text-sm text-gray-600 line-clamp-3">{desc}</p>

        <span className="text-sm font-medium text-gray-700">By {author}</span>
      </div>

      {/* Actions (ALWAYS VISIBLE) */}
      <div className="border-t px-4 py-3 flex justify-between items-center bg-gray-50">
        <button className="text-sm bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700 transition">
          View
        </button>

        {user?.role == "admin" && (
          <div className="flex gap-4 text-sm font-medium">
            <NavLink
              to={`/edit/${id}`}
              className="text-blue-600 hover:underline"
            >
              Edit
            </NavLink>

            <button
              className="text-red-500 hover:underline"
              onClick={() => onDelete(id)}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Course;