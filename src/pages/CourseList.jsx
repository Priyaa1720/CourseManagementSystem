import axios from "axios";
import React, { useEffect, useState } from "react";
import Course from "./Course";

const CourseList = () => {
  let [courses, setCourses] = useState(null);

  let getCourse = async () => {
    let res = await axios.get("http://localhost:3000/courses");
    setCourses(res.data);
  };

  useEffect(() => {
    getCourse();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Courses
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {courses?.map((el) => (
          <Course key={el.id} {...el} />
        ))}
      </div>
    </div>
  );
};

export default CourseList;