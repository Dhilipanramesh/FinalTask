import { useState } from "react";
import CourseCard from "../components/CourseCard";

const initialCourses = [
  {
    id: 1,
    title: "React JS Masterclass",
    category: "Frontend",
    description: "Learn React from beginner to advanced.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    id: 2,
    title: "Python Full Course",
    category: "Programming",
    description: "Master Python programming with projects.",
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
  },
  {
    id: 3,
    title: "UI UX Design",
    category: "Design",
    description: "Create modern mobile and web designs.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d",
  },
];

function Courses() {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState("");

  const [newCourse, setNewCourse] = useState({
    title: "",
    category: "",
    description: "",
    image: "",
  });

  const addCourse = (e) => {
    e.preventDefault();

    const course = {
      ...newCourse,
      id: Date.now(),
    };

    setCourses([...courses, course]);

    setNewCourse({
      title: "",
      category: "",
      description: "",
      image: "",
    });
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <h1 className="title">Popular Courses</h1>

      <input
        type="text"
        placeholder="Search Courses..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <form className="course-form" onSubmit={addCourse}>
        <input
          type="text"
          placeholder="Course Title"
          value={newCourse.title}
          onChange={(e) =>
            setNewCourse({
              ...newCourse,
              title: e.target.value,
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={newCourse.category}
          onChange={(e) =>
            setNewCourse({
              ...newCourse,
              category: e.target.value,
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Image URL"
          value={newCourse.image}
          onChange={(e) =>
            setNewCourse({
              ...newCourse,
              image: e.target.value,
            })
          }
          required
        />

        <textarea
          placeholder="Description"
          value={newCourse.description}
          onChange={(e) =>
            setNewCourse({
              ...newCourse,
              description: e.target.value,
            })
          }
          required
        />

        <button>Add Course</button>
      </form>

      <div className="course-grid">
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onDelete={deleteCourse}
          />
        ))}
      </div>
    </div>
  );
}

export default Courses;