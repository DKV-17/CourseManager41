import { useContext, useState } from "react";
import { CourseContext } from "./CourseContext";

function CourseManager() {
  const { courses, addCourse, removeCourse } = useContext(CourseContext);

  const [name, setName] = useState("");
  const [trainer, setTrainer] = useState("");
  const [duration, setDuration] = useState("");
  const [search, setSearch] = useState("");

  const handleAddCourse = () => {
    if (name === "" || trainer === "" || duration === "") {
      alert("Please fill all fields");
      return;
    }

    addCourse(name, trainer, duration);

    setName("");
    setTrainer("");
    setDuration("");
  };

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Course Manager</h1>

      <div className="form-box">
        <input
          type="text"
          placeholder="Enter course name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter trainer name"
          value={trainer}
          onChange={(e) => setTrainer(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <button onClick={handleAddCourse}>Add Course</button>
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="Search course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="course-list">
        {filteredCourses.map((course) => (
          <div className="course-card" key={course.id}>
            <h3>{course.name}</h3>
            <p>Trainer: {course.trainer}</p>
            <p>Duration: {course.duration}</p>

            <button onClick={() => removeCourse(course.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CourseManager;