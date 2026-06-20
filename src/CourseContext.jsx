import { createContext, useState } from "react";

export const CourseContext = createContext();

function CourseProvider({ children }) {
  const [courses, setCourses] = useState([
    { id: 1, name: "React JS", trainer: "Arun", duration: "2 Months" },
    { id: 2, name: "JavaScript", trainer: "Priya", duration: "1 Month" },
    { id: 3, name: "HTML CSS", trainer: "Kumar", duration: "20 Days" },
  ]);

  const addCourse = (name, trainer, duration) => {
    const newCourse = {
      id: Date.now(),
      name,
      trainer,
      duration,
    };

    setCourses([...courses, newCourse]);
  };

  const removeCourse = (id) => {
    const updatedCourses = courses.filter((course) => course.id !== id);
    setCourses(updatedCourses);
  };

  return (
    <CourseContext.Provider value={{ courses, addCourse, removeCourse }}>
      {children}
    </CourseContext.Provider>
  );
}

export default CourseProvider;